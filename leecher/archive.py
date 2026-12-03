"""RAR, 7z and ZIP packaging through the command-line tools.

RAR for Linux exists only for x86-64. On other processors (ARM: Apple Silicon,
Raspberry Pi, ARM servers) the archives are made with 7-Zip instead.
"""

import logging
import os
import shutil

from . import config
from .errors import UserError
from .utils import last_line, natural_key, run, tree_size

log = logging.getLogger(__name__)

ARCHIVE_STEM = "Mega-Leecher"
SEVEN_ZIP_TOOLS = ("7z", "7zz", "7za")

# Largest volume that still fits in a Telegram message once the recovery record is added.
SAFE_VOLUME_MB = 1900


def needs_volumes(inputs):
    """Would a single archive of these inputs be too big to send?"""
    total = sum(tree_size(path) for path in inputs)
    return total * 1.06 + config.MB > config.TG_UPLOAD_LIMIT


def _seven_zip():
    for tool in SEVEN_ZIP_TOOLS:
        path = shutil.which(tool)
        if path:
            return path
    return None


def uses_7z():
    """True when archives are made with 7-Zip because RAR is not installed."""
    return shutil.which("rar") is None and _seven_zip() is not None


async def pack(inputs, out_dir, volume_mb=None, password=None, cancel=None):
    """Pack `inputs` (files or folders) and return the archive parts in order."""
    if shutil.which("rar"):
        return await _rar(inputs, out_dir, volume_mb, password, cancel)
    seven_zip = _seven_zip()
    if seven_zip:
        return await _7z(seven_zip, inputs, out_dir, volume_mb, password, cancel)
    log.error("neither rar nor 7-Zip is installed")
    raise UserError("rar_failed")


async def _rar(inputs, out_dir, volume_mb, password, cancel):
    archive = os.path.join(out_dir, ARCHIVE_STEM + ".rar")
    # Stored, not compressed: the payload is almost always media already.
    cmd = ["rar", "a", "-ep1", "-m0", "-rr5p", "-idq", "-y"]
    if volume_mb:
        cmd.append(f"-v{volume_mb}m")
    if password:
        cmd.append(f"-hp{password}")
    cmd += ["--", archive, *inputs]

    code, out, err = await run(cmd, cancel=cancel)
    parts = sorted(os.listdir(out_dir), key=natural_key)
    if code not in (0, 1) or not parts:
        log.error("rar exited with %s: %s", code, last_line(err) or last_line(out))
        raise UserError("rar_failed")
    return [os.path.join(out_dir, name) for name in parts]


async def _7z(tool, inputs, out_dir, volume_mb, password, cancel):
    archive = os.path.join(out_dir, ARCHIVE_STEM + ".7z")
    # Stored like the RAR archives; each input keeps only its own name inside the archive.
    cmd = [tool, "a", "-t7z", "-mx=0", "-y", "-bd", "-bso0", "-bsp0"]
    if volume_mb:
        cmd.append(f"-v{volume_mb}m")
    if password:
        # -mhe also hides the file names, like RAR's -hp.
        cmd += [f"-p{password}", "-mhe=on"]
    cmd += ["--", archive, *inputs]

    code, out, err = await run(cmd, cancel=cancel)
    parts = sorted(os.listdir(out_dir), key=natural_key)
    # Exit code 1 means some input was skipped: an incomplete archive is a failure here.
    if code != 0 or not parts:
        log.error("7z exited with %s: %s", code, last_line(err) or last_line(out))
        raise UserError("seven_zip_failed")
    return [os.path.join(out_dir, name) for name in parts]


async def zip_folder(folder, destination, cancel=None):
    code, out, err = await run(["zip", "-r", "-q", "-0", destination, "."], cwd=folder, cancel=cancel)
    if code != 0 or not os.path.isfile(destination):
        log.error("zip exited with %s: %s", code, last_line(err) or last_line(out))
        raise UserError("error_generic", e="zip failed")
    return destination
