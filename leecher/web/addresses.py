"""Working out the addresses at which the panel can be opened."""

import ipaddress
import logging
import os
import socket
import time
import urllib.request

from .. import config

log = logging.getLogger(__name__)

PUBLIC_IP_SERVICES = ("https://api.ipify.org", "https://ipv4.icanhazip.com")
PUBLIC_IP_TTL = 3600

_public = {"ip": None, "checked": 0.0}


def in_docker():
    return os.path.exists("/.dockerenv") or os.environ.get("MEGA_LEECHER_DATA") == "/data"


def _primary_ip():
    """The address this machine uses to reach the internet (no packet is actually sent)."""
    try:
        with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as s:
            s.connect(("192.0.2.1", 80))
            return s.getsockname()[0]
    except OSError:
        return None


def _all_ips():
    found = []
    try:
        for entry in socket.getaddrinfo(socket.gethostname(), None, socket.AF_INET):
            found.append(entry[4][0])
    except OSError:
        pass
    primary = _primary_ip()
    if primary:
        found.insert(0, primary)
    unique = []
    for ip in found:
        if ip not in unique and not ip.startswith("127."):
            unique.append(ip)
    return unique


def is_public(ip):
    try:
        return ipaddress.ip_address(ip).is_global
    except ValueError:
        return False


def public_ip(refresh=False):
    """This network's address on the internet, looked up from outside (cached for an hour)."""
    if not config.WEB_PUBLIC_IP_LOOKUP:
        return None
    if not refresh and time.monotonic() - _public["checked"] < PUBLIC_IP_TTL and _public["checked"]:
        return _public["ip"]
    ip = None
    for service in PUBLIC_IP_SERVICES:
        try:
            with urllib.request.urlopen(service, timeout=5) as response:
                text = response.read(64).decode().strip()
            if is_public(text):
                ip = text
                break
        except Exception:
            continue
    _public.update(ip=ip, checked=time.monotonic())
    return ip


def _url(host):
    return f"http://{host}:{config.WEB_PORT}"


def addresses(lookup=True):
    """A list of {"kind", "url"}: where the panel can be reached from.

    kind is one of: custom, public, lan, local, internet (the network's public
    address, which only works when the port is forwarded to this machine).
    """
    result = []
    if config.WEB_URL:
        result.append({"kind": "custom", "url": config.WEB_URL})

    docker = in_docker()
    local_ips = [] if docker else _all_ips()
    publics = [ip for ip in local_ips if is_public(ip)]
    lans = [ip for ip in local_ips if not is_public(ip)]
    for ip in publics:
        result.append({"kind": "public", "url": _url(ip)})
    for ip in lans:
        result.append({"kind": "lan", "url": _url(ip)})
    result.append({"kind": "local", "url": _url("localhost")})

    if not publics and lookup:
        ip = public_ip()
        if ip:
            result.append({"kind": "internet", "url": _url(ip)})
    return result


LABELS = {
    "custom": "Configured address (WEB_URL)",
    "public": "From anywhere",
    "lan": "From other devices on this network",
    "local": "On this computer",
    "internet": "From the internet, only if port {port} is forwarded to this machine",
}


def best_url():
    """The single most useful address, found without asking the internet."""
    found = addresses(lookup=False)
    for kind in ("custom", "public", "lan"):
        for entry in found:
            if entry["kind"] == kind:
                return entry["url"]
    return found[-1]["url"]


def banner(title="Mega Leecher web panel"):
    """The block of text listing every address, printed at startup and by `web.py address`."""
    lines = ["", "=" * 64, f"  {title}", ""]
    for entry in addresses():
        label = LABELS[entry["kind"]].format(port=config.WEB_PORT)
        lines.append(f"  {label}:")
        lines.append(f"      {entry['url']}")
    if in_docker() and not config.WEB_URL:
        lines += ["",
                  "  Running in Docker: to open the panel from your phone or another",
                  "  computer, use this computer's own network address (for example",
                  f"  http://192.168.1.20:{config.WEB_PORT}). Set WEB_URL in .env to show it here."]
    lines += ["=" * 64, ""]
    return "\n".join(lines)
