#!/usr/bin/env bash
# Mega Leecher — management CLI (installed as /usr/local/bin/mega-leecher)

INSTALL_DIR="/opt/mega-leecher"
PYTHON="$INSTALL_DIR/venv/bin/python"
SERVICE_NAME="mega-leecher"
WEB_SERVICE="mega-leecher-web"
POT_SERVICE="bgutil-pot-provider"
REPO_URL="https://github.com/rezarg-dev/Mega-leecher.git"
CONFIG="$INSTALL_DIR/config.env"

RED='\033[0;31m';  GREEN='\033[0;32m';  YELLOW='\033[1;33m'
BLUE='\033[0;34m'; CYAN='\033[0;36m';   MAGENTA='\033[0;35m'
BOLD='\033[1m';    DIM='\033[2m';       RESET='\033[0m'

ok()   { echo -e "${GREEN}  [OK] $1${RESET}"; }
note() { echo -e "${YELLOW}  [!!] $1${RESET}"; }
fail() { echo -e "${RED}  [ERR] $1${RESET}"; }
step() { echo -e "${CYAN}  --> $1${RESET}"; }

print_logo() {
    clear
    echo -e "${MAGENTA}${BOLD}"
    echo '  ███╗   ███╗███████╗ ██████╗  █████╗ '
    echo '  ████╗ ████║██╔════╝██╔════╝ ██╔══██╗'
    echo '  ██╔████╔██║█████╗  ██║  ███╗███████║'
    echo '  ██║╚██╔╝██║██╔══╝  ██║   ██║██╔══██║'
    echo '  ██║ ╚═╝ ██║███████╗╚██████╔╝██║  ██║'
    echo '  ╚═╝     ╚═╝╚══════╝ ╚═════╝ ╚═╝  ╚═╝'
    echo -e "${CYAN}"
    echo '  ██╗     ███████╗███████╗ ██████╗██╗  ██╗███████╗██████╗ '
    echo '  ██║     ██╔════╝██╔════╝██╔════╝██║  ██║██╔════╝██╔══██╗'
    echo '  ██║     █████╗  █████╗  ██║     ███████║█████╗  ██████╔╝'
    echo '  ██║     ██╔══╝  ██╔══╝  ██║     ██╔══██║██╔══╝  ██╔══██╗'
    echo '  ███████╗███████╗███████╗╚██████╗██║  ██║███████╗██║  ██║'
    echo '  ╚══════╝╚══════╝╚══════╝ ╚═════╝╚═╝  ╚═╝╚══════╝╚═╝  ╚═╝'
    echo -e "${DIM}${CYAN}                    Telegram File Manager Bot${RESET}"
    echo ""
}

get_status() {
    if systemctl is-active --quiet "$SERVICE_NAME" 2>/dev/null; then
        echo -e "${GREEN}${BOLD}  RUNNING${RESET}"
    elif ! systemctl is-enabled --quiet "$SERVICE_NAME" 2>/dev/null; then
        echo -e "${DIM}  OFF${RESET}"
    else
        echo -e "${RED}${BOLD}  STOPPED${RESET}"
    fi
}

web_url() {
    (cd "$INSTALL_DIR" && "$PYTHON" web.py url 2>/dev/null)
}

get_web_status() {
    if systemctl is-active --quiet "$WEB_SERVICE" 2>/dev/null; then
        echo -e "${GREEN}${BOLD}  RUNNING${RESET}  ${CYAN}$(web_url)${RESET}"
    elif systemctl is-enabled --quiet "$WEB_SERVICE" 2>/dev/null; then
        echo -e "${RED}${BOLD}  STOPPED${RESET}"
    else
        echo -e "${DIM}  OFF${RESET}"
    fi
}

get_gdrive_status() {
    if [[ ! -f "$CONFIG" ]]; then
        echo -e "${DIM}  Unknown${RESET}"
    elif [[ -n "$(grep '^GOOGLE_CLIENT_ID=' "$CONFIG" | cut -d= -f2-)" ]]; then
        echo -e "${GREEN}  Enabled${RESET}"
    else
        echo -e "${DIM}  Disabled${RESET}"
    fi
}

# Version of an installed Python package, read from its metadata (no import, so it is instant).
pkg_version() {
    local info
    info=$(compgen -G "$INSTALL_DIR/venv/lib/python3*/site-packages/${1}-*.dist-info" | head -n 1)
    [[ -n "$info" ]] && basename "$info" .dist-info | cut -d- -f2
}

deno_bin() {
    command -v deno 2>/dev/null || { [[ -x "$HOME/.deno/bin/deno" ]] && echo "$HOME/.deno/bin/deno"; }
}

print_status_bar() {
    local version="unknown" ytdlp
    [[ -f "$INSTALL_DIR/.version" ]] && version=$(cat "$INSTALL_DIR/.version")
    ytdlp=$(pkg_version yt_dlp)
    echo -e "  ${DIM}Bot status:${RESET}     $(get_status)"
    echo -e "  ${DIM}Web panel:${RESET}      $(get_web_status)"
    echo -e "  ${DIM}Google Drive:${RESET}   $(get_gdrive_status)"
    echo -e "  ${DIM}Version:${RESET}        ${DIM}  $version${RESET}"
    echo -e "  ${DIM}yt-dlp:${RESET}         ${DIM}  ${ytdlp:-not installed}${RESET}"
    echo -e "  ${DIM}Install path:${RESET}   ${DIM}  $INSTALL_DIR${RESET}"
    echo ""
    echo -e "  ${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${RESET}"
    echo ""
}

print_menu() {
    echo -e "  ${BOLD}Service:${RESET}"
    echo -e "  ${CYAN}  1)${RESET}  Start bot"
    echo -e "  ${CYAN}  2)${RESET}  Stop bot"
    echo -e "  ${CYAN}  3)${RESET}  Restart bot"
    echo -e "  ${CYAN}  4)${RESET}  View live logs"
    echo ""
    echo -e "  ${BOLD}Configuration:${RESET}"
    echo -e "  ${CYAN}  5)${RESET}  Edit config.env"
    echo -e "  ${CYAN}  6)${RESET}  Setup Google Drive"
    echo -e "  ${CYAN}  7)${RESET}  Disable Google Drive"
    echo ""
    echo -e "  ${BOLD}Maintenance:${RESET}"
    echo -e "  ${CYAN}  8)${RESET}  Clean temp files"
    echo -e "  ${CYAN}  9)${RESET}  Update from GitHub"
    echo -e "  ${CYAN} 10)${RESET}  Update yt-dlp and Deno"
    echo -e "  ${CYAN} 11)${RESET}  Reinstall"
    echo -e "  ${RED} 12)${RESET}  Uninstall completely"
    echo ""
    echo -e "  ${BOLD}Web panel:${RESET}"
    echo -e "  ${CYAN} 13)${RESET}  Web panel (on/off, address, login)"
    echo ""
    echo -e "  ${CYAN}  0)${RESET}  Exit"
    echo ""
    echo -e "  ${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${RESET}"
    echo -e "  Select option: \c"
}

report_running() {
    sleep 2
    if systemctl is-active --quiet "$SERVICE_NAME"; then
        ok "$1"
    else
        fail "Bot is not running. Last log lines:"
        journalctl -u "$SERVICE_NAME" -n 20 --no-pager
    fi
}

do_start() {
    # A web-only installation has the bot switched off; starting it switches it on.
    systemctl enable "$SERVICE_NAME" > /dev/null 2>&1
    systemctl start "$SERVICE_NAME"
    report_running "Bot started successfully"
}
do_restart() { systemctl restart "$SERVICE_NAME"; report_running "Bot restarted"; }

do_stop() {
    if systemctl stop "$SERVICE_NAME"; then ok "Bot stopped"; else fail "Failed to stop"; fi
}

do_logs() {
    echo -e "${DIM}  Press Ctrl+C to return to the menu${RESET}\n"
    # Ctrl+C should end journalctl, not this menu.
    trap : INT
    journalctl -u "$SERVICE_NAME" -f --no-pager
    trap - INT
}

do_edit_config() {
    "${EDITOR:-nano}" "$CONFIG"
    note "Restart the bot to apply changes (option 3)"
}

# Replace (or add) one KEY=VALUE line in config.env, whatever characters the value holds.
set_config() {
    local key="$1" value="$2" tmp
    tmp=$(mktemp)
    grep -v "^${key}=" "$CONFIG" > "$tmp" || true
    echo "${key}=${value}" >> "$tmp"
    cat "$tmp" > "$CONFIG"
    rm -f "$tmp"
}

do_setup_gdrive() {
    local gcid gcsecret
    echo ""
    echo -e "${CYAN}  Get credentials from: console.cloud.google.com${RESET}"
    echo -e "${DIM}  Type: Web application | Redirect URI: http://localhost${RESET}\n"
    echo -e "${YELLOW}  [?]  ${BOLD}Google Client ID:${RESET}";     read -r -p "      " gcid
    echo -e "${YELLOW}  [?]  ${BOLD}Google Client Secret:${RESET}"; read -r -p "      " gcsecret
    if [[ -z "$gcid" || -z "$gcsecret" ]]; then
        fail "Empty values — cancelled"
        return
    fi
    set_config GOOGLE_CLIENT_ID "$gcid"
    set_config GOOGLE_CLIENT_SECRET "$gcsecret"
    ok "Google Drive enabled — restart bot to apply (option 3)"
}

do_disable_gdrive() {
    set_config GOOGLE_CLIENT_ID ""
    set_config GOOGLE_CLIENT_SECRET ""
    ok "Google Drive disabled — restart bot to apply (option 3)"
}

do_clean_temp() {
    local count
    count=$(find "$INSTALL_DIR/temp" -mindepth 1 -maxdepth 1 2>/dev/null | wc -l)
    find "$INSTALL_DIR/temp" -mindepth 1 -maxdepth 1 -exec rm -rf {} + 2>/dev/null
    ok "Removed $count temp files/folders"
}

# Clone the latest code and hand over to its setup.sh.
run_setup_from_github() {
    local tmp status
    tmp=$(mktemp -d)
    step "Downloading the latest version..."
    if ! git clone --quiet --depth=1 "$REPO_URL" "$tmp/Mega-leecher"; then
        fail "Could not reach GitHub. Check your internet connection."
        rm -rf "$tmp"
        return 1
    fi
    bash "$tmp/Mega-leecher/setup.sh" "$@"
    status=$?
    rm -rf "$tmp"
    return $status
}

do_update() {
    local latest current=""
    step "Checking latest commit on GitHub..."
    latest=$(git ls-remote "$REPO_URL" HEAD 2>/dev/null | cut -f1)
    if [[ -z "$latest" ]]; then
        fail "Could not reach GitHub. Check your internet connection."
        return
    fi
    [[ -f "$INSTALL_DIR/.version" ]] && current=$(cat "$INSTALL_DIR/.version")
    if [[ -n "$current" && "$latest" == "$current"* ]]; then
        ok "Already up to date (commit: $current)"
        return
    fi
    step "Updating to commit: ${BOLD}${latest:0:7}"
    echo -e "${DIM}  Preserving: config.env, databases, cookies, session${RESET}\n"
    run_setup_from_github --update
}

# YouTube changes something every few weeks and yt-dlp follows within days,
# so this is the fix for most "format is not available" errors.
do_update_components() {
    local old_ytdlp old_ejs new_ytdlp new_ejs deno old_deno new_deno changed=0
    if [[ ! -x "$PYTHON" ]]; then
        fail "No Python environment found in $INSTALL_DIR/venv. Run option 11 (Reinstall)."
        return
    fi
    old_ytdlp=$(pkg_version yt_dlp)
    old_ejs=$(pkg_version yt_dlp_ejs)

    step "Updating yt-dlp and its YouTube challenge solver..."
    if ! "$PYTHON" -m pip install --quiet --disable-pip-version-check --upgrade "yt-dlp[default]"; then
        fail "pip could not update yt-dlp. Nothing was changed."
        return
    fi
    if ! "$PYTHON" -c "import yt_dlp, yt_dlp_ejs" 2>/dev/null; then
        fail "The new yt-dlp does not load — going back to ${old_ytdlp:-the previous version}."
        if [[ -n "$old_ytdlp" ]]; then
            "$PYTHON" -m pip install --quiet --disable-pip-version-check \
                "yt-dlp[default]==$old_ytdlp" ${old_ejs:+"yt-dlp-ejs==$old_ejs"}
        fi
        return
    fi
    new_ytdlp=$(pkg_version yt_dlp)
    new_ejs=$(pkg_version yt_dlp_ejs)
    if [[ "$new_ytdlp" != "$old_ytdlp" ]]; then
        ok "yt-dlp: ${old_ytdlp:-none} -> $new_ytdlp"; changed=1
    else
        ok "yt-dlp is already the latest ($new_ytdlp)"
    fi
    if [[ "$new_ejs" != "$old_ejs" ]]; then
        ok "yt-dlp-ejs: ${old_ejs:-none} -> $new_ejs"; changed=1
    fi

    deno=$(deno_bin)
    if [[ -n "$deno" ]]; then
        step "Updating Deno..."
        old_deno=$("$deno" --version 2>/dev/null | head -n 1 | awk '{print $2}')
        if "$deno" upgrade > /dev/null 2>&1; then
            new_deno=$("$deno" --version 2>/dev/null | head -n 1 | awk '{print $2}')
            if [[ "$new_deno" != "$old_deno" ]]; then
                ok "Deno: $old_deno -> $new_deno"; changed=1
            else
                ok "Deno is already the latest ($new_deno)"
            fi
        else
            note "Deno could not be updated; the current version ($old_deno) is kept."
        fi
    else
        note "Deno is not installed — YouTube downloads need it. Run option 11 (Reinstall)."
    fi

    if [[ $changed -eq 1 ]]; then
        if systemctl is-active --quiet "$WEB_SERVICE"; then
            systemctl restart "$WEB_SERVICE"
            ok "Web panel restarted"
        fi
        if systemctl is-enabled --quiet "$SERVICE_NAME"; then
            step "Restarting the bot to load the new versions..."
            systemctl restart "$SERVICE_NAME"
            report_running "Bot restarted"
        fi
    fi
}

do_reinstall() {
    local reply
    note "This reinstalls the bot and its dependencies. Settings and user data are preserved."
    echo -e "  Continue? [y/N] \c"; read -r reply
    [[ "$reply" =~ ^[Yy]$ ]] || return
    run_setup_from_github
}

do_uninstall() {
    local confirm_text backup
    echo ""
    echo -e "${RED}${BOLD}  WARNING: All bot files and settings will be deleted!${RESET}"
    echo -e "${RED}  This includes the web panel's downloads in $INSTALL_DIR/downloads.${RESET}"
    echo -e "  Type ${BOLD}UNINSTALL${RESET} to confirm: \c"
    read -r confirm_text
    if [[ "$confirm_text" != "UNINSTALL" ]]; then
        echo -e "${CYAN}  Cancelled${RESET}"
        return
    fi
    systemctl stop    "$SERVICE_NAME" "$WEB_SERVICE" "$POT_SERVICE" 2>/dev/null || true
    systemctl disable "$SERVICE_NAME" "$WEB_SERVICE" "$POT_SERVICE" 2>/dev/null || true
    web_firewall close

    # One last copy of the things that cannot be recreated.
    backup="/root/mega-leecher-backup-$(date +%Y%m%d-%H%M%S).tar.gz"
    if (cd "$INSTALL_DIR" 2>/dev/null && tar -czf "$backup" --ignore-failed-read \
            config.env users_db.json github_db.json drive_db.json web.json cookies.txt 2>/dev/null); then
        ok "Settings and user data saved to $backup"
    fi

    rm -f "/etc/systemd/system/${SERVICE_NAME}.service" "/etc/systemd/system/${WEB_SERVICE}.service" \
          "/etc/systemd/system/${POT_SERVICE}.service"
    systemctl daemon-reload
    rm -rf "$INSTALL_DIR"
    rm -f "/usr/local/bin/mega-leecher"
    ok "Mega Leecher has been completely removed"
    exit 0
}

# ── Web panel ────────────────────────────────────────────────

web_port() {
    local port
    port=$(sed -n 's/^WEB_PORT=//p' "$CONFIG" 2>/dev/null | tail -n 1 | tr -d '[:space:]"')
    echo "${port:-9097}"
}

# Open (or close) the panel's port when ufw is active; other firewalls are left alone.
web_firewall() {
    local port
    port=$(web_port)
    command -v ufw &>/dev/null || return 0
    ufw status 2>/dev/null | grep -q "Status: active" || return 0
    if [[ "$1" == "open" ]]; then
        ufw allow "${port}/tcp" > /dev/null 2>&1 && ok "Firewall (ufw): port ${port} opened"
    else
        ufw delete allow "${port}/tcp" > /dev/null 2>&1 || true
    fi
}

web_enable() {
    if [[ ! -f "/etc/systemd/system/${WEB_SERVICE}.service" ]]; then
        fail "The web panel is not installed yet. Update first (option 9) or reinstall (option 11)."
        return
    fi
    systemctl enable "$WEB_SERVICE" > /dev/null 2>&1
    systemctl restart "$WEB_SERVICE"
    sleep 2
    if systemctl is-active --quiet "$WEB_SERVICE"; then
        web_firewall open
        ok "Web panel is on"
        echo ""
        (cd "$INSTALL_DIR" && "$PYTHON" web.py address)
        echo -e "  ${DIM}The first visit asks you to choose a username and password.${RESET}"
        echo -e "  ${DIM}On a cloud server, also open port $(web_port) in the provider's firewall.${RESET}"
    else
        fail "The web panel did not start. Last log lines:"
        journalctl -u "$WEB_SERVICE" -n 20 --no-pager
    fi
}

web_disable() {
    systemctl disable --now "$WEB_SERVICE" > /dev/null 2>&1
    web_firewall close
    ok "Web panel is off (downloads and the login are kept)"
}

web_reset_login() {
    local reply
    note "This removes the panel's username and password. The next visit asks for new ones."
    echo -e "  Continue? [y/N] \c"; read -r reply
    [[ "$reply" =~ ^[Yy]$ ]] || return
    (cd "$INSTALL_DIR" && "$PYTHON" web.py reset-password)
}

do_web_menu() {
    local choice
    while true; do
        echo ""
        echo -e "  ${BOLD}Web panel:${RESET}  $(get_web_status)"
        echo ""
        if systemctl is-enabled --quiet "$WEB_SERVICE" 2>/dev/null; then
            echo -e "  ${CYAN}  1)${RESET}  Turn the web panel off"
        else
            echo -e "  ${CYAN}  1)${RESET}  Turn the web panel on"
        fi
        echo -e "  ${CYAN}  2)${RESET}  Show the panel's addresses"
        echo -e "  ${CYAN}  3)${RESET}  Restart the web panel"
        echo -e "  ${CYAN}  4)${RESET}  View web panel logs"
        echo -e "  ${CYAN}  5)${RESET}  Reset the login (forgotten password)"
        echo -e "  ${CYAN}  0)${RESET}  Back"
        echo ""
        echo -e "  Select option: \c"
        read -r choice || return
        echo ""
        case "$choice" in
            1)  if systemctl is-enabled --quiet "$WEB_SERVICE" 2>/dev/null; then web_disable; else web_enable; fi ;;
            2)  (cd "$INSTALL_DIR" && "$PYTHON" web.py address) ;;
            3)  systemctl restart "$WEB_SERVICE" && sleep 2
                if systemctl is-active --quiet "$WEB_SERVICE"; then ok "Web panel restarted"; else fail "Web panel is not running"; fi ;;
            4)  echo -e "${DIM}  Press Ctrl+C to return${RESET}\n"
                trap : INT; journalctl -u "$WEB_SERVICE" -f --no-pager; trap - INT ;;
            5)  web_reset_login ;;
            0)  return ;;
            *)  fail "Invalid option" ;;
        esac
    done
}

if [[ $EUID -ne 0 ]]; then
    fail "Run as root: sudo mega-leecher"
    exit 1
fi

while true; do
    print_logo
    print_status_bar
    print_menu
    read -r choice || exit 0
    echo ""
    case "$choice" in
        1)  do_start ;;
        2)  do_stop ;;
        3)  do_restart ;;
        4)  do_logs ;;
        5)  do_edit_config ;;
        6)  do_setup_gdrive ;;
        7)  do_disable_gdrive ;;
        8)  do_clean_temp ;;
        9)  do_update ;;
        10) do_update_components ;;
        11) do_reinstall ;;
        12) do_uninstall ;;
        13) do_web_menu ;;
        0)  echo -e "${DIM}  Exiting...${RESET}\n"; exit 0 ;;
        *)  fail "Invalid option" ;;
    esac
    echo ""
    echo -e "  ${DIM}Press Enter to return to menu...${RESET}"
    read -r || exit 0
done
