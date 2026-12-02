"""The download folder: listing, deleting and serving what the panel has downloaded."""

import asyncio
import os
import queue
import shutil
import threading
import zipfile

from .. import config
from ..utils import natural_key, remove, tree_size, unique_path

ROOT = config.WEB_DOWNLOAD_DIR
# Unfinished downloads; hidden from the listing and emptied on every start.
INCOMPLETE = os.path.join(ROOT, ".incomplete")

KINDS = {
    "video": (".mp4", ".mkv", ".webm", ".avi", ".mov", ".m4v", ".flv", ".wmv", ".ts"),
    "audio": (".mp3", ".m4a", ".flac", ".wav", ".ogg", ".opus", ".aac"),
    "image": (".jpg", ".jpeg", ".png", ".gif", ".webp", ".bmp", ".svg"),
    "archive": (".zip", ".rar", ".7z", ".tar", ".gz", ".xz", ".bz2", ".iso"),
    "document": (".pdf", ".txt", ".epub", ".doc", ".docx", ".srt", ".nfo"),
}
# Shown in the browser instead of downloaded when the user presses "play" / "open".
INLINE = (".mp4", ".webm", ".m4v", ".mp3", ".m4a", ".ogg", ".opus", ".wav", ".flac",
          ".jpg", ".jpeg", ".png", ".gif", ".webp", ".pdf", ".txt")


def prepare():
    os.makedirs(ROOT, exist_ok=True)
    shutil.rmtree(INCOMPLETE, ignore_errors=True)
    os.makedirs(INCOMPLETE, exist_ok=True)


def kind(name):
    ext = os.path.splitext(name)[1].lower()
    for label, extensions in KINDS.items():
        if ext in extensions:
            return label
    return "other"


def resolve(relative):
    """Turn a path from the browser into a real path inside ROOT, or None."""
    relative = str(relative or "").replace("\\", "/").strip("/")
    parts = [p for p in relative.split("/") if p not in ("", ".")]
    if any(p == ".." or p.startswith(".") for p in parts):
        return None
    path = os.path.join(ROOT, *parts)
    real, root = os.path.realpath(path), os.path.realpath(ROOT)
    if real != root and not real.startswith(root + os.sep):
        return None
    return path if os.path.lexists(path) else None


def relative(path):
    return os.path.relpath(path, ROOT).replace(os.sep, "/")


def listing(rel):
    directory = resolve(rel)
    if directory is None or not os.path.isdir(directory):
        return None
    entries = []
    for name in sorted(os.listdir(directory), key=natural_key):
        if name.startswith("."):
            continue
        path = os.path.join(directory, name)
        try:
            stat = os.stat(path)
        except OSError:
            continue
        is_dir = os.path.isdir(path)
        entries.append({
            "name": name,
            "path": relative(path),
            "dir": is_dir,
            "size": tree_size(path) if is_dir else stat.st_size,
            "mtime": stat.st_mtime,
            "kind": "folder" if is_dir else kind(name),
            "inline": not is_dir and name.lower().endswith(INLINE),
        })
    entries.sort(key=lambda e: (not e["dir"], -e["mtime"]))
    return entries


def delete(rel):
    path = resolve(rel)
    if path is None or os.path.realpath(path) == os.path.realpath(ROOT):
        return False
    remove(path)
    return True


def delete_all():
    for name in os.listdir(ROOT):
        if not name.startswith("."):
            remove(os.path.join(ROOT, name))


def usage():
    used = 0
    for name in os.listdir(ROOT):
        if not name.startswith("."):
            try:
                used += tree_size(os.path.join(ROOT, name))
            except OSError:
                pass
    disk = shutil.disk_usage(ROOT)
    return {"used": used, "free": disk.free, "total": disk.total}


def free_space():
    return shutil.disk_usage(ROOT).free


def place(source, name=None):
    """Move a finished download out of INCOMPLETE into ROOT under a free name; return the new path."""
    target = unique_path(ROOT, name or os.path.basename(source))
    os.replace(source, target)
    return target


# ── Folders as ZIP ───────────────────────────────────────────

class _Pipe:
    """A file-like object whose writes are handed to the event loop in chunks."""

    def __init__(self, chunks):
        self.chunks = chunks
        self.buffer = bytearray()

    def write(self, data):
        self.buffer += data
        if len(self.buffer) >= 1024 * 1024:
            self.flush()
        return len(data)

    def flush(self):
        if self.buffer:
            self.chunks.put(bytes(self.buffer))
            self.buffer.clear()


def _zip_worker(directory, chunks, stop):
    try:
        pipe = _Pipe(chunks)
        with zipfile.ZipFile(pipe, "w", zipfile.ZIP_STORED, allowZip64=True) as archive:
            for root, dirs, names in os.walk(directory):
                dirs.sort(key=natural_key)
                for name in sorted(names, key=natural_key):
                    if stop.is_set():
                        return
                    path = os.path.join(root, name)
                    archive.write(path, os.path.relpath(path, os.path.dirname(directory)))
        pipe.flush()
    finally:
        chunks.put(None)


async def zip_stream(directory):
    """Yield a ZIP of `directory` piece by piece, without writing it to disk."""
    chunks = queue.Queue(maxsize=8)
    stop = threading.Event()
    worker = threading.Thread(target=_zip_worker, args=(directory, chunks, stop), daemon=True)
    worker.start()
    try:
        while True:
            chunk = await asyncio.to_thread(chunks.get)
            if chunk is None:
                break
            yield chunk
    finally:
        stop.set()
        # Unblock the worker if it is waiting for room in the queue.
        while worker.is_alive():
            try:
                chunks.get_nowait()
            except queue.Empty:
                await asyncio.sleep(0.05)
