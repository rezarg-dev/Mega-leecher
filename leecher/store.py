"""A dict kept in memory and persisted atomically to a JSON file."""

import json
import logging
import os
import tempfile
import time

log = logging.getLogger(__name__)


class JsonStore:
    """A dict persisted to a JSON file.

    The data is kept in memory. The file is read again only when something
    else (an editor, another script) has changed it behind our back.
    """

    def __init__(self, path):
        self.path = path
        self._data = {}
        self._mtime = None
        self._next_check = 0.0
        self._load()
        if self._mtime is None:
            self.save()

    def _stat(self):
        try:
            return os.stat(self.path).st_mtime_ns
        except OSError:
            return None

    def _load(self):
        try:
            with open(self.path, encoding="utf-8") as f:
                data = json.load(f)
            if not isinstance(data, dict):
                raise ValueError("top-level value is not an object")
        except FileNotFoundError:
            data = {}
        except (ValueError, OSError) as e:
            # Never overwrite a file we could not parse: move it aside first.
            backup = f"{self.path}.broken-{int(time.time())}"
            log.error("%s is unreadable (%s), moved to %s", self.path, e, backup)
            try:
                os.replace(self.path, backup)
            except OSError:
                pass
            data = {}
        self._data = data
        self._mtime = self._stat()

    @property
    def data(self):
        now = time.monotonic()
        if now >= self._next_check:
            self._next_check = now + 1.0
            mtime = self._stat()
            if mtime is not None and mtime != self._mtime:
                self._load()
        return self._data

    def save(self):
        fd, tmp = tempfile.mkstemp(dir=os.path.dirname(self.path), prefix=".tmp-", suffix=".json")
        try:
            with os.fdopen(fd, "w", encoding="utf-8") as f:
                json.dump(self._data, f)
            os.chmod(tmp, 0o600)
            os.replace(tmp, self.path)
        except BaseException:
            try:
                os.unlink(tmp)
            except OSError:
                pass
            raise
        self._mtime = self._stat()
