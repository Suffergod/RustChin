/* ============================================================
   RustChin: Settings & Typography Studio Logic
   Multi-Font Calibration, Horizontal Site Controls, Live Sync
   ============================================================ */

const SITES = [
  { host: "chatgpt.com",           name: "ChatGPT",    nameFa: "چت‌جی‌پی‌تی", color: "#10A37F", logo: "../icons/chatgpt.svg" },
  { host: "claude.ai",             name: "Claude",     nameFa: "کلاد",       color: "#D97757", logo: "../icons/claude.svg" },
  { host: "gemini.google.com",     name: "Gemini",     nameFa: "جمنای",      color: "#8E75B2", logo: "../icons/gemini.svg", extraOptionalOrigins: ["https://*.scf.usercontent.goog/*"] },
  { host: "notebook.google.com",   name: "Gemini Notebook", nameFa: "جمنای نوت‌بوک", color: "#34A853", logo: "../icons/notebooklm.svg", altHost: "notebooklm.google.com" },
  { host: "chat.deepseek.com",     name: "DeepSeek",   nameFa: "دیپ‌سیک",    color: "#4D6BFE", logo: "../icons/deepseek.svg" },
  { host: "copilot.microsoft.com", name: "Copilot",    nameFa: "کوپایلت",   color: "#0EA5E9", logo: "../icons/copilot.svg", altHost: "copilot.com" },
  { host: "perplexity.ai",         name: "Perplexity", nameFa: "پرپلکسیتی", color: "#1FB8CD", logo: "../icons/perplexity.svg" },
  { host: "poe.com",               name: "Poe",        nameFa: "پو",        color: "#A855F7", logo: "../icons/poe.svg" },
  { host: "chat.qwen.ai",          name: "Qwen",       nameFa: "کوئن",         color: "#082DFF", logo: "../icons/qwen.svg" },
  { host: "grok.com",              name: "Grok",       nameFa: "گراک",         color: "#27272A", logo: "../icons/grok.svg" },
  { host: "aistudio.google.com",   name: "AI Studio",  nameFa: "ای‌آی استودیو", color: "#1A73E8", logo: "../icons/aistudio.svg" },
  { host: "chat.z.ai",             name: "Z.ai",       nameFa: "زد‌ای‌آی",      color: "#64748B", logo: "../icons/zai.svg" },
  { host: "duck.ai",               name: "Duck.ai",    nameFa: "داک‌ای‌آی",     color: "#DE5833", logo: "../icons/duckai.svg" },
  { host: "t3.chat",               name: "T3 Chat",    nameFa: "تی‌۳ چت",      color: "#C0326E", logo: "../icons/t3.svg" },
  { host: "kimi.com",              name: "Kimi",       nameFa: "کیمی",         color: "#0891B2", logo: "../icons/kimi.svg", altHost: "kimi.ai" },
  { host: "app.infinall.ai",       name: "Infinall",   nameFa: "اینفینال",     color: "#6C4DFF", logo: "../icons/infinall.svg",   siteId: "infinall",   optional: true, origins: ["https://app.infinall.ai/*"] },
  { host: "chat.mistral.ai",       name: "Mistral",    nameFa: "میسترال",      color: "#FA500F", gradient: "linear-gradient(135deg, #FFD800 0%, #FF8205 55%, #E10500 100%)", logo: "../icons/mistral.svg",    siteId: "mistral",    optional: true, origins: ["https://chat.mistral.ai/*"] },
  { host: "openrouter.ai",         name: "OpenRouter", nameFa: "اوپن‌روتر",     color: "#6466F1", logo: "../icons/openrouter.svg", siteId: "openrouter", optional: true, origins: ["https://openrouter.ai/*"] },
  { host: "manus.im",              name: "Manus",      nameFa: "منوس",        color: "#334155", logo: "../icons/manus.svg",      siteId: "manus",      optional: true, origins: ["https://manus.im/*", "https://*.manus.im/*"] },
  { host: "www.meta.ai",           name: "Meta AI",    nameFa: "متا ای‌آی",     color: "#0081FB", gradient: "linear-gradient(135deg, #00C2FF 0%, #0082FB 50%, #0064E0 100%)", logo: "../icons/meta.svg",       siteId: "meta",       altHost: "meta.ai", optional: true, origins: ["https://www.meta.ai/*", "https://meta.ai/*"] },
  { host: "arena.ai",              name: "Arena",      nameFa: "آرنا",         color: "#475569", logo: "../icons/arena.svg",      siteId: "arena",      altHost: "lmarena.ai", optional: true, origins: ["https://arena.ai/*", "https://*.arena.ai/*", "https://lmarena.ai/*", "https://*.lmarena.ai/*"] },
  { host: "lovable.dev",           name: "Lovable",    nameFa: "لاوبل",        color: "#EC4899", gradient: "linear-gradient(135deg, #4F46E5 0%, #EC4899 55%, #FF6B2B 100%)", logo: "../icons/lovable.svg",    siteId: "lovable",    optional: true, origins: ["https://lovable.dev/*", "https://*.lovable.dev/*"] },
  { host: "flow.google.com",       name: "Google Flow",  nameFa: "گوگل فلو",     color: "#4285F4", gradient: "linear-gradient(135deg, #4285F4 0%, #9B72CF 45%, #34A853 80%, #FBBC05 100%)", logo: "../icons/flow.png",      siteId: "flow",       optional: true, origins: ["https://flow.google.com/*"] },
  { host: "scite.ai",              name: "Scite",        nameFa: "سایت",         color: "#1D4ED8", logo: "../icons/scite.png",     siteId: "scite",      optional: true, origins: ["https://scite.ai/*"] },
  { host: "monica.im",             name: "Monica",     nameFa: "مونیکا",       color: "#8B5CF6", gradient: "linear-gradient(135deg, #4F46E5 0%, #8B5CF6 60%, #D946EF 100%)", logo: "../icons/monica.svg",     siteId: "monica",     optional: true, origins: ["https://monica.im/*", "https://*.monica.im/*"] },
  { host: "consensus.app",         name: "Consensus",  nameFa: "کانسنسس",      color: "#0369A1", logo: "../icons/consensus.svg",  siteId: "consensus",  optional: true, origins: ["https://consensus.app/*", "https://*.consensus.app/*"] },
  { host: "bolt.new",              name: "Bolt.new",   nameFa: "بولت",         color: "#1389FD", gradient: "linear-gradient(135deg, #1E293B 0%, #1389FD 100%)", logo: "../icons/bolt.svg",       siteId: "bolt",       optional: true, origins: ["https://bolt.new/*", "https://*.bolt.new/*"] },
  { host: "v0.app",                name: "v0",         nameFa: "وی‌زیرو",      color: "#09090B", logo: "../icons/v0.svg",         siteId: "v0",         altHost: "v0.dev", optional: true, origins: ["https://v0.app/*", "https://v0.dev/*"] },
  { host: "app.base44.com",        name: "Base44",     nameFa: "بیس۴۴",        color: "#F97316", gradient: "linear-gradient(135deg, #EA580C 0%, #FB923C 100%)", logo: "../icons/base44.svg",     siteId: "base44",     altHost: "base44.com", optional: true, origins: ["https://app.base44.com/*", "https://base44.com/*"] },
  { host: "app.emergent.sh",       name: "Emergent",   nameFa: "امرجنت",       color: "#059669", logo: "../icons/emergent.svg",   siteId: "emergent",   altHost: "emergent.sh", optional: true, origins: ["https://app.emergent.sh/*", "https://emergent.sh/*"] },
  { host: "www.genspark.ai",       name: "Genspark",   nameFa: "جنسپارک",      color: "#2563EB", gradient: "linear-gradient(135deg, #1D4ED8 0%, #38BDF8 100%)", logo: "../icons/genspark.svg",   siteId: "genspark",   altHost: "genspark.ai", optional: true, origins: ["https://www.genspark.ai/*", "https://genspark.ai/*"] },
  { host: "felo.ai",               name: "Felo",       nameFa: "فلو",          color: "#0284C7", gradient: "linear-gradient(135deg, #00B4DB 0%, #0083B0 100%)", logo: "../icons/felo.svg",       siteId: "felo",       optional: true, origins: ["https://felo.ai/*", "https://*.felo.ai/*"] },
  { host: "www.getmerlin.in",      name: "Merlin",     nameFa: "مرلین",        color: "#7C3AED", logo: "../icons/merlin.svg",     siteId: "merlin",     altHost: "getmerlin.in", optional: true, origins: ["https://www.getmerlin.in/*", "https://getmerlin.in/*"] },
  { host: "pi.ai",                 name: "Pi",         nameFa: "پای",          color: "#15803D", logo: "../icons/pi.svg",         siteId: "pi",         optional: true, origins: ["https://pi.ai/*"] },
  { host: "sider.ai",              name: "Sider",        nameFa: "سایدر",        color: "#9333EA", gradient: "linear-gradient(135deg, #6366F1 0%, #9333EA 50%, #EC4899 100%)", logo: "../icons/sider.png",     siteId: "sider",      optional: true, origins: ["https://sider.ai/*"] },
  { host: "character.ai",          name: "Character.AI", nameFa: "کاراکتر ای‌آی", color: "#1C1C21", logo: "../icons/character.svg", siteId: "character",  optional: true, origins: ["https://character.ai/*", "https://*.character.ai/*"] },
  { host: "translate.google.com",  name: "Google Translate", nameFa: "گوگل ترنسلیت", color: "#4285F4", logo: "../icons/translate.svg", siteId: "translate", optional: true, origins: ["https://translate.google.com/*"] },
  { host: "web.telegram.org",      name: "Telegram Web",     nameFa: "تلگرام وب",    color: "#2AABEE", gradient: "linear-gradient(135deg, #2AABEE 0%, #229ED9 100%)", logo: "../icons/telegram.svg",  siteId: "telegram",  optional: true, origins: ["https://web.telegram.org/*"] },
  { host: "miniapps.ai",           name: "Miniapps.ai",      nameFa: "مینی‌اپس",      color: "#1384EA", gradient: "linear-gradient(135deg, #0A65CA 0%, #1384EA 45%, #EC45EE 100%)", logo: "../icons/miniapps.svg",  siteId: "miniapps",  optional: true, origins: ["https://miniapps.ai/*", "https://*.miniapps.ai/*"] },
  { host: "pocketbot.gg",          name: "PocketBot",        nameFa: "پاکت‌بات",      color: "#0088FA", gradient: "linear-gradient(135deg, #0088FA 0%, #086BBC 100%)", logo: "../icons/pocketbot.svg", siteId: "pocketbot", optional: true, origins: ["https://pocketbot.gg/*", "https://*.pocketbot.gg/*"] },
  { host: "sybil.com",             name: "Sybil",            nameFa: "سیبیل",         color: "#030504", gradient: "linear-gradient(135deg, #030504 0%, #0B2618 100%)", logo: "../icons/sybil.svg",     siteId: "sybil",     optional: true, origins: ["https://sybil.com/*", "https://*.sybil.com/*"] },
  { host: "venice.ai",             name: "Venice AI",        nameFa: "ونیس",          color: "#1B1517", gradient: "linear-gradient(135deg, #161618 0%, #4A1C22 100%)", logo: "../icons/venice.svg",    siteId: "venice",    optional: true, origins: ["https://venice.ai/*", "https://*.venice.ai/*"] },
  { host: "free.ai",               name: "Free.ai",          nameFa: "فری‌ای‌آی",     color: "#16A34A", gradient: "linear-gradient(135deg, #15803D 0%, #22C55E 100%)", logo: "../icons/freeai.svg",    siteId: "freeai",    altHost: "www.free.ai", optional: true, origins: ["https://free.ai/*", "https://*.free.ai/*"] },
  { host: "hark.com",              name: "Hark",             nameFa: "هارک",          color: "#18181B", logo: "../icons/hark.svg",      siteId: "hark",      altHost: "www.hark.com", optional: true, origins: ["https://hark.com/*", "https://*.hark.com/*"] },
  { host: "x.com",                 name: "X (Twitter)",      nameFa: "ایکس (توییتر)", color: "#111111", logo: "../icons/x.svg",         siteId: "x",         altHost: "twitter.com",  optional: true, origins: ["https://x.com/*", "https://*.x.com/*", "https://twitter.com/*", "https://*.twitter.com/*"] },
];

let grantedOrigins = new Set();
function hasSitePermission(site) {
  if (!site.optional || !site.origins) return true;
  return site.origins.some((o) => grantedOrigins.has(o));
}

const FONTS = {
  vazirmatn: { nameFa: "وزیرمتن", nameEn: "Vazirmatn", family: "'Vazirmatn', sans-serif" },
  estedad:   { nameFa: "استعداد", nameEn: "Estedad",   family: "'Estedad', sans-serif" },
  sahel:     { nameFa: "ساحل",    nameEn: "Sahel",     family: "'Sahel', sans-serif" },
  arad:      { nameFa: "آراد",     nameEn: "Arad",      family: "'Arad', sans-serif" },
  mikhak:    { nameFa: "میخک",    nameEn: "Mikhak",    family: "'Mikhak', sans-serif" },
  dastkhat:  { nameFa: "دستخط",   nameEn: "Dastkhat",  family: "'Dastkhat', sans-serif" },
  custom:    { nameFa: "فونت دلخواه", nameEn: "Custom Font", family: "inherit" },
};

const I18N = {
  en: {
    appName: "RustChin",
    studioSubtitle: "Persian RTL & Typography Suite for AI Chat",
    storeLink: "Web Store",
    typographyHeading: "Persian Typography Suite",
    typographySub: "Select the primary typeface for Persian and Arabic text. Applied instantaneously across all open chat tabs.",
    badgeStandard: "Standard",
    badgeModern: "Modern",
    badgeClean: "Clean",
    badgeGeometric: "Geometric",
    badgeCasual: "Casual",
    badgeCustom: "Custom",
    customScopePersian: "Persian script only",
    customScopeAll: "Persian + English",
    customFontLabel: "System or Uploaded Font",
    uploadFontBtn: "Upload .woff2 / .ttf",
    uploadFontTooLarge: "Font file must be under 6 MB.",
    uploadFontInvalid: "Please select a .woff2, .woff, .ttf, or .otf font file.",
    vazirmatnDesc: "Balanced legibility across screen sizes. Clean proportioned letterforms optimized for modern digital displays.",
    estedadDesc: "Sharp contemporary sans-serif with high stroke clarity. Crisp geometry suited for technical text and chat streams.",
    sahelDesc: "Designed for continuous reading with open counters and clear diacritic dots. Ultra-lightweight 38 KB footprint.",
    aradDesc: "Distinct geometric rhythm and modern curvature. Strong visual presence tailored for contemporary digital workspaces.",
    mikhakDesc: "Approachable semi-handwritten aesthetic. Comfortable tone and organic flow for extended conversational reading.",
    dastkhatDesc: "Modern UI-focused Persian typeface by Dastyar with smooth geometry and 9 variable weights.",
    workbenchHeading: "Typography Calibration & Live Sandbox",
    workbenchSub: "Adjust metrics and test custom text rendering in real time with complete LTR code isolation.",
    testerTitle: "Interactive Text Tester",
    resetBtn: "Reset",
    metricsTitle: "Typography Metrics",
    fontSize: "Font Scale",
    lineHeight: "Line Height",
    fontWeight: "Font Weight",
    resetDefaults: "Default",
    defaultBadge: "Default",
    platformsHeading: "Supported Platforms",
    platformsSub: "Toggle extension behavior independently per service or control all simultaneously via the master switch.",
    activeN: (n, t) => `${n}/${t} sites enabled`,
    privacyTitle: "100% Private, Secure & Free Forever",
    privacyBody: "RustChin operates strictly inside your browser. It contains zero analytics, zero external network requests, zero telemetry, and zero tracking. Your conversations, prompts, and personal data are never read, stored, or transmitted anywhere.",
    linkGithub: "GitHub Repository",
    linkLicense: "MIT License",
    linkFeedback: "Send Feedback",
    linkRequest: "Request Site",
    linkGuide: "Setup Guide",
    footerText: "RustChin • Open Source Persian Typography & RTL Engine • Zero Telemetry",
    dir: "ltr",
  },
  fa: {
    appName: "راست‌چین",
    studioSubtitle: "مجموعه فونت‌های فارسی و راست‌چین برای هوش مصنوعی",
    storeLink: "فروشگاه افزونه",
    typographyHeading: "مجموعه فونت‌های اصیل فارسی",
    typographySub: "فونت دلخواهت رو انتخاب کن؛ تغییرات همون لحظه و بدون نیاز به رفرش تو تمام تب‌های باز اعمال می‌شه.",
    badgeStandard: "استاندارد",
    badgeModern: "مدرن",
    badgeClean: "روان",
    badgeGeometric: "هندسی",
    badgeCasual: "صمیمی",
    badgeCustom: "شخصی",
    customScopePersian: "فقط روی متن فارسی",
    customScopeAll: "فارسی + انگلیسی",
    customFontLabel: "فایل فونت دلخواه (.woff2 / .ttf)",
    uploadFontBtn: "انتخاب فایل فونت",
    uploadFontTooLarge: "حجم فایل فونت باید کمتر از ۶ مگابایت باشه.",
    uploadFontInvalid: "لطفاً یک فایل فونت با فرمت woff2، woff، ttf یا otf انتخاب کن.",
    vazirmatnDesc: "خوانایی فوق‌العاده در تمام اندازه‌ها. خطوط متعادل و هماهنگ، بهینه‌سازی‌شده برای نمایشگرهای مدرن.",
    estedadDesc: "سن‌سریف معاصر و شفاف با خوانایی بالا. ساختار هندسی واضح و مناسب برای مکالمات فنی و کدنویسی.",
    sahelDesc: "طراحی‌شده برای مطالعه طولانی با فضاهای باز و نقطه‌های خوانا. حجم بسیار کم و سبک (۳۸ کیلوبایت).",
    aradDesc: "انحناها و ریتم هندسی متمایز و امروزی. گزینه‌ای جذاب برای محیط‌های کاربری و ابزارهای مدرن هوش مصنوعی.",
    mikhakDesc: "سبک نیمه‌دست‌نویس و صمیمی. ایجاد حس راحتی و آرامش بصری در هنگام خواندن پاسخ‌های طولانی.",
    dastkhatDesc: "فونت مدرن و خوش‌خوان دستخط از تیم دستیار، طراحی‌شده مخصوص رابط کاربری با ۹ وزن کامل.",
    workbenchHeading: "تنظیم ابعاد و میز کار آزمایشی زنده",
    workbenchSub: "ابعاد قلم رو تنظیم کن و متن دلخواهت رو زنده همراه با تفکیک کدهای لاتین تست کن.",
    testerTitle: "آزمایش زنده متن دلخواه",
    resetBtn: "بازنشانی",
    metricsTitle: "تنظیم ابعاد تایپوگرافی",
    fontSize: "اندازه قلم",
    lineHeight: "فاصله خطوط",
    fontWeight: "وزن فونت",
    resetDefaults: "پیش‌فرض",
    defaultBadge: "پیش‌فرض",
    platformsHeading: "پلتفرم‌های پشتیبانی‌شده",
    platformsSub: "می‌تونی هر سایت رو جداگانه روشن و خاموش کنی یا همه رو با کلید اصلی کنترل کنی.",
    activeN: (n, t) => `${formatLocaleDigits(n)}/${formatLocaleDigits(t)} سایت فعال`,
    privacyTitle: "۱۰۰٪ خصوصی، امن و رایگان برای همیشه",
    privacyBody: "راست‌چین کاملاً تو مرورگر خودت اجرا می‌شه و متن‌باز هست؛ هیچ آمارگیر، درخواست خارجی یا ردیابی نداره و پیام‌ها و اطلاعاتت هیچ‌جا ذخیره یا فرستاده نمی‌شن.",
    linkGithub: "مخزن گیت‌هاب",
    linkLicense: "لایسنس MIT",
    linkFeedback: "ارسال بازخورد",
    linkRequest: "پیشنهاد سایت",
    linkGuide: "راهنمای نصب",
    footerText: "راست‌چین • موتور متن‌باز تایپوگرافی فارسی و راست‌چین • بدون ردیابی",
    dir: "rtl",
  },
};

let lang = "en";
let t = I18N.en;

function resolveLang(pref) {
  if (pref === "en" || pref === "fa") return pref;
  return (navigator.language || "en").toLowerCase().startsWith("fa") ? "fa" : "en";
}

function resolveTheme(pref) {
  if (pref === "light" || pref === "dark") return pref;
  return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function defaultState() {
  const sites = {};
  SITES.forEach((s) => { sites[s.host] = true; });
  return { masterEnabled: true, sites, theme: "auto", lang: "auto", font: "estedad", fontSize: 15, lineHeight: 1.8, fontWeight: 400, customFont: "", dirMode: "smart" };
}

let currentState = defaultState();

/* ---------- DOM Elements ---------- */
const themeSeg = document.getElementById("themeSeg");
const langSeg = document.getElementById("langSeg");
const fontGrid = document.getElementById("fontGrid");
const sandboxView = document.getElementById("sandboxView");
const customFontInput = document.getElementById("customFontInput");
const customSpecimen = document.getElementById("customSpecimen");
const customFontFileInput = document.getElementById("customFontFileInput");
const uploadFontBtn = document.getElementById("uploadFontBtn");
const removeFontBtn = document.getElementById("removeFontBtn");
const customFontFileNameEl = document.getElementById("customFontFileName");
const fontWeightControl = document.getElementById("fontWeightControl");
let uploadedFontFile = null;
let studioUploadedFontFace = null;
let weightProbeContainer = null;
const fontSizeSlider = document.getElementById("fontSizeSlider");
const fontSizeVal = document.getElementById("fontSizeVal");
const lineHeightSlider = document.getElementById("lineHeightSlider");
const lineHeightVal = document.getElementById("lineHeightVal");
const fontWeightSlider = document.getElementById("fontWeightSlider");
const fontWeightVal = document.getElementById("fontWeightVal");
const sitesGrid = document.getElementById("sitesGrid");
const masterToggle = document.getElementById("masterToggle");
const masterStatusLabel = document.getElementById("masterStatusLabel");
const liveInput = document.getElementById("liveInput");
const dynamicHeading = document.getElementById("dynamicHeading");
const dynamicParagraph = document.getElementById("dynamicParagraph");
const resetTextBtn = document.getElementById("resetTextBtn");
const resetMetricsBtn = document.getElementById("resetMetricsBtn");
const versionBadge = document.getElementById("versionBadge");

// The badge in options.html is static markup, so it kept saying v1.3.0 on an
// extension that had moved on, and unlike the popup nothing ever rewrote it.
// Reading the manifest is the only version string that cannot drift. The
// markup still carries a version as the no-chrome fallback for a plain file://
// preview, which is why this only overwrites when the API is actually there.
const EXT_VERSION =
  (typeof chrome !== "undefined" && chrome.runtime && chrome.runtime.getManifest)
    ? (chrome.runtime.getManifest()?.version || "1.5.3")
    : "1.5.3";

function updateVersionBadge() {
  if (!versionBadge) return;
  versionBadge.textContent = lang === "fa"
    ? `نسخه ${formatLocaleDigits(EXT_VERSION)}`
    : `v${EXT_VERSION}`;
}

const DEFAULT_PARAGRAPH = "رندر صحیح زبان‌های راست‌چین مانند فارسی در بستر وب نیازمند رعایت چند اصل بنیادی است: محاسبه دقیق نسبت کاراکترهای راست‌به‌چپ، استفاده از فونت متغیر بهینه‌سازی‌شده برای صفحه نمایش و ایزولاسیون کامل کلمات لاتین مانند async / await یا متغیرهای فنی.";

/* ---------- Theme & i18n ---------- */
function applyTheme(theme) {
  if (theme === "light" || theme === "dark") {
    document.documentElement.dataset.theme = theme;
  } else {
    document.documentElement.removeAttribute("data-theme");
  }
}

function applyI18n() {
  document.documentElement.lang = lang;
  document.documentElement.dir = t.dir;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (t[key] !== undefined) el.textContent = t[key];
  });
  updateSitesUI();
  updateVersionBadge();
  syncCustomScopeUI();
  document.querySelectorAll("[data-tick]").forEach((el) => {
    el.textContent = formatLocaleDigits(el.dataset.tick);
  });
  if (typeof currentState !== "undefined" && currentState) {
    applyMetrics(currentState.fontSize || 15, currentState.lineHeight || 1.8, currentState.fontWeight || 400);
  } else {
    updateSliderProgress(fontSizeSlider);
    updateSliderProgress(lineHeightSlider);
    updateSliderProgress(fontWeightSlider);
  }
}

/* ---------- State Save & Relay ---------- */
function saveState(state) {
  currentState = state;
  if (typeof chrome !== "undefined" && chrome.storage && chrome.storage.local) {
    chrome.storage.local.set({ state }, () => {
      if (chrome.runtime && chrome.runtime.sendMessage) {
        chrome.runtime.sendMessage({ type: "STATE_CHANGED", state });
      }
    });
  }
}

const PERSIAN_UNICODE_RANGE = "U+0600-06FF, U+0750-077F, U+08A0-08FF, U+FB50-FDFF, U+FE70-FEFF, U+200C-200F";
const customFontScopeBtn = document.getElementById("customFontScopeBtn");

function syncCustomScopeUI() {
  if (!customFontScopeBtn) return;
  const hasUploaded = Boolean(uploadedFontFile && uploadedFontFile.dataBase64);
  customFontScopeBtn.hidden = !hasUploaded;
  if (!hasUploaded) return;
  const scope = currentState && currentState.customFontScope === "all" ? "all" : "persian";
  customFontScopeBtn.classList.toggle("is-all", scope === "all");
  customFontScopeBtn.textContent = scope === "all"
    ? (t.customScopeAll || "Persian + English")
    : (t.customScopePersian || "Persian only");
}

function syncStudioUploadedFont(fileObj, scope) {
  uploadedFontFile = fileObj || null;
  const resolvedScope = scope === "all" ? "all" : "persian";
  if (studioUploadedFontFace && document.fonts && document.fonts.delete) {
    try { document.fonts.delete(studioUploadedFontFace); } catch (e) {}
    studioUploadedFontFace = null;
  }
  if (uploadedFontFile && uploadedFontFile.dataBase64 && typeof FontFace !== "undefined" && document.fonts) {
    try {
      const bin = atob(uploadedFontFile.dataBase64);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      const desc = { weight: "100 900", style: "normal", display: "swap" };
      if (resolvedScope !== "all") desc.unicodeRange = PERSIAN_UNICODE_RANGE;
      const ff = new FontFace("RustChinCustomUploaded", bytes.buffer, desc);
      document.fonts.add(ff);
      studioUploadedFontFace = ff;
      ff.load().catch(() => {});
    } catch (e) {}
  }
  if (removeFontBtn) removeFontBtn.hidden = !uploadedFontFile;
  if (customFontFileNameEl) {
    if (uploadedFontFile && uploadedFontFile.name) {
      customFontFileNameEl.textContent = uploadedFontFile.name;
      customFontFileNameEl.hidden = false;
    } else {
      customFontFileNameEl.textContent = "";
      customFontFileNameEl.hidden = true;
    }
  }
  syncCustomScopeUI();
}

function detectFontHasWeights(fontFamily) {
  if (!document.body) return true;
  if (!weightProbeContainer) {
    weightProbeContainer = document.createElement("div");
    weightProbeContainer.setAttribute("aria-hidden", "true");
    weightProbeContainer.style.cssText =
      "position:fixed;left:-9999px;top:-9999px;visibility:hidden;pointer-events:none;white-space:nowrap;font-size:32px;font-synthesis:none;";
    document.body.appendChild(weightProbeContainer);
  }
  const weights = [200, 400, 700, 900];
  const sampleText = "بسیار خوب و خوانا برای تست وزن فونت فارسی در چت‌بات‌های هوش مصنوعی";
  weightProbeContainer.innerHTML = "";
  const spans = weights.map((w) => {
    const s = document.createElement("span");
    s.style.fontFamily = fontFamily;
    s.style.fontWeight = String(w);
    s.textContent = sampleText;
    weightProbeContainer.appendChild(s);
    return s;
  });
  const widths = spans.map((s) => s.getBoundingClientRect().width);
  const minW = Math.min(...widths);
  const maxW = Math.max(...widths);
  return maxW - minW >= 0.5;
}

function updateWeightControlVisibility(fontKey, family) {
  if (!fontWeightControl) return;
  if (fontKey !== "custom") {
    fontWeightControl.hidden = false;
    return;
  }
  const hasUploaded = Boolean(uploadedFontFile && uploadedFontFile.dataBase64);
  const customName = currentState.customFont ? currentState.customFont.trim() : "";
  if (!hasUploaded && !customName) {
    fontWeightControl.hidden = true;
    return;
  }
  const probeFamily = hasUploaded ? "'RustChinCustomUploaded'" : `'${customName}'`;
  const check = () => {
    const supported = detectFontHasWeights(probeFamily);
    fontWeightControl.hidden = !supported;
  };
  if (studioUploadedFontFace && hasUploaded) {
    studioUploadedFontFace.loaded.then(check).catch(check);
  } else if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(check).catch(check);
  } else {
    check();
  }
}

/* ---------- Typography Calibration ---------- */
function applyFont(fontKey) {
  let family = "'Vazirmatn', sans-serif";
  const hasUploaded = Boolean(uploadedFontFile && uploadedFontFile.dataBase64);
  const customName = currentState.customFont ? currentState.customFont.replace(/['";\\]/g, "") : "";
  if (fontKey === "custom" && (hasUploaded || customName)) {
    const parts = [];
    if (hasUploaded) parts.push("'RustChinCustomUploaded'");
    if (customName) parts.push(`'${customName}'`);
    parts.push("'Estedad'", "'Vazirmatn'", "sans-serif");
    family = parts.join(", ");
  } else if (FONTS[fontKey]) {
    family = FONTS[fontKey].family;
  }

  if (sandboxView) {
    sandboxView.style.setProperty("--preview-font", family);
  }

  if (customSpecimen) {
    if (hasUploaded) {
      customSpecimen.textContent = uploadedFontFile.name.replace(/\.(woff2?|ttf|otf)$/i, "");
      customSpecimen.style.fontFamily = "'RustChinCustomUploaded', 'Estedad', sans-serif";
    } else if (customName) {
      customSpecimen.textContent = currentState.customFont;
      customSpecimen.style.fontFamily = `'${customName}', sans-serif`;
    } else {
      customSpecimen.textContent = lang === "fa" ? "فونت دلخواه" : "Custom Font";
      customSpecimen.style.removeProperty("font-family");
    }
  }

  if (fontGrid) {
    fontGrid.querySelectorAll(".font-card").forEach((card) => {
      const isActive = card.dataset.font === fontKey;
      card.classList.toggle("active", isActive);
      card.setAttribute("aria-checked", isActive ? "true" : "false");
    });
  }

  updateWeightControlVisibility(fontKey, family);
}

function pulseBadge(badgeEl) {
  if (!badgeEl) return;
  badgeEl.classList.remove("badge-pop");
  void badgeEl.offsetWidth; // trigger DOM reflow for CSS animation
  badgeEl.classList.add("badge-pop");
  setTimeout(() => badgeEl.classList.remove("badge-pop"), 180);
}

function updateSliderProgress(slider, explicitVal) {
  if (!slider) return;
  const min = parseFloat(slider.min) || 0;
  const max = parseFloat(slider.max) || 100;
  const val = explicitVal !== undefined ? parseFloat(explicitVal) : (parseFloat(slider.value) || 0);
  const pct = Math.min(100, Math.max(0, ((val - min) / (max - min)) * 100));
  slider.style.setProperty("--slider-fill", `${pct.toFixed(2)}%`);
}

function formatLocaleDigits(val) {
  const s = String(val);
  return lang === "fa"
    ? s.replace(/\./g, "٫").replace(/[0-9]/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[d])
    : s;
}

function applyMetrics(size, lh, weight = 400) {
  const w = Number(weight) || 400;
  if (sandboxView) {
    sandboxView.style.setProperty("--preview-size", size + "px");
    sandboxView.style.setProperty("--preview-line-height", lh);
    sandboxView.style.setProperty("--preview-font-weight", String(w));
  }
  if (fontSizeVal) fontSizeVal.textContent = formatLocaleDigits(size);
  const formattedLh = (lh % 1 === 0) ? lh.toFixed(1) : String(lh);
  if (lineHeightVal) lineHeightVal.textContent = formatLocaleDigits(formattedLh);
  if (fontWeightVal) fontWeightVal.textContent = formatLocaleDigits(w);
  if (fontSizeSlider) {
    fontSizeSlider.value = size;
    fontSizeSlider.setAttribute("aria-valuenow", size);
    fontSizeSlider.setAttribute("aria-valuetext", `${size}px`);
    updateSliderProgress(fontSizeSlider, size);
  }
  if (lineHeightSlider) {
    lineHeightSlider.value = lh;
    lineHeightSlider.setAttribute("aria-valuenow", formattedLh);
    lineHeightSlider.setAttribute("aria-valuetext", formattedLh);
    updateSliderProgress(lineHeightSlider, lh);
  }
  if (fontWeightSlider) {
    fontWeightSlider.value = w;
    fontWeightSlider.setAttribute("aria-valuenow", String(w));
    fontWeightSlider.setAttribute("aria-valuetext", String(w));
    updateSliderProgress(fontWeightSlider, w);
  }
}

function initFontGrid() {
  if (!fontGrid) return;
  fontGrid.querySelectorAll(".font-card").forEach((card) => {
    const pick = () => {
      const fontKey = card.dataset.font;
      if (fontKey === "custom" && !uploadedFontFile) {
        if (customFontFileInput) customFontFileInput.click();
        return;
      }
      currentState.font = fontKey;
      applyFont(fontKey);
      saveState(currentState);
    };
    card.addEventListener("click", pick);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        pick();
      }
    });
    // Prevent clicking the GitHub link from switching the selected font
    card.querySelectorAll(".font-github-link").forEach((link) => {
      link.addEventListener("click", (e) => {
        e.stopPropagation();
      });
    });
  });

  if (fontSizeSlider) {
    // Keyboard navigation: discrete step control for Arrow, Page, and Home/End keys
    fontSizeSlider.addEventListener("keydown", (e) => {
      let nextVal = currentState.fontSize || 15;
      if (e.key === "ArrowRight" || e.key === "ArrowUp") {
        nextVal = Math.min(24, nextVal + 1);
      } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
        nextVal = Math.max(12, nextVal - 1);
      } else if (e.key === "PageUp") {
        nextVal = Math.min(24, nextVal + 2);
      } else if (e.key === "PageDown") {
        nextVal = Math.max(12, nextVal - 2);
      } else if (e.key === "Home") {
        nextVal = 12;
      } else if (e.key === "End") {
        nextVal = 24;
      } else {
        return;
      }
      e.preventDefault();
      fontSizeSlider.value = nextVal;
      updateSliderProgress(fontSizeSlider, nextVal);
      currentState.fontSize = nextVal;
      applyMetrics(nextVal, currentState.lineHeight || 1.8);
      pulseBadge(fontSizeVal);
      saveState(currentState);
    });

    // 60fps smooth dragging with magnetic auto-snap to discrete integer steps
    fontSizeSlider.addEventListener("input", () => {
      const raw = parseFloat(fontSizeSlider.value);
      const snapped = Math.round(raw);
      // Magnetic pull when within 0.15px of discrete integer
      if (Math.abs(raw - snapped) < 0.15) {
        fontSizeSlider.value = snapped;
      }
      updateSliderProgress(fontSizeSlider);
      if (snapped !== currentState.fontSize) {
        currentState.fontSize = snapped;
        if (fontSizeVal) fontSizeVal.textContent = formatLocaleDigits(snapped);
        fontSizeSlider.setAttribute("aria-valuenow", snapped);
        fontSizeSlider.setAttribute("aria-valuetext", `${snapped}px`);
        pulseBadge(fontSizeVal);
        if (sandboxView) sandboxView.style.setProperty("--preview-size", snapped + "px");
      }
    });

    // On drag release, snap the slider thumb to the exact discrete position and commit state
    const snapAndSaveFontSize = () => {
      const snapped = Math.round(parseFloat(fontSizeSlider.value));
      fontSizeSlider.value = snapped;
      updateSliderProgress(fontSizeSlider, snapped);
      currentState.fontSize = snapped;
      applyMetrics(snapped, currentState.lineHeight || 1.8);
      saveState(currentState);
    };
    fontSizeSlider.addEventListener("change", snapAndSaveFontSize);
    fontSizeSlider.addEventListener("pointerup", snapAndSaveFontSize);
  }

  if (lineHeightSlider) {
    // Keyboard navigation: discrete step control for Arrow, Page, and Home/End keys
    lineHeightSlider.addEventListener("keydown", (e) => {
      let nextVal = currentState.lineHeight || 1.8;
      if (e.key === "ArrowRight" || e.key === "ArrowUp") {
        nextVal = Math.min(2.6, Math.round((nextVal + 0.05) * 20) / 20);
      } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
        nextVal = Math.max(1.4, Math.round((nextVal - 0.05) * 20) / 20);
      } else if (e.key === "PageUp") {
        nextVal = Math.min(2.6, Math.round((nextVal + 0.1) * 20) / 20);
      } else if (e.key === "PageDown") {
        nextVal = Math.max(1.4, Math.round((nextVal - 0.1) * 20) / 20);
      } else if (e.key === "Home") {
        nextVal = 1.4;
      } else if (e.key === "End") {
        nextVal = 2.6;
      } else {
        return;
      }
      e.preventDefault();
      lineHeightSlider.value = nextVal;
      updateSliderProgress(lineHeightSlider, nextVal);
      currentState.lineHeight = nextVal;
      applyMetrics(currentState.fontSize || 15, nextVal);
      pulseBadge(lineHeightVal);
      saveState(currentState);
    });

    // 60fps smooth dragging with magnetic auto-snap to 0.05 / 0.10 steps
    lineHeightSlider.addEventListener("input", () => {
      const raw = parseFloat(lineHeightSlider.value);
      const snapped = Math.round(raw * 20) / 20; // 0.05 step
      // Magnetic pull when within 0.012 of discrete step
      if (Math.abs(raw - snapped) < 0.012) {
        lineHeightSlider.value = snapped;
      }
      updateSliderProgress(lineHeightSlider);
      if (Math.abs(snapped - (currentState.lineHeight || 1.8)) > 0.001) {
        currentState.lineHeight = snapped;
        const formatted = (snapped % 1 === 0) ? snapped.toFixed(1) : String(snapped);
        if (lineHeightVal) lineHeightVal.textContent = formatLocaleDigits(formatted);
        lineHeightSlider.setAttribute("aria-valuenow", formatted);
        lineHeightSlider.setAttribute("aria-valuetext", formatted);
        pulseBadge(lineHeightVal);
        if (sandboxView) sandboxView.style.setProperty("--preview-line-height", snapped);
      }
    });

    // On drag release, snap the slider thumb to the exact step position and commit state
    const snapAndSaveLineHeight = () => {
      const snapped = Math.round(parseFloat(lineHeightSlider.value) * 20) / 20;
      lineHeightSlider.value = snapped;
      updateSliderProgress(lineHeightSlider, snapped);
      currentState.lineHeight = snapped;
      applyMetrics(currentState.fontSize || 15, snapped);
      saveState(currentState);
    };
    lineHeightSlider.addEventListener("change", snapAndSaveLineHeight);
    lineHeightSlider.addEventListener("pointerup", snapAndSaveLineHeight);
  }

  if (fontWeightSlider) {
    fontWeightSlider.addEventListener("input", () => {
      const w = Math.min(900, Math.max(100, Math.round(parseInt(fontWeightSlider.value, 10) / 50) * 50));
      currentState.fontWeight = w;
      updateSliderProgress(fontWeightSlider, w);
      if (fontWeightVal) fontWeightVal.textContent = formatLocaleDigits(w);
      fontWeightSlider.setAttribute("aria-valuenow", String(w));
      fontWeightSlider.setAttribute("aria-valuetext", String(w));
      pulseBadge(fontWeightVal);
      if (sandboxView) sandboxView.style.setProperty("--preview-font-weight", String(w));
    });
    const commitWeight = () => {
      const w = Math.min(900, Math.max(100, Math.round(parseInt(fontWeightSlider.value, 10) / 50) * 50));
      currentState.fontWeight = w;
      applyMetrics(currentState.fontSize || 15, currentState.lineHeight || 1.8, w);
      saveState(currentState);
    };
    fontWeightSlider.addEventListener("change", commitWeight);
    fontWeightSlider.addEventListener("pointerup", commitWeight);
  }

  if (resetMetricsBtn) {
    resetMetricsBtn.addEventListener("click", () => {
      currentState.fontSize = 15;
      currentState.lineHeight = 1.8;
      currentState.fontWeight = 400;
      applyMetrics(15, 1.8, 400);
      pulseBadge(fontSizeVal);
      pulseBadge(lineHeightVal);
      pulseBadge(fontWeightVal);
      saveState(currentState);
    });
  }

  if (customFontInput) {
    customFontInput.value = currentState.customFont || "";
    customFontInput.addEventListener("input", (e) => {
      const val = e.target.value.trim();
      currentState.customFont = val;
      currentState.font = "custom";
      if (val && uploadedFontFile) {
        syncStudioUploadedFont(null);
        if (typeof chrome !== "undefined" && chrome.storage && chrome.storage.local) {
          chrome.storage.local.remove("customFontFile", () => saveState(currentState));
        } else {
          saveState(currentState);
        }
      } else {
        saveState(currentState);
      }
      applyFont("custom");
    });
    customFontInput.addEventListener("click", (e) => {
      e.stopPropagation();
      currentState.font = "custom";
      applyFont("custom");
      saveState(currentState);
    });
  }

  if (uploadFontBtn && customFontFileInput) {
    uploadFontBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      customFontFileInput.click();
    });
    customFontFileInput.addEventListener("click", (e) => e.stopPropagation());
    customFontFileInput.addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      e.target.value = "";
      if (!file) return;
      if (!/\.(woff2?|ttf|otf)$/i.test(file.name)) {
        alert(t.uploadFontInvalid);
        return;
      }
      if (file.size > 6 * 1024 * 1024) {
        alert(t.uploadFontTooLarge);
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        const bytes = new Uint8Array(reader.result);
        let bin = "";
        const chunk = 0x8000;
        for (let i = 0; i < bytes.length; i += chunk) {
          bin += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
        }
        const fileObj = { name: file.name, dataBase64: btoa(bin) };
        syncStudioUploadedFont(fileObj, currentState.customFontScope);
        currentState.customFont = "";
        if (customFontInput) customFontInput.value = "";
        currentState.font = "custom";
        applyFont("custom");
        if (typeof chrome !== "undefined" && chrome.storage && chrome.storage.local) {
          chrome.storage.local.set({ customFontFile: fileObj }, () => saveState(currentState));
        } else {
          saveState(currentState);
        }
      };
      reader.readAsArrayBuffer(file);
    });
  }

  if (customFontScopeBtn) {
    customFontScopeBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      currentState.customFontScope = currentState.customFontScope === "all" ? "persian" : "all";
      syncStudioUploadedFont(uploadedFontFile, currentState.customFontScope);
      applyFont(currentState.font || "estedad");
      saveState(currentState);
    });
  }

  if (removeFontBtn) {
    removeFontBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      syncStudioUploadedFont(null, currentState.customFontScope);
      if (!currentState.customFont && currentState.font === "custom") {
        currentState.font = "estedad";
      }
      applyFont(currentState.font || "estedad");
      if (typeof chrome !== "undefined" && chrome.storage && chrome.storage.local) {
        chrome.storage.local.remove("customFontFile", () => saveState(currentState));
      } else {
        saveState(currentState);
      }
    });
  }
}

/* ---------- Custom Text Tester ---------- */
if (liveInput && dynamicParagraph) {
  liveInput.addEventListener("input", (e) => {
    const val = e.target.value.trim();
    dynamicParagraph.textContent = val ? val : DEFAULT_PARAGRAPH;
  });
}

if (resetTextBtn && liveInput && dynamicParagraph) {
  resetTextBtn.addEventListener("click", () => {
    liveInput.value = "";
    dynamicParagraph.textContent = DEFAULT_PARAGRAPH;
  });
}

/* ---------- Draggable Toggle Switches (Pointer Drag & Tap Support) ---------- */
function makeToggleDraggable(toggleEl) {
  if (!toggleEl || toggleEl._draggableInit) return;
  toggleEl._draggableInit = true;

  const input = toggleEl.querySelector('input[type="checkbox"]');
  if (!input) return;

  const TRAVEL = 18; // 42px width - 20px knob - 4px horizontal padding
  let isDown = false;
  let isDragging = false;
  let hasMoved = false;
  let startX = 0;
  let startChecked = false;
  let currentOffset = 0;

  const onPointerMove = (e) => {
    if (!isDown) return;
    const dx = e.clientX - startX;
    if (!isDragging && Math.abs(dx) > 2) {
      isDragging = true;
      hasMoved = true;
      toggleEl.classList.add("dragging");
    }
    if (isDragging) {
      currentOffset = Math.max(0, Math.min(TRAVEL, (startChecked ? TRAVEL : 0) + dx));
      toggleEl.style.setProperty("--drag-x", `${currentOffset.toFixed(1)}px`);
      if (currentOffset >= TRAVEL / 2) {
        toggleEl.classList.add("drag-on");
      } else {
        toggleEl.classList.remove("drag-on");
      }
    }
  };

  const onPointerUp = (e) => {
    if (!isDown) return;
    isDown = false;

    window.removeEventListener("pointermove", onPointerMove, true);
    window.removeEventListener("pointerup", onPointerUp, true);
    window.removeEventListener("pointercancel", onPointerUp, true);

    try {
      if (toggleEl.hasPointerCapture(e.pointerId)) {
        toggleEl.releasePointerCapture(e.pointerId);
      }
    } catch (_) {}

    toggleEl.classList.remove("dragging");
    toggleEl.classList.remove("drag-on");
    toggleEl.style.removeProperty("--drag-x");

    if (hasMoved) {
      const finalState = currentOffset >= TRAVEL / 2;
      if (finalState !== input.checked) {
        input.checked = finalState;
        input.dispatchEvent(new Event("change", { bubbles: true }));
      }
      // Suppress the synthetic click event generated by browser after pointerup
      const suppressClick = (ev) => {
        ev.preventDefault();
        ev.stopPropagation();
      };
      toggleEl.addEventListener("click", suppressClick, { capture: true, once: true });
      setTimeout(() => {
        toggleEl.removeEventListener("click", suppressClick, { capture: true });
      }, 150);
    }
  };

  toggleEl.addEventListener("pointerdown", (e) => {
    if (input.disabled || e.button !== 0) return;
    isDown = true;
    startX = e.clientX;
    startChecked = input.checked;
    currentOffset = startChecked ? TRAVEL : 0;
    isDragging = false;
    hasMoved = false;

    try {
      toggleEl.setPointerCapture(e.pointerId);
    } catch (_) {}

    window.addEventListener("pointermove", onPointerMove, true);
    window.addEventListener("pointerup", onPointerUp, true);
    window.addEventListener("pointercancel", onPointerUp, true);
  });
}

/* ---------- Sites Management (Horizontal Grid) ---------- */
function buildSitesList() {
  if (!sitesGrid) return;
  sitesGrid.replaceChildren();
  const isMasterOn = currentState.masterEnabled !== false;

  SITES.forEach((site) => {
    const permitted = hasSitePermission(site);
    const enabled = isMasterOn && currentState.sites[site.host] !== false && permitted;
    const card = document.createElement("div");
    card.className = "platform-card" + (enabled ? " active" : " dim");
    card.dataset.host = site.host;
    card.style.setProperty("--site-color", site.color);
    if (site.gradient) card.style.setProperty("--site-bg", site.gradient);

    const info = document.createElement("div");
    info.className = "platform-brand";

    const img = document.createElement("img");
    img.className = "platform-logo";
    img.src = site.logo;
    img.alt = site.name;

    const text = document.createElement("div");
    text.className = "platform-meta";

    const name = document.createElement("span");
    name.className = "platform-name";
    name.textContent = lang === "fa" && site.nameFa ? site.nameFa : site.name;

    const domain = document.createElement("a");
    domain.className = "platform-domain";
    domain.href = "https://" + site.host + "/";
    domain.target = "_blank";
    domain.rel = "noopener noreferrer";
    domain.textContent = site.host;

    text.appendChild(name);
    text.appendChild(domain);
    info.appendChild(img);
    info.appendChild(text);

    const toggle = document.createElement("label");
    toggle.className = "toggle-switch";

    const input = document.createElement("input");
    input.type = "checkbox";
    input.checked = currentState.sites[site.host] !== false && permitted;
    input.disabled = !isMasterOn;

    const slider = document.createElement("span");
    slider.className = "switch-slider";

    toggle.appendChild(input);
    toggle.appendChild(slider);
    makeToggleDraggable(toggle);

    input.addEventListener("change", () => {
      if (input.checked && site.optional && site.origins && typeof chrome !== "undefined" && chrome.permissions) {
        chrome.permissions.request({ origins: site.origins }, (granted) => {
          if (!granted) {
            input.checked = false;
            card.classList.remove("active");
            card.classList.add("dim");
            return;
          }
          site.origins.forEach((o) => grantedOrigins.add(o));
          currentState.sites[site.host] = true;
          if (site.altHost) currentState.sites[site.altHost] = true;
          card.classList.add("active");
          card.classList.remove("dim");
          saveState(currentState);
          updateSitesCount();
          chrome.runtime.sendMessage({ type: "SYNC_OPTIONAL_SCRIPTS", injectSiteId: site.siteId }, () => {
            void chrome.runtime.lastError;
          });
        });
        return;
      }
      currentState.sites[site.host] = input.checked;
      if (site.altHost) {
        currentState.sites[site.altHost] = input.checked;
      }
      card.classList.toggle("active", input.checked);
      card.classList.toggle("dim", !input.checked);
      saveState(currentState);
      updateSitesCount();
    });

    card.appendChild(info);
    card.appendChild(toggle);
    sitesGrid.appendChild(card);
  });
}

const enableAllOptionsBtn = document.getElementById("enableAllOptionsBtn");

function getMissingOptionalSites() {
  return SITES.filter((s) => s.optional && !hasSitePermission(s));
}

function syncEnableAllOptionsBtn() {
  if (!enableAllOptionsBtn) return;
  const missing = getMissingOptionalSites();
  if (missing.length === 0) {
    enableAllOptionsBtn.hidden = true;
    return;
  }
  enableAllOptionsBtn.hidden = false;
  const n = formatLocaleDigits(missing.length);
  enableAllOptionsBtn.textContent = lang === "fa"
    ? `فعال‌سازی ${n} سایت جدید`
    : missing.length === 1
      ? `Enable ${n} new site`
      : `Enable ${n} new sites`;
}

if (enableAllOptionsBtn) {
  enableAllOptionsBtn.addEventListener("click", () => {
    const missing = getMissingOptionalSites();
    if (missing.length === 0) {
      enableAllOptionsBtn.hidden = true;
      return;
    }
    const allOrigins = [...new Set(missing.flatMap((s) => s.origins || []))];
    if (typeof chrome === "undefined" || !chrome.permissions) return;
    chrome.permissions.request({ origins: allOrigins }, (granted) => {
      if (!granted) return;
      allOrigins.forEach((o) => grantedOrigins.add(o));
      missing.forEach((s) => {
        currentState.sites[s.host] = true;
        if (s.altHost) currentState.sites[s.altHost] = true;
      });
      saveState(currentState);
      updateSitesUI();
      chrome.runtime.sendMessage({ type: "SYNC_OPTIONAL_SCRIPTS", injectAll: true }, () => {
        void chrome.runtime.lastError;
      });
    });
  });
}

function updateSitesCount() {
  const isMasterOn = currentState.masterEnabled !== false;
  const n = SITES.filter((s) => currentState.sites[s.host] !== false && hasSitePermission(s)).length;
  if (masterStatusLabel) {
    masterStatusLabel.textContent = isMasterOn ? t.activeN(n, SITES.length) : (lang === "fa" ? "غیرفعال" : "Disabled");
    masterStatusLabel.classList.toggle("on", isMasterOn);
  }
}

function updateSitesUI() {
  const isMasterOn = currentState.masterEnabled !== false;
  if (masterToggle) masterToggle.checked = isMasterOn;
  updateSitesCount();
  syncEnableAllOptionsBtn();
  buildSitesList();
}

if (masterToggle) {
  const masterWrap = masterToggle.closest(".toggle-switch");
  if (masterWrap) makeToggleDraggable(masterWrap);
  masterToggle.addEventListener("change", (e) => {
    currentState.masterEnabled = e.target.checked;
    saveState(currentState);
    updateSitesUI();
  });
}

/* ---------- Segmented Controls ---------- */
function setupSeg(segEl, onPick) {
  if (!segEl) return;
  segEl.querySelectorAll(".seg-item").forEach((btn) => {
    btn.addEventListener("click", () => onPick(btn.dataset.value));
  });
}

function syncThemeUI(themePref) {
  const active = resolveTheme(themePref || "auto");
  applyTheme(themePref || "auto");
  if (themeSeg) {
    themeSeg.querySelectorAll(".seg-item").forEach(b => b.classList.toggle("active", b.dataset.value === active));
  }
}

setupSeg(themeSeg, (val) => {
  applyTheme(val);
  currentState.theme = val;
  themeSeg.querySelectorAll(".seg-item").forEach(b => b.classList.toggle("active", b.dataset.value === val));
  saveState(currentState);
});

if (window.matchMedia) {
  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => {
    if ((currentState.theme || "auto") === "auto") {
      syncThemeUI("auto");
    }
  });
}

setupSeg(langSeg, (val) => {
  currentState.lang = val;
  lang = resolveLang(val);
  t = I18N[lang];
  langSeg.querySelectorAll(".seg-item").forEach(b => b.classList.toggle("active", b.dataset.value === val));
  applyI18n();
  applyFont(currentState.font || "vazirmatn");
  saveState(currentState);
});

/* ---------- Initialization ---------- */
function finishInit() {
  // Theme (auto resolves to system preference on first install)
  syncThemeUI(currentState.theme || "auto");

  // Language
  lang = resolveLang(currentState.lang || "auto");
  t = I18N[lang];
  if (langSeg) {
    langSeg.querySelectorAll(".seg-item").forEach(b => b.classList.toggle("active", b.dataset.value === lang));
  }
  applyI18n();

  // Font & Metrics
  if (customFontInput && currentState.customFont) {
    customFontInput.value = currentState.customFont;
  }
  applyFont(currentState.font || "estedad");
  applyMetrics(currentState.fontSize || 15, currentState.lineHeight || 1.8, currentState.fontWeight || 400);

  updateSitesUI();
  initFontGrid();
  if (location.hash === "#custom-font" && uploadFontBtn) {
    const customCard = document.getElementById("customFontCard");
    setTimeout(() => {
      if (customCard) {
        customCard.scrollIntoView({ behavior: "smooth", block: "center" });
        customCard.classList.add("is-highlighted");
        setTimeout(() => customCard.classList.remove("is-highlighted"), 2600);
      }
      uploadFontBtn.focus();
    }, 120);
  }
  document.querySelectorAll("[data-tick]").forEach((el) => {
    el.textContent = formatLocaleDigits(el.dataset.tick);
  });
}

function init() {
  if (typeof chrome !== "undefined" && chrome.storage && chrome.storage.local) {
    chrome.storage.local.get(["state", "customFontFile"], (data) => {
      currentState = data.state || defaultState();
      syncStudioUploadedFont(data.customFontFile || null, currentState.customFontScope);
      if (!currentState.sites) currentState.sites = {};
      SITES.forEach((s) => {
        if (currentState.sites[s.host] === undefined) {
          currentState.sites[s.host] = true;
        }
      });
      if (chrome.permissions && chrome.permissions.getAll) {
        chrome.permissions.getAll((perms) => {
          grantedOrigins = new Set((perms && perms.origins) || []);
          finishInit();
        });
      } else {
        finishInit();
      }
    });
  } else {
    currentState = defaultState();
    finishInit();
  }
}

if (typeof chrome !== "undefined" && chrome.storage && chrome.storage.onChanged) {
  chrome.storage.onChanged.addListener((changes, area) => {
    if (area === "local" && changes.customFontFile) {
      syncStudioUploadedFont(changes.customFontFile.newValue || null, currentState.customFontScope);
      applyFont(currentState.font || "estedad");
    }
    if (area === "local" && changes.state) {
      const prevScope = currentState && currentState.customFontScope;
      currentState = changes.state.newValue;
      if (uploadedFontFile && currentState.customFontScope !== prevScope) {
        syncStudioUploadedFont(uploadedFontFile, currentState.customFontScope);
      } else {
        syncCustomScopeUI();
      }
      syncThemeUI(currentState.theme || "auto");
      if (customFontInput && currentState.customFont !== undefined) {
        customFontInput.value = currentState.customFont;
      }
      applyFont(currentState.font || "estedad");
      applyMetrics(currentState.fontSize || 15, currentState.lineHeight || 1.8, currentState.fontWeight || 400);
      updateSitesUI();
    }
  });
}

document.addEventListener("DOMContentLoaded", init);
