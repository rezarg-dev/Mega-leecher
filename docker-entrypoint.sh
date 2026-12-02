#!/bin/sh
# Runs every time a container starts: brings yt-dlp up to date, then starts the bot or the web panel.
# YouTube changes something every few weeks and yt-dlp follows within days, so a
# plain restart is enough to pick up the fix. Set YTDLP_AUTO_UPDATE=0 to turn it off.

PY=/opt/venv/bin/python

ytdlp_version() {
    "$PY" -c 'import yt_dlp.version as v; print(v.__version__)' 2>/dev/null
}

if [ "${YTDLP_AUTO_UPDATE:-1}" != "0" ]; then
    before=$(ytdlp_version)
    echo "Checking for a newer yt-dlp (installed: ${before:-none})..."
    if timeout 120 "$PY" -m pip install --quiet --disable-pip-version-check --no-cache-dir \
            --upgrade "yt-dlp[default]"; then
        after=$(ytdlp_version)
        if [ -z "$after" ] || ! "$PY" -c 'import yt_dlp, yt_dlp_ejs' 2>/dev/null; then
            # The new release does not even import: go back to the one that worked.
            echo "New yt-dlp does not load, going back to $before"
            [ -n "$before" ] && "$PY" -m pip install --quiet --disable-pip-version-check \
                --no-cache-dir "yt-dlp[default]==$before"
        elif [ "$after" != "$before" ]; then
            echo "yt-dlp updated: $before -> $after"
        else
            echo "yt-dlp is up to date ($after)"
        fi
    else
        echo "Could not reach PyPI, starting with yt-dlp $before"
    fi
fi

exec "$@"
