"use strict";

(() => {
  // ── Texts ──────────────────────────────────────────────────
  const I18N = {
    fa: {
      brand: "مگا لیچر",
      nav_download: "دانلود", nav_files: "فایل‌ها", nav_settings: "تنظیمات",
      theme: "تغییر تم", language: "English", logout: "خروج",
      hero_1: "لینک بده،", hero_2: "کیفیت رو انتخاب کن،", hero_3: "تمام!",
      hero_sub: "لینک یوتیوب یا مگنت تورنت را این‌جا بچسبانید. فایل مستقیم روی همین سیستم دانلود می‌شود و از مرورگر برش می‌دارید.",
      hero_sub_yt: "لینک یوتیوب را این‌جا بچسبانید. فایل مستقیم روی همین سیستم دانلود می‌شود و از مرورگر برش می‌دارید.",
      omni_ph: "لینک یوتیوب یا مگنت تورنت…", omni_ph_yt: "لینک یوتیوب…",
      go: "برو", paste: "چسباندن", pick_torrent: "انتخاب فایل تورنت", drop_here: "فایل تورنت را این‌جا رها کنید",
      kind_youtube: "یوتیوب", kind_magnet: "مگنت", kind_none: "لینک",
      unknown_link: "این لینک شناخته نشد. لینک یوتیوب یا مگنت تورنت وارد کنید.",
      analyzing: "در حال بررسی ویدیو…",
      q_mp3: "فقط صدا", size_unknown: "حجم نامعلوم", not_available: "موجود نیست", over_limit: "بیش از سقف",
      pick_quality: "کیفیت را انتخاب کنید:",
      cookies_missing: "کوکی یوتیوب تنظیم نشده. اگر یوتیوب دانلود را رد کرد، از تنظیمات کوکی اضافه کنید.",
      cookies_expired_tip: "یوتیوب دیگر کوکی فعلی را قبول نمی‌کند. کوکی جدید آپلود کنید.",
      open_settings: "تنظیمات",
      added: "به صف دانلود اضافه شد", torrent_added: "تورنت اضافه شد",
      downloads: "دانلودها", clear_finished: "پاک کردن تمام‌شده‌ها",
      no_tasks: "هنوز دانلودی ندارید. یک لینک بچسبانید تا شروع کنیم.",
      st_queued: "در صف", st_metadata: "دریافت اطلاعات تورنت", st_select: "منتظر انتخاب فایل‌ها",
      st_running: "در حال دانلود", st_processing: "در حال آماده‌سازی", st_done: "تمام شد",
      st_failed: "ناموفق", st_cancelled: "لغو شد",
      peers: "همتا", seeds: "سید", left: "مانده",
      cancel: "لغو", choose_files: "انتخاب فایل‌ها", download: "دانلود", open: "پخش / نمایش", remove: "حذف از لیست",
      show_files: "در فایل‌ها", task_done: "دانلود تمام شد",
      select_title: "کدام فایل‌ها دانلود شوند؟", select_sub: "فایل‌های این تورنت را انتخاب کنید.",
      select_all: "همه", select_none: "هیچ‌کدام", selected_size: "حجم انتخاب‌شده:", start: "شروع دانلود",
      files_title: "فایل‌های دانلود‌شده", files_sub: "فایل‌ها روی همین سیستم می‌مانند تا خودتان حذفشان کنید.",
      used_by_downloads: "دانلودها", used_other: "بقیهٔ دیسک", free: "آزاد",
      of_disk: "از دیسک", root: "دانلودها", refresh: "تازه‌سازی", delete_all: "حذف همه",
      folder_empty: "این پوشه خالی است.",
      del_q: "حذف شود؟", del_file_q: "«{name}» برای همیشه حذف می‌شود.", del_all_q: "همهٔ فایل‌های دانلود‌شده برای همیشه حذف می‌شوند.",
      delete: "حذف", deleted: "حذف شد", zip: "دانلود ZIP", keep: "انصراف",
      set_look: "ظاهر و زبان", set_look_sub: "زبان و تم پنل.", lang_label: "زبان", theme_label: "تم", dark: "تیره", light: "روشن",
      set_dl: "دانلود", set_dl_sub: "محدودیت‌ها و قابلیت‌ها.",
      limit_label: "سقف حجم هر دانلود", limit_hint: "دانلودهای بزرگ‌تر از این حجم شروع نمی‌شوند.",
      gb: "گیگابایت", save: "ذخیره", saved: "ذخیره شد",
      torrent_label: "دانلود تورنت", torrent_hint: "اگر خاموش باشد، بخش تورنت از پنل حذف می‌شود.",
      torrent_warn: "تورنت IP شما را به بقیهٔ همتاها نشان می‌دهد. محتوای دارای حق نشر را دانلود نکنید.",
      set_cookies: "کوکی یوتیوب", set_cookies_sub: "یوتیوب بدون کوکی حساب کاربری، دانلود از سرورها را اغلب رد می‌کند.",
      ck_none: "کوکی ندارید", ck_active: "فعال", ck_expired: "منقضی شده", ck_broken: "فایل نامعتبر",
      ck_count: "{n} کوکی یوتیوب", ck_login_yes: "وارد حساب شده", ck_login_no: "بدون ورود به حساب", ck_updated: "آپلود:",
      ck_upload: "آپلود کوکی جدید", ck_delete: "حذف کوکی", ck_saved: "کوکی ذخیره شد", ck_deleted: "کوکی حذف شد",
      ck_guide: "راهنما",
      ck_steps: [
        "افزونهٔ «Get cookies.txt LOCALLY» را در فایرفاکس نصب کنید.",
        "یک پنجرهٔ خصوصی (Private) باز کنید و آن‌جا وارد حساب گوگل شوید.",
        "در همان پنجره آدرس youtube.com/robots.txt را باز کنید.",
        "با افزونه، کوکی‌ها را با فرمت Netscape خروجی بگیرید.",
        "پنجرهٔ خصوصی را ببندید و دیگر از آن نشست استفاده نکنید، وگرنه کوکی‌ها زود باطل می‌شوند.",
        "فایل را با دکمهٔ بالا آپلود کنید.",
      ],
      set_addr: "آدرس پنل", set_addr_sub: "با این آدرس‌ها پنل را از دستگاه‌های دیگر باز کنید.",
      a_custom: "آدرس تنظیم‌شده (WEB_URL)", a_public: "از هر جای اینترنت", a_lan: "از دستگاه‌های همین شبکه (وای‌فای خانه)",
      a_local: "روی همین کامپیوتر", a_internet: "از اینترنت (فقط اگر پورت {port} روی مودم باز شده باشد)",
      a_current: "آدرسی که الان با آن وارد شده‌اید",
      a_docker: "پنل داخل داکر اجرا می‌شود و IP شبکهٔ خانه را نمی‌بیند. برای باز کردن از گوشی، IP همین کامپیوتر را پیدا کنید (ویندوز: ipconfig، مک: ipconfig getifaddr en0، لینوکس: hostname -I) و به شکل http://IP:{port} باز کنید. برای نمایش آن این‌جا، WEB_URL را در ‎.env تنظیم کنید.",
      copy: "کپی", copied: "کپی شد",
      set_account: "حساب کاربری", set_account_sub: "تنها حسابی که به این پنل دسترسی دارد.",
      username: "نام کاربری", password: "رمز عبور", password2: "تکرار رمز عبور", current_password: "رمز فعلی", new_password: "رمز جدید",
      change_password: "تغییر رمز", password_changed: "رمز عوض شد. نشست‌های دیگر بسته شدند.",
      forgot_hint: "رمز را فراموش کردید؟ ورود را روی همان سیستم پاک کنید تا دوباره نام کاربری و رمز بسازید:",
      forgot_normal: "نصب عادی:", forgot_docker: "داکر:", forgot_manual: "دستی:",
      about: "دربارهٔ برنامه", version: "نسخه", source: "کد منبع",
      setup_title: "به مگا لیچر خوش آمدید", setup_sub: "برای این پنل یک نام کاربری و رمز عبور انتخاب کنید. فقط با همین‌ها می‌توانید وارد شوید.",
      setup_btn: "ساخت حساب و ورود", login_title: "ورود به پنل", login_sub: "نام کاربری و رمز عبوری را که موقع راه‌اندازی انتخاب کردید وارد کنید.",
      login_btn: "ورود", user_hint: "۳ تا ۳۲ حرف: حروف انگلیسی، عدد، نقطه، خط تیره", pass_hint: "دست‌کم ۸ کاراکتر",
      mismatch: "رمزها یکی نیستند.",
      e_login_required: "دوباره وارد شوید.", e_forbidden: "درخواست رد شد. صفحه را تازه کنید.", e_bad_request: "درخواست نامعتبر.",
      e_already_set_up: "حساب قبلاً ساخته شده.", e_bad_username: "نام کاربری باید ۳ تا ۳۲ حرف و فقط حروف انگلیسی، عدد، نقطه یا خط تیره باشد.",
      e_bad_password: "رمز باید دست‌کم ۸ کاراکتر باشد.", e_locked: "تلاش‌های ناموفق زیاد بود. {d} ثانیه دیگر دوباره امتحان کنید.",
      e_wrong_login: "نام کاربری یا رمز عبور اشتباه است.", e_wrong_password: "رمز فعلی اشتباه است.",
      e_not_youtube: "این لینک یوتیوب نیست.", e_error_generic: "خطا: {d}", e_yt_download_failed: "دانلود از یوتیوب انجام نشد.",
      e_too_large: "حجم بیشتر از سقف تعیین‌شده ({d} مگابایت) است.", e_no_space: "فضای خالی دیسک کافی نیست.",
      e_torrent_invalid: "تورنت یا لینک مگنت نامعتبر است.", e_torrent_metadata_timeout: "اطلاعات تورنت پیدا نشد (همتایی در دسترس نیست).",
      e_torrent_disabled: "دانلود تورنت در تنظیمات خاموش است.", e_torrent_unavailable: "کتابخانهٔ تورنت (libtorrent) روی این سیستم نصب نیست.",
      e_cookies_invalid: "فایل کوکی معتبر نیست. فایل باید فرمت Netscape داشته باشد و کوکی یوتیوب داخلش باشد.",
      e_cookies_too_large: "فایل کوکی بیش از حد بزرگ است.", e_nothing_selected: "هیچ فایلی انتخاب نشده.", e_not_found: "پیدا نشد.",
      e_network: "اتصال به پنل قطع شد.",
      sec: "ث", min: "د", hour: "س",
    },
    en: {
      brand: "Mega Leecher",
      nav_download: "Download", nav_files: "Files", nav_settings: "Settings",
      theme: "Switch theme", language: "فارسی", logout: "Log out",
      hero_1: "Paste.", hero_2: "Pick.", hero_3: "Done.",
      hero_sub: "Drop a YouTube link or a torrent magnet here. Files are downloaded to this machine and you grab them from your browser.",
      hero_sub_yt: "Drop a YouTube link here. Files are downloaded to this machine and you grab them from your browser.",
      omni_ph: "YouTube link or torrent magnet…", omni_ph_yt: "YouTube link…",
      go: "Go", paste: "Paste", pick_torrent: "Choose a .torrent file", drop_here: "Drop the .torrent file",
      kind_youtube: "YouTube", kind_magnet: "Magnet", kind_none: "Link",
      unknown_link: "That link was not recognised. Enter a YouTube link or a torrent magnet.",
      analyzing: "Looking at the video…",
      q_mp3: "Audio only", size_unknown: "size unknown", not_available: "not available", over_limit: "over limit",
      pick_quality: "Pick a quality:",
      cookies_missing: "No YouTube cookies yet. If YouTube refuses a download, add cookies in Settings.",
      cookies_expired_tip: "YouTube no longer accepts the current cookies. Upload new ones.",
      open_settings: "Settings",
      added: "Added to the queue", torrent_added: "Torrent added",
      downloads: "Downloads", clear_finished: "Clear finished",
      no_tasks: "No downloads yet. Paste a link to get started.",
      st_queued: "Queued", st_metadata: "Fetching torrent info", st_select: "Waiting for your file choice",
      st_running: "Downloading", st_processing: "Finishing", st_done: "Done",
      st_failed: "Failed", st_cancelled: "Cancelled",
      peers: "peers", seeds: "seeds", left: "left",
      cancel: "Cancel", choose_files: "Choose files", download: "Download", open: "Play / view", remove: "Remove from list",
      show_files: "In Files", task_done: "Download finished",
      select_title: "Which files should be downloaded?", select_sub: "Choose the files of this torrent.",
      select_all: "All", select_none: "None", selected_size: "Selected:", start: "Start download",
      files_title: "Downloaded files", files_sub: "Files stay on this machine until you delete them.",
      used_by_downloads: "Downloads", used_other: "Rest of the disk", free: "Free",
      of_disk: "of the disk", root: "Downloads", refresh: "Refresh", delete_all: "Delete all",
      folder_empty: "This folder is empty.",
      del_q: "Delete?", del_file_q: "“{name}” will be deleted for good.", del_all_q: "Every downloaded file will be deleted for good.",
      delete: "Delete", deleted: "Deleted", zip: "Download ZIP", keep: "Cancel",
      set_look: "Look & language", set_look_sub: "Language and theme of the panel.", lang_label: "Language", theme_label: "Theme", dark: "Dark", light: "Light",
      set_dl: "Downloads", set_dl_sub: "Limits and features.",
      limit_label: "Size limit per download", limit_hint: "Downloads bigger than this are not started.",
      gb: "GB", save: "Save", saved: "Saved",
      torrent_label: "Torrent downloads", torrent_hint: "When off, the torrent part of the panel is hidden.",
      torrent_warn: "Torrents show your IP address to other peers. Do not download copyrighted material.",
      set_cookies: "YouTube cookies", set_cookies_sub: "Without the cookies of an account, YouTube often refuses downloads from servers.",
      ck_none: "No cookies", ck_active: "Active", ck_expired: "Expired", ck_broken: "Invalid file",
      ck_count: "{n} YouTube cookies", ck_login_yes: "signed in", ck_login_no: "not signed in", ck_updated: "Uploaded:",
      ck_upload: "Upload new cookies", ck_delete: "Delete cookies", ck_saved: "Cookies saved", ck_deleted: "Cookies deleted",
      ck_guide: "How to",
      ck_steps: [
        "Install the “Get cookies.txt LOCALLY” extension in Firefox.",
        "Open a private window and sign in to a Google account there.",
        "In that window open youtube.com/robots.txt.",
        "Export the cookies with the extension in Netscape format.",
        "Close the private window and never use that session again, or the cookies stop working within hours.",
        "Upload the file with the button above.",
      ],
      set_addr: "Panel address", set_addr_sub: "Open the panel from other devices with these addresses.",
      a_custom: "Configured address (WEB_URL)", a_public: "From anywhere", a_lan: "From devices on this network (home Wi-Fi)",
      a_local: "On this computer", a_internet: "From the internet (only if port {port} is forwarded on the router)",
      a_current: "The address you are using now",
      a_docker: "The panel runs in Docker and cannot see your home network address. To open it from a phone, find this computer's IP (Windows: ipconfig, macOS: ipconfig getifaddr en0, Linux: hostname -I) and open http://IP:{port}. Set WEB_URL in .env to show it here.",
      copy: "Copy", copied: "Copied",
      set_account: "Account", set_account_sub: "The only account with access to this panel.",
      username: "Username", password: "Password", password2: "Repeat password", current_password: "Current password", new_password: "New password",
      change_password: "Change password", password_changed: "Password changed. Other sessions were signed out.",
      forgot_hint: "Forgot the password? Clear the login on the machine itself, then choose a new username and password:",
      forgot_normal: "Normal install:", forgot_docker: "Docker:", forgot_manual: "By hand:",
      about: "About", version: "Version", source: "Source code",
      setup_title: "Welcome to Mega Leecher", setup_sub: "Choose a username and password for this panel. Only these will let you in.",
      setup_btn: "Create account", login_title: "Sign in", login_sub: "Enter the username and password you chose when setting up the panel.",
      login_btn: "Sign in", user_hint: "3–32 characters: letters, digits, dot, dash, underscore", pass_hint: "At least 8 characters",
      mismatch: "The passwords do not match.",
      e_login_required: "Please sign in again.", e_forbidden: "Request refused. Reload the page.", e_bad_request: "Invalid request.",
      e_already_set_up: "The account already exists.", e_bad_username: "The username must be 3–32 characters: letters, digits, dot, dash or underscore.",
      e_bad_password: "The password must be at least 8 characters.", e_locked: "Too many failed attempts. Try again in {d} seconds.",
      e_wrong_login: "Wrong username or password.", e_wrong_password: "The current password is wrong.",
      e_not_youtube: "That is not a YouTube link.", e_error_generic: "Error: {d}", e_yt_download_failed: "The YouTube download failed.",
      e_too_large: "Bigger than the size limit ({d} MB).", e_no_space: "Not enough free disk space.",
      e_torrent_invalid: "Invalid torrent or magnet link.", e_torrent_metadata_timeout: "The torrent's information could not be found (no peers).",
      e_torrent_disabled: "Torrent downloads are turned off in Settings.", e_torrent_unavailable: "The torrent library (libtorrent) is not installed on this machine.",
      e_cookies_invalid: "Not a valid cookie file. It must be in Netscape format and contain YouTube cookies.",
      e_cookies_too_large: "The cookie file is too large.", e_nothing_selected: "No file selected.", e_not_found: "Not found.",
      e_network: "Lost the connection to the panel.",
      sec: "s", min: "m", hour: "h",
    },
  };

  const QUALITY_ORDER = ["2160", "1080", "720", "480", "360", "mp3"];
  const S = {
    lang: "en", theme: "dark", csrf: null, authLang: null, username: null, version: "",
    view: "download", tasks: [], known: {}, overview: null, path: "", events: null, offered: new Set(),
    taskEls: new Map(),
  };

  // ── Small helpers ──────────────────────────────────────────
  const $ = (sel, root = document) => root.querySelector(sel);

  function t(key, params = {}) {
    let text = (I18N[S.lang] && I18N[S.lang][key]) ?? I18N.en[key] ?? key;
    if (typeof text === "string") {
      for (const [k, v] of Object.entries(params)) text = text.replaceAll(`{${k}}`, v);
    }
    return text;
  }

  function h(tag, attrs = {}, ...children) {
    const el = tag === "svg" || tag === "circle" || tag === "defs" || tag === "linearGradient" || tag === "stop"
      ? document.createElementNS("http://www.w3.org/2000/svg", tag) : document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v === null || v === undefined || v === false) continue;
      if (k === "class") el.setAttribute("class", v);
      else if (k.startsWith("on")) el.addEventListener(k.slice(2), v);
      else if (k === "html") el.innerHTML = v;
      else el.setAttribute(k, v === true ? "" : v);
    }
    for (const child of children.flat()) {
      if (child === null || child === undefined || child === false) continue;
      el.append(child instanceof Node ? child : document.createTextNode(String(child)));
    }
    return el;
  }

  const ICONS = {
    download: '<path d="M12 3v12m-5-5 5 5 5-5"/><path d="M5 21h14"/>',
    folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
    logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
    youtube: '<rect x="2" y="5" width="20" height="14" rx="4"/><path d="m10 9 5 3-5 3z" fill="currentColor"/>',
    magnet: '<path d="M6 3v8a6 6 0 0 0 12 0V3"/><path d="M6 7h4M14 7h4M10 3v8a2 2 0 0 0 4 0V3"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    trash: '<path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m3 0v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M10 11v6M14 11v6"/>',
    play: '<path d="m7 4 13 8-13 8z"/>',
    archive: '<rect x="3" y="3" width="18" height="5" rx="1"/><path d="M5 8v11a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8M10 12h4"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/>',
    music: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
    video: '<rect x="2" y="6" width="14" height="12" rx="2"/><path d="m22 8-6 4 6 4z"/>',
    image: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-5-5L5 21"/>',
    doc: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>',
    upload: '<path d="M12 21V9m-5 5 5-5 5 5"/><path d="M5 3h14"/>',
    cookie: '<path d="M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5"/><path d="M8.5 8.5h.01M16 15.5h.01M12 12h.01M11 17h.01M7 14h.01"/>',
    copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    alert: '<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>',
    users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
    speed: '<path d="M12 14 16 10"/><path d="M3.3 19a10 10 0 1 1 17.4 0"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    refresh: '<path d="M21 12a9 9 0 1 1-2.6-6.4L21 8"/><path d="M21 3v5h-5"/>',
    lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/>',
    hdd: '<path d="M22 12H2M5.5 5h13L22 12v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-6z"/><path d="M6 16h.01M10 16h.01"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
    paste: '<path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
    seed: '<path d="M12 22V12"/><path d="M12 12C12 7 8 4 3 4c0 5 4 8 9 8zM12 12c0-4 3-7 8-7 0 4-3 7-8 7z"/>',
  };

  function icon(name) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("class", "i");
    svg.innerHTML = ICONS[name] || ICONS.file;
    return svg;
  }

  const nf = () => new Intl.NumberFormat(S.lang === "fa" ? "fa-IR" : "en-US", { maximumFractionDigits: 1 });
  const num = (n) => nf().format(n);

  function size(bytes) {
    if (!bytes) return num(0) + " B";
    const units = ["B", "KB", "MB", "GB", "TB"];
    let i = 0, v = bytes;
    while (v >= 1024 && i < units.length - 1) { v /= 1024; i++; }
    return num(v >= 100 || i === 0 ? Math.round(v) : Math.round(v * 10) / 10) + " " + units[i];
  }

  function duration(seconds) {
    if (seconds === null || seconds === undefined || seconds < 0) return "";
    seconds = Math.round(seconds);
    const hh = Math.floor(seconds / 3600), mm = Math.floor((seconds % 3600) / 60), ss = seconds % 60;
    if (hh) return `${num(hh)}${t("hour")} ${num(mm)}${t("min")}`;
    if (mm) return `${num(mm)}${t("min")} ${num(ss)}${t("sec")}`;
    return `${num(ss)}${t("sec")}`;
  }

  function clock(seconds) {
    seconds = Math.round(seconds || 0);
    const hh = Math.floor(seconds / 3600), mm = Math.floor((seconds % 3600) / 60), ss = seconds % 60;
    const pad = (x) => String(x).padStart(2, "0");
    return hh ? `${hh}:${pad(mm)}:${pad(ss)}` : `${mm}:${pad(ss)}`;
  }

  function date(ts) {
    if (!ts) return "";
    return new Intl.DateTimeFormat(S.lang === "fa" ? "fa-IR" : "en-GB", { dateStyle: "medium", timeStyle: "short" }).format(new Date(ts * 1000));
  }

  const storage = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* private mode */ } },
  };

  function errorText(data) {
    const key = data && data.error ? data.error : "network";
    return t("e_" + key, { d: (data && data.detail) || "" });
  }

  async function api(method, path, body, isForm = false) {
    const opts = { method, credentials: "same-origin", headers: {} };
    if (S.csrf) opts.headers["X-CSRF-Token"] = S.csrf;
    if (body !== undefined) {
      if (isForm) opts.body = body;
      else { opts.body = JSON.stringify(body); opts.headers["Content-Type"] = "application/json"; }
    }
    let response;
    try { response = await fetch(path, opts); } catch (e) { throw { error: "network" }; }
    let data = {};
    try { data = await response.json(); } catch (e) { data = {}; }
    if (!response.ok) {
      if (response.status === 401 && data.error === "login_required" && S.csrf) { S.csrf = null; boot(); }
      throw data.error ? data : { error: "network" };
    }
    return data;
  }

  function toast(text, kind = "") {
    const el = h("div", { class: `toast ${kind}` }, icon(kind === "ok" ? "check" : kind === "bad" ? "alert" : "info"), h("div", {}, text));
    $("#toasts").append(el);
    setTimeout(() => { el.classList.add("out"); setTimeout(() => el.remove(), 400); }, kind === "bad" ? 6000 : 3200);
  }

  function burst(from) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = from.getBoundingClientRect();
    const colors = ["#8b5cf6", "#22d3ee", "#f472b6", "#a3e635", "#fbbf24"];
    for (let i = 0; i < 26; i++) {
      const p = h("i", { class: "burst" });
      const angle = Math.random() * Math.PI * 2, dist = 50 + Math.random() * 90;
      p.style.left = rect.left + rect.width / 2 + "px";
      p.style.top = rect.top + rect.height / 2 + "px";
      p.style.background = colors[i % colors.length];
      p.style.setProperty("--dx", Math.cos(angle) * dist + "px");
      p.style.setProperty("--dy", Math.sin(angle) * dist + "px");
      p.style.setProperty("--r", Math.random() * 720 + "deg");
      document.body.append(p);
      setTimeout(() => p.remove(), 1100);
    }
  }

  function modal({ title, sub, body, actions }) {
    const root = $("#modal-root");
    const close = () => { back.remove(); document.removeEventListener("keydown", onKey); };
    const onKey = (e) => { if (e.key === "Escape") close(); };
    const back = h("div", { class: "modal-back", onclick: (e) => { if (e.target === back) close(); } },
      h("div", { class: "modal", role: "dialog", "aria-modal": "true" },
        h("header", {}, h("h3", {}, title), sub ? h("p", {}, sub) : null),
        body ? h("div", { class: "body" }, body) : null,
        h("footer", {}, ...actions(close))));
    root.append(back);
    document.addEventListener("keydown", onKey);
    return close;
  }

  function confirmBox(title, text, label, onYes) {
    modal({
      title, sub: text,
      actions: (close) => [
        h("span", { class: "spacer" }),
        h("button", { class: "btn ghost", onclick: close }, t("keep")),
        h("button", { class: "btn danger", onclick: () => { close(); onYes(); } }, icon("trash"), label),
      ],
    });
  }

  function busy(button, on) {
    if (!button) return;
    if (on) {
      button.disabled = true;
      button.prepend(h("span", { class: "spinner" }));
    } else {
      button.disabled = false;
      const spin = button.querySelector(".spinner");
      if (spin) spin.remove();
    }
  }

  async function copy(text) {
    try { await navigator.clipboard.writeText(text); toast(t("copied"), "ok"); }
    catch (e) {
      const area = h("textarea", {}, text);
      document.body.append(area); area.select();
      try { document.execCommand("copy"); toast(t("copied"), "ok"); } catch (err) { /* ignore */ }
      area.remove();
    }
  }

  // ── Language & theme ───────────────────────────────────────
  function applyLang(lang) {
    S.lang = lang === "fa" ? "fa" : "en";
    document.documentElement.lang = S.lang;
    document.documentElement.dir = S.lang === "fa" ? "rtl" : "ltr";
    document.title = t("brand");
  }

  function applyTheme(theme) {
    S.theme = theme === "light" ? "light" : "dark";
    document.documentElement.dataset.theme = S.theme;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", S.theme === "light" ? "#f3f1ff" : "#0a0a18");
    storage.set("ml-theme", S.theme);
  }

  async function setLang(lang, persist = true) {
    applyLang(lang);
    if (persist && S.csrf) {
      try { const r = await api("POST", "/api/settings", { lang: S.lang }); if (S.overview) S.overview.settings = r.settings; } catch (e) { /* keep local */ }
    }
    storage.set("ml-lang", S.lang);
    render();
  }

  // ── Boot & auth ────────────────────────────────────────────
  async function boot() {
    applyTheme(storage.get("ml-theme") || (window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark"));
    let info;
    try { info = await api("GET", "/api/session"); }
    catch (e) { showFatal(); return; }
    S.version = info.version;
    if (info.setup) { applyLang(storage.get("ml-lang") || "en"); return renderAuth("setup"); }
    if (!info.logged_in) { applyLang(storage.get("ml-lang") || info.lang); return renderAuth("login"); }
    S.csrf = info.csrf;
    S.username = info.username;
    if (S.authLang && S.authLang !== info.lang) {
      // The language picked on the login page wins over the one saved before.
      applyLang(S.authLang);
      try { await api("POST", "/api/settings", { lang: S.lang }); } catch (e) { /* keep it for this visit */ }
    } else {
      applyLang(info.lang);
    }
    S.authLang = null;
    await loadOverview();
    startEvents();
    render();
  }

  function showFatal() {
    const app = $("#app");
    app.className = "app";
    app.replaceChildren(h("div", { class: "auth" }, h("div", { class: "card" }, h("div", { class: "orbit-logo big" }, h("span"), h("span"), h("span")),
      h("p", {}, t("e_network")), h("button", { class: "btn", onclick: boot }, icon("refresh"), t("refresh")))));
  }

  function langSwitch(onChange) {
    return h("div", { class: "seg" },
      h("button", { class: S.lang === "fa" ? "on" : "", type: "button", onclick: () => onChange("fa") }, "فارسی"),
      h("button", { class: S.lang === "en" ? "on" : "", type: "button", onclick: () => onChange("en") }, "English"));
  }

  function forgotHint() {
    return h("div", { class: "hint forgot" }, t("forgot_hint"),
      h("div", {}, t("forgot_normal"), " ", h("code", { class: "mono" }, "sudo mega-leecher"), " → 13"),
      h("div", {}, t("forgot_docker"), " ", h("code", { class: "mono" }, "docker compose exec web python web.py reset-password")),
      h("div", {}, t("forgot_manual"), " ", h("code", { class: "mono" }, "python web.py reset-password")));
  }

  function strength(value) {
    let score = 0;
    if (value.length >= 8) score++;
    if (value.length >= 12) score++;
    if (/[A-Z]/.test(value) && /[a-z]/.test(value)) score++;
    if (/\d/.test(value)) score++;
    if (/[^A-Za-z0-9]/.test(value)) score++;
    return score;
  }

  function renderAuth(mode) {
    const app = $("#app");
    app.className = "app";
    const user = h("input", { class: "input ltr", name: "username", autocomplete: "username", required: true, maxlength: "32", spellcheck: "false", autocapitalize: "off" });
    const pass = h("input", { class: "input ltr", type: "password", name: "password", autocomplete: mode === "setup" ? "new-password" : "current-password", required: true, maxlength: "128" });
    const pass2 = h("input", { class: "input ltr", type: "password", autocomplete: "new-password", required: true, maxlength: "128" });
    const meter = h("i");
    const message = h("div", { class: "hint" });
    const submit = h("button", { class: "btn", type: "submit" }, icon(mode === "setup" ? "check" : "lock"), t(mode === "setup" ? "setup_btn" : "login_btn"));
    const card = h("div", { class: "card" });

    if (mode === "setup") {
      pass.addEventListener("input", () => {
        const s = strength(pass.value);
        meter.style.width = (s / 5) * 100 + "%";
        meter.style.background = ["#fb7185", "#fb7185", "#fbbf24", "#22d3ee", "#34d399", "#34d399"][s];
      });
    }

    const form = h("form", {
      onsubmit: async (e) => {
        e.preventDefault();
        message.textContent = "";
        if (mode === "setup" && pass.value !== pass2.value) { message.textContent = t("mismatch"); card.classList.add("shake"); setTimeout(() => card.classList.remove("shake"), 500); return; }
        busy(submit, true);
        S.authLang = S.lang;
        try {
          if (mode === "setup") await api("POST", "/api/setup", { username: user.value.trim(), password: pass.value, lang: S.lang });
          else await api("POST", "/api/login", { username: user.value.trim(), password: pass.value });
          storage.set("ml-lang", S.lang);
          await boot();
        } catch (err) {
          message.textContent = errorText(err);
          card.classList.add("shake");
          setTimeout(() => card.classList.remove("shake"), 500);
          busy(submit, false);
        }
      },
    },
      h("div", { class: "field" }, h("label", {}, t("username")), user, mode === "setup" ? h("span", { class: "hint" }, t("user_hint")) : null),
      h("div", { class: "field" }, h("label", {}, t("password")), pass,
        mode === "setup" ? h("div", { class: "strength" }, meter) : null,
        mode === "setup" ? h("span", { class: "hint" }, t("pass_hint")) : null),
      mode === "setup" ? h("div", { class: "field" }, h("label", {}, t("password2")), pass2) : null,
      message, submit,
      mode === "login" ? forgotHint() : null);

    card.append(
      h("div", { class: "lang-row" }, langSwitch((l) => { applyLang(l); S.authLang = l; storage.set("ml-lang", l); renderAuth(mode); })),
      h("div", { class: "orbit-logo big" }, h("span"), h("span"), h("span")),
      h("h1", {}, t(mode === "setup" ? "setup_title" : "login_title")),
      h("p", {}, t(mode === "setup" ? "setup_sub" : "login_sub")),
      form);
    app.replaceChildren(h("div", { class: "auth view" }, card));
    setTimeout(() => user.focus(), 50);
  }

  async function loadOverview(refreshIp = false) {
    try { S.overview = await api("GET", "/api/overview" + (refreshIp ? "?refresh_ip=1" : "")); }
    catch (e) { if (!S.overview) S.overview = null; }
  }

  function startEvents() {
    if (S.events) S.events.close();
    const source = new EventSource("/api/events");
    source.onmessage = (e) => {
      try { updateTasks(JSON.parse(e.data).tasks || []); } catch (err) { /* ignore a bad frame */ }
    };
    source.onerror = () => {
      if (source.readyState === EventSource.CLOSED) {
        setTimeout(async () => {
          try { const info = await api("GET", "/api/session"); if (info.logged_in) startEvents(); else boot(); }
          catch (err) { setTimeout(startEvents, 4000); }
        }, 2000);
      }
    };
    S.events = source;
  }

  // ── Shell ──────────────────────────────────────────────────
  function torrentOn() {
    return !S.overview || (S.overview.settings.torrent && S.overview.torrent_available);
  }

  function render() {
    if (!S.csrf) return;
    const app = $("#app");
    app.className = "app";
    S.taskEls = new Map();
    const views = [["download", "download"], ["files", "folder"], ["settings", "settings"]];
    const pill = h("span", { class: "pill" });
    const nav = h("nav", { class: "nav" }, pill, ...views.map(([name, ic]) =>
      h("button", { class: S.view === name ? "active" : "", "data-view": name, onclick: () => go(name) }, icon(ic), h("span", {}, t("nav_" + name)))));
    const top = h("header", { class: "topbar" },
      h("div", { class: "brand" }, h("div", { class: "orbit-logo" }, h("span"), h("span"), h("span")), h("span", { class: "name" }, h("b", {}, t("brand")))),
      nav,
      h("div", { class: "tools" },
        h("button", { class: "icon-btn", title: t("language"), onclick: () => setLang(S.lang === "fa" ? "en" : "fa") }, S.lang === "fa" ? "EN" : "FA"),
        h("button", { class: "icon-btn", title: t("theme"), onclick: () => { applyTheme(S.theme === "dark" ? "light" : "dark"); render(); } }, icon(S.theme === "dark" ? "sun" : "moon")),
        h("button", { class: "icon-btn", title: t("logout"), onclick: logout }, icon("logout"))));
    const main = h("main", { id: "view" });
    app.replaceChildren(ringDefs(), top, main,
      h("footer", { class: "footer" }, `Mega Leecher ${S.version}`));
    requestAnimationFrame(() => movePill(nav));
    if (S.navObserver) S.navObserver.disconnect();
    if (window.ResizeObserver) {
      S.navObserver = new ResizeObserver(() => movePill(nav));
      nav.querySelectorAll("button").forEach((b) => S.navObserver.observe(b));
    }
    window.onresize = () => movePill(nav);
    renderView();
  }

  function movePill(nav) {
    const active = nav.querySelector("button.active");
    const pill = nav.querySelector(".pill");
    if (!active || !pill) return;
    const navRect = nav.getBoundingClientRect(), r = active.getBoundingClientRect();
    const start = S.lang === "fa" ? navRect.right - r.right : r.left - navRect.left;
    pill.style.insetInlineStart = start + "px";
    pill.style.width = r.width + "px";
  }

  function ringDefs() {
    const svg = h("svg", { width: "0", height: "0", class: "hidden-defs", "aria-hidden": "true" });
    svg.style.position = "absolute";
    const grad = h("linearGradient", { id: "ringGrad", x1: "0", y1: "0", x2: "1", y2: "1" },
      h("stop", { offset: "0", "stop-color": "#8b5cf6" }), h("stop", { offset: ".55", "stop-color": "#22d3ee" }), h("stop", { offset: "1", "stop-color": "#f472b6" }));
    svg.append(h("defs", {}, grad));
    return svg;
  }

  function go(view) {
    if (S.view === view) return;
    S.view = view;
    const nav = $(".nav");
    nav.querySelectorAll("button").forEach((b) => b.classList.toggle("active", b.dataset.view === view));
    renderView();
    movePill(nav);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderView() {
    const main = $("#view");
    if (!main) return;
    S.taskEls = new Map();
    const builder = { download: viewDownload, files: viewFiles, settings: viewSettings }[S.view];
    main.replaceChildren(h("div", { class: "view" }, builder()));
  }

  async function logout() {
    try { await api("POST", "/api/logout", {}); } catch (e) { /* signed out anyway */ }
    if (S.events) S.events.close();
    S.csrf = null; S.overview = null;
    boot();
  }

  // ── Download view ──────────────────────────────────────────
  function linkKind(text) {
    text = text.trim();
    if (/^magnet:\?/i.test(text)) return "magnet";
    if (/^(https?:\/\/)?([\w-]+\.)*(youtube\.com|youtu\.be|youtube-nocookie\.com)\//i.test(text)) return "youtube";
    return null;
  }

  function viewDownload() {
    const torrents = torrentOn();
    const kindBadge = h("span", { class: "badge kind idle" }, icon("link"), t("kind_none"));
    const input = h("input", { type: "text", placeholder: t(torrents ? "omni_ph" : "omni_ph_yt"), autocomplete: "off", spellcheck: "false", "aria-label": t(torrents ? "omni_ph" : "omni_ph_yt") });
    const goBtn = h("button", { class: "btn", onclick: () => submit() }, icon("download"), t("go"));
    const omni = h("div", { class: "omni" }, h("div", { class: "omni-inner" }, kindBadge, input, goBtn));
    const result = h("div", { class: "result" });
    const fileInput = h("input", { type: "file", accept: ".torrent,application/x-bittorrent", class: "hidden", onchange: () => { if (fileInput.files[0]) addTorrentFile(fileInput.files[0]); fileInput.value = ""; } });

    const refreshKind = () => {
      const kind = linkKind(input.value);
      kindBadge.replaceChildren(icon(kind === "youtube" ? "youtube" : kind === "magnet" ? "magnet" : "link"), t(kind ? "kind_" + kind : "kind_none"));
      kindBadge.classList.toggle("idle", !kind);
    };
    input.addEventListener("input", refreshKind);
    input.addEventListener("focus", () => omni.classList.add("focus"));
    input.addEventListener("blur", () => omni.classList.remove("focus"));
    input.addEventListener("keydown", (e) => { if (e.key === "Enter") submit(); });

    async function submit() {
      const text = input.value.trim();
      const kind = linkKind(text);
      if (!kind || (kind === "magnet" && !torrents)) { toast(kind ? t("e_torrent_disabled") : t("unknown_link"), "bad"); omni.classList.add("shake"); setTimeout(() => omni.classList.remove("shake"), 500); return; }
      if (kind === "youtube") return analyze(text.startsWith("http") ? text : "https://" + text, result, goBtn);
      busy(goBtn, true);
      const form = new FormData();
      form.append("magnet", text);
      try { await api("POST", "/api/torrent", form, true); toast(t("torrent_added"), "ok"); input.value = ""; refreshKind(); }
      catch (err) { toast(errorText(err), "bad"); }
      busy(goBtn, false);
    }

    const foot = h("div", { class: "omni-foot" },
      navigator.clipboard && navigator.clipboard.readText ? h("button", { onclick: async () => { try { input.value = (await navigator.clipboard.readText()).trim(); refreshKind(); input.focus(); } catch (e) { input.focus(); } } }, icon("paste"), t("paste")) : null,
      torrents ? h("button", { onclick: () => fileInput.click() }, icon("magnet"), t("pick_torrent")) : null,
      fileInput);

    setupDrop(torrents);
    const tasksBox = h("div", { class: "tasks", id: "tasks" });
    const head = h("div", { class: "section-head" }, h("h2", {}, t("downloads")), h("span", { class: "count", id: "task-count" }, num(S.tasks.length)), h("span", { class: "spacer" }),
      h("button", { class: "btn ghost small", onclick: async () => { try { await api("DELETE", "/api/tasks"); } catch (e) { toast(errorText(e), "bad"); } } }, icon("check"), t("clear_finished")));

    const wrap = h("div", {},
      h("section", { class: "hero" },
        h("h1", {}, h("span", { class: "word" }, t("hero_1")), " ", h("span", { class: "word" }, t("hero_2")), " ", h("span", { class: "word grad" }, t("hero_3"))),
        h("p", {}, t(torrents ? "hero_sub" : "hero_sub_yt")),
        omni, foot),
      result, head, tasksBox);
    setTimeout(() => { fillTasks(); }, 0);
    return wrap;
  }

  let dropBound = false;
  function setupDrop() {
    if (dropBound) return;
    dropBound = true;
    const veil = h("div", { class: "drop-veil" }, h("div", {}, t("drop_here")));
    document.body.append(veil);
    let depth = 0;
    const hasFiles = (e) => e.dataTransfer && Array.from(e.dataTransfer.types || []).includes("Files");
    window.addEventListener("dragenter", (e) => { if (!hasFiles(e) || !S.csrf || !torrentOn()) return; depth++; veil.firstChild.textContent = t("drop_here"); veil.classList.add("on"); });
    window.addEventListener("dragleave", () => { depth = Math.max(0, depth - 1); if (!depth) veil.classList.remove("on"); });
    window.addEventListener("dragover", (e) => { if (hasFiles(e)) e.preventDefault(); });
    window.addEventListener("drop", (e) => {
      if (!hasFiles(e)) return;
      e.preventDefault();
      depth = 0; veil.classList.remove("on");
      if (!S.csrf || !torrentOn()) return;
      const file = Array.from(e.dataTransfer.files).find((f) => /\.torrent$/i.test(f.name));
      if (file) addTorrentFile(file); else toast(t("e_torrent_invalid"), "bad");
    });
  }

  async function addTorrentFile(file) {
    const form = new FormData();
    form.append("file", file, file.name);
    try { await api("POST", "/api/torrent", form, true); toast(t("torrent_added"), "ok"); if (S.view !== "download") go("download"); }
    catch (err) { toast(errorText(err), "bad"); }
  }

  async function analyze(url, result, button) {
    busy(button, true);
    result.replaceChildren(h("div", { class: "card video" },
      h("div", { class: "thumb skeleton" }),
      h("div", {}, h("div", { class: "skeleton sk-line w80" }), h("div", { class: "skeleton sk-line w60" }), h("div", { class: "hint" }, t("analyzing")),
        h("div", { class: "sk-chips" }, h("div", { class: "skeleton" }), h("div", { class: "skeleton" }), h("div", { class: "skeleton" })))));
    try {
      const info = await api("POST", "/api/youtube/info", { url });
      result.replaceChildren(videoCard(info, result));
    } catch (err) {
      result.replaceChildren();
      toast(errorText(err), "bad");
    }
    busy(button, false);
  }

  function videoCard(info, result) {
    const limitMb = (S.overview && S.overview.settings.max_size_mb) || 0;
    const chips = QUALITY_ORDER.map((q, i) => {
      const bytes = info.sizes[q];
      const unavailable = bytes === null || bytes === undefined;
      const over = !unavailable && limitMb && bytes > limitMb * 1048576;
      const label = q === "mp3" ? "MP3" : q === "2160" ? "4K" : q + "p";
      const note = unavailable ? t("not_available") : over ? t("over_limit") : bytes ? h("span", { class: "ltr" }, "~" + size(bytes)) : t("size_unknown");
      const chip = h("button", { class: "q", disabled: Boolean(unavailable || over), onclick: () => start(q, bytes, chip) },
        h("b", {}, label), h("small", {}, q === "mp3" ? [t("q_mp3"), " · ", note] : note),
        q === "2160" && !unavailable ? h("span", { class: "tag" }, "UHD") : null);
      chip.style.animationDelay = i * 60 + "ms";
      return chip;
    });

    async function start(quality, bytes, chip) {
      busy(chip, true);
      try {
        await api("POST", "/api/youtube/download", { url: info.url, quality, title: info.title, size: bytes || 0 });
        toast(t("added"), "ok");
        burst(chip);
        card.style.transition = "opacity .4s, transform .4s";
        card.style.opacity = "0";
        card.style.transform = "translateY(-10px) scale(.98)";
        setTimeout(() => result.replaceChildren(), 400);
      } catch (err) { toast(errorText(err), "bad"); busy(chip, false); }
    }

    const thumb = h("div", { class: "thumb" });
    if (info.id) thumb.append(h("img", { src: `https://i.ytimg.com/vi/${info.id}/hqdefault.jpg`, alt: "", loading: "lazy", referrerpolicy: "no-referrer", onerror: (e) => e.target.remove() }));
    if (info.duration) thumb.append(h("span", { class: "dur mono" }, clock(info.duration)));

    const cookies = info.cookies || {};
    let tip = null;
    if (!cookies.present || cookies.expired) {
      tip = h("div", { class: "cookie-tip" }, icon("cookie"), h("span", {}, t(cookies.expired ? "cookies_expired_tip" : "cookies_missing")),
        h("button", { class: "btn ghost small", onclick: () => go("settings") }, t("open_settings")));
    }
    const card = h("div", { class: "card video" }, thumb,
      h("div", {}, h("h3", { class: "bidi" }, info.title), h("div", { class: "hint" }, t("pick_quality")), h("div", { class: "qualities" }, chips), tip));
    return card;
  }

  // ── Tasks ──────────────────────────────────────────────────
  function fillTasks() {
    const box = $("#tasks");
    if (!box) return;
    box.replaceChildren();
    S.taskEls = new Map();
    updateTasks(S.tasks, true);
  }

  function updateTasks(list, initial = false) {
    const previous = S.known;
    S.known = {};
    for (const task of list) {
      S.known[task.id] = task.state;
      if (!initial && previous[task.id] && previous[task.id] !== "done" && task.state === "done") {
        toast(`${t("task_done")}: ${task.title}`, "ok");
        const el = S.taskEls.get(task.id);
        if (el) setTimeout(() => burst(el.querySelector(".ring")), 50);
      }
      if (task.state === "select" && !S.offered.has(task.id)) {
        S.offered.add(task.id);
        setTimeout(() => chooseFiles(task), 200);
      }
    }
    S.tasks = list;
    const count = $("#task-count");
    if (count) count.textContent = num(list.filter((x) => !["done", "failed", "cancelled"].includes(x.state)).length);
    const box = $("#tasks");
    if (!box) return;

    const ids = new Set(list.map((x) => x.id));
    for (const [id, el] of S.taskEls) if (!ids.has(id)) { el.remove(); S.taskEls.delete(id); }
    if (!list.length) {
      if (!box.querySelector(".empty")) box.replaceChildren(h("div", { class: "card empty" }, h("div", { class: "orb" }, icon("download")), t("no_tasks")));
      return;
    }
    const empty = box.querySelector(".empty");
    if (empty) empty.remove();
    list.forEach((task, index) => {
      let el = S.taskEls.get(task.id);
      if (!el) { el = buildTask(task); S.taskEls.set(task.id, el); }
      fillTask(el, task);
      if (box.children[index] !== el) box.insertBefore(el, box.children[index] || null);
    });
  }

  function buildTask(task) {
    const circle = 2 * Math.PI * 27;
    const bar = h("circle", { class: "bar", cx: "32", cy: "32", r: "27", "stroke-dasharray": circle.toFixed(1), "stroke-dashoffset": circle.toFixed(1) });
    const ring = h("div", { class: "ring" }, h("svg", { viewBox: "0 0 64 64" }, h("circle", { class: "track", cx: "32", cy: "32", r: "27" }), bar), h("div", { class: "center" }));
    const el = h("div", { class: "card task" }, ring,
      h("div", { class: "body" }, h("div", { class: "title bidi" }), h("div", { class: "meta" }), h("div", { class: "bar-line" }, h("i")), h("div", { class: "err" })),
      h("div", { class: "actions" }));
    el._circle = circle;
    return el;
  }

  function fillTask(el, task) {
    const active = !["done", "failed", "cancelled"].includes(task.state);
    const pct = task.total ? Math.min(100, (task.downloaded / task.total) * 100) : 0;
    const known = task.state === "running" && task.total > 0;
    el.className = `card task ${task.state}`;
    const ring = el.querySelector(".ring");
    const bar = ring.querySelector(".bar");
    const center = ring.querySelector(".center");
    ring.classList.toggle("spin", active && !known && task.state !== "select");
    let offset = el._circle;
    if (task.state === "done") offset = 0;
    else if (known || task.state === "processing") offset = el._circle * (1 - (task.state === "processing" ? 1 : pct / 100));
    else if (active) offset = el._circle * 0.72;
    bar.setAttribute("stroke-dashoffset", offset.toFixed(1));
    const centerKey = task.state === "done" ? "check" : task.state === "failed" ? "alert" : task.state === "cancelled" ? "x"
      : task.state === "select" ? "list" : known ? null : task.kind === "youtube" ? "youtube" : "magnet";
    if (centerKey) { if (center.dataset.icon !== centerKey) { center.replaceChildren(icon(centerKey)); center.dataset.icon = centerKey; } }
    else { center.dataset.icon = ""; center.textContent = num(Math.floor(pct)) + "%"; }

    const title = el.querySelector(".title");
    if (title.textContent !== task.title) { title.textContent = task.title; title.title = task.title; }

    const meta = el.querySelector(".meta");
    const parts = [h("span", {}, h("i", { class: "dot" + (active ? " live" : "") }), t("st_" + task.state))];
    if (task.kind === "youtube" && task.detail) parts.push(h("span", {}, icon("youtube"), task.detail === "mp3" ? "MP3" : task.detail === "2160" ? "4K" : task.detail + "p"));
    if (task.total) parts.push(h("span", { class: "ltr" }, icon("hdd"), task.state === "done" || !task.downloaded ? size(task.total) : `${size(task.downloaded)} / ${size(task.total)}`));
    if (task.state === "running" && task.speed) parts.push(h("span", { class: "ltr" }, icon("speed"), size(task.speed) + "/s"));
    if (task.state === "running" && task.eta !== null && task.eta !== undefined) parts.push(h("span", {}, icon("clock"), duration(task.eta) + " " + t("left")));
    if (task.kind === "torrent" && active && task.peers !== null && task.peers !== undefined) parts.push(h("span", {}, icon("users"), `${num(task.peers)} ${t("peers")} · ${num(task.seeds || 0)} ${t("seeds")}`));
    meta.replaceChildren(...parts);
    meta.querySelectorAll(".dot").forEach((d) => { d.style.color = task.state === "failed" ? "var(--red)" : task.state === "done" ? "var(--green)" : task.state === "cancelled" ? "var(--faint)" : "var(--cyan)"; });

    const line = el.querySelector(".bar-line");
    line.classList.toggle("hidden", !active);
    line.classList.toggle("indeterminate", active && !known && task.state !== "processing");
    line.querySelector("i").style.width = (task.state === "processing" ? 100 : pct) + "%";

    el.querySelector(".err").textContent = task.state === "failed" ? errorText({ error: task.error, detail: task.error_detail }) : "";

    const actions = el.querySelector(".actions");
    const signature = task.state + "|" + (task.result || "");
    if (actions.dataset.sig !== signature) {
      actions.dataset.sig = signature;
      const buttons = [];
      if (task.state === "select") buttons.push(h("button", { class: "btn small", onclick: () => chooseFiles(S.tasks.find((x) => x.id === task.id) || task) }, icon("list"), t("choose_files")));
      if (active) buttons.push(h("button", { class: "btn ghost small", onclick: async () => { try { await api("POST", `/api/tasks/${task.id}/cancel`, {}); } catch (e) { toast(errorText(e), "bad"); } } }, icon("x"), t("cancel")));
      if (task.state === "done" && task.result) {
        buttons.push(h("a", { class: "btn small", href: "/dl?path=" + encodeURIComponent(task.result), download: "" }, icon("download"), t("download")));
        buttons.push(h("button", { class: "icon-btn", title: t("show_files"), onclick: () => { const parts = task.result.split("/"); S.path = parts.slice(0, -1).join("/"); go("files"); } }, icon("folder")));
      }
      if (!active) buttons.push(h("button", { class: "icon-btn", title: t("remove"), onclick: async () => { try { await api("DELETE", `/api/tasks/${task.id}`); } catch (e) { toast(errorText(e), "bad"); } } }, icon("x")));
      actions.replaceChildren(...buttons);
    }
  }

  function chooseFiles(task) {
    if (!task || task.state !== "select" || !task.choices) return;
    if (document.querySelector(".modal-back")) return;
    const boxes = [];
    const total = h("b", { class: "ltr" });
    const recount = () => {
      const sum = task.choices.reduce((acc, c, i) => acc + (boxes[i].checked ? c.size : 0), 0);
      total.textContent = size(sum);
    };
    const list = task.choices.map((choice, i) => {
      const box = h("input", { type: "checkbox", checked: true, onchange: recount });
      boxes.push(box);
      return h("label", { class: "pick" }, box, h("span", { class: "p" }, choice.path), h("span", { class: "s ltr" }, size(choice.size)));
    });
    recount();
    modal({
      title: t("select_title"), sub: task.title,
      body: h("div", {}, h("div", { class: "row" },
        h("button", { class: "btn ghost small", onclick: () => { boxes.forEach((b) => { b.checked = true; }); recount(); } }, t("select_all")),
        h("button", { class: "btn ghost small", onclick: () => { boxes.forEach((b) => { b.checked = false; }); recount(); } }, t("select_none"))), ...list),
      actions: (close) => [
        h("span", { class: "hint" }, t("selected_size"), " ", total),
        h("span", { class: "spacer" }),
        h("button", { class: "btn ghost", onclick: close }, t("keep")),
        h("button", { class: "btn", onclick: async (e) => {
          const files = task.choices.filter((c, i) => boxes[i].checked).map((c) => c.index);
          if (!files.length) { toast(t("e_nothing_selected"), "bad"); return; }
          busy(e.currentTarget, true);
          try { await api("POST", `/api/tasks/${task.id}/select`, { files }); close(); }
          catch (err) { toast(errorText(err), "bad"); busy(e.currentTarget, false); }
        } }, icon("download"), t("start")),
      ],
    });
  }

  // ── Files view ─────────────────────────────────────────────
  function viewFiles() {
    const usageBox = h("div", { class: "card" });
    const listBox = h("div", { class: "file-list" });
    const crumbs = h("div", { class: "crumbs" });
    const wrap = h("div", { class: "stack" },
      h("section", { class: "hero" }, h("h1", {}, h("span", { class: "word grad" }, t("files_title"))), h("p", {}, t("files_sub"))),
      usageBox,
      h("div", { class: "card" },
        h("div", { class: "row" }, crumbs, h("span", { class: "spacer" }),
          h("button", { class: "btn ghost small", onclick: () => load() }, icon("refresh"), t("refresh")),
          h("button", { class: "btn danger small", onclick: () => confirmBox(t("del_q"), t("del_all_q"), t("delete_all"), async () => {
            try { await api("POST", "/api/files/delete-all", {}); toast(t("deleted"), "ok"); S.path = ""; load(); } catch (e) { toast(errorText(e), "bad"); }
          }) }, icon("trash"), t("delete_all"))),
        listBox));

    function drawUsage(u) {
      const mine = u.used, other = Math.max(0, u.total - u.free - u.used);
      const meter = h("div", { class: "meter" }, h("i", { class: "mine" }), h("i", { class: "other" }));
      meter.children[0].style.width = (mine / u.total) * 100 + "%";
      meter.children[1].style.width = (other / u.total) * 100 + "%";
      usageBox.replaceChildren(h("div", { class: "usage" },
        h("div", {}, h("div", { class: "big ltr" }, size(mine)), h("div", { class: "hint" }, t("used_by_downloads"))),
        h("div", {}, meter, h("div", { class: "legend" },
          h("span", {}, h("i", { class: "l1" }), `${t("used_by_downloads")}: `, h("b", { class: "ltr" }, size(mine))),
          h("span", {}, h("i", { class: "l2" }), `${t("used_other")}: `, h("b", { class: "ltr" }, size(other))),
          h("span", {}, h("i", { class: "l3" }), `${t("free")}: `, h("b", { class: "ltr" }, size(u.free)))))));
    }

    function drawCrumbs() {
      const parts = S.path ? S.path.split("/") : [];
      const items = [h("button", { onclick: () => { S.path = ""; load(); } }, icon("hdd"), " ", t("root"))];
      parts.forEach((part, i) => {
        items.push(h("span", { class: "sep" }, S.lang === "fa" ? "‹" : "›"));
        items.push(h("button", { class: "bidi", onclick: () => { S.path = parts.slice(0, i + 1).join("/"); load(); } }, part));
      });
      crumbs.replaceChildren(...items);
    }

    const KIND_ICON = { folder: "folder", video: "video", audio: "music", image: "image", archive: "archive", document: "doc", other: "file" };

    function entryRow(entry, i) {
      const link = "/dl?path=" + encodeURIComponent(entry.path);
      const name = h("div", { class: "name bidi" + (entry.dir ? " link" : ""), onclick: entry.dir ? () => { S.path = entry.path; load(); } : null }, entry.name);
      const acts = [];
      if (entry.dir) acts.push(h("a", { class: "btn ghost small", href: link, download: "" }, icon("archive"), t("zip")));
      else {
        if (entry.inline) acts.push(h("a", { class: "icon-btn", href: link + "&inline=1", target: "_blank", rel: "noopener", title: t("open") }, icon("play")));
        acts.push(h("a", { class: "btn small", href: link, download: "" }, icon("download"), t("download")));
      }
      acts.push(h("button", { class: "icon-btn", title: t("delete"), onclick: () => confirmBox(t("del_q"), t("del_file_q", { name: entry.name }), t("delete"), async () => {
        try { await api("POST", "/api/files/delete", { path: entry.path }); toast(t("deleted"), "ok"); load(); } catch (e) { toast(errorText(e), "bad"); }
      }) }, icon("trash")));
      const row = h("div", { class: "file" },
        h("div", { class: `ficon k-${entry.kind}` }, icon(KIND_ICON[entry.kind] || "file")),
        h("div", {}, name, h("div", { class: "info" }, h("span", { class: "ltr" }, size(entry.size)), " · ", date(entry.mtime))),
        h("div", { class: "acts" }, acts));
      row.style.animationDelay = Math.min(i, 12) * 35 + "ms";
      return row;
    }

    async function load() {
      drawCrumbs();
      try {
        const data = await api("GET", "/api/files?path=" + encodeURIComponent(S.path));
        drawUsage(data.usage);
        listBox.replaceChildren(...(data.entries.length ? data.entries.map(entryRow)
          : [h("div", { class: "empty" }, h("div", { class: "orb" }, icon("folder")), t("folder_empty"))]));
      } catch (err) {
        if (err.error === "not_found" && S.path) { S.path = ""; return load(); }
        toast(errorText(err), "bad");
      }
    }
    setTimeout(load, 0);
    return wrap;
  }

  // ── Settings view ──────────────────────────────────────────
  function viewSettings() {
    const o = S.overview || { settings: { lang: S.lang, max_size_mb: 0, torrent: true }, addresses: [], cookies: {}, port: 9097 };
    const settings = o.settings;

    const look = h("div", { class: "card" }, h("h3", {}, icon("globe"), t("set_look")), h("p", { class: "sub" }, t("set_look_sub")),
      h("div", { class: "setting" }, h("div", { class: "txt" }, h("b", {}, t("lang_label"))), langSwitch((l) => setLang(l))),
      h("div", { class: "setting" }, h("div", { class: "txt" }, h("b", {}, t("theme_label"))),
        h("div", { class: "seg" },
          h("button", { class: S.theme === "dark" ? "on" : "", onclick: () => { applyTheme("dark"); render(); } }, t("dark")),
          h("button", { class: S.theme === "light" ? "on" : "", onclick: () => { applyTheme("light"); render(); } }, t("light")))));

    const limitOn = h("button", { class: "switch" + (settings.max_size_mb ? " on" : ""), "aria-label": t("limit_label") });
    const limitValue = h("input", { class: "input ltr", type: "number", min: "0.1", step: "0.5", value: settings.max_size_mb ? String(Math.round((settings.max_size_mb / 1024) * 10) / 10) : "2" });
    const limitRow = h("div", { class: "size-input" + (settings.max_size_mb ? "" : " hidden") }, limitValue, h("span", {}, t("gb")),
      h("button", { class: "btn small", onclick: () => saveLimit(true) }, t("save")));
    limitOn.addEventListener("click", () => {
      const on = !limitOn.classList.contains("on");
      limitOn.classList.toggle("on", on);
      limitRow.classList.toggle("hidden", !on);
      if (!on) saveLimit(false);
    });
    async function saveLimit(on) {
      const gb = parseFloat(limitValue.value);
      const mb = on ? Math.max(1, Math.round((isFinite(gb) ? gb : 0) * 1024)) : 0;
      try { const r = await api("POST", "/api/settings", { max_size_mb: mb }); o.settings = r.settings; toast(t("saved"), "ok"); }
      catch (e) { toast(errorText(e), "bad"); }
    }
    const torrentSwitch = h("button", { class: "switch" + (settings.torrent ? " on" : ""), "aria-label": t("torrent_label"),
      onclick: async () => {
        const on = !torrentSwitch.classList.contains("on");
        try { const r = await api("POST", "/api/settings", { torrent: on }); o.settings = r.settings; torrentSwitch.classList.toggle("on", on); toast(t("saved"), "ok"); }
        catch (e) { toast(errorText(e), "bad"); }
      } });
    const downloads = h("div", { class: "card" }, h("h3", {}, icon("download"), t("set_dl")), h("p", { class: "sub" }, t("set_dl_sub")),
      h("div", { class: "setting" }, h("div", { class: "txt" }, h("b", {}, t("limit_label")), h("span", {}, t("limit_hint")), limitRow), limitOn),
      h("div", { class: "setting" }, h("div", { class: "txt" }, h("b", {}, t("torrent_label")), h("span", {}, t("torrent_hint")),
        h("div", { class: "hint" }, "⚠ ", t("torrent_warn")),
        o.torrent_available === false ? h("div", { class: "err hint" }, t("e_torrent_unavailable")) : null), torrentSwitch));

    const cookieBox = h("div", {});
    const cookieFile = h("input", { type: "file", class: "hidden", accept: ".txt,text/plain", onchange: async () => {
      const file = cookieFile.files[0];
      cookieFile.value = "";
      if (!file) return;
      const form = new FormData();
      form.append("file", file, file.name);
      try { const r = await api("POST", "/api/cookies", form, true); o.cookies = r.cookies; toast(t("ck_saved"), "ok"); drawCookies(); }
      catch (e) { toast(errorText(e), "bad"); }
    } });
    function drawCookies() {
      const c = o.cookies || {};
      let badge;
      if (!c.present) badge = h("span", { class: "badge" }, t("ck_none"));
      else if (!c.valid) badge = h("span", { class: "badge bad" }, t("ck_broken"));
      else if (c.expired) badge = h("span", { class: "badge bad" }, h("i", { class: "dot" }), t("ck_expired"));
      else badge = h("span", { class: "badge ok" }, h("i", { class: "dot live" }), t("ck_active"));
      const details = c.valid ? h("div", { class: "hint" }, t("ck_count", { n: num(c.count) }), " · ", t(c.logged_in ? "ck_login_yes" : "ck_login_no"), " · ", t("ck_updated"), " ", date(c.updated)) : null;
      cookieBox.replaceChildren(...[h("div", { class: "row" }, badge, h("span", { class: "spacer" }),
        h("button", { class: "btn small", onclick: () => cookieFile.click() }, icon("upload"), t("ck_upload")),
        c.present ? h("button", { class: "btn ghost small", onclick: async () => {
          try { const r = await api("DELETE", "/api/cookies"); o.cookies = r.cookies; toast(t("ck_deleted"), "ok"); drawCookies(); } catch (e) { toast(errorText(e), "bad"); }
        } }, icon("trash"), t("ck_delete")) : null), details].filter(Boolean));
    }
    drawCookies();
    const cookiesCard = h("div", { class: "card" }, h("h3", {}, icon("cookie"), t("set_cookies")), h("p", { class: "sub" }, t("set_cookies_sub")),
      cookieBox, cookieFile, h("div", { class: "hint" }, h("b", {}, t("ck_guide"))), h("ol", { class: "steps" }, t("ck_steps").map((s) => h("li", {}, s))));

    const addrList = h("div", {});
    function drawAddresses() {
      const items = (o.addresses || []).map((a) => h("div", { class: "addr" },
        h("div", { class: "spacer" }, h("div", { class: "what" }, t("a_" + a.kind, { port: num(o.port) })), h("a", { class: "mono", href: a.url, target: "_blank", rel: "noopener" }, a.url)),
        h("button", { class: "icon-btn", title: t("copy"), onclick: () => copy(a.url) }, icon("copy"))));
      const here = location.origin;
      if (!(o.addresses || []).some((a) => a.url === here)) {
        items.unshift(h("div", { class: "addr" }, h("div", { class: "spacer" }, h("div", { class: "what" }, t("a_current")), h("span", { class: "mono" }, here)),
          h("button", { class: "icon-btn", title: t("copy"), onclick: () => copy(here) }, icon("copy"))));
      }
      if (o.docker) items.push(h("p", { class: "hint" }, t("a_docker", { port: o.port })));
      addrList.replaceChildren(...items);
    }
    drawAddresses();
    const addrCard = h("div", { class: "card" }, h("div", { class: "row" }, h("h3", {}, icon("globe"), t("set_addr")), h("span", { class: "spacer" }),
      h("button", { class: "icon-btn", title: t("refresh"), onclick: async () => { await loadOverview(true); Object.assign(o, S.overview || {}); drawAddresses(); } }, icon("refresh"))),
      h("p", { class: "sub" }, t("set_addr_sub")), addrList);

    const cur = h("input", { class: "input ltr", type: "password", autocomplete: "current-password" });
    const nw = h("input", { class: "input ltr", type: "password", autocomplete: "new-password" });
    const nw2 = h("input", { class: "input ltr", type: "password", autocomplete: "new-password" });
    const pwBtn = h("button", { class: "btn", type: "submit" }, icon("lock"), t("change_password"));
    const account = h("div", { class: "card" }, h("h3", {}, icon("lock"), t("set_account")), h("p", { class: "sub" }, t("set_account_sub")),
      h("div", { class: "row" }, h("span", { class: "badge" }, icon("users"), h("span", { class: "ltr" }, S.username || o.username || ""))),
      h("form", { class: "stack", onsubmit: async (e) => {
        e.preventDefault();
        if (nw.value !== nw2.value) { toast(t("mismatch"), "bad"); return; }
        busy(pwBtn, true);
        try { await api("POST", "/api/password", { current: cur.value, password: nw.value }); cur.value = nw.value = nw2.value = ""; toast(t("password_changed"), "ok"); await boot(); }
        catch (err) { toast(errorText(err), "bad"); }
        busy(pwBtn, false);
      } },
        h("div", { class: "field" }, h("label", {}, t("current_password")), cur),
        h("div", { class: "field" }, h("label", {}, t("new_password")), nw),
        h("div", { class: "field" }, h("label", {}, t("password2")), nw2),
        h("div", { class: "row" }, pwBtn, h("button", { class: "btn ghost", type: "button", onclick: logout }, icon("logout"), t("logout")))),
      forgotHint());

    const about = h("div", { class: "card" }, h("h3", {}, icon("info"), t("about")),
      h("div", { class: "setting" }, h("div", { class: "txt" }, h("b", {}, t("version"))), h("span", { class: "mono" }, S.version)),
      h("div", { class: "setting" }, h("div", { class: "txt" }, h("b", {}, t("source"))),
        h("a", { href: "https://github.com/rezarg-dev/Mega-leecher", target: "_blank", rel: "noopener", class: "mono" }, "github.com/rezarg-dev/Mega-leecher")));

    setTimeout(async () => { await loadOverview(); if (S.overview) { Object.assign(o, S.overview); drawCookies(); drawAddresses(); } }, 0);
    return h("div", { class: "stack" },
      h("section", { class: "hero" }, h("h1", {}, h("span", { class: "word grad" }, t("nav_settings")))),
      h("div", { class: "cols" }, look, downloads), cookiesCard, h("div", { class: "cols" }, addrCard, account), about);
  }

  // Keep the overview (cookie state, settings) fresh while the panel is open.
  setInterval(() => { if (S.csrf && document.visibilityState === "visible" && S.view === "download") loadOverview(); }, 60000);

  document.addEventListener("DOMContentLoaded", boot);
})();
