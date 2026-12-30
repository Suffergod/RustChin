/* ============================================================
   RustChin: Settings & Typography Studio Logic (Hybrid v3)
   Multi-Font Calibration, Drag & Drop Custom Font Zone,
   Capsule Sliders + Steppers, Category Search, Rating Pill Sync
   ============================================================ */

const SITES = [
  { host: "chatgpt.com",           name: "ChatGPT",          nameFa: "چت‌جی‌پی‌تی",   color: "#10A37F", logo: "../icons/chatgpt.svg",    cat: "chat" },
  { host: "claude.ai",             name: "Claude",           nameFa: "کلاد",          color: "#D97757", logo: "../icons/claude.svg",     cat: "chat" },
  { host: "gemini.google.com",     name: "Gemini",           nameFa: "جمنای",         color: "#8E75B2", logo: "../icons/gemini.svg",     cat: "chat", extraOptionalOrigins: ["https://*.scf.usercontent.goog/*"] },
  { host: "notebook.google.com",   name: "Gemini Notebook",  nameFa: "جمنای نوت‌بوک", color: "#34A853", logo: "../icons/notebooklm.svg", cat: "research", altHost: "notebooklm.google.com" },
  { host: "chat.deepseek.com",     name: "DeepSeek",         nameFa: "دیپ‌سیک",       color: "#4D6BFE", logo: "../icons/deepseek.svg",   cat: "chat" },
  { host: "copilot.microsoft.com", name: "Copilot",          nameFa: "کوپایلت",       color: "#0EA5E9", logo: "../icons/copilot.svg",    cat: "chat", altHost: "copilot.com" },
  { host: "perplexity.ai",         name: "Perplexity",       nameFa: "پرپلکسیتی",     color: "#1FB8CD", logo: "../icons/perplexity.svg", cat: "research" },
  { host: "poe.com",               name: "Poe",              nameFa: "پو",            color: "#A855F7", logo: "../icons/poe.svg",        cat: "chat" },
  { host: "chat.qwen.ai",          name: "Qwen",             nameFa: "کوئن",          color: "#082DFF", logo: "../icons/qwen.svg",       cat: "chat" },
  { host: "grok.com",              name: "Grok",             nameFa: "گراک",          color: "#27272A", logo: "../icons/grok.svg",       cat: "chat" },
  { host: "aistudio.google.com",   name: "AI Studio",        nameFa: "ای‌آی استودیو", color: "#1A73E8", logo: "../icons/aistudio.svg",   cat: "code" },
  { host: "chat.z.ai",             name: "Z.ai",             nameFa: "زد‌ای‌آی",      color: "#64748B", logo: "../icons/zai.svg",        cat: "chat" },
  { host: "duck.ai",               name: "Duck.ai",          nameFa: "داک‌ای‌آی",     color: "#DE5833", logo: "../icons/duckai.svg",     cat: "chat" },
  { host: "t3.chat",               name: "T3 Chat",          nameFa: "تی‌۳ چت",       color: "#C0326E", logo: "../icons/t3.svg",         cat: "chat" },
  { host: "kimi.com",              name: "Kimi",             nameFa: "کیمی",          color: "#0891B2", logo: "../icons/kimi.svg",       cat: "chat", altHost: "kimi.ai" },
  { host: "app.infinall.ai",       name: "Infinall",         nameFa: "اینفینال",      color: "#6C4DFF", logo: "../icons/infinall.svg",   cat: "chat", siteId: "infinall",   optional: true, origins: ["https://app.infinall.ai/*"] },
  { host: "chat.mistral.ai",       name: "Mistral",          nameFa: "میسترال",       color: "#FA500F", gradient: "linear-gradient(135deg, #FFD800 0%, #FF8205 55%, #E10500 100%)", logo: "../icons/mistral.svg",    cat: "chat", siteId: "mistral",    optional: true, origins: ["https://chat.mistral.ai/*"] },
  { host: "openrouter.ai",         name: "OpenRouter",       nameFa: "اوپن‌روتر",     color: "#6466F1", logo: "../icons/openrouter.svg", cat: "code", siteId: "openrouter", optional: true, origins: ["https://openrouter.ai/*"] },
  { host: "manus.im",              name: "Manus",            nameFa: "منوس",          color: "#334155", logo: "../icons/manus.svg",      cat: "chat", siteId: "manus",      optional: true, origins: ["https://manus.im/*", "https://*.manus.im/*"] },
  { host: "www.meta.ai",           name: "Meta AI",          nameFa: "متا ای‌آی",     color: "#0081FB", gradient: "linear-gradient(135deg, #00C2FF 0%, #0082FB 50%, #0064E0 100%)", logo: "../icons/meta.svg",       cat: "chat", siteId: "meta",       altHost: "meta.ai", optional: true, origins: ["https://www.meta.ai/*", "https://meta.ai/*"] },
  { host: "arena.ai",              name: "Arena",            nameFa: "آرنا",          color: "#475569", logo: "../icons/arena.svg",      cat: "chat", siteId: "arena",      altHost: "lmarena.ai", optional: true, origins: ["https://arena.ai/*", "https://*.arena.ai/*", "https://lmarena.ai/*", "https://*.lmarena.ai/*"] },
  { host: "lovable.dev",           name: "Lovable",          nameFa: "لاوبل",         color: "#EC4899", gradient: "linear-gradient(135deg, #4F46E5 0%, #EC4899 55%, #FF6B2B 100%)", logo: "../icons/lovable.svg",    cat: "code", siteId: "lovable",    optional: true, origins: ["https://lovable.dev/*", "https://*.lovable.dev/*"] },
  { host: "flow.google.com",       name: "Google Flow",      nameFa: "گوگل فلو",      color: "#4285F4", gradient: "linear-gradient(135deg, #4285F4 0%, #9B72CF 45%, #34A853 80%, #FBBC05 100%)", logo: "../icons/flow.png",       cat: "web",  siteId: "flow",       optional: true, origins: ["https://flow.google.com/*"] },
  { host: "scite.ai",              name: "Scite",            nameFa: "سایت",          color: "#1D4ED8", logo: "../icons/scite.png",      cat: "research", siteId: "scite",      optional: true, origins: ["https://scite.ai/*"] },
  { host: "monica.im",             name: "Monica",           nameFa: "مونیکا",        color: "#8B5CF6", gradient: "linear-gradient(135deg, #4F46E5 0%, #8B5CF6 60%, #D946EF 100%)", logo: "../icons/monica.svg",     cat: "chat", siteId: "monica",     optional: true, origins: ["https://monica.im/*", "https://*.monica.im/*"] },
  { host: "consensus.app",         name: "Consensus",        nameFa: "کانسنسس",       color: "#0369A1", logo: "../icons/consensus.svg",  cat: "research", siteId: "consensus",  optional: true, origins: ["https://consensus.app/*", "https://*.consensus.app/*"] },
  { host: "bolt.new",              name: "Bolt.new",         nameFa: "بولت",          color: "#1389FD", gradient: "linear-gradient(135deg, #1E293B 0%, #1389FD 100%)", logo: "../icons/bolt.svg",       cat: "code", siteId: "bolt",       optional: true, origins: ["https://bolt.new/*", "https://*.bolt.new/*"] },
  { host: "v0.app",                name: "v0",               nameFa: "وی‌زیرو",       color: "#09090B", logo: "../icons/v0.svg",         cat: "code", siteId: "v0",         altHost: "v0.dev", optional: true, origins: ["https://v0.app/*", "https://v0.dev/*"] },
  { host: "app.base44.com",        name: "Base44",           nameFa: "بیس۴۴",         color: "#F97316", gradient: "linear-gradient(135deg, #EA580C 0%, #FB923C 100%)", logo: "../icons/base44.svg",     cat: "code", siteId: "base44",     altHost: "base44.com", optional: true, origins: ["https://app.base44.com/*", "https://base44.com/*"] },
  { host: "app.emergent.sh",       name: "Emergent",         nameFa: "امرجنت",        color: "#059669", logo: "../icons/emergent.svg",   cat: "code", siteId: "emergent",   altHost: "emergent.sh", optional: true, origins: ["https://app.emergent.sh/*", "https://emergent.sh/*"] },
  { host: "www.genspark.ai",       name: "Genspark",         nameFa: "جنسپارک",       color: "#2563EB", gradient: "linear-gradient(135deg, #1D4ED8 0%, #38BDF8 100%)", logo: "../icons/genspark.svg",   cat: "research", siteId: "genspark",   altHost: "genspark.ai", optional: true, origins: ["https://www.genspark.ai/*", "https://genspark.ai/*"] },
  { host: "felo.ai",               name: "Felo",             nameFa: "فلو",           color: "#0284C7", gradient: "linear-gradient(135deg, #00B4DB 0%, #0083B0 100%)", logo: "../icons/felo.svg",       cat: "research", siteId: "felo",       optional: true, origins: ["https://felo.ai/*", "https://*.felo.ai/*"] },
  { host: "www.getmerlin.in",      name: "Merlin",           nameFa: "مرلین",         color: "#7C3AED", logo: "../icons/merlin.svg",     cat: "chat", siteId: "merlin",     altHost: "getmerlin.in", optional: true, origins: ["https://www.getmerlin.in/*", "https://getmerlin.in/*"] },
  { host: "pi.ai",                 name: "Pi",               nameFa: "پای",           color: "#15803D", logo: "../icons/pi.svg",         cat: "chat", siteId: "pi",         optional: true, origins: ["https://pi.ai/*"] },
  { host: "sider.ai",              name: "Sider",            nameFa: "سایدر",         color: "#9333EA", gradient: "linear-gradient(135deg, #6366F1 0%, #9333EA 50%, #EC4899 100%)", logo: "../icons/sider.png",      cat: "chat", siteId: "sider",      optional: true, origins: ["https://sider.ai/*"] },
  { host: "character.ai",          name: "Character.AI",     nameFa: "کاراکتر ای‌آی", color: "#1C1C21", logo: "../icons/character.svg",  cat: "chat", siteId: "character",  optional: true, origins: ["https://character.ai/*", "https://*.character.ai/*"] },
  { host: "translate.google.com",  name: "Google Translate", nameFa: "گوگل ترنسلیت",  color: "#4285F4", logo: "../icons/translate.svg",  cat: "research", siteId: "translate", optional: true, origins: ["https://translate.google.com/*"] },
  { host: "web.telegram.org",      name: "Telegram Web",     nameFa: "تلگرام وب",     color: "#2AABEE", gradient: "linear-gradient(135deg, #2AABEE 0%, #229ED9 100%)", logo: "../icons/telegram.svg",   cat: "web",  siteId: "telegram",  optional: true, origins: ["https://web.telegram.org/*"] },
  { host: "miniapps.ai",           name: "Miniapps.ai",      nameFa: "مینی‌اپس",      color: "#1384EA", gradient: "linear-gradient(135deg, #0A65CA 0%, #1384EA 45%, #EC45EE 100%)", logo: "../icons/miniapps.svg",   cat: "code", siteId: "miniapps",  optional: true, origins: ["https://miniapps.ai/*", "https://*.miniapps.ai/*"] },
  { host: "pocketbot.gg",          name: "PocketBot",        nameFa: "پاکت‌بات",      color: "#0088FA", gradient: "linear-gradient(135deg, #0088FA 0%, #086BBC 100%)", logo: "../icons/pocketbot.svg",  cat: "chat", siteId: "pocketbot", optional: true, origins: ["https://pocketbot.gg/*", "https://*.pocketbot.gg/*"] },
  { host: "sybil.com",             name: "Sybil",            nameFa: "سیبیل",         color: "#030504", gradient: "linear-gradient(135deg, #030504 0%, #0B2618 100%)", logo: "../icons/sybil.svg",      cat: "chat", siteId: "sybil",     optional: true, origins: ["https://sybil.com/*", "https://*.sybil.com/*"] },
  { host: "venice.ai",             name: "Venice AI",        nameFa: "ونیس",          color: "#1B1517", gradient: "linear-gradient(135deg, #161618 0%, #4A1C22 100%)", logo: "../icons/venice.svg",     cat: "chat", siteId: "venice",    optional: true, origins: ["https://venice.ai/*", "https://*.venice.ai/*"] },
  { host: "free.ai",               name: "Free.ai",          nameFa: "فری‌ای‌آی",     color: "#16A34A", gradient: "linear-gradient(135deg, #15803D 0%, #22C55E 100%)", logo: "../icons/freeai.svg",     cat: "chat", siteId: "freeai",    altHost: "www.free.ai", optional: true, origins: ["https://free.ai/*", "https://*.free.ai/*"] },
  { host: "hark.com",              name: "Hark",             nameFa: "هارک",          color: "#18181B", logo: "../icons/hark.svg",       cat: "chat", siteId: "hark",      altHost: "www.hark.com", optional: true, origins: ["https://hark.com/*", "https://*.hark.com/*"] },
  { host: "x.com",                 name: "X (Twitter)",      nameFa: "ایکس (توییتر)", color: "#111111", logo: "../icons/x.svg",          cat: "web",  siteId: "x",         altHost: "twitter.com",  optional: true, origins: ["https://x.com/*", "https://*.x.com/*", "https://twitter.com/*", "https://*.twitter.com/*"] },
  { host: "lumo.proton.me",        name: "Proton Lumo",      nameFa: "پروتون لومو",   color: "#6D4AFF", gradient: "linear-gradient(135deg, #6D4AFF 0%, #9F7AEA 100%)", logo: "../icons/lumo.svg",       cat: "chat", siteId: "lumo",      optional: true, origins: ["https://lumo.proton.me/*"] },
  { host: "chatpdf.com",           name: "ChatPDF",          nameFa: "چت‌پی‌دی‌اف",   color: "#7C3AED", gradient: "linear-gradient(135deg, #A35BFF 0%, #5C19AF 100%)", logo: "../icons/chatpdf.svg",    cat: "research", siteId: "chatpdf",   altHost: "www.chatpdf.com", optional: true, origins: ["https://chatpdf.com/*", "https://*.chatpdf.com/*"] },
  { host: "linkedin.com",          name: "LinkedIn",         nameFa: "لینکدین",       color: "#0A66C2", gradient: "linear-gradient(135deg, #0A66C2 0%, #004182 100%)", logo: "../icons/linkedin.svg",   cat: "web",  siteId: "linkedin",  altHost: "www.linkedin.com", optional: true, origins: ["https://linkedin.com/*", "https://*.linkedin.com/*"] },
  { host: "deepl.com",             name: "DeepL",            nameFa: "دیپ‌ال",        color: "#0F2B46", gradient: "linear-gradient(135deg, #0F2B46 0%, #0066CC 100%)", logo: "../icons/deepl.svg",      cat: "research", siteId: "deepl",     altHost: "www.deepl.com",    optional: true, origins: ["https://deepl.com/*", "https://*.deepl.com/*"] },
  { host: "chat.cerebras.ai",      name: "Cerebras",         nameFa: "سربراس",        color: "#F15A29", gradient: "linear-gradient(135deg, #F15A29 0%, #D94516 100%)", logo: "../icons/cerebras.svg",   cat: "chat", siteId: "cerebras",                              optional: true, origins: ["https://chat.cerebras.ai/*"] },
  { host: "github.com",            name: "GitHub",           nameFa: "گیت‌هاب",       color: "#24292F", logo: "../icons/github.svg",     cat: "code", siteId: "github",    altHost: "gist.github.com",  optional: true, origins: ["https://github.com/*", "https://gist.github.com/*"] },
  { host: "www.google.com",        name: "Google Search",    nameFa: "گوگل سرچ",      color: "#4285F4", gradient: "linear-gradient(135deg, #4285F4 0%, #34A853 50%, #FBBC05 80%, #EA4335 100%)", logo: "../icons/google.svg",  cat: "web", siteId: "google",  altHost: "google.com", optional: true, origins: ["https://www.google.com/*", "https://google.com/*"] },
  { host: "mail.google.com",       name: "Gmail",            nameFa: "جیمیل",         color: "#EA4335", gradient: "linear-gradient(135deg, #EA4335 0%, #FBBC04 55%, #34A853 100%)",               logo: "../icons/gmail.svg",   cat: "web", siteId: "gmail",  optional: true, origins: ["https://mail.google.com/*"] },
  { host: "youtube.com",           name: "YouTube",          nameFa: "یوتیوب",        color: "#FF0000", gradient: "linear-gradient(135deg, #FF0000 0%, #CC0000 100%)",                            logo: "../icons/youtube.svg", cat: "web", siteId: "youtube", altHosts: ["www.youtube.com", "m.youtube.com"], optional: true, origins: ["https://www.youtube.com/*", "https://youtube.com/*", "https://m.youtube.com/*"] },
];

const STORE_URL = "https://chromewebstore.google.com/detail/rustchin-%D8%B1%D8%A7%D8%B3%D8%AA%E2%80%8C%DA%86%DB%8C%D9%86-persian/mhmnoojpobfgkpdkdmaaejiimolgagck";
const REVIEW_URL = STORE_URL + "/reviews";
const PERSIAN_UNICODE_RANGE = "U+0600-06FF, U+0750-077F, U+08A0-08FF, U+FB50-FDFF, U+FE70-FEFF, U+200C-200F";
function renderDefaultDemoParagraph(target) {
  if (!target) return;
  const code = document.createElement("code");
  code.className = "ic";
  code.textContent = "async / await";
  target.replaceChildren(
    document.createTextNode("وقتی متن فارسی کنار اصطلاح‌های فنی مثل "),
    code,
    document.createTextNode(" یا آدرس‌های وب قرار می‌گیره، موتور راست‌چین هر بخش رو جداگانه می‌سنجه تا خواندن طولانی روی نمایشگر خسته‌کننده نشه و نقطه‌گذاری سر جای خودش بمونه.")
  );
}

function getAltHosts(site) {
  return site.altHosts || (site.altHost ? [site.altHost] : []);
}

let grantedOrigins = new Set();
function hasSitePermission(site) {
  if (!site.optional || !site.origins) return true;
  return site.origins.some((o) => grantedOrigins.has(o));
}

const FONTS = {
  estedad:   { nameFa: "استعداد", nameEn: "Estedad",   family: "'Estedad', sans-serif" },
  vazirmatn: { nameFa: "وزیرمتن", nameEn: "Vazirmatn", family: "'Vazirmatn', sans-serif" },
  sahel:     { nameFa: "ساحل",    nameEn: "Sahel",     family: "'Sahel', sans-serif" },
  arad:      { nameFa: "آراد",     nameEn: "Arad",      family: "'Arad', sans-serif" },
  mikhak:    { nameFa: "میخک",    nameEn: "Mikhak",    family: "'Mikhak', sans-serif" },
  dastkhat:  { nameFa: "دستخط",   nameEn: "Dastkhat",  family: "'Dastkhat', sans-serif" },
  custom:    { nameFa: "فونت دلخواه", nameEn: "Custom Font", family: "inherit" },
};

const I18N = {
  en: {
    appName: "RustChin",
    studioSubtitle: "Persian RTL & Typography Suite for Web & AI Platforms",
    modeSmart: "Smart",
    modeAlways: "Always",
    modeSmartTitle: "Smart: Balanced RTL for mixed text",
    modeAlwaysTitle: "Always RTL: Force RTL on any Persian text",
    themeLightTitle: "Light",
    themeDarkTitle: "Dark",
    rateCta: "Rate us",
    rateDismissLabel: "Hide prompt",
    typographyHeading: "Persian Typography Suite",
    typographyHint: "Instant across open tabs",
    dropzoneTitle: "Drop your custom font file here",
    dropzoneSub: "WOFF2, TTF, and OTF fonts (up to 6 MB)",
    dropzoneLocal: "Stored in your browser",
    uploadFontBtn: "Select Font File",
    replaceFontBtn: "Replace File",
    customSpecimenSub: "Persian sample rendered with your uploaded font",
    dropzoneReplaceHint: "Drag and drop a new font file here to replace it",
    customScopePersianShort: "Persian only",
    customScopeAllShort: "All text",
    uploadFontTooLarge: "Font file must be under 6 MB.",
    uploadFontInvalid: "Please select a .woff2, .woff, .ttf, or .otf font file.",
    metricsTitle: "Typography Metrics",
    fontSize: "Font Scale",
    lineHeight: "Line Height",
    fontWeight: "Font Weight",
    resetDefaults: "Default",
    resetBtn: "Reset",
    demoRtlLabel: "Smart RTL",
    liveInputPlaceholder: "Type custom text to preview it live above...",
    platformsHeading: "Supported Platforms",
    platformsSub: "Toggle extension behavior independently per service or control all simultaneously.",
    activeN: (n, t) => `${n}/${t} sites enabled`,
    catAll: "All",
    catChat: "AI Chat",
    catCode: "Coding",
    catResearch: "Research & Translate",
    catWeb: "Web & Social",
    searchPlaceholder: (n) => `Search ${n} platforms...`,
    platformsEmpty: "No platforms match your filter.",
    clearFilters: "Show all",
    privacy1Title: "100% Offline in Your Browser",
    privacy1Desc: "RustChin runs directly on your pages with no proxy servers or external requests.",
    privacy2Title: "Zero Data Collection",
    privacy2Desc: "Your conversations, emails, prompts, and settings are never read, stored, or transmitted.",
    privacy3Title: "Open Source (GPL-3.0)",
    privacy3Desc: "Full source code is published openly on GitHub for transparent review and contributions.",
    linkGithub: "GitHub",
    linkStore: "Web Store",
    linkLicense: "GPL-3.0 License",
    linkFeedback: "Send Feedback",
    linkRequest: "Request Site",
    linkGuide: "Setup Guide",
    footerText: "RustChin | Open Source Persian Typography & RTL Engine",
    dir: "ltr",
  },
  fa: {
    appName: "راست‌چین",
    studioSubtitle: "مجموعه فونت‌های فارسی و راست‌چین برای پلتفرم‌های وب و هوش مصنوعی",
    modeSmart: "هوشمند",
    modeAlways: "همیشه",
    modeSmartTitle: "هوشمند: تراز متعادل برای متن‌های ترکیبی فارسی و انگلیسی",
    modeAlwaysTitle: "همیشه راست‌چین: راست‌چین کردن هر پاراگراف دارای فارسی",
    themeLightTitle: "تم روشن",
    themeDarkTitle: "تم تیره",
    rateCta: "امتیاز ۵ ستاره",
    rateDismissLabel: "بستن",
    typographyHeading: "مجموعه فونت‌های اصیل فارسی",
    typographyHint: "اعمال فوری روی تب‌های باز",
    dropzoneTitle: "فونت دلخواهت رو اینجا بکش و رها کن",
    dropzoneSub: "فایل‌های WOFF2، TTF و OTF (مثل ایران‌سنس، یکان‌بخ یا دوران) تا ۶ مگابایت",
    dropzoneLocal: "ذخیره مستقیم در مرورگر",
    uploadFontBtn: "انتخاب فایل فونت",
    replaceFontBtn: "تعویض فایل",
    customSpecimenSub: "نمونه فارسی با فونت آپلودشده تو مرورگر",
    dropzoneReplaceHint: "برای جایگزینی، فایل فونت جدید رو روی همین کادر بکش و رها کن",
    customScopePersianShort: "فقط فارسی",
    customScopeAllShort: "کل متن",
    uploadFontTooLarge: "حجم فایل فونت باید کمتر از ۶ مگابایت باشه.",
    uploadFontInvalid: "لطفاً یک فایل فونت با فرمت woff2، woff، ttf یا otf انتخاب کن.",
    metricsTitle: "تنظیم ابعاد تایپوگرافی",
    fontSize: "اندازه فونت",
    lineHeight: "فاصله خطوط",
    fontWeight: "وزن فونت",
    resetDefaults: "بازنشانی",
    resetBtn: "بازنشانی",
    demoRtlLabel: "راست‌چین هوشمند",
    liveInputPlaceholder: "اینجا یه متن دلخواه تایپ کن تا همین لحظه توی پیش‌نمایش بالا ببینی...",
    platformsHeading: "پلتفرم‌های پشتیبانی‌شده",
    platformsSub: "هر سایت رو جداگانه فعال یا متوقف کن؛ تغییرها فوری روی تب‌های باز اعمال می‌شن.",
    activeN: (n, t) => `${formatLocaleDigits(n)}/${formatLocaleDigits(t)} سایت فعال`,
    catAll: "همه",
    catChat: "چت هوش مصنوعی",
    catCode: "کدنویسی",
    catResearch: "تحقیق و ترجمه",
    catWeb: "وب و شبکه",
    searchPlaceholder: (n) => `جستجو بین ${formatLocaleDigits(n)} پلتفرم...`,
    platformsEmpty: "هیچ پلتفرمی با این فیلتر پیدا نشد.",
    clearFilters: "نمایش همه",
    privacy1Title: "۱۰۰٪ آفلاین داخل مرورگر",
    privacy1Desc: "موتور راست‌چین بدون سرور واسط و مستقیم روی صفحه خودت اجرا می‌شه.",
    privacy2Title: "بدون جمع‌آوری و ارسال داده",
    privacy2Desc: "هیچ متنی از گفتگوها، ایمیل‌ها یا تنظیمات تو هیچ‌جا ذخیره یا ارسال نمی‌شه.",
    privacy3Title: "متن‌باز با لایسنس GPL-3.0",
    privacy3Desc: "کد کامل افزونه برای بررسی شفاف و مشارکت در گیت‌هاب منتشر شده.",
    linkGithub: "گیت‌هاب",
    linkStore: "فروشگاه افزونه",
    linkLicense: "لایسنس GPL-3.0",
    linkFeedback: "ارسال بازخورد",
    linkRequest: "پیشنهاد سایت",
    linkGuide: "راهنمای نصب",
    footerText: "راست‌چین | موتور متن‌باز تایپوگرافی فارسی و راست‌چین",
    dir: "rtl",
  },
};

let lang = "en";
let t = I18N.en;
let activeCategory = "all";
let searchQuery = "";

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
  return {
    masterEnabled: true,
    sites,
    theme: "auto",
    lang: "auto",
    font: "estedad",
    fontSize: 15,
    lineHeight: 1.8,
    fontWeight: 400,
    customFont: "",
    customFontScope: "persian",
    dirMode: "smart",
  };
}

let currentState = defaultState();

/* ---------- DOM Elements ---------- */
const dirModeSeg = document.getElementById("dirModeSeg");
const themeSeg = document.getElementById("themeSeg");
const langSeg = document.getElementById("langSeg");
const scopeSeg = document.getElementById("scopeSeg");
const rateWrap = document.getElementById("rateWrap");
const rateStars = document.getElementById("rateStars");
const rateLink = document.getElementById("rateLink");
const rateLabelLink = document.getElementById("rateLabelLink");
const rateDismissBtn = document.getElementById("rateDismissBtn");

const fontGrid = document.getElementById("fontGrid");
const customFontCard = document.getElementById("customFontCard");
const customSpecimen = document.getElementById("customSpecimen");
const customFontFileInput = document.getElementById("customFontFileInput");
const uploadFontBtn = document.getElementById("uploadFontBtn");
const replaceFontBtn = document.getElementById("replaceFontBtn");
const removeFontBtn = document.getElementById("removeFontBtn");
const customFontFileNameEl = document.getElementById("customFontFileName");
const dzError = document.getElementById("dzError");

const sandboxView = document.getElementById("sandboxView");
const demoBody = document.getElementById("demoBody");
const demoMeta = document.getElementById("demoMeta");
const demoRtlToggle = document.getElementById("demoRtlToggle");
const liveInput = document.getElementById("liveInput");
const dynamicParagraph = document.getElementById("dynamicParagraph");
const resetTextBtn = document.getElementById("resetTextBtn");

const fontWeightControl = document.getElementById("fontWeightControl");
const fontSizeSlider = document.getElementById("fontSizeSlider");
const fontSizeVal = document.getElementById("fontSizeVal");
const fontSizeDecBtn = document.getElementById("fontSizeDecBtn");
const fontSizeIncBtn = document.getElementById("fontSizeIncBtn");

const lineHeightSlider = document.getElementById("lineHeightSlider");
const lineHeightVal = document.getElementById("lineHeightVal");
const lineHeightDecBtn = document.getElementById("lineHeightDecBtn");
const lineHeightIncBtn = document.getElementById("lineHeightIncBtn");

const fontWeightSlider = document.getElementById("fontWeightSlider");
const fontWeightVal = document.getElementById("fontWeightVal");
const fontWeightDecBtn = document.getElementById("fontWeightDecBtn");
const fontWeightIncBtn = document.getElementById("fontWeightIncBtn");
const resetMetricsBtn = document.getElementById("resetMetricsBtn");

const sitesGrid = document.getElementById("sitesGrid");
const masterToggle = document.getElementById("masterToggle");
const masterStatusLabel = document.getElementById("masterStatusLabel");
const enableAllOptionsBtn = document.getElementById("enableAllOptionsBtn");
const catTabs = document.getElementById("catTabs");
const platformSearch = document.getElementById("platformSearch");
const searchClearBtn = document.getElementById("searchClearBtn");
const platformsEmpty = document.getElementById("platformsEmpty");
const clearFiltersBtn = document.getElementById("clearFiltersBtn");
const versionBadge = document.getElementById("versionBadge");

let uploadedFontFile = null;
let studioUploadedFontFace = null;
let weightProbeContainer = null;

const EXT_VERSION =
  (typeof chrome !== "undefined" && chrome.runtime && chrome.runtime.getManifest)
    ? (chrome.runtime.getManifest()?.version || "1.5.3")
    : "1.5.3";

function formatLocaleDigits(val) {
  const s = String(val);
  return lang === "fa"
    ? s.replace(/\./g, "٫").replace(/[0-9]/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[d])
    : s;
}

function normalizeSearch(s) {
  return String(s || "")
    .toLowerCase()
    .replace(/ي/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/\u200c/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function updateVersionBadge() {
  if (!versionBadge) return;
  if (lang === "fa") {
    const faVer = String(EXT_VERSION).replace(/[0-9]/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[d]);
    const bdi = document.createElement("bdi");
    bdi.dir = "ltr";
    bdi.textContent = faVer;
    versionBadge.replaceChildren(document.createTextNode("نسخه "), bdi);
  } else {
    versionBadge.textContent = `v${EXT_VERSION}`;
  }
}

/* ---------- Sliding Segmented Controls ---------- */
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
  thumb.style.transform = `translateX(${btnRect.left - segRect.left - (segEl.clientLeft || 0)}px)`;
  if (!segEl.classList.contains("seg-ready")) {
    requestAnimationFrame(() => segEl.classList.add("seg-ready"));
  }
}

function syncAllSegThumbs() {
  [dirModeSeg, themeSeg, langSeg, scopeSeg].forEach(syncSegThumb);
}

function setupSeg(segEl, onPick) {
  if (!segEl) return;
  ensureSegThumb(segEl);
  segEl.querySelectorAll(".seg-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      segEl.querySelectorAll(".seg-btn").forEach((b) => b.classList.toggle("active", b === btn));
      syncSegThumb(segEl);
      onPick(btn.dataset.value);
    });
  });
}

let selfWriteCount = 0;
let sitesBuilt = false;
const SITE_BY_HOST = new Map(SITES.map((s) => [s.host, s]));
const smoothSliders = new WeakMap();

/* ---------- Theme & i18n ---------- */
function applyTheme(theme, options = {}) {
  const smooth = Boolean(options.smooth);
  const root = document.documentElement;
  if (smooth) root.classList.add("theme-switching");
  if (theme === "light" || theme === "dark") {
    root.dataset.theme = theme;
  } else {
    root.removeAttribute("data-theme");
  }
  if (smooth) {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        root.classList.remove("theme-switching");
      });
    });
  }
}

function syncThemeUI(themePref) {
  const active = resolveTheme(themePref || "auto");
  applyTheme(themePref || "auto");
  if (themeSeg) {
    themeSeg.querySelectorAll(".seg-btn").forEach((b) => b.classList.toggle("active", b.dataset.value === active));
    syncSegThumb(themeSeg);
  }
}

function syncDirModeUI(mode) {
  const resolved = mode === "always" ? "always" : "smart";
  if (dirModeSeg) {
    dirModeSeg.querySelectorAll(".seg-btn").forEach((b) => b.classList.toggle("active", b.dataset.value === resolved));
    syncSegThumb(dirModeSeg);
  }
}

function updateCategoryCounts() {
  const counts = { all: SITES.length, chat: 0, code: 0, research: 0, web: 0 };
  SITES.forEach((s) => {
    if (counts[s.cat] !== undefined) counts[s.cat]++;
  });
  Object.keys(counts).forEach((cat) => {
    const el = document.querySelector(`[data-cat-count="${cat}"]`);
    if (el) el.textContent = formatLocaleDigits(counts[cat]);
  });
}

function applyI18n() {
  document.documentElement.lang = lang;
  document.documentElement.dir = t.dir;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (t[key] !== undefined && typeof t[key] === "string") el.textContent = t[key];
  });
  document.querySelectorAll("[data-i18n-title]").forEach((el) => {
    const key = el.dataset.i18nTitle;
    if (t[key] !== undefined) el.setAttribute("title", t[key]);
  });
  if (rateDismissBtn) {
    rateDismissBtn.setAttribute("title", t.rateDismissLabel || "Hide");
    rateDismissBtn.setAttribute("aria-label", t.rateDismissLabel || "Hide");
  }
  if (liveInput) liveInput.placeholder = t.liveInputPlaceholder;
  if (platformSearch) platformSearch.placeholder = t.searchPlaceholder(SITES.length);

  updateVersionBadge();
  updateCategoryCounts();
  syncCustomScopeUI();
  updateSitesUI();
  applyMetrics(
    currentState.fontSize || 15,
    currentState.lineHeight || 1.8,
    currentState.fontWeight || 400,
    { instant: true }
  );
  updateDemoMeta();
  requestAnimationFrame(syncAllSegThumbs);
}

/* ---------- State Save & Relay ---------- */
function saveState(state, options = {}) {
  currentState = state;
  const broadcast = options.broadcast !== false;
  if (typeof chrome !== "undefined" && chrome.storage && chrome.storage.local) {
    selfWriteCount++;
    chrome.storage.local.set({ state }, () => {
      if (broadcast && chrome.runtime && chrome.runtime.sendMessage) {
        chrome.runtime.sendMessage({ type: "STATE_CHANGED", state });
      }
      setTimeout(() => { selfWriteCount = Math.max(0, selfWriteCount - 1); }, 60);
    });
  }
}

/* ---------- Custom Font Dropzone ---------- */
function showDzError(msg) {
  if (!dzError) return;
  if (!msg) {
    dzError.textContent = "";
    dzError.hidden = true;
    return;
  }
  dzError.textContent = msg;
  dzError.hidden = false;
}

function syncCustomScopeUI() {
  if (!scopeSeg) return;
  const scope = currentState && currentState.customFontScope === "all" ? "all" : "persian";
  scopeSeg.querySelectorAll(".seg-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.value === scope);
  });
  syncSegThumb(scopeSeg);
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
  const hasFile = Boolean(uploadedFontFile && uploadedFontFile.dataBase64);
  if (customFontCard) customFontCard.classList.toggle("is-loaded", hasFile);
  if (customFontFileNameEl) {
    customFontFileNameEl.textContent = hasFile && uploadedFontFile.name ? uploadedFontFile.name : "";
  }
  syncCustomScopeUI();
}

function handleCustomFontFile(file) {
  if (!file) return;
  showDzError("");
  if (!/\.(woff2?|ttf|otf)$/i.test(file.name)) {
    showDzError(t.uploadFontInvalid);
    return;
  }
  if (file.size > 6 * 1024 * 1024) {
    showDzError(t.uploadFontTooLarge);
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
    currentState.font = "custom";
    applyFont("custom");
    if (typeof chrome !== "undefined" && chrome.storage && chrome.storage.local) {
      chrome.storage.local.set({ customFontFile: fileObj }, () => saveState(currentState));
    } else {
      saveState(currentState);
    }
  };
  reader.readAsArrayBuffer(file);
}

/* ---------- Weight Support Probe ---------- */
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
  weightProbeContainer.replaceChildren();
  const spans = weights.map((w) => {
    const s = document.createElement("span");
    s.style.fontFamily = fontFamily;
    s.style.fontWeight = String(w);
    s.textContent = sampleText;
    weightProbeContainer.appendChild(s);
    return s;
  });
  const widths = spans.map((s) => s.getBoundingClientRect().width);
  return Math.max(...widths) - Math.min(...widths) >= 0.5;
}

function updateWeightControlVisibility(fontKey) {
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
  const check = () => { fontWeightControl.hidden = !detectFontHasWeights(probeFamily); };
  if (studioUploadedFontFace && hasUploaded) {
    studioUploadedFontFace.loaded.then(check).catch(check);
  } else if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(check).catch(check);
  } else {
    check();
  }
}

/* ---------- Typography Calibration ---------- */
function updateDemoMeta() {
  if (!demoMeta) return;
  const fontKey = currentState.font || "estedad";
  const hasUploaded = Boolean(uploadedFontFile && uploadedFontFile.dataBase64);
  let fontLabel = FONTS[fontKey] ? FONTS[fontKey].nameEn : "Estedad";
  if (fontKey === "custom") {
    fontLabel = hasUploaded && uploadedFontFile.name
      ? uploadedFontFile.name.replace(/\.(woff2?|ttf|otf)$/i, "")
      : (currentState.customFont || "Custom");
  }
  const sz = currentState.fontSize || 15;
  const lh = currentState.lineHeight || 1.8;
  const formattedLh = (lh % 1 === 0) ? lh.toFixed(1) : String(lh);
  const w = Number(currentState.fontWeight) || 400;
  demoMeta.textContent = `${fontLabel} / ${sz}px / ${formattedLh} / ${w}`;
}

function applyFont(fontKey) {
  const key = fontKey || "estedad";
  let family = "'Estedad', sans-serif";
  const hasUploaded = Boolean(uploadedFontFile && uploadedFontFile.dataBase64);
  const customName = currentState.customFont ? currentState.customFont.replace(/['";\\]/g, "") : "";
  if (key === "custom" && (hasUploaded || customName)) {
    const parts = [];
    if (hasUploaded) parts.push("'RustChinCustomUploaded'");
    if (customName) parts.push(`'${customName}'`);
    parts.push("'Estedad'", "'Vazirmatn'", "sans-serif");
    family = parts.join(", ");
  } else if (FONTS[key]) {
    family = FONTS[key].family;
  }

  if (sandboxView) sandboxView.style.setProperty("--preview-font", family);

  if (customSpecimen) {
    if (hasUploaded && uploadedFontFile.name) {
      customSpecimen.textContent = uploadedFontFile.name.replace(/\.(woff2?|ttf|otf)$/i, "");
      customSpecimen.style.fontFamily = "'RustChinCustomUploaded', 'Estedad', sans-serif";
    } else if (customName) {
      customSpecimen.textContent = currentState.customFont;
      customSpecimen.style.fontFamily = `'${customName}', 'Estedad', sans-serif`;
    } else {
      customSpecimen.textContent = lang === "fa" ? "فونت دلخواه" : "Custom Font";
      customSpecimen.style.removeProperty("font-family");
    }
  }

  if (fontGrid) {
    fontGrid.querySelectorAll(".font-card").forEach((card) => {
      const isActive = card.dataset.font === key;
      card.classList.toggle("active", isActive);
      card.setAttribute("aria-checked", isActive ? "true" : "false");
    });
  }

  if (customFontCard) {
    const isCustomSelected = key === "custom" && (hasUploaded || Boolean(customName));
    customFontCard.classList.toggle("is-selected", isCustomSelected);
    customFontCard.setAttribute("aria-checked", isCustomSelected ? "true" : "false");
  }

  updateWeightControlVisibility(key);
  updateDemoMeta();
}

const pulseTimers = new WeakMap();
function pulseBadge(badgeEl) {
  if (!badgeEl) return;
  clearTimeout(pulseTimers.get(badgeEl));
  badgeEl.classList.add("badge-pop");
  pulseTimers.set(badgeEl, setTimeout(() => badgeEl.classList.remove("badge-pop"), 140));
}

function updateSliderProgress(slider, explicitVal, instant = false) {
  if (!slider) return;
  const min = parseFloat(slider.min) || 0;
  const max = parseFloat(slider.max) || 100;
  const val = explicitVal !== undefined ? parseFloat(explicitVal) : (parseFloat(slider.value) || 0);
  const pct = Math.min(100, Math.max(0, ((val - min) / (max - min)) * 100));
  slider.style.setProperty("--slider-fill", `${pct.toFixed(2)}%`);
  const ctrl = smoothSliders.get(slider);
  if (ctrl) ctrl.sync(instant);
}

function mountSmoothSlider(input, onLive, onCommit) {
  if (!input || input.dataset.ssMounted === "1") return smoothSliders.get(input) || null;
  const wrap = input.closest(".smooth-slider");
  if (!wrap) return null;
  const track = wrap.querySelector(".ss-track");
  const fill = wrap.querySelector(".ss-fill");
  const thumb = wrap.querySelector(".ss-thumb");
  if (!track || !fill || !thumb) return null;
  input.dataset.ssMounted = "1";

  const min = parseFloat(input.min) || 0;
  const max = parseFloat(input.max) || 100;
  const step = parseFloat(input.step) || 1;
  const decimals = (String(step).split(".")[1] || "").length;
  const clamp01 = (v) => Math.min(1, Math.max(0, v));
  const snapVal = (raw) => {
    const clamped = Math.min(max, Math.max(min, raw));
    const snapped = min + Math.round((clamped - min) / step) * step;
    return Number(Math.min(max, Math.max(min, snapped)).toFixed(decimals));
  };
  const isRtl = () => document.documentElement.dir === "rtl";
  const getLogical = () => (max > min ? clamp01(((parseFloat(input.value) || min) - min) / (max - min)) : 0);
  const toVisual = (lf) => (isRtl() ? 1 - lf : lf);
  const reducedMotion = () => window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let curFrac = toVisual(getLogical());
  let targetFrac = curFrac;
  let vel = 0;
  let scaleCur = 1;
  let scaleVel = 0;
  let scaleTarget = 1;
  let dragging = false;
  let hovered = false;
  let dragPointerId = null;
  let rafId = 0;
  let lastT = 0;
  let lastLiveVal = snapVal(parseFloat(input.value) || min);
  let trackW = track.getBoundingClientRect().width || 240;
  let thumbW = thumb.getBoundingClientRect().width || 26;

  const paint = () => {
    const travel = Math.max(0, trackW - thumbW);
    const vis = clamp01(curFrac);
    const x = vis * travel;
    const centerFrac = trackW > 0 ? clamp01((x + thumbW / 2) / trackW) : vis;
    const logical = isRtl() ? 1 - centerFrac : centerFrac;
    const sx = scaleCur;
    const sy = 1 + (scaleCur - 1) * 0.72;
    fill.style.transform = `scaleX(${logical.toFixed(4)})`;
    thumb.style.transform = `translate3d(${x.toFixed(2)}px, -50%, 0) scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`;
  };

  const stepSpring = (now) => {
    const dt = lastT ? Math.min(0.05, Math.max(0.001, (now - lastT) / 1000)) : 0.016;
    lastT = now;
    if (reducedMotion()) {
      curFrac = targetFrac;
      vel = 0;
      scaleCur = scaleTarget;
      scaleVel = 0;
      paint();
      rafId = 0;
      return;
    }
    // Sub-step integration so the critically-damped spring never overshoots even on 30fps frames
    const subSteps = Math.max(1, Math.ceil(dt / 0.006));
    const h = dt / subSteps;
    const omega = dragging ? 34 : 26;
    const zeta = dragging ? 1.0 : 0.96;
    const sOmega = 26;
    const sZeta = 0.9;
    for (let i = 0; i < subSteps; i++) {
      const ax = -omega * omega * (curFrac - targetFrac) - 2 * zeta * omega * vel;
      vel += ax * h;
      curFrac += vel * h;

      const sa = -sOmega * sOmega * (scaleCur - scaleTarget) - 2 * sZeta * sOmega * scaleVel;
      scaleVel += sa * h;
      scaleCur += scaleVel * h;
    }

    paint();
    const settled =
      Math.abs(curFrac - targetFrac) < 0.0005 &&
      Math.abs(vel) < 0.001 &&
      Math.abs(scaleCur - scaleTarget) < 0.001 &&
      Math.abs(scaleVel) < 0.002;
    if (settled) {
      curFrac = targetFrac;
      vel = 0;
      scaleCur = scaleTarget;
      scaleVel = 0;
      paint();
      rafId = 0;
      return;
    }
    rafId = requestAnimationFrame(stepSpring);
  };

  const kick = () => {
    if (!rafId) {
      lastT = 0;
      rafId = requestAnimationFrame(stepSpring);
    }
  };

  const updateBounds = () => {
    const tr = track.getBoundingClientRect();
    const th = thumb.getBoundingClientRect();
    if (tr.width > 0) trackW = tr.width;
    if (th.width > 0) thumbW = th.width;
  };

  const fracFromClientX = (clientX) => {
    const rect = track.getBoundingClientRect();
    if (rect.width > 0) trackW = rect.width;
    const usable = Math.max(1, trackW - thumbW);
    return clamp01((clientX - rect.left - thumbW / 2) / usable);
  };

  const applyFromPointer = (clientX, commit) => {
    const vf = fracFromClientX(clientX);
    targetFrac = vf;
    if (commit) {
      const lf = isRtl() ? 1 - vf : vf;
      const snapped = snapVal(min + lf * (max - min));
      input.value = String(snapped);
      lastLiveVal = snapped;
      targetFrac = toVisual(getLogical());
      onCommit(snapped);
    } else {
      const lf = isRtl() ? 1 - vf : vf;
      const snapped = snapVal(min + lf * (max - min));
      if (snapped !== lastLiveVal) {
        lastLiveVal = snapped;
        input.value = String(snapped);
        onLive(snapped);
      }
    }
    kick();
  };

  const setScaleTarget = () => {
    scaleTarget = dragging ? 1.14 : hovered ? 1.06 : 1;
    kick();
  };

  wrap.addEventListener("pointerenter", (e) => {
    if (e.pointerType === "mouse") { hovered = true; setScaleTarget(); }
  });
  wrap.addEventListener("pointerleave", (e) => {
    if (e.pointerType === "mouse") { hovered = false; setScaleTarget(); }
  });
  wrap.addEventListener("pointerdown", (e) => {
    if (e.button !== 0 || dragging) return;
    e.preventDefault();
    updateBounds();
    dragging = true;
    dragPointerId = e.pointerId;
    wrap.classList.add("is-grabbing");
    try { wrap.setPointerCapture(e.pointerId); } catch (_) {}
    setScaleTarget();
    applyFromPointer(e.clientX, false);
  });
  wrap.addEventListener("pointermove", (e) => {
    if (!dragging || e.pointerId !== dragPointerId) return;
    applyFromPointer(e.clientX, false);
  });
  const endDrag = (e) => {
    if (!dragging || (e && e.pointerId !== dragPointerId)) return;
    dragging = false;
    wrap.classList.remove("is-grabbing");
    try { if (dragPointerId !== null && wrap.hasPointerCapture(dragPointerId)) wrap.releasePointerCapture(dragPointerId); } catch (_) {}
    dragPointerId = null;
    applyFromPointer(e ? e.clientX : 0, true);
    setScaleTarget();
  };
  wrap.addEventListener("pointerup", endDrag);
  wrap.addEventListener("pointercancel", endDrag);

  if (typeof ResizeObserver !== "undefined") {
    const ro = new ResizeObserver(() => {
      updateBounds();
      paint();
    });
    ro.observe(track);
  }

  paint();
  const api = {
    sync(instant = false) {
      updateBounds();
      if (dragging) return;
      const next = toVisual(getLogical());
      targetFrac = next;
      lastLiveVal = snapVal(parseFloat(input.value) || min);
      if (instant || reducedMotion()) {
        curFrac = next;
        vel = 0;
        paint();
      } else {
        kick();
      }
    },
  };
  smoothSliders.set(input, api);
  return api;
}

function syncStepperBounds(size, lh, weight) {
  if (fontSizeDecBtn) fontSizeDecBtn.disabled = size <= 12;
  if (fontSizeIncBtn) fontSizeIncBtn.disabled = size >= 24;
  if (lineHeightDecBtn) lineHeightDecBtn.disabled = lh <= 1.4;
  if (lineHeightIncBtn) lineHeightIncBtn.disabled = lh >= 2.6;
  if (fontWeightDecBtn) fontWeightDecBtn.disabled = weight <= 100;
  if (fontWeightIncBtn) fontWeightIncBtn.disabled = weight >= 900;
}

function applyMetrics(size, lh, weight = currentState.fontWeight || 400, options = {}) {
  const instant = Boolean(options.instant);
  const s = Math.min(24, Math.max(12, Number(size) || 15));
  const l = Math.min(2.6, Math.max(1.4, Math.round((Number(lh) || 1.8) * 20) / 20));
  const w = Math.min(900, Math.max(100, Math.round((Number(weight) || 400) / 50) * 50));

  if (sandboxView) {
    sandboxView.style.setProperty("--preview-size", `${s}px`);
    sandboxView.style.setProperty("--preview-line-height", String(l));
    sandboxView.style.setProperty("--preview-font-weight", String(w));
  }

  const formattedLh = (l % 1 === 0) ? l.toFixed(1) : String(l);
  if (fontSizeVal) {
    fontSizeVal.textContent = lang === "fa"
      ? `${formatLocaleDigits(s)} پیکسل`
      : `${s}px`;
  }
  if (lineHeightVal) lineHeightVal.textContent = formatLocaleDigits(formattedLh);
  if (fontWeightVal) fontWeightVal.textContent = formatLocaleDigits(w);

  if (fontSizeSlider) {
    fontSizeSlider.value = s;
    fontSizeSlider.setAttribute("aria-valuenow", String(s));
    fontSizeSlider.setAttribute("aria-valuetext", `${s}px`);
    updateSliderProgress(fontSizeSlider, s, instant);
  }
  if (lineHeightSlider) {
    lineHeightSlider.value = l;
    lineHeightSlider.setAttribute("aria-valuenow", formattedLh);
    lineHeightSlider.setAttribute("aria-valuetext", formattedLh);
    updateSliderProgress(lineHeightSlider, l, instant);
  }
  if (fontWeightSlider) {
    fontWeightSlider.value = w;
    fontWeightSlider.setAttribute("aria-valuenow", String(w));
    fontWeightSlider.setAttribute("aria-valuetext", String(w));
    updateSliderProgress(fontWeightSlider, w, instant);
  }

  syncStepperBounds(s, l, w);
  updateDemoMeta();
}

function initFontGrid() {
  if (fontGrid) {
    fontGrid.querySelectorAll(".font-card").forEach((card) => {
      const pick = () => {
        const fontKey = card.dataset.font;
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
      card.querySelectorAll(".font-github-link").forEach((link) => {
        link.addEventListener("click", (e) => e.stopPropagation());
      });
    });
  }

  /* Custom Font Dropzone (Click + Drag & Drop + Replace + Remove) */
  if (customFontCard) {
    const openPicker = (e) => {
      if (e) e.stopPropagation();
      if (customFontFileInput) customFontFileInput.click();
    };
    const dzEmpty = customFontCard.querySelector(".dz-empty");
    if (dzEmpty) dzEmpty.addEventListener("click", openPicker);
    if (uploadFontBtn) uploadFontBtn.addEventListener("click", openPicker);
    if (replaceFontBtn) replaceFontBtn.addEventListener("click", openPicker);

    customFontCard.addEventListener("click", () => {
      const hasFile = Boolean(uploadedFontFile && uploadedFontFile.dataBase64);
      if (!hasFile) {
        openPicker();
        return;
      }
      currentState.font = "custom";
      applyFont("custom");
      saveState(currentState);
    });
    customFontCard.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        customFontCard.click();
      }
    });

    ["dragenter", "dragover"].forEach((evName) => {
      customFontCard.addEventListener(evName, (e) => {
        e.preventDefault();
        e.stopPropagation();
        customFontCard.classList.add("is-dragover");
      });
    });
    ["dragleave", "dragend"].forEach((evName) => {
      customFontCard.addEventListener(evName, (e) => {
        if (!customFontCard.contains(e.relatedTarget)) {
          customFontCard.classList.remove("is-dragover");
        }
      });
    });
    customFontCard.addEventListener("drop", (e) => {
      e.preventDefault();
      e.stopPropagation();
      customFontCard.classList.remove("is-dragover");
      const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
      if (file) handleCustomFontFile(file);
    });
  }

  if (customFontFileInput) {
    customFontFileInput.addEventListener("click", (e) => e.stopPropagation());
    customFontFileInput.addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      e.target.value = "";
      if (file) handleCustomFontFile(file);
    });
  }

  if (removeFontBtn) {
    removeFontBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      showDzError("");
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

  /* Metrics: Smooth GPU Capsule Sliders + Steppers (always preserve other metrics!) */
  const setFontSize = (val, commit = true, pulse = true) => {
    const s = Math.min(24, Math.max(12, Math.round(val * 2) / 2));
    currentState.fontSize = s;
    applyMetrics(s, currentState.lineHeight || 1.8, currentState.fontWeight || 400);
    if (pulse) pulseBadge(fontSizeVal);
    if (commit) saveState(currentState);
  };
  const setLineHeight = (val, commit = true, pulse = true) => {
    const l = Math.min(2.6, Math.max(1.4, Math.round(val * 20) / 20));
    currentState.lineHeight = l;
    applyMetrics(currentState.fontSize || 15, l, currentState.fontWeight || 400);
    if (pulse) pulseBadge(lineHeightVal);
    if (commit) saveState(currentState);
  };
  const setFontWeight = (val, commit = true, pulse = true) => {
    const w = Math.min(900, Math.max(100, Math.round(val / 50) * 50));
    currentState.fontWeight = w;
    applyMetrics(currentState.fontSize || 15, currentState.lineHeight || 1.8, w);
    if (pulse) pulseBadge(fontWeightVal);
    if (commit) saveState(currentState);
  };

  if (fontSizeDecBtn) fontSizeDecBtn.addEventListener("click", () => setFontSize((currentState.fontSize || 15) - 1));
  if (fontSizeIncBtn) fontSizeIncBtn.addEventListener("click", () => setFontSize((currentState.fontSize || 15) + 1));
  if (lineHeightDecBtn) lineHeightDecBtn.addEventListener("click", () => setLineHeight((currentState.lineHeight || 1.8) - 0.05));
  if (lineHeightIncBtn) lineHeightIncBtn.addEventListener("click", () => setLineHeight((currentState.lineHeight || 1.8) + 0.05));
  if (fontWeightDecBtn) fontWeightDecBtn.addEventListener("click", () => setFontWeight((currentState.fontWeight || 400) - 50));
  if (fontWeightIncBtn) fontWeightIncBtn.addEventListener("click", () => setFontWeight((currentState.fontWeight || 400) + 50));

  if (fontSizeSlider) {
    mountSmoothSlider(fontSizeSlider, (v) => setFontSize(v, false, false), (v) => setFontSize(v, true, true));
    fontSizeSlider.addEventListener("input", () => setFontSize(parseFloat(fontSizeSlider.value), false, false));
    fontSizeSlider.addEventListener("change", () => setFontSize(parseFloat(fontSizeSlider.value), true, true));
  }
  if (lineHeightSlider) {
    mountSmoothSlider(lineHeightSlider, (v) => setLineHeight(v, false, false), (v) => setLineHeight(v, true, true));
    lineHeightSlider.addEventListener("input", () => setLineHeight(parseFloat(lineHeightSlider.value), false, false));
    lineHeightSlider.addEventListener("change", () => setLineHeight(parseFloat(lineHeightSlider.value), true, true));
  }
  if (fontWeightSlider) {
    mountSmoothSlider(fontWeightSlider, (v) => setFontWeight(v, false, false), (v) => setFontWeight(v, true, true));
    fontWeightSlider.addEventListener("input", () => setFontWeight(parseInt(fontWeightSlider.value, 10), false, false));
    fontWeightSlider.addEventListener("change", () => setFontWeight(parseInt(fontWeightSlider.value, 10), true, true));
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
}

/* ---------- Live Demo Window Controls ---------- */
if (demoRtlToggle && demoBody) {
  demoRtlToggle.addEventListener("change", () => {
    demoBody.classList.toggle("is-raw", !demoRtlToggle.checked);
  });
  const demoSwitchWrap = demoRtlToggle.closest(".toggle-switch");
  if (demoSwitchWrap) makeToggleDraggable(demoSwitchWrap);
}

if (liveInput && dynamicParagraph) {
  liveInput.addEventListener("input", (e) => {
    const val = e.target.value.trim();
    if (val) {
      dynamicParagraph.textContent = val;
      if (resetTextBtn) resetTextBtn.hidden = false;
    } else {
      renderDefaultDemoParagraph(dynamicParagraph);
      if (resetTextBtn) resetTextBtn.hidden = true;
    }
  });
}

if (resetTextBtn && liveInput && dynamicParagraph) {
  resetTextBtn.addEventListener("click", () => {
    liveInput.value = "";
    renderDefaultDemoParagraph(dynamicParagraph);
    resetTextBtn.hidden = true;
  });
}

/* ---------- Animated 5-Star Rating Pill + Faceless Pixar Mascot ---------- */
const STAR_REST = [11.23,4.71,11.74,3.75,12.26,3.75,12.77,4.71,13.24,5.6,13.71,6.5,14.18,7.39,14.62,8.24,15.34,8.76,16.28,8.92,17.28,9.09,18.27,9.26,19.27,9.43,20.34,9.62,20.5,10.11,19.74,10.89,19.04,11.61,18.33,12.34,17.63,13.06,16.96,13.75,16.68,14.59,16.82,15.53,16.97,16.53,17.11,17.53,17.26,18.53,17.41,19.61,16.99,19.92,16.02,19.43,15.11,18.99,14.21,18.54,13.3,18.09,12.44,17.67,11.56,17.67,10.7,18.09,9.79,18.54,8.89,18.99,7.98,19.43,7.01,19.92,6.59,19.61,6.74,18.53,6.89,17.53,7.03,16.53,7.18,15.53,7.32,14.59,7.04,13.75,6.37,13.06,5.69,12.36,5.01,11.66,4.33,10.96,3.52,10.14,3.69,9.61,4.83,9.42,5.8,9.25,6.76,9.09,7.72,8.92,8.66,8.76,9.38,8.24,9.82,7.39,10.29,6.5,10.76,5.6,11.23,4.71];
const STAR_DELTAS_UP = [[78,-0.02],[80,-0.04],[81,-0.04],[82,-0.04],[83,-0.08],[84,-0.06],[85,-0.11],[86,-0.08],[87,-0.12],[89,-0.19],[90,0.16],[91,-0.31],[92,0.23],[93,-0.57],[94,0.3],[95,-0.84],[96,0.37],[97,-1.11],[98,0.57],[99,-1.26],[100,0.67],[101,-1.19],[102,0.69],[103,-0.92],[104,0.41],[105,-0.7],[106,0.15],[107,-0.49],[108,-0.12],[109,-0.27],[110,-0.1],[111,-0.04],[112,-0.1],[113,0.08],[114,-0.09],[115,0.09],[116,-0.06],[117,0.05],[118,-0.03],[119,0.03]];
const STAR_DELTAS_DOWN = [[80,0.01],[81,0.02],[82,0.02],[83,0.04],[84,0.02],[85,0.05],[86,0.03],[87,0.05],[89,0.08],[90,-0.05],[91,0.15],[92,-0.05],[93,0.27],[94,-0.06],[95,0.4],[96,-0.06],[97,0.52],[98,-0.13],[99,0.59],[100,-0.18],[101,0.58],[102,-0.2],[103,0.46],[104,-0.12],[105,0.35],[106,-0.02],[107,0.22],[108,0.07],[109,0.1],[110,0.06],[112,0.04],[113,-0.04],[114,0.04],[115,-0.03],[116,0.03],[117,-0.03],[118,0.02]];
const STAR_CAN_ROAM = false;
const starCoordsBuf = STAR_REST.slice();

let starRaf = 0;
let starMode = "idle"; // "idle" | "backflip" | "hopWave"
let starMoveStart = 0;
let starHoverCount = 0;
let starLastArmW = NaN;
let starGreetTimer = null;

function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function buildStarPathD(w) {
  for (let i = 0; i < STAR_REST.length; i++) starCoordsBuf[i] = STAR_REST[i];
  if (w > 0.0005) {
    for (let k = 0; k < STAR_DELTAS_UP.length; k++) {
      starCoordsBuf[STAR_DELTAS_UP[k][0]] += STAR_DELTAS_UP[k][1] * w;
    }
  } else if (w < -0.0005) {
    const s = -w / 0.44;
    for (let k = 0; k < STAR_DELTAS_DOWN.length; k++) {
      starCoordsBuf[STAR_DELTAS_DOWN[k][0]] += STAR_DELTAS_DOWN[k][1] * s;
    }
  }
  let d = `M${starCoordsBuf[0].toFixed(2)} ${starCoordsBuf[1].toFixed(2)}`;
  for (let i = 2; i < starCoordsBuf.length; i += 6) {
    d += `C${starCoordsBuf[i].toFixed(2)} ${starCoordsBuf[i + 1].toFixed(2)} ${starCoordsBuf[i + 2].toFixed(2)} ${starCoordsBuf[i + 3].toFixed(2)} ${starCoordsBuf[i + 4].toFixed(2)} ${starCoordsBuf[i + 5].toFixed(2)}`;
  }
  return d + "Z";
}

function renderStarFrame(xPx, yVb, rotDeg, sx, sy, armW, shadowAlpha) {
  if (!rateWrap || !rateLink) return;
  const morphEl = rateWrap.querySelector(".rc-star-morph");
  const bodyEl = rateWrap.querySelector(".rc-star-body");
  const shadowEl = rateWrap.querySelector(".rc-star-shadow");
  if (!morphEl || !bodyEl) return;

  rateLink.style.transform = Math.abs(xPx) > 0.05 ? `translate3d(${xPx.toFixed(2)}px, 0, 0)` : "";

  const clampedW = Math.abs(armW) < 0.002 ? 0 : Math.round(armW * 1000) / 1000;
  if (clampedW !== starLastArmW) {
    starLastArmW = clampedW;
    morphEl.setAttribute("d", buildStarPathD(clampedW));
  }

  const isRest =
    Math.abs(yVb) < 0.01 &&
    Math.abs(rotDeg) < 0.05 &&
    Math.abs(sx - 1) < 0.002 &&
    Math.abs(sy - 1) < 0.002;
  bodyEl.setAttribute(
    "transform",
    isRest
      ? ""
      : `translate(0 ${yVb.toFixed(2)}) translate(12 20.5) scale(${sx.toFixed(3)} ${sy.toFixed(3)}) translate(-12 -20.5) rotate(${rotDeg.toFixed(2)} 12 12.6)`
  );

  if (shadowEl) {
    if (shadowAlpha <= 0.005) {
      shadowEl.setAttribute("opacity", "0");
    } else {
      const s = 1 / (1 + Math.max(0, -yVb) * 0.085);
      shadowEl.setAttribute("rx", (5.2 * s).toFixed(2));
      shadowEl.setAttribute("opacity", (shadowAlpha * s).toFixed(3));
    }
  }
}

function sampleBackflip(p) {
  if (p < 0.15) {
    const k = p / 0.15;
    const ease = k * k;
    return {
      yVb: 0.8 * ease,
      rotDeg: 14 * ease,
      sx: 1 + 0.2 * ease,
      sy: 1 - 0.22 * ease,
      armW: -0.35 * ease,
      shadow: 0.22 * ease,
    };
  }
  if (p < 0.72) {
    const u = (p - 0.15) / 0.57;
    const arc = Math.sin(u * Math.PI);
    const stretch = Math.max(0, Math.abs(Math.cos(u * Math.PI))) * 0.14;
    return {
      yVb: -9.2 * 4 * u * (1 - u),
      rotDeg: 14 - 374 * easeInOutCubic(u),
      sx: 1 - stretch * 0.85,
      sy: 1 + stretch,
      armW: 0.45 * arc,
      shadow: 0.26,
    };
  }
  const v = (p - 0.72) / 0.28;
  const imp = Math.sin(v * Math.PI * 1.5) * Math.exp(-3.2 * v);
  return {
    yVb: 0,
    rotDeg: 0,
    sx: 1 + 0.22 * imp,
    sy: 1 - 0.19 * imp,
    armW: 0,
    shadow: 0.22 * (1 - v),
  };
}

function sampleHopWave(p) {
  let yVb = 0;
  let sx = 1;
  let sy = 1;
  let shadow = 0.18 * Math.sin(p * Math.PI);
  if (p < 0.11) {
    const k = p / 0.11;
    sx = 1 + 0.14 * k;
    sy = 1 - 0.14 * k;
    yVb = 0.5 * k;
  } else if (p < 0.46) {
    const u = (p - 0.11) / 0.35;
    yVb = -4.8 * 4 * u * (1 - u);
    const sq = Math.sin(u * Math.PI);
    sx = 1 - 0.08 * sq;
    sy = 1 + 0.1 * sq;
    shadow = 0.24;
  } else if (p < 0.56) {
    const k = Math.sin(((p - 0.46) / 0.1) * Math.PI);
    sx = 1 + 0.15 * k;
    sy = 1 - 0.14 * k;
    shadow = 0.22;
  } else if (p < 0.84) {
    const u = (p - 0.56) / 0.28;
    yVb = -3.2 * 4 * u * (1 - u);
    const sq = Math.sin(u * Math.PI);
    sx = 1 - 0.06 * sq;
    sy = 1 + 0.08 * sq;
    shadow = 0.2;
  } else {
    const v = (p - 0.84) / 0.16;
    const imp = Math.sin(v * Math.PI * 1.3) * Math.exp(-3 * v);
    sx = 1 + 0.12 * imp;
    sy = 1 - 0.1 * imp;
    shadow = 0.18 * (1 - v);
  }
  const env = Math.sin(p * Math.PI);
  const wave = Math.sin(p * Math.PI * 3);
  const rotDeg = 3.8 * wave * env + (p < 0.11 ? -2.5 * (p / 0.11) : 0);
  const armW = (wave >= 0 ? wave : wave * 0.4) * env;
  return { yVb, rotDeg, sx, sy, armW, shadow };
}

function stopStarHard() {
  if (starGreetTimer) { clearTimeout(starGreetTimer); starGreetTimer = null; }
  if (starRaf) { cancelAnimationFrame(starRaf); starRaf = 0; }
  starMode = "idle";
  starLastArmW = NaN;
  renderStarFrame(0, 0, 0, 1, 1, 0, 0);
}

function startStarMove(mode) {
  if (!rateWrap || !rateWrap.classList.contains("is-rated")) return;
  if (prefersReducedMotion()) return;
  starMode = mode === "hopWave" ? "hopWave" : "backflip";
  starMoveStart = performance.now();
  if (!starRaf) starRaf = requestAnimationFrame(tickStarLoop);
}

function tickStarLoop(now) {
  if (!rateWrap || !rateWrap.classList.contains("is-rated") || starMode === "idle") {
    stopStarHard();
    return;
  }
  const dur = starMode === "hopWave" ? 780 : 680;
  const p = Math.min(1, (now - starMoveStart) / dur);
  const f = starMode === "hopWave" ? sampleHopWave(p) : sampleBackflip(p);
  renderStarFrame(0, f.yVb, f.rotDeg, f.sx, f.sy, f.armW, f.shadow);
  if (p >= 1) {
    starMode = "idle";
    starRaf = 0;
    renderStarFrame(0, 0, 0, 1, 1, 0, 0);
    return;
  }
  starRaf = requestAnimationFrame(tickStarLoop);
}

function applyRateQuietState(rated, muted, opts = {}) {
  if (!rateWrap) return;
  const wasRated = rateWrap.classList.contains("is-rated");
  const isRated = Boolean(rated);
  rateWrap.classList.toggle("is-quiet", Boolean(rated || muted));
  rateWrap.classList.toggle("is-rated", isRated);
  if (rated || muted) {
    rateWrap.querySelectorAll(".rate-star-item.is-hovered").forEach((el) => el.classList.remove("is-hovered"));
  }
  if (!isRated) {
    stopStarHard();
    return;
  }
  if (opts.wave) {
    if (starGreetTimer) clearTimeout(starGreetTimer);
    starGreetTimer = setTimeout(() => {
      starGreetTimer = null;
      startStarMove("backflip");
    }, typeof opts.delayMs === "number" ? opts.delayMs : 80);
  }
}

function initRateWidget() {
  if (!rateWrap || !rateStars) return;
  const starLinks = [...rateStars.querySelectorAll(".rate-star-item")];

  const lightUpTo = (count, hoveredIndex = 0) => {
    if (rateWrap.classList.contains("is-quiet")) {
      starLinks.forEach((el) => el.classList.remove("is-hovered"));
      return;
    }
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
      if (rateWrap.classList.contains("is-quiet")) return;
      lightUpTo(val, val);
    });
    starEl.addEventListener("focus", () => {
      if (rateWrap.classList.contains("is-quiet")) return;
      lightUpTo(val, val);
    });
    starEl.addEventListener("click", () => {
      applyRateQuietState(true, false, { wave: true, delayMs: 60 });
      if (typeof chrome !== "undefined" && chrome.storage && chrome.storage.local) {
        chrome.storage.local.set({ rcRated: true });
      }
    });
  });

  if (rateLink) {
    const onEnterOrFocus = () => {
      if (!rateWrap.classList.contains("is-rated")) return;
      if (starMode !== "idle") return;
      starHoverCount++;
      startStarMove(starHoverCount % 2 === 1 ? "backflip" : "hopWave");
    };
    rateLink.addEventListener("pointerenter", onEnterOrFocus);
    rateLink.addEventListener("focus", onEnterOrFocus);
  }

  rateStars.addEventListener("mouseleave", () => lightUpTo(5, 0));

  if (rateLink) rateLink.href = REVIEW_URL;
  if (rateLabelLink) {
    rateLabelLink.href = REVIEW_URL;
    rateLabelLink.addEventListener("click", () => {
      applyRateQuietState(true, false, { wave: true, delayMs: 60 });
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

/* ---------- Draggable Toggle Switches (38x22px, 16px travel) ---------- */
function makeToggleDraggable(toggleEl) {
  if (!toggleEl || toggleEl._draggableInit) return;
  toggleEl._draggableInit = true;

  const input = toggleEl.querySelector('input[type="checkbox"]');
  if (!input) return;

  const TRAVEL = 16;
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
      toggleEl.classList.toggle("drag-on", currentOffset >= TRAVEL / 2);
    }
  };

  const onPointerUp = (e) => {
    if (!isDown) return;
    isDown = false;
    window.removeEventListener("pointermove", onPointerMove, true);
    window.removeEventListener("pointerup", onPointerUp, true);
    window.removeEventListener("pointercancel", onPointerUp, true);
    try {
      if (toggleEl.hasPointerCapture(e.pointerId)) toggleEl.releasePointerCapture(e.pointerId);
    } catch (_) {}

    toggleEl.classList.remove("dragging", "drag-on");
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
      setTimeout(() => toggleEl.removeEventListener("click", suppressClick, { capture: true }), 150);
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
    try { toggleEl.setPointerCapture(e.pointerId); } catch (_) {}
    window.addEventListener("pointermove", onPointerMove, true);
    window.addEventListener("pointerup", onPointerUp, true);
    window.addEventListener("pointercancel", onPointerUp, true);
  });
}

/* ---------- Sites Grid, Category Tabs & Liquid Glass Search ---------- */
function applyPlatformFilter() {
  if (!sitesGrid) return;
  const q = normalizeSearch(searchQuery);
  let visible = 0;

  sitesGrid.querySelectorAll(".platform-card").forEach((card) => {
    const matchesCat = activeCategory === "all" || card.dataset.cat === activeCategory;
    const matchesQuery = !q || card.dataset.search.includes(q);
    const show = matchesCat && matchesQuery;
    card.hidden = !show;
    if (show) visible++;
  });

  if (platformsEmpty) platformsEmpty.hidden = visible > 0;
  if (searchClearBtn) searchClearBtn.hidden = !searchQuery;
}

function buildSitesList() {
  if (!sitesGrid) return;
  sitesGrid.replaceChildren();
  const isMasterOn = currentState.masterEnabled !== false;

  SITES.forEach((site, idx) => {
    const permitted = hasSitePermission(site);
    const enabled = isMasterOn && currentState.sites[site.host] !== false && permitted;
    const card = document.createElement("div");
    card.className = "platform-card" + (enabled ? " active" : " dim");
    card.dataset.host = site.host;
    card.dataset.cat = site.cat || "chat";
    card.dataset.search = normalizeSearch([site.name, site.nameFa, site.host, ...getAltHosts(site)].join(" "));
    card.style.setProperty("--site-color", site.color);
    if (site.gradient) card.style.setProperty("--site-bg", site.gradient);

    const info = document.createElement("div");
    info.className = "platform-brand";

    const img = document.createElement("img");
    img.className = "platform-logo";
    img.width = 20;
    img.height = 20;
    img.decoding = "async";
    if (idx >= 20) img.loading = "lazy";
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
          getAltHosts(site).forEach((h) => { currentState.sites[h] = true; });
          card.classList.add("active");
          card.classList.remove("dim");
          saveState(currentState);
          updateSitesCount();
          syncEnableAllOptionsBtn();
          chrome.runtime.sendMessage({ type: "SYNC_OPTIONAL_SCRIPTS", injectSiteId: site.siteId }, () => {
            void chrome.runtime.lastError;
          });
        });
        return;
      }
      currentState.sites[site.host] = input.checked;
      getAltHosts(site).forEach((h) => { currentState.sites[h] = input.checked; });
      card.classList.toggle("active", input.checked);
      card.classList.toggle("dim", !input.checked);
      saveState(currentState);
      updateSitesCount();
    });

    card.appendChild(info);
    card.appendChild(toggle);
    sitesGrid.appendChild(card);
  });

  sitesBuilt = true;
  applyPlatformFilter();
}

function syncSiteCards() {
  if (!sitesGrid) return;
  const isMasterOn = currentState.masterEnabled !== false;
  sitesGrid.querySelectorAll(".platform-card").forEach((card) => {
    const site = SITE_BY_HOST.get(card.dataset.host);
    if (!site) return;
    const permitted = hasSitePermission(site);
    const checked = currentState.sites[site.host] !== false && permitted;
    const enabled = isMasterOn && checked;
    card.classList.toggle("active", enabled);
    card.classList.toggle("dim", !enabled);
    const input = card.querySelector('input[type="checkbox"]');
    if (input) {
      input.checked = checked;
      input.disabled = !isMasterOn;
    }
    const nameEl = card.querySelector(".platform-name");
    if (nameEl) nameEl.textContent = lang === "fa" && site.nameFa ? site.nameFa : site.name;
  });
  applyPlatformFilter();
}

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
        getAltHosts(s).forEach((h) => { currentState.sites[h] = true; });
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
  if (sitesBuilt) syncSiteCards();
  else buildSitesList();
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

if (catTabs) {
  catTabs.querySelectorAll(".lens-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      activeCategory = tab.dataset.cat || "all";
      catTabs.querySelectorAll(".lens-tab").forEach((b) => {
        const active = b === tab;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", active ? "true" : "false");
      });
      applyPlatformFilter();
    });
  });
}

if (platformSearch) {
  platformSearch.addEventListener("input", () => {
    searchQuery = platformSearch.value;
    applyPlatformFilter();
  });
}

if (searchClearBtn) {
  searchClearBtn.addEventListener("click", () => {
    searchQuery = "";
    if (platformSearch) {
      platformSearch.value = "";
      platformSearch.focus();
    }
    applyPlatformFilter();
  });
}

if (clearFiltersBtn) {
  clearFiltersBtn.addEventListener("click", () => {
    activeCategory = "all";
    searchQuery = "";
    if (platformSearch) platformSearch.value = "";
    if (catTabs) {
      catTabs.querySelectorAll(".lens-tab").forEach((b) => {
        const active = b.dataset.cat === "all";
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", active ? "true" : "false");
      });
    }
    applyPlatformFilter();
  });
}

/* ---------- Wire Segmented Controls ---------- */
setupSeg(dirModeSeg, (val) => {
  currentState.dirMode = val === "always" ? "always" : "smart";
  saveState(currentState);
});

setupSeg(themeSeg, (val) => {
  applyTheme(val, { smooth: true });
  currentState.theme = val;
  saveState(currentState, { broadcast: false });
});

setupSeg(langSeg, (val) => {
  currentState.lang = val;
  lang = resolveLang(val);
  t = I18N[lang];
  applyI18n();
  applyFont(currentState.font || "estedad");
  saveState(currentState, { broadcast: false });
});

setupSeg(scopeSeg, (val) => {
  currentState.customFontScope = val === "all" ? "all" : "persian";
  syncStudioUploadedFont(uploadedFontFile, currentState.customFontScope);
  applyFont(currentState.font || "estedad");
  saveState(currentState);
});

if (window.matchMedia) {
  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => {
    if ((currentState.theme || "auto") === "auto") syncThemeUI("auto");
  });
}

window.addEventListener("resize", () => requestAnimationFrame(syncAllSegThumbs));

/* ---------- Initialization ---------- */
function finishInit() {
  syncThemeUI(currentState.theme || "auto");
  syncDirModeUI(currentState.dirMode || "smart");

  lang = resolveLang(currentState.lang || "auto");
  t = I18N[lang];
  if (langSeg) {
    langSeg.querySelectorAll(".seg-btn").forEach((b) => b.classList.toggle("active", b.dataset.value === lang));
  }

  applyI18n();
  applyFont(currentState.font || "estedad");
  initFontGrid();
  initRateWidget();

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => requestAnimationFrame(syncAllSegThumbs));
  } else {
    requestAnimationFrame(syncAllSegThumbs);
  }

  if (location.hash === "#custom-font" && customFontCard) {
    setTimeout(() => {
      customFontCard.scrollIntoView({ behavior: "smooth", block: "center" });
      customFontCard.classList.add("is-highlighted");
      setTimeout(() => customFontCard.classList.remove("is-highlighted"), 2600);
      if (uploadFontBtn && !uploadedFontFile) uploadFontBtn.focus();
      else customFontCard.focus();
    }, 120);
  }
}

function init() {
  if (typeof chrome !== "undefined" && chrome.storage && chrome.storage.local) {
    chrome.storage.local.get(["state", "customFontFile", "rcRated", "rcRateMuted"], (data) => {
      currentState = data.state || defaultState();
      if (!currentState.sites) currentState.sites = {};
      SITES.forEach((s) => {
        if (currentState.sites[s.host] === undefined) currentState.sites[s.host] = true;
      });
      applyRateQuietState(Boolean(data.rcRated), Boolean(data.rcRateMuted), { delayMs: 180 });
      syncStudioUploadedFont(data.customFontFile || null, currentState.customFontScope);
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
    if (area !== "local") return;
    if (changes.rcRated || changes.rcRateMuted) {
      chrome.storage.local.get(["rcRated", "rcRateMuted"], (d) => {
        applyRateQuietState(Boolean(d.rcRated), Boolean(d.rcRateMuted));
      });
    }
    if (changes.customFontFile) {
      syncStudioUploadedFont(changes.customFontFile.newValue || null, currentState.customFontScope);
      applyFont(currentState.font || "estedad");
    }
    if (changes.state && changes.state.newValue) {
      if (selfWriteCount > 0) return;
      const prev = currentState || {};
      const next = changes.state.newValue;
      currentState = next;
      const scopeChanged = next.customFontScope !== prev.customFontScope;
      if (uploadedFontFile && scopeChanged) {
        syncStudioUploadedFont(uploadedFontFile, next.customFontScope);
      } else if (scopeChanged) {
        syncCustomScopeUI();
      }
      if (next.theme !== prev.theme) syncThemeUI(next.theme || "auto");
      if (next.dirMode !== prev.dirMode) syncDirModeUI(next.dirMode || "smart");
      const nextLang = resolveLang(next.lang || "auto");
      if (nextLang !== lang) {
        lang = nextLang;
        t = I18N[lang];
        if (langSeg) {
          langSeg.querySelectorAll(".seg-btn").forEach((b) => b.classList.toggle("active", b.dataset.value === lang));
        }
        applyI18n();
      } else {
        if (
          next.fontSize !== prev.fontSize ||
          next.lineHeight !== prev.lineHeight ||
          next.fontWeight !== prev.fontWeight
        ) {
          applyMetrics(next.fontSize || 15, next.lineHeight || 1.8, next.fontWeight || 400);
        }
        if (
          next.masterEnabled !== prev.masterEnabled ||
          JSON.stringify(next.sites) !== JSON.stringify(prev.sites)
        ) {
          updateSitesUI();
        }
      }
      if (next.font !== prev.font || next.customFont !== prev.customFont || scopeChanged) {
        applyFont(next.font || "estedad");
      }
    }
  });
}

document.addEventListener("DOMContentLoaded", init);
