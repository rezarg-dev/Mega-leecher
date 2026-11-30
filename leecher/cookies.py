"""The YouTube cookie file: checking an upload, storing it and noticing when it stops working."""

import logging
import os
import tempfile
import time
from dataclasses import dataclass

from . import config
from .errors import UserError

log = logging.getLogger(__name__)

MAX_SIZE = config.MB
ALERT_INTERVAL = 6 * 3600

# What yt-dlp prints when YouTube no longer accepts the cookies, or wants some.
EXPIRED_SIGNS = (
    "cookies are no longer valid",
    "sign in to confirm",
)

# yt-dlp itself treats LOGIN_INFO plus one of these as "logged in".
_SID_COOKIES = {"SAPISID", "__Secure-1PAPISID", "__Secure-3PAPISID"}

_last_alert = 0.0


@dataclass
class CookieInfo:
    youtube: int            # cookies for youtube.com
    logged_in: bool         # the file carries a signed-in session
    updated: float = 0.0    # when the file was saved


def inspect(data):
    """Check that `data` is a Netscape cookie file with YouTube cookies in it."""
    if len(data) > MAX_SIZE:
        raise UserError("cookies_too_large")
    text = data.decode("utf-8", "replace")
    if text.lstrip()[:1] in ("[", "{"):
        raise UserError("cookies_invalid")      # a JSON export, which yt-dlp cannot read

    names = set()
    youtube = 0
    for line in text.splitlines():
        if line.startswith("#HttpOnly_"):
            line = line[len("#HttpOnly_"):]
        if not line.strip() or line.startswith("#"):
            continue
        fields = line.rstrip("\r\n").split("\t")
        if len(fields) != 7:
            raise UserError("cookies_invalid")
        domain, name = fields[0].lower(), fields[5]
        if domain.lstrip(".").endswith("youtube.com"):
            youtube += 1
            names.add(name)
    if not youtube:
        raise UserError("cookies_invalid")
    return CookieInfo(youtube, "LOGIN_INFO" in names and bool(names & _SID_COOKIES))


def save(data):
    """Validate and store a new cookie file in place of the old one."""
    info = inspect(data)
    fd, tmp = tempfile.mkstemp(dir=config.DATA_DIR, prefix=".cookies-", suffix=".txt")
    try:
        with os.fdopen(fd, "wb") as f:
            f.write(data)
        os.chmod(tmp, 0o600)
        os.replace(tmp, config.COOKIES_FILE)
    except BaseException:
        try:
            os.unlink(tmp)
        except OSError:
            pass
        raise
    _reset_alert()
    info.updated = time.time()
    return info


def status():
    """Information about the stored file, or None if there is none (or it is unreadable)."""
    try:
        with open(config.COOKIES_FILE, "rb") as f:
            info = inspect(f.read())
        info.updated = os.path.getmtime(config.COOKIES_FILE)
        return info
    except (OSError, UserError):
        return None


def exists():
    return os.path.isfile(config.COOKIES_FILE)


def remove():
    try:
        os.unlink(config.COOKIES_FILE)
    except FileNotFoundError:
        pass


def _reset_alert():
    global _last_alert
    _last_alert = 0.0


def looks_expired(stderr):
    text = stderr.lower()
    return any(sign in text for sign in EXPIRED_SIGNS)


async def check(stderr):
    """Warn the admin (at most every few hours) when yt-dlp says the cookies stopped working."""
    global _last_alert
    if not looks_expired(stderr) or time.time() - _last_alert < ALERT_INTERVAL:
        return
    _last_alert = time.time()
    # Imported here: the client needs the full configuration, this module does not.
    from .client import app
    from .db import t
    try:
        await app.send_message(config.ADMIN_ID, t(config.ADMIN_ID, "cookies_alert"))
    except Exception as e:
        log.warning("could not send the cookie alert: %s", e)
