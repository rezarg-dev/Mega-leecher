FROM ubuntu:24.04

LABEL org.opencontainers.image.source="https://github.com/rezarg-dev/Mega-leecher"

ENV DEBIAN_FRONTEND=noninteractive \
    PYTHONUNBUFFERED=1 \
    MEGA_LEECHER_DATA=/data

# RAR for Linux exists only for x86-64; on ARM the bot makes 7z archives instead.
RUN case "$(dpkg --print-architecture)" in \
        amd64) archiver=rar ;; \
        *)     archiver=7zip ;; \
    esac \
    && apt-get update && apt-get install -y --no-install-recommends \
        python3 python3-venv python3-libtorrent \
        ffmpeg git zip ca-certificates "$archiver" \
    && rm -rf /var/lib/apt/lists/*

COPY --from=denoland/deno:bin /deno /usr/local/bin/deno

WORKDIR /app

# gcc is only needed to compile tgcrypto; it is removed again in the same layer.
COPY requirements.txt .
RUN apt-get update \
    && apt-get install -y --no-install-recommends gcc libc6-dev python3-dev \
    && python3 -m venv /opt/venv --system-site-packages \
    && /opt/venv/bin/pip install --no-cache-dir -r requirements.txt \
    && apt-get purge -y --auto-remove gcc libc6-dev python3-dev \
    && rm -rf /var/lib/apt/lists/*

COPY --chmod=755 docker-entrypoint.sh /usr/local/bin/docker-entrypoint.sh
COPY bot.py web.py broadcast.py ./
COPY leecher ./leecher

VOLUME /data
# The web panel (docker-compose.yml starts it with: python web.py).
EXPOSE 9097
ENTRYPOINT ["/usr/local/bin/docker-entrypoint.sh"]
CMD ["/opt/venv/bin/python", "bot.py"]
