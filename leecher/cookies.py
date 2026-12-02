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

# Left next to the cookie file when YouTube stops accepting it, so that the bot
# and the web panel both know, whichever of them noticed.
EXPIRED_MARK = os.path.join(config.DATA_DIR, ".cookies-expired")

# Coroutine function called (at most every ALERT_INTERVAL) when the cookies stop working.
alert = None

_last_alert = 0.0


@dataclass
class CookieInfo:
    youtube: int            # cookies for youtube.com
    logged_in: bool         # the file carries a signed-in session
    updated: float = 0.0    # when the file was saved
    expired: bool = False   # YouTube has rejected the file since it was saved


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
    _clear_mark()
    info.updated = time.time()
    return info


def status():
    """Information about the stored file, or None if there is none (or it is unreadable)."""
    try:
        with open(config.COOKIES_FILE, "rb") as f:
            info = inspect(f.read())
        info.updated = os.path.getmtime(config.COOKIES_FILE)
        info.expired = os.path.getmtime(EXPIRED_MARK) >= info.updated if os.path.exists(EXPIRED_MARK) else False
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
    _clear_mark()


def _clear_mark():
    try:
        os.unlink(EXPIRED_MARK)
    except OSError:
        pass


def _set_mark():
    try:
        with open(EXPIRED_MARK, "w"):
            pass
    except OSError:
        pass


def _reset_alert():
    global _last_alert
    _last_alert = 0.0


def looks_expired(stderr):
    text = stderr.lower()
    return any(sign in text for sign in EXPIRED_SIGNS)


async def check(stderr):
    """Note when yt-dlp says the cookies stopped working, and raise the alert at most every few hours."""
    global _last_alert
    if not looks_expired(stderr):
        return
    if exists():
        _set_mark()
    if alert is None or time.time() - _last_alert < ALERT_INTERVAL:
        return
    _last_alert = time.time()
    try:
        await alert()
    except Exception as e:
        log.warning("could not send the cookie alert: %s", e)


async def telegram_alert():
    """The bot's alert: a message to the admin."""
    # Imported here: the client needs the full configuration, this module does not.
    from .client import app
    from .db import t
    await app.send_message(config.ADMIN_ID, t(config.ADMIN_ID, "cookies_alert"))
