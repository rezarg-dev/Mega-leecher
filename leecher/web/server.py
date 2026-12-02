"""The HTTP side of the panel: pages, the JSON API, live progress and file downloads."""

import asyncio
import json
import logging
import mimetypes
import os
import sys
import time
import urllib.parse

from aiohttp import web

from .. import __version__, config, cookies, youtube
from ..errors import UserError
from . import addresses, auth, files, tasks

log = logging.getLogger("leecher.web")

STATIC = os.path.join(os.path.dirname(os.path.abspath(__file__)), "static")
QUALITIES = ("360", "480", "720", "1080", "2160", "mp3")
MAX_UPLOAD = 10 * config.MB
PUBLIC_API = {"/api/session", "/api/setup", "/api/login"}

CSP = ("default-src 'self'; img-src 'self' data: https://i.ytimg.com; media-src 'self'; "
       "style-src 'self'; script-src 'self'; font-src 'self'; connect-src 'self'; "
       "object-src 'none'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'")


def _error(key, status=400, detail=""):
    return web.json_response({"error": key, "detail": detail}, status=status)


def _client(request):
    return request.remote or "unknown"


def _same_origin(request):
    origin = request.headers.get("Origin")
    if not origin or origin == "null":
        return origin is None
    return urllib.parse.urlsplit(origin).netloc.lower() == request.host.lower()


# ── Middleware ───────────────────────────────────────────────

@web.middleware
async def security(request, handler):
    try:
        response = await handler(request)
    except web.HTTPException as e:
        response = e
    response.headers.setdefault("X-Content-Type-Options", "nosniff")
    response.headers.setdefault("Referrer-Policy", "no-referrer")
    response.headers.setdefault("X-Frame-Options", "DENY")
    if request.path == "/" or request.path.startswith("/static/"):
        response.headers.setdefault("Content-Security-Policy", CSP)
    if isinstance(response, web.HTTPException):
        raise response
    return response


@web.middleware
async def guard(request, handler):
    path = request.path
    if path == "/" or path.startswith("/static/"):
        return await handler(request)
    token = request.cookies.get(auth.SESSION_COOKIE)
    session = auth.session(token)
    request["session"] = session
    request["token"] = token
    if request.method not in ("GET", "HEAD"):
        if not _same_origin(request):
            return _error("forbidden", 403)
        if path not in PUBLIC_API:
            if session is None:
                return _error("login_required", 401)
            if request.headers.get("X-CSRF-Token") != session.get("csrf"):
                return _error("forbidden", 403)
    elif path not in PUBLIC_API and session is None:
        return _error("login_required", 401)
    return await handler(request)


async def _json(request):
    try:
        data = await request.json()
    except (ValueError, UnicodeDecodeError):
        raise web.HTTPBadRequest(text=json.dumps({"error": "bad_request"}), content_type="application/json")
    if not isinstance(data, dict):
        raise web.HTTPBadRequest(text=json.dumps({"error": "bad_request"}), content_type="application/json")
    return data


# ── Pages ────────────────────────────────────────────────────

async def index(request):
    with open(os.path.join(STATIC, "index.html"), encoding="utf-8") as f:
        html = f.read().replace("{{version}}", __version__)
    return web.Response(text=html, content_type="text/html", headers={"Cache-Control": "no-cache"})


# ── Account ──────────────────────────────────────────────────

def _login_response(payload):
    response = web.json_response(payload)
    token = auth.create_session()
    response.set_cookie(auth.SESSION_COOKIE, token, max_age=auth.SESSION_TTL, httponly=True,
                        samesite="Strict", path="/")
    return response


async def session_info(request):
    session = request["session"]
    return web.json_response({
        "setup": not auth.has_account(),
        "logged_in": session is not None,
        "csrf": session["csrf"] if session else None,
        "username": auth.username() if session else None,
        "lang": auth.settings()["lang"],
        "version": __version__,
    })


async def setup(request):
    if auth.has_account():
        return _error("already_set_up", 409)
    data = await _json(request)
    name, password = str(data.get("username", "")).strip(), data.get("password")
    problem = auth.check_credentials(name, password)
    if problem:
        return _error(problem)
    lang = data.get("lang") if data.get("lang") in ("fa", "en") else "en"
    auth.set_account(name, password)
    auth.update_settings({"lang": lang})
    log.info("web panel account '%s' created", name)
    return _login_response({"ok": True})


async def login(request):
    address = _client(request)
    wait = auth.locked_for(address)
    if wait:
        return _error("locked", 429, str(wait))
    data = await _json(request)
    # Checking the password takes a moment on purpose; keep it off the event loop.
    ok = await asyncio.to_thread(auth.verify, str(data.get("username", "")).strip(), data.get("password"))
    if not ok:
        auth.failed(address)
        log.warning("failed web login from %s", address)
        wait = auth.locked_for(address)
        return _error("locked" if wait else "wrong_login", 429 if wait else 401, str(wait) if wait else "")
    auth.succeeded(address)
    return _login_response({"ok": True})


async def logout(request):
    auth.end_session(request["token"])
    response = web.json_response({"ok": True})
    response.del_cookie(auth.SESSION_COOKIE, path="/")
    return response


async def change_password(request):
    data = await _json(request)
    current, new = data.get("current"), data.get("password")
    if not await asyncio.to_thread(auth.verify, auth.username(), current):
        return _error("wrong_password", 400)
    problem = auth.check_credentials(auth.username(), new)
    if problem:
        return _error(problem)
    auth.set_account(auth.username(), new)
    return _login_response({"ok": True})


# ── Overview and settings ────────────────────────────────────

def _cookie_status():
    info = cookies.status()
    if info is None:
        return {"present": cookies.exists(), "valid": False}
    return {"present": True, "valid": True, "count": info.youtube, "logged_in": info.logged_in,
            "updated": info.updated, "expired": info.expired}


async def overview(request):
    if request.query.get("refresh_ip"):
        await asyncio.to_thread(addresses.public_ip, True)
    found = await asyncio.to_thread(addresses.addresses)
    return web.json_response({
        "username": auth.username(),
        "settings": auth.settings(),
        "addresses": found,
        "port": config.WEB_PORT,
        "docker": addresses.in_docker(),
        "cookies": _cookie_status(),
        "usage": await asyncio.to_thread(files.usage),
        "torrent_available": tasks.torrent_available(),
        "version": __version__,
    })


async def save_settings(request):
    data = await _json(request)
    changes = {}
    if data.get("lang") in ("fa", "en"):
        changes["lang"] = data["lang"]
    if "max_size_mb" in data:
        try:
            changes["max_size_mb"] = max(0, min(10 ** 7, int(data["max_size_mb"] or 0)))
        except (TypeError, ValueError):
            return _error("bad_request")
    if "torrent" in data:
        changes["torrent"] = bool(data["torrent"])
    return web.json_response({"settings": auth.update_settings(changes)})


# ── Cookies ──────────────────────────────────────────────────

async def upload_cookies(request):
    post = await request.post()
    upload = post.get("file")
    if upload is None or not hasattr(upload, "file"):
        return _error("bad_request")
    data = upload.file.read(cookies.MAX_SIZE + 1)
    try:
        cookies.save(data)
    except UserError as e:
        return _error(e.key)
    return web.json_response({"cookies": _cookie_status()})


async def delete_cookies(request):
    cookies.remove()
    return web.json_response({"cookies": _cookie_status()})


# ── YouTube ──────────────────────────────────────────────────

def _video_id(url):
    try:
        parts = urllib.parse.urlsplit(url)
    except ValueError:
        return None
    host = (parts.hostname or "").lower()
    if host == "youtu.be":
        candidate = parts.path.strip("/").split("/")[0]
    else:
        query = urllib.parse.parse_qs(parts.query)
        candidate = (query.get("v") or [""])[0]
        if not candidate:
            segments = [s for s in parts.path.split("/") if s]
            if len(segments) >= 2 and segments[0] in ("shorts", "live", "embed", "v"):
                candidate = segments[1]
    return candidate if candidate and len(candidate) <= 20 and candidate.replace("-", "").replace("_", "").isalnum() else None


def _youtube_url(data):
    url = str(data.get("url", "")).strip()
    if not url or len(url) > 2000 or not url.startswith(("http://", "https://")) or not youtube.is_youtube(url):
        return None
    return url


async def youtube_info(request):
    url = _youtube_url(await _json(request))
    if url is None:
        return _error("not_youtube")
    try:
        title, duration, formats = await youtube.fetch_info(url)
    except UserError as e:
        return _error(e.key, detail=str(e.params.get("e", "")))
    return web.json_response({
        "url": url, "id": _video_id(url), "title": title, "duration": duration,
        "sizes": youtube.sizes(formats, duration),
        "cookies": _cookie_status(),
    })


async def youtube_download(request):
    data = await _json(request)
    url = _youtube_url(data)
    if url is None:
        return _error("not_youtube")
    quality = str(data.get("quality", ""))
    if quality not in QUALITIES:
        return _error("bad_request")
    title = str(data.get("title") or "youtube_video")[:300]
    try:
        size = max(0, int(data.get("size") or 0))
    except (TypeError, ValueError):
        size = 0
    try:
        task = tasks.start_youtube(url, quality, title, size)
    except tasks.Failure as e:
        return _error(e.key, detail=e.detail)
    return web.json_response({"task": task.as_dict()})


# ── Torrents ─────────────────────────────────────────────────

async def add_torrent(request):
    if not auth.settings().get("torrent", True):
        return _error("torrent_disabled", 403)
    if not tasks.torrent_available():
        return _error("torrent_unavailable", 503)
    post = await request.post()
    magnet = str(post.get("magnet") or "").strip()
    upload = post.get("file")
    if magnet:
        if not magnet.lower().startswith("magnet:?") or len(magnet) > 8000:
            return _error("torrent_invalid")
        task = tasks.start_torrent(magnet=magnet)
    elif upload is not None and hasattr(upload, "file"):
        data = upload.file.read(MAX_UPLOAD + 1)
        if not data or len(data) > MAX_UPLOAD or not data.startswith(b"d"):
            return _error("torrent_invalid")
        name = os.path.splitext(os.path.basename(upload.filename or "torrent"))[0]
        task = tasks.start_torrent(torrent_data=data, name=name)
    else:
        return _error("bad_request")
    return web.json_response({"task": task.as_dict()})


# ── Tasks ────────────────────────────────────────────────────

async def task_list(request):
    return web.json_response({"tasks": tasks.all_tasks()})


async def task_cancel(request):
    return web.json_response({"ok": tasks.cancel(request.match_info["id"])})


async def task_select(request):
    data = await _json(request)
    chosen = data.get("files")
    if not isinstance(chosen, list) or not chosen:
        return _error("nothing_selected")
    return web.json_response({"ok": tasks.select(request.match_info["id"], chosen)})


async def task_dismiss(request):
    return web.json_response({"ok": tasks.dismiss(request.match_info["id"])})


async def tasks_clear(request):
    tasks.clear_finished()
    return web.json_response({"ok": True})


async def events(request):
    response = web.StreamResponse(headers={
        "Content-Type": "text/event-stream", "Cache-Control": "no-cache", "X-Accel-Buffering": "no",
    })
    await response.prepare(request)
    token = request["token"]
    last, quiet_since = None, time.monotonic()
    try:
        while auth.session(token) is not None:
            current = tasks.revision()
            if current != last:
                last = current
                payload = json.dumps({"tasks": tasks.all_tasks()})
                await response.write(f"data: {payload}\n\n".encode())
                quiet_since = time.monotonic()
            elif time.monotonic() - quiet_since > 15:
                await response.write(b": ping\n\n")
                quiet_since = time.monotonic()
            await tasks.wait_change(1)
    except (ConnectionResetError, asyncio.CancelledError):
        pass
    return response


# ── Files ────────────────────────────────────────────────────

async def file_list(request):
    entries = await asyncio.to_thread(files.listing, request.query.get("path", ""))
    if entries is None:
        return _error("not_found", 404)
    return web.json_response({"path": request.query.get("path", "").strip("/"), "entries": entries,
                              "usage": await asyncio.to_thread(files.usage)})


async def file_delete(request):
    data = await _json(request)
    ok = await asyncio.to_thread(files.delete, data.get("path"))
    return web.json_response({"ok": ok}) if ok else _error("not_found", 404)


async def file_delete_all(request):
    await asyncio.to_thread(files.delete_all)
    return web.json_response({"ok": True})


def _disposition(kind, name):
    ascii_name = name.encode("ascii", "replace").decode().replace('"', "'").replace("?", "_")
    quoted = urllib.parse.quote(name, safe="")
    return f"{kind}; filename=\"{ascii_name}\"; filename*=UTF-8''{quoted}"


async def download(request):
    path = files.resolve(request.query.get("path", ""))
    if path is None or os.path.realpath(path) == os.path.realpath(files.ROOT):
        raise web.HTTPNotFound()
    name = os.path.basename(path)
    if os.path.isdir(path):
        response = web.StreamResponse(headers={
            "Content-Type": "application/zip",
            "Content-Disposition": _disposition("attachment", name + ".zip"),
        })
        await response.prepare(request)
        async for chunk in files.zip_stream(path):
            await response.write(chunk)
        await response.write_eof()
        return response
    inline = request.query.get("inline") == "1" and name.lower().endswith(files.INLINE)
    headers = {"Content-Disposition": _disposition("inline" if inline else "attachment", name)}
    content_type = mimetypes.guess_type(name)[0] or "application/octet-stream"
    if content_type.startswith("text/"):
        content_type = "text/plain; charset=utf-8"
    headers["Content-Type"] = content_type if inline else "application/octet-stream"
    return web.FileResponse(path, headers=headers)


# ── Application ──────────────────────────────────────────────

def build_app():
    app = web.Application(middlewares=[security, guard], client_max_size=MAX_UPLOAD + 64 * 1024)
    app.router.add_get("/", index)
    app.router.add_static("/static/", STATIC, show_index=False, follow_symlinks=False)
    app.router.add_get("/api/session", session_info)
    app.router.add_post("/api/setup", setup)
    app.router.add_post("/api/login", login)
    app.router.add_post("/api/logout", logout)
    app.router.add_post("/api/password", change_password)
    app.router.add_get("/api/overview", overview)
    app.router.add_post("/api/settings", save_settings)
    app.router.add_post("/api/cookies", upload_cookies)
    app.router.add_delete("/api/cookies", delete_cookies)
    app.router.add_post("/api/youtube/info", youtube_info)
    app.router.add_post("/api/youtube/download", youtube_download)
    app.router.add_post("/api/torrent", add_torrent)
    app.router.add_get("/api/tasks", task_list)
    app.router.add_delete("/api/tasks", tasks_clear)
    app.router.add_post("/api/tasks/{id}/cancel", task_cancel)
    app.router.add_post("/api/tasks/{id}/select", task_select)
    app.router.add_delete("/api/tasks/{id}", task_dismiss)
    app.router.add_get("/api/events", events)
    app.router.add_get("/api/files", file_list)
    app.router.add_post("/api/files/delete", file_delete)
    app.router.add_post("/api/files/delete-all", file_delete_all)
    app.router.add_get("/dl", download)

    async def on_shutdown(app):
        await tasks.shutdown()
    app.on_shutdown.append(on_shutdown)
    return app


def _prepare():
    files.prepare()
    # yt-dlp's scratch files go next to the downloads, never into the bot's temp folder.
    config.TEMP_DIR = files.INCOMPLETE


async def _idle_forever():
    while True:
        await asyncio.sleep(3600)


def serve():
    logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(name)s: %(message)s")
    logging.getLogger("aiohttp.access").setLevel(logging.WARNING)
    if not config.WEB_ENABLED:
        log.info("The web panel is turned off (WEB_ENABLED=0).")
        try:
            asyncio.run(_idle_forever())
        except KeyboardInterrupt:
            pass
        return
    _prepare()

    async def started(app):
        text = await asyncio.to_thread(addresses.banner, "Mega Leecher web panel is running")
        print(text, flush=True)
        if not auth.has_account():
            print("  First visit: the panel asks you to choose a username and password.\n", flush=True)
    app = build_app()
    app.on_startup.append(started)
    try:
        web.run_app(app, host=config.WEB_BIND, port=config.WEB_PORT, print=None,
                    access_log=None, shutdown_timeout=5)
    except OSError as e:
        print(f"[ERROR] Cannot listen on port {config.WEB_PORT}: {e.strerror or e}.\n"
              f"        Another program is using it. Choose a different WEB_PORT.", file=sys.stderr)
        sys.exit(1)
