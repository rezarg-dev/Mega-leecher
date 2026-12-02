"""The panel's single account: password hashing, sessions and login throttling."""

import hashlib
import hmac
import re
import secrets
import time

from .. import config
from ..store import JsonStore

SESSION_COOKIE = "ml_session"
SESSION_TTL = 30 * 86400
USERNAME_RE = re.compile(r"^[A-Za-z0-9._-]{3,32}$")
PASSWORD_MIN, PASSWORD_MAX = 8, 128

# scrypt parameters (about 16 MB of memory per check).
SCRYPT = {"n": 2 ** 14, "r": 8, "p": 1}

LOCK_AFTER = 5              # failed logins from one address before it is locked out
LOCK_BASE = 60              # seconds; doubles with every further failure
LOCK_MAX = 15 * 60

DEFAULT_SETTINGS = {"lang": "fa", "max_size_mb": 0, "torrent": True}

store = JsonStore(config.WEB_DB)
_failures = {}              # address -> [count, locked until]


def _data():
    return store.data


def settings():
    current = dict(DEFAULT_SETTINGS)
    saved = _data().get("settings")
    if isinstance(saved, dict):
        current.update({k: v for k, v in saved.items() if k in DEFAULT_SETTINGS})
    return current


def update_settings(changes):
    current = settings()
    current.update(changes)
    _data()["settings"] = current
    store.save()
    return current


# ── Account ──────────────────────────────────────────────────

def has_account():
    account = _data().get("account")
    return isinstance(account, dict) and bool(account.get("hash"))


def username():
    account = _data().get("account") or {}
    return account.get("username", "")


def _hash(password, salt, params):
    return hashlib.scrypt(password.encode("utf-8"), salt=salt, maxmem=64 * 1024 * 1024,
                          dklen=32, **params)


def check_credentials(name, password):
    """Validate the format of a new username and password; return an error key or None."""
    if not USERNAME_RE.match(name or ""):
        return "bad_username"
    if not isinstance(password, str) or not PASSWORD_MIN <= len(password) <= PASSWORD_MAX:
        return "bad_password"
    return None


def set_account(name, password):
    salt = secrets.token_bytes(16)
    _data()["account"] = {
        "username": name,
        "salt": salt.hex(),
        "hash": _hash(password, salt, SCRYPT).hex(),
        **SCRYPT,
        "created": time.time(),
    }
    _data()["sessions"] = {}
    store.save()


def verify(name, password):
    account = _data().get("account")
    if not isinstance(account, dict) or not isinstance(password, str) or len(password) > PASSWORD_MAX:
        return False
    try:
        params = {k: int(account[k]) for k in ("n", "r", "p")}
        expected = bytes.fromhex(account["hash"])
        digest = _hash(password, bytes.fromhex(account["salt"]), params)
    except (KeyError, ValueError, TypeError):
        return False
    same_name = hmac.compare_digest(str(name or "").encode(), str(account.get("username", "")).encode())
    return hmac.compare_digest(digest, expected) and same_name


def reset():
    """Forget the account: the next visitor is asked to create a new one."""
    data = _data()
    data.pop("account", None)
    data["sessions"] = {}
    store.save()


# ── Sessions ─────────────────────────────────────────────────

def _key(token):
    return hashlib.sha256(token.encode()).hexdigest()


def _sessions():
    data = _data()
    sessions = data.get("sessions")
    if not isinstance(sessions, dict):
        sessions = data["sessions"] = {}
    return sessions


def create_session():
    token = secrets.token_urlsafe(32)
    now = time.time()
    sessions = {k: v for k, v in _sessions().items()
                if isinstance(v, dict) and v.get("expires", 0) > now}
    sessions[_key(token)] = {"csrf": secrets.token_urlsafe(24), "expires": now + SESSION_TTL}
    _data()["sessions"] = sessions
    store.save()
    return token


def session(token):
    """The session for a cookie value, or None."""
    if not token or len(token) > 100 or not has_account():
        return None
    entry = _sessions().get(_key(token))
    if not isinstance(entry, dict) or entry.get("expires", 0) < time.time():
        return None
    return entry


def end_session(token):
    if token and _sessions().pop(_key(token), None) is not None:
        store.save()


def end_all_sessions(keep=None):
    sessions = _sessions()
    kept = {}
    if keep:
        entry = sessions.get(_key(keep))
        if entry:
            kept[_key(keep)] = entry
    _data()["sessions"] = kept
    store.save()


# ── Throttling ───────────────────────────────────────────────

def locked_for(address):
    """Seconds this address still has to wait before it may try again."""
    entry = _failures.get(address)
    if not entry:
        return 0
    return max(0, int(entry[1] - time.monotonic()))


def failed(address):
    entry = _failures.setdefault(address, [0, 0.0])
    entry[0] += 1
    if entry[0] >= LOCK_AFTER:
        wait = min(LOCK_MAX, LOCK_BASE * 2 ** (entry[0] - LOCK_AFTER))
        entry[1] = time.monotonic() + wait
    if len(_failures) > 10000:
        _failures.clear()


def succeeded(address):
    _failures.pop(address, None)
