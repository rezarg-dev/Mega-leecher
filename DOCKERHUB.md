# Mega Leecher

**Download from YouTube and torrents in your browser — and, if you like, a full Telegram download bot.**

Mega Leecher runs on your own computer or server and comes with two parts that can run on their own
or side by side:

- **🌐 Web panel** (on by default) — a website on port `9097`: paste a YouTube link or a magnet,
  drop a `.torrent` file, pick a quality, and save the finished file from your browser.
  No Telegram account needed.
- **🤖 Telegram bot** (optional) — send it links, torrents, YouTube videos or any Telegram file and get
  the result back in Telegram: as is, packed into a RAR (7z on ARM) with a password, split into parts, or
  uploaded to your own GitHub or Google Drive storage. Subscriptions are managed from inside Telegram.

Both speak **Persian and English**.

![The Mega Leecher web panel](https://raw.githubusercontent.com/rezarg-dev/Mega-leecher/main/docs/web-panel.jpg)

Source code, issues and full documentation: **https://github.com/rezarg-dev/Mega-leecher**

---

## What it can do

| | |
|---|---|
| 🌐 **Web panel** | YouTube 360p – 4K or MP3 with sizes shown up front, magnet links and `.torrent` files with file selection, live progress, cancel, a file manager (download, play in the browser, folders as ZIP, delete), size limit, dark & light theme, works on phones |
| ⬇️ **Bot downloads** | Direct HTTP/HTTPS links, torrents, YouTube (360p – 4K, MP3), Instagram posts and reels, Telegram files |
| 📦 **Bot processing** | Send unchanged, pack into one RAR, split into RAR parts from 19 to 900 MB, combine several files, password-protect archives (7z instead of RAR on ARM, see below) |
| ☁️ **Bot sharing** | Upload to the user's own GitHub (up to 15 GB free) or Google Drive and get direct links |
| 🔐 **Control** | Panel: its own login. Bot: subscriptions with expiry dates, a YouTube tier, daily quotas, an admin panel in Telegram |

---

## Before you start

You need a 64-bit machine — **x86 (amd64) or ARM (arm64)** — with **Docker**:

- **Windows or macOS**: install [Docker Desktop](https://www.docker.com/products/docker-desktop/) and start it
- **Linux** (Ubuntu, Debian, …): `curl -fsSL https://get.docker.com | sh`

The image is published for both architectures and Docker picks the right one by itself, so it runs
natively on Intel/AMD computers, Macs with Apple Silicon, a Raspberry Pi 4/5 with a 64-bit OS and ARM
servers. Have at least 1 GB of RAM and enough free disk space for what you want to download.

**ARM and RAR:** RAR for Linux exists only for x86-64, so on ARM the bot's archive buttons make **7z**
archives instead (same options: password, parts of any size). The web panel works identically on both.

---

## Web panel in 3 steps

### 1. Create a folder with `docker-compose.yml`

Make a folder, for example `mega-leecher`, and save this text in it as `docker-compose.yml`:

```yaml
services:
  pot-provider:
    image: brainicism/bgutil-ytdlp-pot-provider:2.0.2
    restart: unless-stopped
    init: true
    ports:
      - "${WEB_PORT:-9097}:${WEB_PORT:-9097}"

  web:
    image: rezargdev/mega-leecher:latest
    command: ["/opt/venv/bin/python", "web.py"]
    restart: unless-stopped
    init: true
    depends_on:
      - pot-provider
    network_mode: "service:pot-provider"
    env_file:
      - path: .env
        required: false
    environment:
      WEB_DOWNLOAD_DIR: /downloads
    volumes:
      - ./data:/data
      - ./downloads:/downloads

  bot:
    profiles: ["bot"]
    image: rezargdev/mega-leecher:latest
    restart: unless-stopped
    init: true
    depends_on:
      - pot-provider
    network_mode: "service:pot-provider"
    env_file: .env
    volumes:
      - ./data:/data
```

`pot-provider` is a small helper that YouTube requires before it shows all qualities. Keep it at `2.0.2`.

### 2. Start it

Open a terminal in that folder and run:

```bash
docker compose up -d
docker compose logs -f web
```

The log lists the panel's addresses. Press `Ctrl+C` to leave the log — the panel keeps running and
starts again by itself after a reboot.

### 3. Open the panel

Go to **http://localhost:9097** and choose a username and password. From then on only these let you in.

To open the panel from your phone or another computer on the same network, use this computer's
address instead of `localhost`, for example `http://192.168.1.20:9097`. Find it with `ipconfig`
(Windows), `ipconfig getifaddr en0` (macOS) or `hostname -I` (Linux). Docker cannot detect it for you;
put it into a file named `.env` next to `docker-compose.yml` as `WEB_URL=http://192.168.1.20:9097`
and the panel shows it in **Settings → Panel address**.

Downloaded files appear in the `downloads` folder next to `docker-compose.yml` and in the panel's
**Files** page. They stay until you delete them.

---

## Adding the Telegram bot

### Collect four values from Telegram

| Value | Where to get it |
|---|---|
| `API_ID` and `API_HASH` | Log in at [my.telegram.org](https://my.telegram.org/apps) → **API development tools** → create an app (any name) → copy both values |
| `BOT_TOKEN` | Open [@BotFather](https://t.me/BotFather) → send `/newbot` → choose a name and a username ending in `bot` → copy the token |
| `ADMIN_ID` | Your own numeric Telegram ID: send any message to [@userinfobot](https://t.me/userinfobot) and copy the `Id` it shows |

Keep the bot token secret: anyone who has it controls your bot.

### Create `.env`

Save this as `.env` next to `docker-compose.yml`, with your own values — no spaces around `=` and no quotes:

```
COMPOSE_PROFILES=bot

API_ID=12345678
API_HASH=0123456789abcdef0123456789abcdef
BOT_TOKEN=7123456789:AAH-your-bot-token
ADMIN_ID=987654321
PURCHASE_USERNAME=@your_username

# Optional: Google Drive uploads (see "Google Drive" below)
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
```

`COMPOSE_PROFILES=bot` is what starts the bot. `PURCHASE_USERNAME` is the Telegram username shown
to people who want a subscription. To run **only** the bot, add `WEB_ENABLED=0`.

Then:

```bash
docker compose up -d
docker compose logs -f bot
```

After a few seconds the log shows `running as @your_bot`.

### First steps in Telegram

1. **Open your bot**, send `/start` and choose a language. As the admin you see extra buttons.
2. **Give people access.** Users send `/start`, tap **🛒 Buy / Renew Subscription** and send you the
   numeric ID the bot shows them. Then use **➕ Add User** (normal access) or **➕ Add YouTube User**
   (including YouTube). **➖ Remove User** and **📋 User List** manage existing users.
3. **Try it**: send a direct link, a YouTube link or forward any file, and pick what to do with it.

> Upgrading a bot that ran with an older version of this guide? The bot is no longer started by
> default: add `COMPOSE_PROFILES=bot` to `.env`, replace `docker-compose.yml` with the one above and run
> `docker compose pull && docker compose up -d`.

---

## YouTube cookies (recommended)

YouTube blocks many downloads from servers unless they carry the cookies of a signed-in account.

1. Install the **Get cookies.txt LOCALLY** extension in Firefox
2. Open a **private window** and sign in to a Google account there
3. In that window open `https://www.youtube.com/robots.txt`
4. Export the cookies with the extension in **Netscape** format
5. **Close the private window** and never use that session again (otherwise YouTube rotates the cookies and they stop working within hours)
6. Upload the file in the web panel (**Settings → YouTube cookies**) or in the bot (**🍪 YouTube Cookies → 📤 Upload New Cookies**)

The panel and the bot share the file. Both warn you when YouTube stops accepting it, so you know
when to export new cookies. No restart is needed.

---

## Everyday commands

Run these in the folder with `docker-compose.yml`:

| Task | Command |
|---|---|
| Show the panel's log | `docker compose logs -f web` |
| Show the bot's log | `docker compose logs -f bot` |
| Show the panel's addresses | `docker compose exec web /opt/venv/bin/python web.py address` |
| Forgotten panel password | `docker compose exec web /opt/venv/bin/python web.py reset-password` |
| Restart (also updates yt-dlp) | `docker compose restart` |
| Stop / start | `docker compose stop` / `docker compose start` |
| Apply changes made to `.env` | `docker compose up -d` |
| Update to the newest version | `docker compose pull && docker compose up -d` |

---

## Keeping YouTube working

YouTube changes something every few weeks, and the downloader (yt-dlp) usually publishes a fix
within days. This image **updates yt-dlp automatically every time a container starts**, so when
YouTube downloads suddenly fail:

1. Run `docker compose restart`
2. If that does not help, upload fresh cookies
3. If it still fails, update the image: `docker compose pull && docker compose up -d`

To turn the automatic update off, add `YTDLP_AUTO_UPDATE=0` to `.env`.

---

## Image tags

| Tag | What it is |
|---|---|
| `latest` | Built from every change to the main branch — the newest version |
| `3.1.0`, `3.1`, ... | Released versions. Use one in `docker-compose.yml` if you want to update only when you decide to |
| `sha-xxxxxxx` | The exact commit an image was built from |

To stay on a release, change both `image:` lines, for example `image: rezargdev/mega-leecher:3.1`.

---

## Settings reference (`.env`)

| Setting | Needed by | Description |
|---|---|---|
| `WEB_PORT` | panel | Port of the web panel (default `9097`) |
| `WEB_URL` | panel | The panel's address to show, e.g. `http://192.168.1.20:9097` |
| `WEB_MAX_JOBS` | panel | Downloads running at once (default `2`) |
| `WEB_ENABLED` | panel | `0` turns the web panel off |
| `COMPOSE_PROFILES` | bot | `bot` starts the Telegram bot |
| `API_ID`, `API_HASH` | bot | From my.telegram.org |
| `BOT_TOKEN` | bot | From @BotFather |
| `ADMIN_ID` | bot | Numeric Telegram ID of the admin |
| `PURCHASE_USERNAME` | bot | Username shown to people who want a subscription |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | bot | Enable Google Drive uploads (optional) |
| `MAX_CONCURRENT_JOBS` | bot | Jobs of regular users running at once (default `4`; use `2` on a 1 GB server) |
| `YTDLP_AUTO_UPDATE` | both | `0` turns off the yt-dlp update at startup (default on) |

Run `docker compose up -d` after every change to `.env`. The size limit, torrent on/off and the
panel's language are set inside the panel (**Settings**).

---

## Google Drive (bot, optional)

1. Go to [console.cloud.google.com](https://console.cloud.google.com) and create a project
2. Enable the **Google Drive API**
3. **APIs & Services → Credentials → Create Credentials → OAuth client ID**, type **Web application**
4. Add `http://localhost` as an authorized redirect URI
5. Put the client ID and secret into `.env` and run `docker compose up -d`

Users then connect their own Google account from **📂 Connect Google Drive** in the bot.
GitHub storage needs no setup: users connect with their own token from **☁️ Connect GitHub**.

---

## Security notes

- The panel speaks plain HTTP: fine at home. On a server reachable from the internet, choose a
  strong password, or put the panel behind your own HTTPS reverse proxy.
- Failed logins lock the address out for a while; passwords are stored as scrypt hashes.
- Torrents show your IP address to other peers. Do not download copyrighted material.

---

## Backup and moving to another machine

```bash
docker compose stop
tar -czf mega-leecher-backup.tar.gz docker-compose.yml .env data
```

Add `downloads` to the command to keep the downloaded files too. On the new machine: unpack,
`cd` into the folder, `docker compose up -d`. Never run the same bot token on two machines at the same time.

---

## Troubleshooting

| Problem | What to do |
|---|---|
| The panel does not open | `docker compose ps` should list `web` and `pot-provider` as running. Check `docker compose logs --tail 50 web`. Another program may be using port 9097: set `WEB_PORT=9098` in `.env` and run `docker compose up -d` |
| The panel opens on the computer but not on the phone | Use the computer's network address, not `localhost`, and allow port 9097 in the computer's firewall |
| `env_file` / `required` error when starting | Your Docker Compose is too old; update Docker Desktop or Docker (Compose 2.24 or newer) |
| The bot does not answer | Check that `.env` contains `COMPOSE_PROFILES=bot`, then `docker compose logs --tail 50 bot`. A missing setting is reported there by name |
| `Requested format is not available`, `Sign in to confirm you're not a bot` | Restart, then upload fresh cookies (see *Keeping YouTube working*) |
| YouTube shows no 4K or no sizes | `docker compose ps` should list `pot-provider` as running |
| `no matching manifest for linux/arm64` or `HTTP 404` on a Mac | You are using an image from before version 3.1: run `docker compose pull`. An old `docker-compose.yml` with `platform: linux/amd64` still works, but slower — remove those lines |
| `exec format error` | A 32-bit ARM system; use a 64-bit OS (e.g. Raspberry Pi OS 64-bit) |
| Running out of disk space | Delete finished downloads in the panel's **Files** page. In the bot, the admin can tap **🧹 Clean Bot** |

Still stuck? Open an issue on [GitHub](https://github.com/rezarg-dev/Mega-leecher/issues) and include
the last lines of the log — remove your bot token from them first.

---

**License:** MIT · **Source:** [github.com/rezarg-dev/Mega-leecher](https://github.com/rezarg-dev/Mega-leecher)
