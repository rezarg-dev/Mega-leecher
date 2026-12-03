<div align="center">

```
███╗   ███╗███████╗ ██████╗  █████╗     ██╗     ███████╗███████╗ ██████╗██╗  ██╗███████╗██████╗
████╗ ████║██╔════╝██╔════╝ ██╔══██╗    ██║     ██╔════╝██╔════╝██╔════╝██║  ██║██╔════╝██╔══██╗
██╔████╔██║█████╗  ██║  ███╗███████║    ██║     █████╗  █████╗  ██║     ███████║█████╗  ██████╔╝
██║╚██╔╝██║██╔══╝  ██║   ██║██╔══██║    ██║     ██╔══╝  ██╔══╝  ██║     ██╔══██║██╔══╝  ██╔══██╗
██║ ╚═╝ ██║███████╗╚██████╔╝██║  ██║    ███████╗███████╗███████╗╚██████╗██║  ██║███████╗██║  ██║
╚═╝     ╚═╝╚══════╝ ╚═════╝ ╚═╝  ╚═╝    ╚══════╝╚══════╝╚══════╝ ╚═════╝╚═╝  ╚═╝╚══════╝╚═╝  ╚═╝
```

**A powerful Telegram bot for downloading, processing and managing files — now with a web panel for your browser**

[![Python](https://img.shields.io/badge/Python-3.10%2B-blue?style=flat-square&logo=python)](https://python.org)
[![Pyrogram](https://img.shields.io/badge/Pyrogram-2.x-blue?style=flat-square)](https://pyrogram.org)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)
[![Platform](https://img.shields.io/badge/Platform-Linux-orange?style=flat-square&logo=linux)](https://linux.org)
[![Docker Hub](https://img.shields.io/docker/v/rezargdev/mega-leecher?sort=semver&label=Docker%20Hub&style=flat-square&logo=docker)](https://hub.docker.com/r/rezargdev/mega-leecher)
[![Docker Pulls](https://img.shields.io/docker/pulls/rezargdev/mega-leecher?style=flat-square&logo=docker)](https://hub.docker.com/r/rezargdev/mega-leecher)
[![Docker image](https://img.shields.io/github/actions/workflow/status/rezarg-dev/Mega-leecher/docker-publish.yml?branch=main&label=image%20build&style=flat-square&logo=githubactions)](https://github.com/rezarg-dev/Mega-leecher/actions/workflows/docker-publish.yml)

</div>

<p align="center"><img src="docs/web-panel.jpg" alt="The Mega Leecher web panel" width="860"></p>

---

## Support the Project

If Mega Leecher has been useful to you, consider supporting its development:

| Network | Address |
|---------|---------|
| **USDT (BEP20)** | `0x8F540B43cC82d765bfe33c7B3da042B11708eCD1` |
| **USDT (TRC20)** | `TGHxjiBeBkdJ7v2Vc4gqE9FYp7Nj1sgDkJ` |
| **Litecoin (LTC)** | `ltc1q28g9qzpjs22x2uvds5tqp60w250fvjf2te234l` |

Every contribution, no matter the size, helps keep this project alive. ❤️

---

## ✨ Features

### 📦 File Processing
- **Split** files into RAR parts of any size between 19 MB and 900 MB
- **Compress** into RAR archives with optional password protection
- **Send raw** files without any modification (videos are sent streamable, with a thumbnail)
- **Multi-file archives** — combine several files, links and videos into one RAR
- On ARM machines (Apple Silicon, Raspberry Pi, ARM servers) the same features make **7z** archives
  instead, because RAR for Linux exists only for x86-64 — see [ARM](#-arm-apple-silicon-raspberry-pi)

### ⬇️ Downloading
- **Direct links** — any HTTP/HTTPS download link up to 2GB
- **Torrents** — magnet links or `.torrent` files
- **YouTube** — videos from 360p up to 4K, or audio-only (MP3), with the size of each quality shown up front
- **Instagram** — public posts and reels

### ☁️ Cloud Storage
- **GitHub** — upload files and get direct download links (up to 15GB free with your own token)
- **Google Drive** — upload files and get shareable links (up to 15GB free with your Google account)

### 🔐 Access Control
- Subscription-based access with expiry dates
- Separate YouTube subscription tier
- Daily quotas for YouTube downloads and cloud uploads
- Admin panel for user management
- Persian and English interface, chosen per user

### 🌐 Web Panel (new in 3.0)
- A website for **YouTube** (360p – 4K, MP3) and **torrent** downloads — no Telegram account needed
- Files are downloaded to the machine the panel runs on and saved from the browser
- Live progress, cancel, file selection for torrents, a file manager with ZIP download of folders and in-browser playback
- Its own login, created on the first visit; Persian and English, dark and light theme, works on phones
- Runs next to the Telegram bot or on its own — see [Web Panel](#-web-panel)

### ⚙️ Under the Hood
- Every job runs in the background and can be cancelled at any stage
- One job at a time per user, with a server-wide limit so a small VPS is not overwhelmed
- Temporary files are removed after every job and on every start

---

## 📋 Requirements

| Requirement | Version |
|-------------|---------|
| OS | Ubuntu 22.04+ / Debian 12+ |
| Python | 3.10+ |
| Node.js | 22.x (installed automatically, used by the YouTube token provider) |
| RAM | 1GB minimum (2GB recommended) |
| Root access | Required |

With [Docker](#-docker) the only requirement is a 64-bit machine — x86 (amd64) or ARM (arm64) — with
Docker installed: a Linux server, a Raspberry Pi 4/5, or a Windows / macOS computer (Intel or Apple Silicon)
with Docker Desktop. Everything else comes inside the image.

---

## 🚀 Installation

There are two ways to run Mega Leecher:

| | Best for |
|---|---|
| **[Docker](#-docker)** (recommended) | Any amd64 or arm64 machine, including a home computer or a Mac with Apple Silicon. Starts the **web panel** by default; the Telegram bot is one setting away |
| **Installer script** (below) | Ubuntu / Debian servers where you want classic systemd services and the `mega-leecher` menu. Starts the **Telegram bot** by default; the web panel is one menu option away |

```bash
# Clone the repository
git clone https://github.com/rezarg-dev/Mega-leecher.git
cd Mega-leecher

# Run the installer
bash setup.sh
```

The installer will automatically:
1. Ask what to run: the Telegram bot (default: yes), the web panel (default: no), or both
2. Install all system dependencies (apt packages, Node.js, Deno, Python packages)
3. Build the YouTube PO Token provider and run it as a service
4. Ask for your Telegram bot credentials (only when the bot is chosen)
5. Optionally configure Google Drive support
6. Set up systemd services (`mega-leecher` and `mega-leecher-web`) that start automatically on boot
7. Install the `mega-leecher` management command

### Upgrading an existing installation

Run the same two commands again on the server, or use option 9 of the `mega-leecher` menu.
The installer upgrades in place: `config.env`, the user databases, `cookies.txt`, the Telegram session,
the web panel login and downloaded files are never touched, and whatever was switched on stays on.

```bash
git clone https://github.com/rezarg-dev/Mega-leecher.git
bash Mega-leecher/setup.sh
```

> ⚠️ Coming from version 1.x (the single `bot.py`)? Upgrade with the commands above, **not** with
> option 9 of the old `mega-leecher` menu — the old updater only knows about three files.

---

## 🐳 Docker

A ready-made image is published on Docker Hub:
**[rezargdev/mega-leecher](https://hub.docker.com/r/rezargdev/mega-leecher)** for `linux/amd64` and `linux/arm64`
— Docker picks the right one by itself. It contains Python, yt-dlp, Deno, ffmpeg, RAR (7-Zip on ARM) and
libtorrent, so the machine only needs Docker:

```bash
curl -fsSL https://get.docker.com | sh
```

### Run it

```bash
git clone https://github.com/rezarg-dev/Mega-leecher.git
cd Mega-leecher
docker compose pull
docker compose up -d
docker compose logs -f web
```

That is all for the **web panel**: the log lists the panel's addresses, then open
`http://localhost:9097` (or the address shown) and choose a username and password.
On Windows and macOS this works the same with Docker Desktop.

Cloning the repository is optional: the files you need are [`docker-compose.yml`](docker-compose.yml)
and, for settings, [`.env.example`](.env.example). The
[Docker Hub page](https://hub.docker.com/r/rezargdev/mega-leecher) has a step-by-step guide
that needs nothing but those files.

### Adding the Telegram bot

```bash
cp .env.example .env
nano .env                 # fill in the Telegram values and uncomment COMPOSE_PROFILES=bot
docker compose up -d
docker compose logs -f bot
```

The bot log shows `running as @your_bot` once it is online. To run **only** the bot, also put
`WEB_ENABLED=0` into `.env`.

> ⚠️ **Upgrading a Docker setup from 2.x?** The bot used to start by default; since 3.0 it needs
> `COMPOSE_PROFILES=bot` in `.env`. Add that line, then `docker compose pull && docker compose up -d`.

`docker compose` starts these containers:

| Container | Purpose |
|-----------|---------|
| `web` | The web panel (`rezargdev/mega-leecher`, started with `python web.py`). On by default |
| `bot` | The Telegram bot (same image). Only with `COMPOSE_PROFILES=bot` |
| `pot-provider` | The YouTube PO Token provider ([bgutil-ytdlp-pot-provider](https://github.com/Brainicism/bgutil-ytdlp-pot-provider)). Keep it at `2.0.2`, the same version the image uses. The panel's port is published on this container, because the bot and the panel share its network |

Both can run at the same time without getting in each other's way: they use separate working
folders and databases, separate torrent ports and separate job limits. Only the YouTube cookies
are shared on purpose — cookies uploaded in one are used by the other.

### Where things live

| What | Where |
|------|-------|
| Settings | `.env` (same variables as in **Configuration** below); apply changes with `docker compose up -d` |
| Users, GitHub / Drive accounts, Telegram session, YouTube cookies, web panel login | `data/` — back up this folder and `.env` to move to another machine |
| Files downloaded with the web panel | `downloads/`, next to `docker-compose.yml` — also visible in Finder / Explorer |

Upload the YouTube cookies in the web panel (**Settings → YouTube cookies**) or from Telegram
(admin menu → **🍪 YouTube Cookies**).

### Keeping YouTube working

yt-dlp is updated automatically every time a container starts, so when YouTube downloads
break, `docker compose restart` is usually all it takes. Set `YTDLP_AUTO_UPDATE=0` in `.env`
to turn this off. A new image is also built after every change to the code (see
**Automated Image Builds** below).

| Task | Command |
|------|---------|
| Logs | `docker compose logs -f web` / `docker compose logs -f bot` |
| Panel addresses | `docker compose exec web /opt/venv/bin/python web.py address` |
| Forgotten panel password | `docker compose exec web /opt/venv/bin/python web.py reset-password` |
| Restart (also updates yt-dlp) | `docker compose restart` |
| Update to the newest image | `docker compose pull && docker compose up -d` |
| yt-dlp version | `docker compose exec web /opt/venv/bin/python -m yt_dlp --version` |
| Stop | `docker compose stop` |

The `mega-leecher` menu is not part of the image — the commands above replace it.

### Image tags

| Tag | Meaning |
|-----|---------|
| `latest` | The newest build of the `main` branch |
| `3.1.0`, `3.1`, … | Released versions. Pin one in `docker-compose.yml` (e.g. `image: rezargdev/mega-leecher:3.1`) to update only when you choose to |
| `sha-xxxxxxx` | The exact commit an image was built from |

### Building the image yourself

`docker-compose.yml` also contains `build: .`, so from a clone of the repository:

```bash
docker compose build
docker compose up -d
```

---

## 🏗️ Automated Image Builds

The image on Docker Hub is built and pushed by GitHub Actions
([`.github/workflows/docker-publish.yml`](.github/workflows/docker-publish.yml)):

| Event | Tags pushed |
|-------|-------------|
| Push to `main` | `latest`, `sha-<commit>` |
| Version tag `v1.2.3` | `1.2.3`, `1.2`, `sha-<commit>` |
| **Run workflow** in the Actions tab | Same as a push to `main` |

Every build makes two images, each on a machine of its own kind: `linux/amd64` on an x86 runner and
`linux/arm64` on GitHub's ARM runner (free for public repositories). A last step joins them under the
same tags, so `docker pull` picks the right one by itself. If either build fails, no tag is moved.

Commits that only change Markdown files or `LICENSE` do not trigger a build. Every build starts
without cache, so each image comes with the newest yt-dlp and Ubuntu security updates.

Publishing a release:

```bash
git tag v3.1.0
git push origin v3.1.0
```

### Using the workflow in a fork

1. Create an access token on Docker Hub: **Account settings → Personal access tokens**, permission **Read & Write**
2. In your GitHub fork open **Settings → Secrets and variables → Actions** and add:
   - under **Variables**: `DOCKERHUB_USERNAME` = your Docker Hub user name
   - under **Secrets**: `DOCKERHUB_TOKEN` = the token from step 1
3. Push a commit or start the workflow from the **Actions** tab

The image is then published as `<your-user>/mega-leecher`; point `image:` in `docker-compose.yml` to it.

---

## 🌐 Web Panel

The web panel is a website for YouTube and torrent downloads. It runs as its own service, next to
the Telegram bot or without it, and is meant for using Mega Leecher from a browser — at home on
your own computer, or on a server.

### Turning it on

| Installation | Default | How to switch |
|--------------|---------|---------------|
| Docker | **On** | `WEB_ENABLED=0` in `.env` turns it off |
| Installer script | **Off** | `mega-leecher` → **13) Web panel** → turn on / off (also asked during the first install) |
| Manual | — | `./venv/bin/python web.py` |

The panel listens on port **9097** (`WEB_PORT`). It uses its own port and needs no web server, so an
existing nginx or Apache on the same machine is not affected.

### Finding its address

When the panel starts, it prints every address it can be reached at:

| Address | Meaning |
|---------|---------|
| `http://localhost:9097` | On the same computer |
| `http://192.168.x.x:9097` | From other devices on the same network (phone, laptop) |
| `http://<public IP>:9097` | On a server with a public IP address |

The same list is shown in **Settings → Panel address**, in the status bar of the `mega-leecher` menu,
and by `python web.py address`. Inside Docker the container cannot see your home network address:
use `localhost` on the computer itself, or set `WEB_URL` in `.env` to the computer's address
(`ipconfig` on Windows, `ipconfig getifaddr en0` on macOS, `hostname -I` on Linux).

On a cloud server, open the port in the provider's firewall as well. The installer opens it in `ufw`
when that is active.

### First visit and login

The first visit asks you to choose a username and password; from then on only these let you in.
Passwords are stored as scrypt hashes, failed logins lock the address out for a while, and every
request is protected against cross-site forgery.

Forgot the password? Clear the login on the machine and choose a new one on the next visit:

| Installation | Command |
|--------------|---------|
| Installer script | `mega-leecher` → 13 → **Reset the login** |
| Docker | `docker compose exec web /opt/venv/bin/python web.py reset-password` |
| Manual | `./venv/bin/python web.py reset-password` |

The panel speaks plain HTTP, which is fine on a home network. On a public server, use a strong
password — or put the panel behind your own HTTPS reverse proxy.

### Using it

- **Download** — paste a YouTube link and pick a quality (sizes are shown up front), paste a magnet
  link, or drop a `.torrent` file anywhere on the page. Torrents with several files ask which ones to download.
- **Files** — everything stays on the machine until you delete it: download, play in the browser,
  download whole folders as ZIP, delete one file or everything. Disk usage is shown at the top.
- **Settings** — language and theme, an optional size limit per download, torrent downloads on/off,
  YouTube cookies, the panel's addresses and your password.

Downloaded files go to `downloads/` (`/opt/mega-leecher/downloads` with the installer; `WEB_DOWNLOAD_DIR`
changes it). Torrents show your IP address to other peers — do not download copyrighted material.

---

## ⚙️ Configuration

After installation your config is stored at `/opt/mega-leecher/config.env`.
With Docker the same variables go into `.env` instead.

For a manual setup, copy the example file to get started:
```bash
cp config.env.example config.env
nano config.env
```

| Variable | Description |
|----------|-------------|
| `API_ID` | Telegram API ID — get from [my.telegram.org](https://my.telegram.org/apps) |
| `API_HASH` | Telegram API Hash — get from [my.telegram.org](https://my.telegram.org/apps) |
| `BOT_TOKEN` | Bot token — get from [@BotFather](https://t.me/BotFather) |
| `ADMIN_ID` | Your Telegram numeric user ID |
| `PURCHASE_USERNAME` | Telegram username shown for subscription purchases |
| `GOOGLE_CLIENT_ID` | Google OAuth Client ID (optional) |
| `GOOGLE_CLIENT_SECRET` | Google OAuth Client Secret (optional) |
| `MAX_CONCURRENT_JOBS` | How many jobs of regular users run at once (optional, default `4`) |
| `YTDLP_AUTO_UPDATE` | Docker only: `0` turns off the yt-dlp update at container start (optional, default on) |
| `COMPOSE_PROFILES` | Docker only: `bot` also starts the Telegram bot |
| `WEB_ENABLED` | `0` turns the web panel off (Docker; with the installer use the menu instead) |
| `WEB_PORT` | Port of the web panel (default `9097`) |
| `WEB_URL` | The panel's address, shown in the panel and the logs, e.g. `http://192.168.1.20:9097` (optional) |
| `WEB_DOWNLOAD_DIR` | Where the web panel keeps downloaded files (default: `downloads` in the data folder) |
| `WEB_MAX_JOBS` | Web panel downloads running at once (default `2`) |

The Telegram values are needed only by the bot; the web panel runs without them.

> ⚠️ `config.env`, `.env`, `data/` and `downloads/` are listed in `.gitignore` — never commit them to version control.

---

## 🔧 Management

Use the `mega-leecher` command from anywhere on your server:

```bash
mega-leecher
```

This opens an interactive management panel with a colored menu:

| Option | Action |
|--------|--------|
| 1 | Start bot |
| 2 | Stop bot |
| 3 | Restart bot |
| 4 | View live logs |
| 5 | Edit config.env |
| 6 | Setup Google Drive |
| 7 | Disable Google Drive |
| 8 | Clean temp files |
| 9 | Update from GitHub (rolls back by itself if the new version does not start) |
| 10 | Update yt-dlp and Deno — the usual fix when YouTube downloads suddenly stop working |
| 11 | Reinstall (settings and user data are kept) |
| 12 | Uninstall completely (a backup of your settings and data is saved to `/root` first; downloaded files are deleted) |
| 13 | Web panel: turn on / off, show its addresses, restart, logs, reset the login |

The status bar at the top of the menu shows whether the bot and the web panel are running, the
panel's address and the installed yt-dlp version. Option 1 also switches the bot on in an
installation that was set up with the web panel only.

---

## 🔗 GitHub Cloud Storage Setup

GitHub is a free online service that provides cloud storage for your files.

### Step 1 — Create an Account
1. Open your browser and go to [github.com](https://github.com)
2. Click **Sign up** and enter your email, password and a username
3. Complete the email verification steps

> If you already have an account, just sign in.

### Step 2 — Go to Settings
1. Click your **profile picture** (top-right corner)
2. Select **Settings** from the dropdown menu

### Step 3 — Go to Developer Settings
1. In Settings, scroll down to the bottom of the left sidebar
2. Click **Developer settings** (last option)

### Step 4 — Create a Token
1. Click **Personal access tokens**
2. Select **Fine-grained tokens**
3. Click the green **Generate new token** button

### Step 5 — Configure the Token
| Field | Value |
|-------|-------|
| **Token name** | Any name, e.g. `mega-leecher` |
| **Expiration** | No expiration |
| **Repository access** | All repositories |

### Step 6 — Set Permissions
Scroll to **Repository permissions** and set the following to **Read and write**:

- ✅ **Actions**
- ✅ **Administration**
- ✅ **Contents**
- ✅ **Workflows**

> If you don't see all permissions, click **Show more**.

### Step 7 — Generate and Copy
1. Scroll back to the top and click the green **Generate token** button
2. **Copy the token immediately** — it is shown only once!
3. Send the token to the bot via the **☁️ Connect GitHub** menu

The bot will automatically create 3 repositories giving you **15GB total** free storage.

---

## 📂 Google Drive Setup

### Step 1 — Get OAuth Credentials
1. Go to [console.cloud.google.com](https://console.cloud.google.com)
2. Create a new project
3. Enable the **Google Drive API**
4. Go to **APIs & Services → Credentials → Create Credentials → OAuth 2.0 Client ID**
5. Application type: **Web application**
6. Add Authorized redirect URI: `http://localhost`
7. Copy your **Client ID** and **Client Secret**

### Step 2 — Add to Config
Run `mega-leecher` and choose option **6 (Setup Google Drive)**, or edit `config.env` directly:
```env
GOOGLE_CLIENT_ID=your_client_id_here
GOOGLE_CLIENT_SECRET=your_client_secret_here
```
Then restart the bot (option 3).

### Step 3 — Connect in Telegram
Send **📂 اتصال به گوگل درایو** to the bot and follow the step-by-step guide inside.

---

## 🎬 YouTube Cookies (Recommended)

YouTube often blocks downloads from servers ("Sign in to confirm you're not a bot") unless the
requests carry the cookies of a signed-in account. Cookies expire after a while, so the bot lets the
admin replace them at any time, straight from Telegram.

### Step 1 — Export the cookies
1. Install the **"Get cookies.txt LOCALLY"** extension in Firefox
2. Open a **private window** and sign in to your Google account there
3. In the same window, open `https://www.youtube.com/robots.txt`
4. Click the extension icon and export the cookies in **Netscape** format
5. **Close the private window** and never open that session again

> ⚠️ Step 5 matters: if you keep browsing YouTube with the exported session, YouTube rotates the
> cookies and the file stops working within hours. A session that is never used again lasts much longer.

### Step 2 — Send them to the bot
As the admin, tap **🍪 YouTube Cookies** in the bot menu, then **📤 Upload New Cookies** and send the
file. (Sending a file named exactly `cookies.txt` works too.) The bot checks the file, tells you whether
it contains a signed-in session, and uses it from the next download on — no restart needed.

When YouTube rejects the cookies, the bot sends the admin a warning so you know it is time to export new ones.

The web panel has the same upload in **Settings → YouTube cookies** — both use the same file, and
either one notices when YouTube stops accepting it.

You can still place the file by hand if you prefer: `/opt/mega-leecher/cookies.txt` for a normal
install, or `data/cookies.txt` with Docker.

---

## 📣 Broadcasting an Announcement

`broadcast.py` sends a message to every user in the database, each in the language they chose.
Edit the `MESSAGES` texts at the top of the file, then run it from the install directory:

```bash
cd /opt/mega-leecher
./venv/bin/python broadcast.py
```

The script uses its own Telegram session, so the bot keeps running while it works.

---

## 📁 Project Structure

```
Mega-leecher/
├── bot.py                  # Entry point of the Telegram bot
├── web.py                  # Entry point of the web panel (also: address, reset-password)
├── broadcast.py            # Send an announcement to all users
├── leecher/
│   ├── main.py             # Startup and shutdown
│   ├── client.py           # The Pyrogram client
│   ├── config.py           # Settings (reads config.env) and limits
│   ├── lang.py             # Every user-facing text, Persian and English
│   ├── db.py               # Users, GitHub and Drive accounts (JSON files)
│   ├── store.py            # JSON file storage shared by the bot and the panel
│   ├── state.py            # Pending files, open prompts, running jobs
│   ├── jobs.py             # The pipeline: queue → fetch → deliver
│   ├── net.py              # Direct-link downloads
│   ├── youtube.py          # YouTube / Instagram through yt-dlp
│   ├── cookies.py          # YouTube cookie file: checks, storage, expiry alerts
│   ├── torrent.py          # Torrents through libtorrent
│   ├── archive.py          # RAR and ZIP packaging
│   ├── media.py            # Sending files back to Telegram
│   ├── github.py           # GitHub storage (REST API + git)
│   ├── gdrive.py           # Google Drive (OAuth + resumable upload)
│   ├── ui.py               # Keyboards, message helpers, progress
│   ├── utils.py            # File names, subprocesses, formatting
│   ├── handlers/           # Telegram handlers, one module per area
│   └── web/                # The web panel
│       ├── server.py       # HTTP server, API, live progress, file downloads
│       ├── auth.py         # Login, sessions, throttling
│       ├── tasks.py        # YouTube and torrent downloads of the panel
│       ├── files.py        # The download folder
│       ├── addresses.py    # Working out the panel's addresses
│       └── static/         # The page itself: HTML, CSS, JavaScript, font
├── setup.sh                # Automated install / upgrade script
├── mega-leecher.sh         # Management CLI (installed as `mega-leecher`)
├── mega-leecher.service    # Systemd unit for manual installs
├── config.env.example      # Configuration template
├── docs/                   # Images for this README
├── Dockerfile              # The Docker image
├── docker-entrypoint.sh    # Container start: updates yt-dlp, then runs the bot or the panel
├── docker-compose.yml      # Web panel, bot (optional) and PO Token provider
├── .env.example            # Settings template for Docker
├── .dockerignore
├── .github/workflows/
│   └── docker-publish.yml  # Builds the image and pushes it to Docker Hub
├── requirements.txt
└── README.md
```

Runtime files — `config.env`, `users_db.json`, `github_db.json`, `drive_db.json`, `web.json`, `cookies.txt`,
the session file, `temp/` and `downloads/` — live next to `bot.py` and are ignored by git.
With Docker they live in `data/` instead (the `MEGA_LEECHER_DATA` directory inside the container).

---

## 🔩 ARM (Apple Silicon, Raspberry Pi)

Mega Leecher runs natively on 64-bit ARM, both with Docker and with the installer script
(Ubuntu / Debian for arm64). Everything works the same, with one difference in the Telegram bot:

| | x86-64 (amd64) | ARM (arm64) |
|---|---|---|
| Web panel | ✅ | ✅ identical |
| Bot: send raw, GitHub, Google Drive, downloads | ✅ | ✅ identical |
| Bot: single archive, multi-file archive, split, password | RAR (`.rar`, `.part1.rar` …) | 7z (`.7z`, `.7z.001` …) |

RAR for Linux is published only for x86-64, so on ARM the archive buttons make 7z archives with the
same options (stored, optional password that also hides the file names, parts of any size). The bot
says so in the caption of the file. 7-Zip, WinRAR, The Unarchiver (macOS) and most phone apps open them;
for a split archive, open the first part (`.001`).

A 32-bit ARM system (`armv7`, an old Raspberry Pi OS) is not supported — use the 64-bit OS.

---

## 🛠️ Manual Installation (Advanced)

If you prefer to install manually without the setup script:

```bash
# 1. Install system packages (on ARM leave out rar and unrar: 7-Zip from p7zip-full is used instead)
apt update && apt install -y python3 python3-pip python3-venv python3-dev python3-libtorrent \
    build-essential git ffmpeg rar unrar unzip zip p7zip-full

# 2. Get the code
git clone https://github.com/rezarg-dev/Mega-leecher.git /opt/mega-leecher
cd /opt/mega-leecher

# 3. Create the venv (system packages are needed for libtorrent)
python3 -m venv venv --system-site-packages
./venv/bin/pip install -r requirements.txt

# 4. Configure
cp config.env.example config.env
nano config.env

# 5. Run the bot, the web panel, or both (in two terminals or as two services)
./venv/bin/python bot.py
./venv/bin/python web.py
```

YouTube also needs [Deno](https://deno.com) and the
[PO Token provider](https://github.com/Brainicism/bgutil-ytdlp-pot-provider) server, in the same
version as the `bgutil-ytdlp-pot-provider` line in `requirements.txt`. `setup.sh` takes care of both.

---

## 🤝 Contributing

Contributions are welcome!

1. Fork the repository
2. Create your feature branch: `git checkout -b feat/amazing-feature`
3. Commit your changes: `git commit -m 'feat: add amazing feature'`
4. Push to the branch: `git push origin feat/amazing-feature`
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License.

---

<div align="center">
<sub>Built with ❤️ — Self-hosted, open source, and free forever</sub>
</div>
