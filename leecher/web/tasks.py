"""Downloads started from the panel: YouTube videos and torrents, run in the background."""

import asyncio
import logging
import os
import secrets
import shutil
import signal
import tempfile
import time
from types import SimpleNamespace

from .. import config, cookies, youtube
from ..errors import UserError
from ..utils import clip, list_files, remove
from . import auth, files

log = logging.getLogger(__name__)

KEEP_FINISHED = 100
METADATA_TIMEOUT = 600
SPACE_MARGIN = 256 * config.MB
PROGRESS_PREFIX = "ML|"

_slots = None
_tasks = {}
_revision = 0
_changed = None


class Failure(Exception):
    """A task error with a key the browser knows how to translate."""

    def __init__(self, key, detail=""):
        super().__init__(key)
        self.key = key
        self.detail = detail


def _init():
    global _slots, _changed
    if _slots is None:
        _slots = asyncio.Semaphore(config.WEB_MAX_JOBS)
        _changed = asyncio.Event()


def touch():
    global _revision
    _revision += 1
    if _changed is not None:
        _changed.set()


def revision():
    return _revision


async def wait_change(timeout):
    _init()
    _changed.clear()
    try:
        await asyncio.wait_for(_changed.wait(), timeout)
    except asyncio.TimeoutError:
        pass


class Task:
    def __init__(self, kind, title):
        self.id = secrets.token_hex(6)
        self.kind = kind                # youtube | torrent
        self.title = title
        self.detail = ""                # quality for YouTube
        self.state = "queued"           # queued | metadata | select | running | processing | done | failed | cancelled
        self.downloaded = 0
        self.total = 0
        self.speed = 0
        self.eta = None
        self.peers = None
        self.seeds = None
        self.error = None
        self.error_detail = ""
        self.result = None              # path relative to the download folder
        self.choices = None             # files of a torrent, offered for selection
        self.created = time.time()
        self.finished = None
        self.cancel = asyncio.Event()
        self.selected = None            # future: indexes chosen by the user
        self.chosen = []
        self.runner = None

    @property
    def active(self):
        return self.state not in ("done", "failed", "cancelled")

    def update(self, **changes):
        for key, value in changes.items():
            setattr(self, key, value)
        touch()

    def as_dict(self):
        return {
            "id": self.id, "kind": self.kind, "title": self.title, "detail": self.detail,
            "state": self.state, "downloaded": self.downloaded, "total": self.total,
            "speed": self.speed, "eta": self.eta, "peers": self.peers, "seeds": self.seeds,
            "error": self.error, "error_detail": self.error_detail, "result": self.result,
            "choices": self.choices if self.state == "select" else None,
            "created": self.created, "finished": self.finished,
        }


def all_tasks():
    return [task.as_dict() for task in sorted(_tasks.values(), key=lambda t: -t.created)]


def get(task_id):
    return _tasks.get(task_id)


def _register(task, coroutine):
    _init()
    _tasks[task.id] = task
    finished = [t for t in _tasks.values() if not t.active]
    finished.sort(key=lambda t: t.finished or 0)
    for old in finished[:-KEEP_FINISHED] if len(finished) > KEEP_FINISHED else []:
        _tasks.pop(old.id, None)
    task.runner = asyncio.ensure_future(_guard(task, coroutine))
    touch()
    return task


async def _guard(task, coroutine):
    try:
        await coroutine
        task.update(state="done", finished=time.time(), speed=0, eta=None)
    except asyncio.CancelledError:
        task.update(state="cancelled", finished=time.time(), speed=0, eta=None)
    except Failure as e:
        state = "cancelled" if e.key == "cancelled" else "failed"
        task.update(state=state, error=None if state == "cancelled" else e.key,
                    error_detail=e.detail, finished=time.time(), speed=0, eta=None)
    except UserError as e:
        task.update(state="failed", error=e.key, error_detail=str(e.params.get("e", "")),
                    finished=time.time(), speed=0, eta=None)
    except Exception as e:
        log.exception("task %s failed", task.id)
        task.update(state="failed", error="error_generic", error_detail=clip(str(e), 200),
                    finished=time.time(), speed=0, eta=None)


def cancel(task_id):
    task = _tasks.get(task_id)
    if task is None or not task.active:
        return False
    task.cancel.set()
    if task.selected is not None and not task.selected.done():
        task.selected.cancel()
    return True


def dismiss(task_id):
    task = _tasks.get(task_id)
    if task is None or task.active:
        return False
    del _tasks[task_id]
    touch()
    return True


def clear_finished():
    for task in [t for t in _tasks.values() if not t.active]:
        del _tasks[task.id]
    touch()


async def shutdown():
    for task in list(_tasks.values()):
        if task.active:
            task.cancel.set()
            if task.runner:
                task.runner.cancel()
    runners = [t.runner for t in _tasks.values() if t.runner]
    if runners:
        await asyncio.wait(runners, timeout=10)
    _close_session()


def _check_size(size):
    limit = auth.settings().get("max_size_mb") or 0
    if limit and size and size > limit * config.MB:
        raise Failure("too_large", str(limit))
    if size and files.free_space() < size + SPACE_MARGIN:
        raise Failure("no_space")


def _workdir(prefix):
    os.makedirs(files.INCOMPLETE, exist_ok=True)
    return tempfile.mkdtemp(prefix=prefix, dir=files.INCOMPLETE)


async def _cancellable(task, awaitable):
    """Await something, but give up as soon as the task is cancelled."""
    work = asyncio.ensure_future(awaitable)
    stop = asyncio.ensure_future(task.cancel.wait())
    try:
        done, _ = await asyncio.wait({work, stop}, return_when=asyncio.FIRST_COMPLETED)
        if work in done:
            return work.result()
        raise Failure("cancelled")
    finally:
        stop.cancel()
        if not work.done():
            work.cancel()


async def _acquire(task):
    """Wait for a free download slot; a cancelled task stops waiting at once."""
    await _cancellable(task, _slots.acquire())


# ── YouTube ──────────────────────────────────────────────────

def start_youtube(url, quality, title, size):
    task = Task("youtube", title)
    task.detail = quality
    task.total = size or 0
    _check_size(size)
    return _register(task, _youtube(task, url, quality, title, size))


def _kill(proc):
    try:
        os.killpg(proc.pid, signal.SIGKILL)
    except (ProcessLookupError, PermissionError):
        pass


def _number(text):
    try:
        return float(text)
    except (TypeError, ValueError):
        return None


async def _youtube(task, url, quality, title, estimate):
    await _acquire(task)
    workdir = _workdir("yt_")
    try:
        await _youtube_download(task, url, quality, title, estimate, workdir)
    finally:
        shutil.rmtree(workdir, ignore_errors=True)
        _slots.release()


async def _youtube_download(task, url, quality, title, estimate, workdir):
    stem = youtube.file_stem(title)
    template = os.path.join(workdir, stem.replace("%", "%%") + ".%(ext)s")
    item = SimpleNamespace(kind="youtube", quality=quality, source=url)
    template_line = (PROGRESS_PREFIX + "%(progress.downloaded_bytes)s|%(progress.total_bytes)s|"
                     "%(progress.total_bytes_estimate)s|%(progress.speed)s|%(progress.eta)s")
    cmd = [*youtube.YT_DLP, *youtube._format_args(item), "--newline",
           "--progress-template", f"download:{template_line}",
           "-o", template, *youtube._cookies(workdir), url]
    task.update(state="running")

    proc = await asyncio.create_subprocess_exec(
        *cmd, stdin=asyncio.subprocess.DEVNULL, stdout=asyncio.subprocess.PIPE,
        stderr=asyncio.subprocess.PIPE, start_new_session=True)
    errors = []
    progress = {"before": 0, "last": 0, "stage_total": 0}

    async def read_stdout():
        async for raw in proc.stdout:
            line = raw.decode(errors="replace").strip()
            if line.startswith(PROGRESS_PREFIX):
                _youtube_progress(task, line[len(PROGRESS_PREFIX):], progress, estimate)
            elif "[Merger]" in line or "[ExtractAudio]" in line or "[VideoConvertor]" in line:
                task.update(state="processing", speed=0, eta=None)

    async def read_stderr():
        async for raw in proc.stderr:
            errors.append(raw.decode(errors="replace"))
            del errors[:-200]

    readers = asyncio.gather(read_stdout(), read_stderr())
    try:
        await _cancellable(task, readers)
        code = await proc.wait()
    except BaseException:
        _kill(proc)
        readers.cancel()
        raise
    finally:
        if proc.returncode is None:
            _kill(proc)
            await proc.wait()

    err = "".join(errors)
    await cookies.check(err)
    if code != 0:
        log.warning("yt-dlp failed for %s: %s", url, youtube._error_line(err))
        raise Failure("yt_download_failed", clip(youtube._error_line(err), 300))

    wanted = ".mp3" if quality == "mp3" else ".mp4"
    produced = [name for name in os.listdir(workdir)
                if name.startswith(stem + ".") and not name.endswith((".part", ".ytdl"))]
    produced.sort(key=lambda name: (not name.endswith(wanted), name))
    if not produced:
        raise Failure("yt_download_failed")
    final = files.place(os.path.join(workdir, produced[0]))
    size = os.path.getsize(final)
    task.update(result=files.relative(final), downloaded=size, total=size)


def _youtube_progress(task, text, progress, estimate):
    parts = text.split("|")
    if len(parts) != 5:
        return
    done, total, guess, speed, eta = (_number(p) for p in parts)
    done = done or 0
    total = total or guess or 0
    # Video and audio are downloaded one after the other: add them up.
    if done < progress["last"] * 0.5 and progress["stage_total"]:
        progress["before"] += progress["stage_total"]
    progress["last"] = done
    progress["stage_total"] = total
    overall_done = progress["before"] + done
    overall_total = max(estimate or 0, progress["before"] + total)
    task.update(state="running", downloaded=int(overall_done), total=int(overall_total),
                speed=int(speed or 0), eta=int(eta) if eta is not None else None)


# ── Torrents ─────────────────────────────────────────────────

_session = None


def _lt():
    import libtorrent
    return libtorrent


def _get_session():
    global _session
    if _session is None:
        lt = _lt()
        port = config.WEB_TORRENT_PORT
        _session = lt.session({
            "listen_interfaces": f"0.0.0.0:{port},[::]:{port}",
            "alert_mask": 0,
        })
    return _session


def _close_session():
    global _session
    _session = None


def torrent_available():
    try:
        _lt()
        return True
    except ImportError:
        return False


def start_torrent(magnet=None, torrent_data=None, name=None):
    if magnet:
        title = _magnet_name(magnet) or "magnet"
    else:
        title = name or "torrent"
    task = Task("torrent", title)
    task.state = "metadata"
    return _register(task, _torrent(task, magnet, torrent_data))


def _magnet_name(magnet):
    import urllib.parse
    try:
        query = urllib.parse.parse_qs(urllib.parse.urlsplit(magnet).query)
    except ValueError:
        return None
    names = query.get("dn")
    return names[0] if names else None


def _is_pad(storage, index):
    """Padding files of newer torrents: filler, never shown or downloaded."""
    try:
        return storage.pad_file_at(index)
    except AttributeError:
        return bool(storage.file_flags(index) & getattr(storage, "flag_pad_file", 1))


def _error_text(status):
    code = getattr(status, "errc", None)
    if code is not None:
        try:
            return code.message() if code.value() else None
        except Exception:
            return None
    message = getattr(status, "error", "")
    return message if isinstance(message, str) and message else None


async def _pause(task, seconds):
    try:
        await asyncio.wait_for(task.cancel.wait(), seconds)
    except asyncio.TimeoutError:
        return
    raise Failure("cancelled")


def _add(lt, session, magnet, path, save_path):
    try:
        if magnet:
            params = lt.parse_magnet_uri(magnet)
        else:
            params = lt.add_torrent_params()
            params.ti = lt.torrent_info(path)
            # Nothing is downloaded before the user has chosen the files.
            params.file_priorities = [0] * params.ti.num_files()
        params.save_path = save_path
        return session.add_torrent(params)
    except Exception as e:
        log.info("rejected torrent: %s", e)
        raise Failure("torrent_invalid")


async def _torrent(task, magnet, data):
    lt = _lt()
    workdir = _workdir("torrent_")
    save_path = os.path.join(workdir, "content")
    os.makedirs(save_path)
    meta = None
    if data:
        meta = os.path.join(workdir, "meta.torrent")
        with open(meta, "wb") as f:
            f.write(data)
    session = _get_session()
    handle = _add(lt, session, magnet, meta, save_path)
    removed = False
    try:
        await _torrent_run(lt, task, handle)
        info = handle.torrent_file()
        # Let libtorrent write everything out and close the files before they are moved.
        await _remove(session, handle)
        removed = True
        _torrent_finish(task, info, save_path)
    finally:
        if not removed:
            await _remove(session, handle)
        shutil.rmtree(workdir, ignore_errors=True)


async def _remove(session, handle):
    try:
        session.remove_torrent(handle)
    except Exception:
        return
    for _ in range(50):
        if not handle.is_valid():
            break
        await asyncio.sleep(0.1)
    await asyncio.sleep(0.2)


async def _torrent_run(lt, task, handle):
    deadline = time.monotonic() + METADATA_TIMEOUT
    while not handle.status().has_metadata:
        if time.monotonic() > deadline:
            raise Failure("torrent_metadata_timeout")
        status = handle.status()
        task.update(peers=status.num_peers, seeds=status.num_seeds)
        await _pause(task, 1)

    info = handle.torrent_file()
    storage = info.files()
    count = info.num_files()
    handle.prioritize_files([0] * count)
    task.title = info.name() or task.title

    real = [i for i in range(count) if not _is_pad(storage, i)]
    choices = [{"index": i, "path": storage.file_path(i).replace(os.sep, "/"), "size": storage.file_size(i)}
               for i in real]
    if len(real) > 1:
        task.selected = asyncio.get_running_loop().create_future()
        task.update(state="select", choices=choices, total=info.total_size())
        try:
            chosen = await _cancellable(task, task.selected)
        except asyncio.CancelledError:
            raise Failure("cancelled")
        allowed = set(real)
        chosen = sorted({i for i in chosen if isinstance(i, int) and i in allowed})
        if not chosen:
            raise Failure("cancelled")
    else:
        chosen = real
    task.chosen = chosen
    wanted = sum(storage.file_size(i) for i in chosen)
    task.update(state="queued", choices=None, total=wanted, downloaded=0)
    _check_size(wanted)

    await _acquire(task)
    try:
        _check_size(wanted)
        wanted_priorities = [4 if i in chosen else 0 for i in range(count)]
        handle.prioritize_files(wanted_priorities)
        task.update(state="running")
        # The new priorities are applied asynchronously; until then the torrent
        # still looks "finished" because nothing was wanted.
        for _ in range(100):
            current = getattr(handle, "get_file_priorities", None) or handle.file_priorities
            if list(current()) == wanted_priorities:
                break
            await _pause(task, 0.1)
        while True:
            status = handle.status()
            if (status.is_seeding or status.is_finished) and 0 < status.total_wanted <= status.total_wanted_done:
                break
            failure = _error_text(status)
            if failure:
                raise Failure("error_generic", clip(failure, 200))
            rate = status.download_rate
            left = status.total_wanted - status.total_wanted_done
            task.update(downloaded=status.total_wanted_done, total=status.total_wanted or wanted,
                        speed=rate, eta=int(left / rate) if rate > 0 else None,
                        peers=status.num_peers, seeds=status.num_seeds)
            await _pause(task, 1)
        task.update(state="processing", downloaded=wanted, speed=0, eta=None)
    finally:
        _slots.release()


def _torrent_finish(task, info, save_path):
    storage = info.files()
    chosen = set(task.chosen)
    for i in range(info.num_files()):
        if i not in chosen:
            remove(os.path.join(save_path, storage.file_path(i)))
    # Part files and folders left empty by the files that were not wanted.
    for root, dirs, names in os.walk(save_path, topdown=False):
        for name in names:
            if name.startswith("."):
                remove(os.path.join(root, name))
        if root != save_path and not os.listdir(root):
            os.rmdir(root)
    entries = [name for name in os.listdir(save_path) if not name.startswith(".")]
    if not entries or not list_files(save_path):
        raise Failure("error_generic", "empty torrent")
    placed = [files.place(os.path.join(save_path, name)) for name in sorted(entries)]
    task.update(result=files.relative(placed[0]))


def select(task_id, indexes):
    task = _tasks.get(task_id)
    if task is None or task.state != "select" or task.selected is None or task.selected.done():
        return False
    task.selected.set_result(list(indexes))
    return True
