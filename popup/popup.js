/* ============================================================
   RustChin: Popup logic
   • Mirrors background.js SUPPORTED_SITES.
   • Reads/writes state to chrome.storage.local.
   • Custom popover font selector for 5 variable typefaces and custom system fonts.
   • Bilingual UI with zero tracking.
   ============================================================ */

const SITES = [
  { host: "chatgpt.com",           name: "ChatGPT",    nameFa: "چت‌جی‌پی‌تی", color: "#10A37F", logo: "../icons/chatgpt.svg",    siteId: "chatgpt" },
  { host: "claude.ai",             name: "Claude",     nameFa: "کلاد",       color: "#D97757", logo: "../icons/claude.svg",     siteId: "claude" },
  { host: "gemini.google.com",     name: "Gemini",     nameFa: "جمنای",      color: "#8E75B2", logo: "../icons/gemini.svg",     siteId: "gemini", extraOptionalOrigins: ["https://*.scf.usercontent.goog/*"] },
  { host: "notebook.google.com",   name: "Gemini Notebook", nameFa: "جمنای نوت‌بوک", color: "#34A853", logo: "../icons/notebooklm.svg", siteId: "notebooklm", altHost: "notebooklm.google.com" },
  { host: "chat.deepseek.com",     name: "DeepSeek",   nameFa: "دیپ‌سیک",    color: "#4D6BFE", logo: "../icons/deepseek.svg",   siteId: "deepseek" },
  { host: "copilot.microsoft.com", name: "Copilot",    nameFa: "کوپایلت",   color: "#0EA5E9", logo: "../icons/copilot.svg",    siteId: "copilot", altHost: "copilot.com" },
  { host: "perplexity.ai",         name: "Perplexity", nameFa: "پرپلکسیتی", color: "#1FB8CD", logo: "../icons/perplexity.svg", siteId: "perplexity" },
  { host: "poe.com",               name: "Poe",        nameFa: "پو",        color: "#A855F7", logo: "../icons/poe.svg",        siteId: "poe" },
  { host: "chat.qwen.ai",          name: "Qwen",       nameFa: "کوئن",         color: "#082DFF", logo: "../icons/qwen.svg",       siteId: "qwen" },
  { host: "grok.com",              name: "Grok",       nameFa: "گراک",         color: "#27272A", logo: "../icons/grok.svg",       siteId: "grok" },
  { host: "aistudio.google.com",   name: "AI Studio",  nameFa: "ای‌آی استودیو", color: "#1A73E8", logo: "../icons/aistudio.svg",   siteId: "aistudio" },
  { host: "chat.z.ai",             name: "Z.ai",       nameFa: "زد‌ای‌آی",      color: "#64748B", logo: "../icons/zai.svg",        siteId: "zai" },
  { host: "duck.ai",               name: "Duck.ai",    nameFa: "داک‌ای‌آی",     color: "#DE5833", logo: "../icons/duckai.svg",     siteId: "duckai" },
  { host: "t3.chat",               name: "T3 Chat",    nameFa: "تی‌۳ چت",      color: "#C0326E", logo: "../icons/t3.svg",         siteId: "t3" },
  { host: "kimi.com",              name: "Kimi",       nameFa: "کیمی",         color: "#0891B2", logo: "../icons/kimi.svg",       siteId: "kimi", altHost: "kimi.ai" },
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
  vazirmatn: { nameFa: "وزیرمتن", cls: "font-vazir", family: "'Vazirmatn', -apple-system, BlinkMacSystemFont, sans-serif" },
  estedad:   { nameFa: "استعداد", cls: "font-estedad", family: "'Estedad', -apple-system, BlinkMacSystemFont, sans-serif" },
  sahel:     { nameFa: "ساحل",    cls: "font-sahel", family: "'Sahel', -apple-system, BlinkMacSystemFont, sans-serif" },
  arad:      { nameFa: "آراد",     cls: "font-arad", family: "'Arad', -apple-system, BlinkMacSystemFont, sans-serif" },
  mikhak:    { nameFa: "میخک",    cls: "font-mikhak", family: "'Mikhak', -apple-system, BlinkMacSystemFont, sans-serif" },
  dastkhat:  { nameFa: "دستخط",   cls: "font-dastkhat", family: "'Dastkhat', -apple-system, BlinkMacSystemFont, sans-serif" },
  custom:    { nameFa: "فونت دلخواه", cls: "font-custom", family: "inherit" },
};

const VERSION =
  typeof chrome !== "undefined" && chrome.runtime && chrome.runtime.getManifest
    ? chrome.runtime.getManifest()?.version || "1.5.3"
    : "1.5.3";

const I18N = {
  en: {
    name: "RustChin", subtitle: "RTL & Persian Fonts for web platforms",
    font: "Font",
    dashboard: "Dashboard",
    badgeStandard: "Standard",
    badgeModern: "Modern",
    badgeClean: "Clean",
    badgeGeometric: "Geometric",
    badgeCasual: "Casual",
    badgeCustom: "Custom",
    customFontPrompt: "Enter font name (e.g. Shabnam, IRANSans, Tahoma):",
    modeSmart: "Smart",
    modeAlways: "Always",
    modeSmartTitle: "Smart: Balanced RTL for mixed text",
    modeAlwaysTitle: "Always RTL: Force RTL on any Persian text",
    enable: "Enabled",
    labelOn: "On",
    labelOff: "Off",
    activeN: (n, t) => `${n}/${t} sites enabled`,
    disabled: "Paused",
    supported: "Supported sites",
    requestSite: "Request site",
    requestSiteTitle: "Suggest a new AI site to add to RustChin",
    requestSiteFor: (host) => `Suggest adding ${host} to RustChin`,
    enableMasterFirst: "Enable RustChin to manage individual sites",
    zeroData: "Zero data collected",
    rate: "Rate", report: "Feedback",
    rateCta: "Rate us",
    rateDismissLabel: "Hide prompt",
    rateTitle: "Rate on Chrome Web Store",
    reportTitle: "Send feedback to the RustChin team",
    dashboardTitle: "Settings & Studio",
    themeLightTitle: "Light theme",
    themeDarkTitle: "Dark theme",
    weightTitle: "Font weight",
    weightDecTitle: "Lighter weight",
    weightIncTitle: "Bolder weight",
    lhTitle: "Line height",
    lhDecTitle: "Tighter lines",
    lhIncTitle: "Airier lines",
    fsTitle: "Font size",
    fsDecTitle: "Smaller font",
    fsIncTitle: "Larger font",
    zeroDataTitle: "RustChin never reads, stores, or transmits your conversations.",
    reloadHint: "Reload this tab to activate RustChin on it.",
    pausedOnSite: "Paused here",
    dir: "ltr",
  },
  fa: {
    name: "RustChin", subtitle: "راست‌چین و فونت‌های فارسی برای پلتفرم‌های وب",
    font: "فونت",
    dashboard: "داشبورد",
    dashboardTitle: "تنظیمات و استودیو فونت",
    themeLightTitle: "تم روشن",
    themeDarkTitle: "تم تیره",
    badgeStandard: "استاندارد",
    badgeModern: "مدرن",
    badgeClean: "روان",
    badgeGeometric: "هندسی",
    badgeCasual: "صمیمی",
    badgeCustom: "شخصی",
    customFontPrompt: "نام فونت دلخواه رو وارد کن (مثل شبنم، ایران‌سنس):",
    modeSmart: "هوشمند",
    modeAlways: "همیشه",
    modeSmartTitle: "هوشمند: تشخیص متعادل جهت متن",
    modeAlwaysTitle: "همیشه: راست‌چین کردن هر متنی که فارسی داره",
    weightTitle: "وزن فونت",
    weightDecTitle: "نازک‌تر",
    weightIncTitle: "ضخیم‌تر",
    lhTitle: "فاصله خطوط",
    lhDecTitle: "فاصله کمتر",
    lhIncTitle: "فاصله بیشتر",
    fsTitle: "اندازه فونت",
    fsDecTitle: "فونت کوچک‌تر",
    fsIncTitle: "فونت بزرگ‌تر",
    zeroDataTitle: "راست‌چین هیچ‌وقت پیام‌هات رو نمی‌خونه، ذخیره نمی‌کنه یا جایی نمی‌فرسته.",
    enable: "فعال",
    labelOn: "روشن",
    labelOff: "خاموش",
    activeN: (n, t) => `${n}/${t} سایت فعال`,
    disabled: "متوقف",
    supported: "سایت‌های پشتیبانی‌شده",
    requestSite: "پیشنهاد سایت",
    requestSiteTitle: "پیشنهاد افزودن وب‌سایت هوش مصنوعی جدید",
    requestSiteFor: (host) => `پیشنهاد افزودن ${host} به راست‌چین`,
    enableMasterFirst: "برای مدیریت سایت‌ها، اول راست‌چین رو فعال کن",
    zeroData: "هیچ داده‌ای جمع‌آوری نمی‌شه",
    rate: "امتیاز", report: "بازخورد",
    rateCta: "امتیاز ۵ ستاره",
    rateDismissLabel: "بستن",
    rateTitle: "ثبت امتیاز در فروشگاه کروم",
    reportTitle: "ارسال انتقاد و پیشنهاد",
    reloadHint: "برای فعال‌سازی راست‌چین، این تب رو رفرش کن.",
    pausedOnSite: "متوقف در این سایت",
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

const STORE_URL = "https://chromewebstore.google.com/detail/rustchin-%D8%B1%D8%A7%D8%B3%D8%AA%E2%80%8C%DA%86%DB%8C%D9%86-persian/mhmnoojpobfgkpdkdmaaejiimolgagck";
const REVIEW_URL = STORE_URL + "/reviews";
// The site's feedback page, not the raw GitHub issue list. It asks the
// questions that make a report actionable (which platform, which layout, what
// the text looked like), copies the write-up to the clipboard, and only then
// hands off to a prefilled issue. It also catches the visitor who wants to
// write in Persian but will not sign up for a GitHub account to do it.
const REPORT_URL = "https://rust-chin.ir/feedback";

function defaultState() {
  const sites = {};
  SITES.forEach((s) => { sites[s.host] = true; });
  return { masterEnabled: true, sites, theme: "auto", lang: "auto", font: "estedad", fontSize: 15, lineHeight: 1.8, fontWeight: 400, customFont: "", dirMode: "smart" };
}

let currentState = defaultState();

function getStateFromUI() {
  const state = {
    masterEnabled: masterToggle.checked,
    sites: {},
    theme: currentState.theme || "auto",
    lang: currentState.lang || "auto",
    font: currentState.font || "estedad",
    fontSize: currentState.fontSize || 15,
    lineHeight: currentState.lineHeight || 1.8,
    fontWeight: currentState.fontWeight || 400,
    customFont: currentState.customFont || "",
    dirMode: currentState.dirMode || "smart",
  };
  sitesList.querySelectorAll("input[data-host]").forEach((cb) => {
    state.sites[cb.dataset.host] = cb.checked;
    if (cb.dataset.altHost) {
      state.sites[cb.dataset.altHost] = cb.checked;
    }
  });
  return state;
}

function saveState(state, options = {}) {
  currentState = state;
  if (typeof chrome !== "undefined" && chrome.storage && chrome.storage.local) {
    chrome.storage.local.set({ state }, () => {
      if (chrome.runtime && chrome.runtime.sendMessage) {
        chrome.runtime.sendMessage({ type: "STATE_CHANGED", state });
      }
      if (options.render === false) {
        updateStatus(state);
        return;
      }
      render(state);
    });
  } else {
    if (options.render === false) {
      updateStatus(state);
      return;
    }
    render(state);
  }
}

/* ---------- Rendering ---------- */
const masterToggle = document.getElementById("masterToggle");
const masterStatus = document.getElementById("masterStatus");
const masterLabel = document.getElementById("masterLabel");
const sitesList = document.getElementById("sitesList");
const sitesScrollbar = document.getElementById("sitesScrollbar");
const sitesScrollThumb = document.getElementById("sitesScrollThumb");
const sitesLock = document.getElementById("sitesLock");
const reloadHint = document.getElementById("reloadHint");
const fontPicker = document.getElementById("fontPicker");
const fontPickerBtn = document.getElementById("fontPickerBtn");
const fontPickerCurrent = document.getElementById("fontPickerCurrent");
const fontDropdown = document.getElementById("fontDropdown");
const fontDecBtn = document.getElementById("fontDecBtn");
const fontIncBtn = document.getElementById("fontIncBtn");
const fontSizeVal = document.getElementById("fontSizeVal");
const lineHeightDecBtn = document.getElementById("lineHeightDecBtn");
const lineHeightIncBtn = document.getElementById("lineHeightIncBtn");
const lineHeightVal = document.getElementById("lineHeightVal");
const fontWeightDecBtn = document.getElementById("fontWeightDecBtn");
const fontWeightIncBtn = document.getElementById("fontWeightIncBtn");
const fontWeightVal = document.getElementById("fontWeightVal");
const themeSeg = document.getElementById("themeSeg");
const dirModeSeg = document.getElementById("dirModeSeg");
const langSeg = document.getElementById("langSeg");
const dashboardLink = document.getElementById("dashboardLink");
const enableAllSitesBtn = document.getElementById("enableAllSitesBtn");
const enableAllSitesLabel = document.getElementById("enableAllSitesLabel");
const requestSiteLink = document.getElementById("requestSiteLink");
const rateLink = document.getElementById("rateLink");
const rateLabelLink = document.getElementById("rateLabelLink");
const rateWrap = document.getElementById("rateWrap");
const rateStars = document.getElementById("rateStars");
const rateDismissBtn = document.getElementById("rateDismissBtn");
const reportLink = document.getElementById("reportLink");
const versionBadge = document.getElementById("versionBadge");

function buildSites(state) {
  sitesList.replaceChildren();

  // With the master switch off the grid stays rendered so the popup keeps a
  // stable height, and gets blurred behind an overlay instead of collapsing.
  // Keeping the checkboxes in the DOM also means getStateFromUI() reads the
  // real per-site values rather than wiping them to {} on a master toggle.
  const locked = !state.masterEnabled;
  if (locked) {
    sitesList.setAttribute("inert", "");
  } else {
    sitesList.removeAttribute("inert");
  }
  if (sitesLock) sitesLock.hidden = !locked;

  SITES.forEach((site) => {
    const enabled = state.sites[site.host] !== false && hasSitePermission(site);
    const row = document.createElement("div");
    row.className = "site-row" + (enabled ? "" : " dim");
    row.dataset.host = site.host;
    row.dataset.siteId = site.siteId;
    row.style.setProperty("--site-color", site.color);
    if (site.gradient) row.style.setProperty("--site-bg", site.gradient);

    const info = document.createElement("div");
    info.className = "site-info";

    const img = document.createElement("img");
    img.className = "site-icon";
    img.src = site.logo;
    img.alt = site.name;

    const text = document.createElement("div");
    text.className = "site-text";

    const name = document.createElement("a");
    name.className = "site-name";
    name.href = "https://" + site.host + "/";
    name.target = "_blank";
    name.rel = "noopener noreferrer";
    name.title = site.host;
    name.textContent = lang === "fa" && site.nameFa ? site.nameFa : site.name;

    text.appendChild(name);
    info.appendChild(img);
    info.appendChild(text);

    const right = document.createElement("div");
    right.className = "site-right";

    const tag = document.createElement("span");
    tag.className = "paused-tag";
    tag.style.display = "none";
    tag.textContent = t.pausedOnSite;

    const toggle = document.createElement("label");
    toggle.className = "toggle";

    const input = document.createElement("input");
    input.type = "checkbox";
    input.dataset.host = site.host;
    if (site.altHost) input.dataset.altHost = site.altHost;
    input.checked = enabled;
    input.disabled = locked;

    const slider = document.createElement("span");
    slider.className = "slider";

    toggle.appendChild(input);
    toggle.appendChild(slider);
    makeToggleDraggable(toggle);
    right.appendChild(tag);
    right.appendChild(toggle);

    row.appendChild(info);
    row.appendChild(right);

    input.addEventListener("change", () => {
      if (input.checked && !site.optional && site.extraOptionalOrigins && typeof chrome !== "undefined" && chrome.permissions) {
        const missingExtra = site.extraOptionalOrigins.filter((o) => !grantedOrigins.has(o));
        if (missingExtra.length > 0) {
          chrome.permissions.request({ origins: missingExtra }, (granted) => {
            if (granted) {
              missingExtra.forEach((o) => grantedOrigins.add(o));
              chrome.runtime.sendMessage({ type: "SYNC_OPTIONAL_SCRIPTS", injectAll: true }, () => {
                void chrome.runtime.lastError;
              });
            }
          });
        }
      }
      if (input.checked && site.optional && site.origins && typeof chrome !== "undefined" && chrome.permissions) {
        chrome.permissions.request({ origins: site.origins }, (granted) => {
          if (!granted) {
            input.checked = false;
            row.classList.add("dim");
            return;
          }
          site.origins.forEach((o) => grantedOrigins.add(o));
          const nextState = getStateFromUI();
          clearActive();
          row.classList.toggle("dim", nextState.sites[site.host] === false);
          saveState(nextState, { render: false });
          chrome.runtime.sendMessage({ type: "SYNC_OPTIONAL_SCRIPTS", injectSiteId: site.siteId }, () => {
            void chrome.runtime.lastError;
          });
        });
        return;
      }
      const nextState = getStateFromUI();
      clearActive();
      row.classList.toggle("dim", nextState.sites[site.host] === false);
      saveState(nextState, { render: false });
    });

    sitesList.appendChild(row);
  });

  syncSitesScrollbar();
  syncEnableAllButton();
}

function getMissingOptionalSites() {
  return SITES.filter((s) => s.optional && !hasSitePermission(s));
}

function getMissingExtraOrigins() {
  return [...new Set(
    SITES.flatMap((s) => s.extraOptionalOrigins || []).filter((o) => !grantedOrigins.has(o))
  )];
}

function syncEnableAllButton() {
  if (!enableAllSitesBtn) return;
  const missing = getMissingOptionalSites();
  const missingExtra = getMissingExtraOrigins();
  if (missing.length === 0 && missingExtra.length === 0) {
    enableAllSitesBtn.hidden = true;
    return;
  }
  enableAllSitesBtn.hidden = false;
  if (enableAllSitesLabel) {
    if (missing.length === 0 && missingExtra.length > 0) {
      enableAllSitesLabel.textContent = lang === "fa"
        ? "فعال‌سازی ویجت‌های جمنای"
        : "Enable Gemini widgets";
    } else {
      const n = formatLocaleDigits(missing.length);
      enableAllSitesLabel.textContent = lang === "fa"
        ? `فعال‌سازی ${n} سایت جدید`
        : missing.length === 1
          ? `Enable ${n} new site`
          : `Enable ${n} new sites`;
    }
  }
}

if (enableAllSitesBtn) {
  enableAllSitesBtn.addEventListener("click", () => {
    const missing = getMissingOptionalSites();
    const extraOrigins = getMissingExtraOrigins();
    if (missing.length === 0 && extraOrigins.length === 0) {
      enableAllSitesBtn.hidden = true;
      return;
    }
    const allOrigins = [...new Set([...missing.flatMap((s) => s.origins || []), ...extraOrigins])];
    if (typeof chrome === "undefined" || !chrome.permissions) return;
    chrome.permissions.request({ origins: allOrigins }, (granted) => {
      if (!granted) return;
      allOrigins.forEach((o) => grantedOrigins.add(o));
      missing.forEach((s) => {
        currentState.sites[s.host] = true;
        if (s.altHost) currentState.sites[s.altHost] = true;
      });
      saveState(currentState, { render: true });
      chrome.runtime.sendMessage({ type: "SYNC_OPTIONAL_SCRIPTS", injectAll: true }, () => {
        void chrome.runtime.lastError;
      });
    });
  });
}

/* ---------- Custom Overlay Scrollbar & Edge Masks ---------- */
let scrollSyncRaf = 0;

function syncSitesScrollbar() {
  if (!sitesList) return;
  const viewH = sitesList.clientHeight;
  const totalH = sitesList.scrollHeight;
  const maxScroll = Math.max(0, totalH - viewH);
  const canScroll = maxScroll > 2;

  const top = sitesList.scrollTop;
  sitesList.classList.toggle("can-scroll-top", canScroll && top > 3);
  sitesList.classList.toggle("can-scroll-bottom", canScroll && top < maxScroll - 3);

  if (!sitesScrollbar || !sitesScrollThumb) return;
  sitesScrollbar.hidden = !canScroll;
  if (!canScroll) return;

  const trackH = sitesScrollbar.clientHeight || viewH;
  const thumbH = Math.max(28, Math.round((viewH / totalH) * trackH));
  const maxThumbTop = Math.max(0, trackH - thumbH);
  const thumbTop = maxScroll > 0 ? (top / maxScroll) * maxThumbTop : 0;

  sitesScrollThumb.style.height = `${thumbH}px`;
  sitesScrollThumb.style.transform = `translate3d(0, ${thumbTop.toFixed(1)}px, 0)`;
}

if (sitesList) {
  sitesList.addEventListener("scroll", () => {
    if (scrollSyncRaf) return;
    scrollSyncRaf = requestAnimationFrame(() => {
      scrollSyncRaf = 0;
      syncSitesScrollbar();
    });
  }, { passive: true });

  if (typeof ResizeObserver !== "undefined") {
    new ResizeObserver(() => syncSitesScrollbar()).observe(sitesList);
  }
}

if (sitesScrollbar && sitesScrollThumb && sitesList) {
  let dragStartY = 0;
  let dragStartScroll = 0;
  let dragging = false;

  sitesScrollbar.addEventListener("pointerdown", (e) => {
    if (e.button !== 0) return;
    const viewH = sitesList.clientHeight;
    const totalH = sitesList.scrollHeight;
    const maxScroll = totalH - viewH;
    if (maxScroll <= 0) return;

    const thumbRect = sitesScrollThumb.getBoundingClientRect();
    const trackRect = sitesScrollbar.getBoundingClientRect();

    // Clicking the track outside the thumb jumps smoothly to that position
    if (e.target !== sitesScrollThumb) {
      const ratio = Math.max(0, Math.min(1, (e.clientY - trackRect.top - thumbRect.height / 2) / Math.max(1, trackRect.height - thumbRect.height)));
      sitesList.scrollTo({ top: ratio * maxScroll, behavior: "smooth" });
      return;
    }

    dragging = true;
    dragStartY = e.clientY;
    dragStartScroll = sitesList.scrollTop;
    sitesScrollbar.classList.add("is-dragging");
    sitesScrollbar.setPointerCapture(e.pointerId);
    e.preventDefault();
  });

  sitesScrollbar.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const viewH = sitesList.clientHeight;
    const totalH = sitesList.scrollHeight;
    const maxScroll = totalH - viewH;
    const trackH = sitesScrollbar.clientHeight;
    const thumbH = sitesScrollThumb.clientHeight;
    const maxThumbTop = Math.max(1, trackH - thumbH);
    const dy = e.clientY - dragStartY;
    sitesList.scrollTop = dragStartScroll + (dy / maxThumbTop) * maxScroll;
  });

  const stopDrag = (e) => {
    if (!dragging) return;
    dragging = false;
    sitesScrollbar.classList.remove("is-dragging");
    if (sitesScrollbar.hasPointerCapture(e.pointerId)) {
      sitesScrollbar.releasePointerCapture(e.pointerId);
    }
  };
  sitesScrollbar.addEventListener("pointerup", stopDrag);
  sitesScrollbar.addEventListener("pointercancel", stopDrag);
}

function updateStatus(state) {
  if (!masterStatus) {
    if (masterLabel) masterLabel.textContent = state.masterEnabled ? t.labelOn : t.labelOff;
    return;
  }
  if (!state.masterEnabled) {
    masterStatus.textContent = t.disabled;
    masterStatus.className = "master-status off";
    masterStatus.style.setProperty("--enabled-ratio", "0%");
    if (masterLabel) masterLabel.textContent = t.labelOff;
  } else {
    const n = SITES.filter((site) => state.sites[site.host] !== false).length;
    masterStatus.textContent = t.activeN(n, SITES.length);
    masterStatus.className = "master-status on";
    masterStatus.style.setProperty("--enabled-ratio", `${(n / SITES.length) * 100}%`);
    if (masterLabel) masterLabel.textContent = t.labelOn;
  }
}

const PERSIAN_UNICODE_RANGE = "U+0600-06FF, U+0750-077F, U+08A0-08FF, U+FB50-FDFF, U+FE70-FEFF, U+200C-200F";
let uploadedCustomFontFace = null;
let uploadedCustomFontName = "";
let lastPopupFontFile = null;
let lastPopupFontScope = "persian";

function syncPopupUploadedFont(fileObj, scope) {
  lastPopupFontFile = fileObj || null;
  const resolvedScope = scope === "all" ? "all" : "persian";
  lastPopupFontScope = resolvedScope;
  uploadedCustomFontName = (fileObj && fileObj.name)
    ? fileObj.name.replace(/\.(woff2?|ttf|otf)$/i, "")
    : "";
  if (uploadedCustomFontFace && document.fonts && document.fonts.delete) {
    try { document.fonts.delete(uploadedCustomFontFace); } catch (e) {}
    uploadedCustomFontFace = null;
  }
  if (fileObj && fileObj.dataBase64 && typeof FontFace !== "undefined" && document.fonts) {
    try {
      const bin = atob(fileObj.dataBase64);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      const desc = { weight: "100 900", style: "normal", display: "swap" };
      if (resolvedScope !== "all") desc.unicodeRange = PERSIAN_UNICODE_RANGE;
      const ff = new FontFace("RustChinCustomUploaded", bytes.buffer, desc);
      document.fonts.add(ff);
      uploadedCustomFontFace = ff;
      ff.load().catch(() => {});
    } catch (e) {}
  }
}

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
    if (key === "enable" && el === masterLabel) return;
    if (t[key] !== undefined) el.textContent = t[key];
  });
  document.querySelectorAll("[data-i18n-title]").forEach((el) => {
    const key = el.dataset.i18nTitle;
    if (t[key] !== undefined) {
      el.setAttribute("title", t[key]);
      if (el.hasAttribute("aria-label")) el.setAttribute("aria-label", t[key]);
    }
  });
  if (rateLink) {
    rateLink.setAttribute("title", t.rateTitle || t.rate);
    rateLink.setAttribute("aria-label", t.rateTitle || t.rate);
  }
  if (rateDismissBtn) {
    rateDismissBtn.setAttribute("title", t.rateDismissLabel || "Hide");
    rateDismissBtn.setAttribute("aria-label", t.rateDismissLabel || "Hide");
  }
  if (reportLink) {
    reportLink.setAttribute("title", t.reportTitle || t.report);
    reportLink.setAttribute("aria-label", t.reportTitle || t.report);
  }
  if (requestSiteLink) {
    requestSiteLink.setAttribute("title", t.requestSiteTitle || t.requestSite);
    requestSiteLink.setAttribute("aria-label", t.requestSiteTitle || t.requestSite);
  }
  const smartBtn = dirModeSeg ? dirModeSeg.querySelector('[data-value="smart"]') : null;
  const alwaysBtn = dirModeSeg ? dirModeSeg.querySelector('[data-value="always"]') : null;
  if (smartBtn) smartBtn.title = t.modeSmartTitle || "";
  if (alwaysBtn) alwaysBtn.title = t.modeAlwaysTitle || "";
  if (masterLabel && currentState) updateStatus(currentState);
}

function renderPrefs(state) {
  const theme = resolveTheme(state.theme || "auto");
  themeSeg.querySelectorAll(".seg-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.value === theme);
  });
  const dirModePref = state.dirMode || "smart";
  if (dirModeSeg) {
    dirModeSeg.querySelectorAll(".seg-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.value === dirModePref);
    });
  }
  const langPref = resolveLang(state.lang || "auto");
  langSeg.querySelectorAll(".seg-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.value === langPref);
  });

  syncAllSegThumbs();

  const fontPref = state.font || "estedad";
  const customScope = state.customFontScope === "all" ? "all" : "persian";
  if (lastPopupFontFile && customScope !== lastPopupFontScope) {
    syncPopupUploadedFont(lastPopupFontFile, customScope);
  }
  const customDisplayName = uploadedCustomFontName || state.customFont || "";
  let fontData = FONTS[fontPref] || FONTS.estedad;
  if (fontPref === "custom" && customDisplayName) {
    fontData = {
      nameFa: customDisplayName,
      cls: "font-custom",
      family: uploadedCustomFontName
        ? "'RustChinCustomUploaded', 'Estedad', sans-serif"
        : `'${state.customFont}', 'Estedad', sans-serif`,
    };
  }
  document.documentElement.style.setProperty("--rc-font", fontData.family || "'Estedad', sans-serif");
  if (customDisplayName && fontDropdown) {
    const customOptFa = document.getElementById("customFontNameDisplay");
    if (customOptFa) {
      customOptFa.style.fontFamily = uploadedCustomFontName
        ? "'RustChinCustomUploaded', 'Estedad', sans-serif"
        : `'${state.customFont}', 'Estedad', sans-serif`;
    }
  }
  if (fontPickerCurrent) {
    fontPickerCurrent.textContent = fontData.nameFa;
    fontPickerCurrent.className = "font-picker-current " + fontData.cls;
  }
  const customDisplay = document.getElementById("customFontNameDisplay");
  if (customDisplay && customDisplayName) {
    customDisplay.textContent = customDisplayName;
  }
  if (fontDropdown) {
    fontDropdown.querySelectorAll(".font-option").forEach((opt) => {
      const isActive = opt.dataset.value === fontPref;
      opt.classList.toggle("active", isActive);
      opt.setAttribute("aria-selected", isActive ? "true" : "false");
    });
  }
  updateFontSizeUI(state.fontSize || 15);
  updateLineHeightUI(state.lineHeight || 1.8);
  updateFontWeightUI(state.fontWeight || 400);
}

function formatLocaleDigits(val) {
  const s = String(val);
  return lang === "fa"
    ? s.replace(/\./g, "٫").replace(/[0-9]/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[d])
    : s;
}

function updateFontSizeUI(size) {
  const sz = Number(size) || 15;
  if (fontSizeVal) fontSizeVal.textContent = formatLocaleDigits(sz);
  if (fontDecBtn) fontDecBtn.disabled = sz <= 12;
  if (fontIncBtn) fontIncBtn.disabled = sz >= 24;
}

if (fontDecBtn) {
  fontDecBtn.addEventListener("click", () => {
    let sz = Math.max(12, (currentState.fontSize || 15) - 1);
    currentState.fontSize = sz;
    updateFontSizeUI(sz);
    saveState(currentState, { render: false });
  });
}

if (fontIncBtn) {
  fontIncBtn.addEventListener("click", () => {
    let sz = Math.min(24, (currentState.fontSize || 15) + 1);
    currentState.fontSize = sz;
    updateFontSizeUI(sz);
    saveState(currentState, { render: false });
  });
}

function formatLineHeight(lh) {
  return lh % 1 === 0 ? lh.toFixed(1) : String(lh);
}

function updateLineHeightUI(value) {
  const lh = Number(value) || 1.8;
  if (lineHeightVal) lineHeightVal.textContent = formatLocaleDigits(formatLineHeight(lh));
  if (lineHeightDecBtn) lineHeightDecBtn.disabled = lh <= 1.4;
  if (lineHeightIncBtn) lineHeightIncBtn.disabled = lh >= 2.6;
}

/* 0.1 per click keeps the popup quick, while rounding onto a 1/20 grid lands
   on the same values as the dashboard slider and kills float drift. */
function stepLineHeight(delta) {
  const raw = (currentState.lineHeight || 1.8) + delta;
  const lh = Math.min(2.6, Math.max(1.4, Math.round(raw * 20) / 20));
  currentState.lineHeight = lh;
  updateLineHeightUI(lh);
  saveState(currentState, { render: false });
}

if (lineHeightDecBtn) {
  lineHeightDecBtn.addEventListener("click", () => stepLineHeight(-0.1));
}

if (lineHeightIncBtn) {
  lineHeightIncBtn.addEventListener("click", () => stepLineHeight(0.1));
}

function updateFontWeightUI(value) {
  const w = Number(value) || 400;
  if (fontWeightVal) fontWeightVal.textContent = formatLocaleDigits(w);
  if (fontWeightDecBtn) fontWeightDecBtn.disabled = w <= 100;
  if (fontWeightIncBtn) fontWeightIncBtn.disabled = w >= 900;
}

function stepFontWeight(delta) {
  const w = Math.min(900, Math.max(100, Math.round(((currentState.fontWeight || 400) + delta) / 50) * 50));
  currentState.fontWeight = w;
  updateFontWeightUI(w);
  saveState(currentState, { render: false });
}

if (fontWeightDecBtn) {
  fontWeightDecBtn.addEventListener("click", () => stepFontWeight(-50));
}

if (fontWeightIncBtn) {
  fontWeightIncBtn.addEventListener("click", () => stepFontWeight(50));
}

function render(state) {
  masterToggle.checked = state.masterEnabled !== false;
  buildSites(state);
  updateStatus(state);
  renderPrefs(state);
  detectActiveTab();
}

function buildFeedbackParams(extra = {}) {
  const params = new URLSearchParams();
  Object.entries(extra).forEach(([k, v]) => {
    if (v) params.set(k, v);
  });
  if (VERSION) params.set("v", VERSION);
  if (currentState && currentState.dirMode) params.set("mode", currentState.dirMode);
  if (currentState && currentState.font) params.set("font", currentState.font);
  return params.toString();
}

function updateReportUrl(activeSiteId) {
  if (!reportLink) return;
  const qs = buildFeedbackParams({ site: activeSiteId });
  reportLink.href = qs ? `${REPORT_URL}?${qs}` : REPORT_URL;
}

function updateRequestSiteUrl(suggestedHost) {
  if (!requestSiteLink) return;
  const qs = buildFeedbackParams({ category: "platform", suggestedHost });
  requestSiteLink.href = qs ? `${REPORT_URL}?${qs}` : `${REPORT_URL}?category=platform`;
  const title = suggestedHost && t.requestSiteFor ? t.requestSiteFor(suggestedHost) : (t.requestSiteTitle || t.requestSite);
  requestSiteLink.setAttribute("title", title);
  requestSiteLink.setAttribute("aria-label", title);
}

function getUnsupportedHostFromTab(tab) {
  if (!tab || !tab.url) return "";
  try {
    const u = new URL(tab.url);
    if (u.protocol !== "http:" && u.protocol !== "https:") return "";
    const host = u.hostname.replace(/^www\./, "").toLowerCase();
    if (!host || host === "rust-chin.ir" || host === "chromewebstore.google.com") return "";
    const isSupported = SITES.some((s) =>
      host === s.host || host.endsWith("." + s.host) ||
      (s.altHost && (host === s.altHost || host.endsWith("." + s.altHost)))
    );
    return isSupported ? "" : host;
  } catch {
    return "";
  }
}

/* ---------- Active Tab Detection & Glow ---------- */
function detectActiveTab() {
  updateReportUrl(null);
  updateRequestSiteUrl("");
  if (typeof chrome === "undefined" || !chrome.tabs || !chrome.tabs.query) return;
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    const tab = tabs && tabs[0];
    if (!tab) return;
    chrome.tabs.sendMessage(tab.id, { type: "RC_PING" }, (resp) => {
      if (chrome.runtime.lastError || !resp) {
        clearActive();
        updateRequestSiteUrl(getUnsupportedHostFromTab(tab));
        return;
      }
      updateReportUrl(resp.siteId || null);
      highlightRow(resp.siteId, resp.active);
    });
  });
}

function clearActive() {
  sitesList.querySelectorAll(".site-row").forEach((r) => {
    r.classList.remove("active", "paused");
    const tag = r.querySelector(".paused-tag");
    if (tag) tag.style.display = "none";
  });
  if (reloadHint) reloadHint.classList.remove("show");
}

function highlightRow(siteId, engineActive) {
  clearActive();
  const row = sitesList.querySelector(`.site-row[data-site-id="${siteId}"]`);
  if (!row) return;
  const cb = row.querySelector('input[data-host]');
  const siteOn = cb && cb.checked;
  const masterOn = masterToggle.checked;

  if (engineActive) {
    row.classList.add("active");
  } else if (masterOn && siteOn) {
    row.classList.add("paused");
    const tag = row.querySelector(".paused-tag");
    if (tag) tag.style.display = "inline-block";
    if (reloadHint) reloadHint.classList.add("show");
    return;
  }
  if (reloadHint) reloadHint.classList.remove("show");
}

/* ---------- Setup Controls ---------- */
function ensureSegThumb(segEl) {
  if (!segEl) return null;
  let thumb = segEl.querySelector(".seg-thumb");
  if (!thumb) {
    thumb = document.createElement("span");
    thumb.className = "seg-thumb";
    thumb.setAttribute("aria-hidden", "true");
    segEl.insertBefore(thumb, segEl.firstChild);
    segEl.classList.add("has-thumb");
  }
  return thumb;
}

function syncSegThumb(segEl) {
  if (!segEl) return;
  const thumb = ensureSegThumb(segEl);
  const activeBtn = segEl.querySelector(".seg-btn.active");
  if (!thumb || !activeBtn) return;
  const segRect = segEl.getBoundingClientRect();
  const btnRect = activeBtn.getBoundingClientRect();
  if (!btnRect.width) return;
  thumb.style.width = `${btnRect.width}px`;
  thumb.style.transform = `translateX(${btnRect.left - segRect.left}px)`;
  if (!segEl.classList.contains("seg-ready")) {
    requestAnimationFrame(() => segEl.classList.add("seg-ready"));
  }
}

function syncAllSegThumbs() {
  [themeSeg, dirModeSeg, langSeg].forEach(syncSegThumb);
}

function setupSeg(segEl, onPick) {
  if (!segEl) return;
  ensureSegThumb(segEl);
  segEl.querySelectorAll(".seg-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      segEl.querySelectorAll(".seg-btn").forEach((b) => b.classList.toggle("active", b === btn));
      syncSegThumb(segEl);
      onPick(btn.dataset.value);
    });
  });
}

setupSeg(themeSeg, (value) => {
  applyTheme(value);
  currentState.theme = value;
  saveState(currentState);
});

if (window.matchMedia) {
  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => {
    if ((currentState.theme || "auto") === "auto") {
      applyTheme("auto");
      renderPrefs(currentState);
    }
  });
}

setupSeg(dirModeSeg, (value) => {
  currentState.dirMode = value;
  saveState(currentState);
});

setupSeg(langSeg, (value) => {
  currentState.lang = value;
  lang = resolveLang(value);
  t = I18N[lang];
  applyI18n();
  saveState(currentState);
});

// Popover dropdown toggle
if (fontPickerBtn && fontPicker) {
  fontPickerBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const isOpen = fontPicker.classList.toggle("open");
    fontPickerBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });

  document.addEventListener("click", (e) => {
    if (fontPicker.classList.contains("open") && !fontPicker.contains(e.target)) {
      fontPicker.classList.remove("open");
      fontPickerBtn.setAttribute("aria-expanded", "false");
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && fontPicker.classList.contains("open")) {
      fontPicker.classList.remove("open");
      fontPickerBtn.setAttribute("aria-expanded", "false");
    }
  });
}

if (fontDropdown) {
  fontDropdown.querySelectorAll(".font-option").forEach((opt) => {
    opt.addEventListener("click", () => {
      const val = opt.dataset.value;
      if (val === "custom") {
        if (uploadedCustomFontName) {
          currentState.font = "custom";
        } else {
          if (typeof chrome !== "undefined" && chrome.tabs && chrome.runtime && chrome.runtime.getURL) {
            chrome.tabs.create({ url: chrome.runtime.getURL("options/options.html#custom-font") });
            window.close();
          }
          return;
        }
      } else {
        currentState.font = val;
      }
      if (fontPicker) {
        fontPicker.classList.remove("open");
        if (fontPickerBtn) fontPickerBtn.setAttribute("aria-expanded", "false");
      }
      saveState(currentState);
    });
  });
}

/* ---------- Draggable Toggle Switches (Pointer Drag & Tap Support) ---------- */
function makeToggleDraggable(toggleEl) {
  if (!toggleEl || toggleEl._draggableInit) return;
  toggleEl._draggableInit = true;

  const input = toggleEl.querySelector('input[type="checkbox"]');
  if (!input) return;

  const isMaster = !!toggleEl.closest(".master");
  const TRAVEL = isMaster ? 18 : 13;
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

const masterWrap = masterToggle ? masterToggle.closest(".toggle") : null;
if (masterWrap) makeToggleDraggable(masterWrap);

masterToggle.addEventListener("change", () => {
  saveState(getStateFromUI());
});

function openDashboard() {
  if (chrome.runtime.openOptionsPage) {
    chrome.runtime.openOptionsPage();
  } else {
    window.open(chrome.runtime.getURL("options/options.html"));
  }
}

const openDashboardBtn = document.getElementById("openDashboardBtn");
if (openDashboardBtn) {
  openDashboardBtn.addEventListener("click", openDashboard);
}

if (dashboardLink) {
  dashboardLink.addEventListener("click", (e) => {
    e.preventDefault();
    openDashboard();
  });
}

if (rateLink) rateLink.href = REVIEW_URL;
if (rateLabelLink) rateLabelLink.href = REVIEW_URL;
if (reportLink) reportLink.href = REPORT_URL;
if (versionBadge) versionBadge.textContent = "v" + VERSION;

/* ---------- Interactive 5-Star Rating Widget ---------- */
function applyRateQuietState(rated, muted) {
  if (!rateWrap) return;
  rateWrap.classList.toggle("is-quiet", Boolean(rated || muted));
  rateWrap.classList.toggle("is-rated", Boolean(rated));
}

function initRateWidget() {
  if (!rateWrap || !rateStars) return;
  const starLinks = [...rateStars.querySelectorAll(".rate-star-item")];

  const lightUpTo = (count, hoveredIndex = 0) => {
    starLinks.forEach((el, idx) => {
      const num = idx + 1;
      el.classList.toggle("is-lit", num <= count);
      el.classList.toggle("is-hovered", num === hoveredIndex);
    });
  };

  lightUpTo(5, 0);

  starLinks.forEach((starEl) => {
    const val = Number(starEl.dataset.star) || 5;
    starEl.href = REVIEW_URL;
    starEl.addEventListener("mouseenter", () => {
      lightUpTo(val, val);
    });
    starEl.addEventListener("focus", () => {
      lightUpTo(val, val);
    });
    starEl.addEventListener("click", () => {
      applyRateQuietState(true, false);
      if (typeof chrome !== "undefined" && chrome.storage && chrome.storage.local) {
        chrome.storage.local.set({ rcRated: true });
      }
    });
  });

  rateStars.addEventListener("mouseleave", () => {
    lightUpTo(5, 0);
  });

  if (rateLabelLink) {
    rateLabelLink.addEventListener("click", () => {
      applyRateQuietState(true, false);
      if (typeof chrome !== "undefined" && chrome.storage && chrome.storage.local) {
        chrome.storage.local.set({ rcRated: true });
      }
    });
  }

  if (rateDismissBtn) {
    rateDismissBtn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      rateWrap.classList.add("is-dismissed-hover");
      applyRateQuietState(false, true);
      if (typeof chrome !== "undefined" && chrome.storage && chrome.storage.local) {
        chrome.storage.local.set({ rcRateMuted: true });
      }
      setTimeout(() => rateWrap.classList.remove("is-dismissed-hover"), 300);
    });
  }
}

initRateWidget();

/* ---------- Boot ---------- */
function initBoot() {
  if (typeof chrome !== "undefined" && chrome.storage && chrome.storage.local) {
    chrome.storage.local.get(["state", "rcRated", "rcRateMuted", "customFontFile"], (data) => {
      currentState = data.state || defaultState();
      syncPopupUploadedFont(data.customFontFile || null, currentState.customFontScope);
      if (!currentState.sites) currentState.sites = {};
      SITES.forEach((s) => {
        if (currentState.sites[s.host] === undefined) {
          currentState.sites[s.host] = true;
        }
      });
      applyRateQuietState(Boolean(data.rcRated), Boolean(data.rcRateMuted));
      applyTheme(currentState.theme || "auto");
      lang = resolveLang(currentState.lang || "auto");
      t = I18N[lang];
      applyI18n();
      if (chrome.permissions && chrome.permissions.getAll) {
        chrome.permissions.getAll((perms) => {
          grantedOrigins = new Set((perms && perms.origins) || []);
          render(currentState);
        });
      } else {
        render(currentState);
      }
    });
  } else {
    currentState = defaultState();
    applyTheme(currentState.theme || "auto");
    lang = resolveLang(currentState.lang || "auto");
    t = I18N[lang];
    applyI18n();
    render(currentState);
  }
}
initBoot();
if (typeof chrome !== "undefined" && chrome.storage && chrome.storage.onChanged) {
  chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== "local") return;
    if (changes.customFontFile) {
      syncPopupUploadedFont(changes.customFontFile.newValue || null, currentState && currentState.customFontScope);
      if (currentState) renderPrefs(currentState);
    }
    if (changes.state && changes.state.newValue) {
      currentState = changes.state.newValue;
      renderPrefs(currentState);
    }
  });
}
