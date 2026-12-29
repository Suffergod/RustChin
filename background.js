/* ============================================================
   RustChin: Background Service Worker
   Owns the single source of truth for default state, seeds it on
   install, and relays toggle changes from the popup to content
   scripts running in every open tab.
   ============================================================ */

// The supported sites live here as the single source of truth.
// popup.js mirrors this list; if you add a site, update both.
const SUPPORTED_SITES = [
  "chatgpt.com",
  "claude.ai",
  "gemini.google.com",
  "notebook.google.com",
  "notebooklm.google.com",
  "chat.deepseek.com",
  "copilot.microsoft.com",
  "copilot.com",
  "perplexity.ai",
  "poe.com",
  "chat.qwen.ai",
  "grok.com",
  "aistudio.google.com",
  "chat.z.ai",
  "duck.ai",
  "t3.chat",
  "kimi.com",
  "kimi.ai",
  "app.infinall.ai",
  "chat.mistral.ai",
  "openrouter.ai",
  "manus.im",
  "www.meta.ai",
  "meta.ai",
  "arena.ai",
  "lmarena.ai",
  "lovable.dev",
  "bolt.new",
  "v0.app",
  "v0.dev",
  "app.base44.com",
  "base44.com",
  "app.emergent.sh",
  "emergent.sh",
  "www.genspark.ai",
  "genspark.ai",
  "felo.ai",
  "consensus.app",
  "monica.im",
  "www.getmerlin.in",
  "getmerlin.in",
  "pi.ai",
  "character.ai",
  "scite.ai",
  "sider.ai",
  "flow.google.com",
  "translate.google.com",
  "web.telegram.org",
  "miniapps.ai",
  "pocketbot.gg",
  "sybil.com",
  "venice.ai",
  "free.ai",
  "www.free.ai",
  "hark.com",
  "www.hark.com",
  "x.com",
  "twitter.com",
  "lumo.proton.me",
  "chatpdf.com",
  "www.chatpdf.com",
  "linkedin.com",
  "www.linkedin.com",
  "deepl.com",
  "www.deepl.com",
  "chat.cerebras.ai",
  "github.com",
  "gist.github.com",
  "www.google.com",
  "google.com",
  "mail.google.com",
  "youtube.com",
  "www.youtube.com",
  "m.youtube.com"
];

const OPTIONAL_SCRIPTS = [
  { id: "infinall",   matches: ["https://app.infinall.ai/*"],                                                  js: ["core/engine.js", "sites/infinall.js"] },
  { id: "mistral",    matches: ["https://chat.mistral.ai/*"],                                                  js: ["core/engine.js", "sites/mistral.js"] },
  { id: "openrouter", matches: ["https://openrouter.ai/*"],                                                    js: ["core/engine.js", "sites/openrouter.js"] },
  { id: "manus",      matches: ["https://manus.im/*", "https://*.manus.im/*"],                                 js: ["core/engine.js", "sites/manus.js"] },
  { id: "meta",       matches: ["https://www.meta.ai/*", "https://meta.ai/*"],                                 js: ["core/engine.js", "sites/meta.js"] },
  { id: "arena",      matches: ["https://arena.ai/*", "https://*.arena.ai/*", "https://lmarena.ai/*", "https://*.lmarena.ai/*"], js: ["core/engine.js", "sites/arena.js"] },
  { id: "lovable",    matches: ["https://lovable.dev/*", "https://*.lovable.dev/*"],                           js: ["core/engine.js", "sites/lovable.js"] },
  { id: "bolt",       matches: ["https://bolt.new/*", "https://*.bolt.new/*"],                                 js: ["core/engine.js", "sites/bolt.js"] },
  { id: "v0",         matches: ["https://v0.app/*", "https://v0.dev/*"],                                       js: ["core/engine.js", "sites/v0.js"] },
  { id: "base44",     matches: ["https://app.base44.com/*", "https://base44.com/*"],                           js: ["core/engine.js", "sites/base44.js"] },
  { id: "emergent",   matches: ["https://app.emergent.sh/*", "https://emergent.sh/*"],                         js: ["core/engine.js", "sites/emergent.js"] },
  { id: "genspark",   matches: ["https://www.genspark.ai/*", "https://genspark.ai/*"],                         js: ["core/engine.js", "sites/genspark.js"] },
  { id: "felo",       matches: ["https://felo.ai/*", "https://*.felo.ai/*"],                                   js: ["core/engine.js", "sites/felo.js"] },
  { id: "consensus",  matches: ["https://consensus.app/*", "https://*.consensus.app/*"],                       js: ["core/engine.js", "sites/consensus.js"] },
  { id: "monica",     matches: ["https://monica.im/*", "https://*.monica.im/*"],                               js: ["core/engine.js", "sites/monica.js"] },
  { id: "merlin",     matches: ["https://www.getmerlin.in/*", "https://getmerlin.in/*"],                       js: ["core/engine.js", "sites/merlin.js"] },
  { id: "pi",         matches: ["https://pi.ai/*"],                                                            js: ["core/engine.js", "sites/pi.js"] },
  { id: "character",  matches: ["https://character.ai/*", "https://*.character.ai/*"],                         js: ["core/engine.js", "sites/character.js"] },
  { id: "scite",      matches: ["https://scite.ai/*"],                                                         js: ["core/engine.js", "sites/scite.js"] },
  { id: "sider",      matches: ["https://sider.ai/*"],                                                         js: ["core/engine.js", "sites/sider.js"] },
  { id: "flow",           matches: ["https://flow.google.com/*"],                                                  js: ["core/engine.js", "sites/flow.js"] },
  { id: "translate",      matches: ["https://translate.google.com/*"],                                             js: ["core/engine.js", "sites/translate.js"] },
  { id: "telegram",       matches: ["https://web.telegram.org/*"],                                                 js: ["core/engine.js", "sites/telegram.js"] },
  { id: "miniapps",       matches: ["https://miniapps.ai/*", "https://*.miniapps.ai/*"],                           js: ["core/engine.js", "sites/miniapps.js"] },
  { id: "pocketbot",      matches: ["https://pocketbot.gg/*", "https://*.pocketbot.gg/*"],                         js: ["core/engine.js", "sites/pocketbot.js"] },
  { id: "sybil",          matches: ["https://sybil.com/*", "https://*.sybil.com/*"],                               js: ["core/engine.js", "sites/sybil.js"] },
  { id: "venice",         matches: ["https://venice.ai/*", "https://*.venice.ai/*"],                               js: ["core/engine.js", "sites/venice.js"] },
  { id: "freeai",         matches: ["https://free.ai/*", "https://*.free.ai/*"],                                   js: ["core/engine.js", "sites/freeai.js"] },
  { id: "hark",           matches: ["https://hark.com/*", "https://*.hark.com/*"],                                 js: ["core/engine.js", "sites/hark.js"] },
  { id: "x",              matches: ["https://x.com/*", "https://*.x.com/*", "https://twitter.com/*", "https://*.twitter.com/*"], js: ["core/engine.js", "sites/x.js"] },
  { id: "lumo",           matches: ["https://lumo.proton.me/*"],                                                   js: ["core/engine.js", "sites/lumo.js"] },
  { id: "chatpdf",        matches: ["https://chatpdf.com/*", "https://*.chatpdf.com/*"],                           js: ["core/engine.js", "sites/chatpdf.js"] },
  { id: "linkedin",       matches: ["https://linkedin.com/*", "https://*.linkedin.com/*"],                         js: ["core/engine.js", "sites/linkedin.js"] },
  { id: "deepl",          matches: ["https://deepl.com/*", "https://*.deepl.com/*"],                               js: ["core/engine.js", "sites/deepl.js"] },
  { id: "cerebras",       matches: ["https://chat.cerebras.ai/*"],                                                 js: ["core/engine.js", "sites/cerebras.js"] },
  { id: "github",         matches: ["https://github.com/*", "https://gist.github.com/*"],                          js: ["core/engine.js", "sites/github.js"] },
  { id: "google",         matches: ["https://www.google.com/*", "https://google.com/*"],                              js: ["core/engine.js", "sites/google.js"] },
  { id: "gmail",          matches: ["https://mail.google.com/*"],                                                     js: ["core/engine.js", "sites/gmail.js"] },
  { id: "youtube",        matches: ["https://www.youtube.com/*", "https://youtube.com/*", "https://m.youtube.com/*"], js: ["core/engine.js", "sites/youtube.js"] },
  { id: "gemini-widgets", matches: ["https://*.scf.usercontent.goog/*"], parentTabMatches: ["https://gemini.google.com/*"], js: ["sites/gemini-widgets.js"], allFrames: true, matchOriginAsFallback: true, hiddenFromBadge: true }
];

async function syncOptionalScripts() {
  if (!chrome.scripting || !chrome.permissions) return;
  try {
    const perms = await chrome.permissions.getAll();
    const granted = new Set(perms.origins || []);
    const existing = await chrome.scripting.getRegisteredContentScripts();
    const existingIds = new Set(existing.map((s) => s.id));

    const toRegister = [];
    const toUnregister = [];

    for (const item of OPTIONAL_SCRIPTS) {
      const scriptId = "rc-" + item.id;
      const allowedMatches = item.matches.filter((m) => granted.has(m));
      if (allowedMatches.length > 0) {
        if (!existingIds.has(scriptId)) {
          const reg = {
            id: scriptId,
            matches: allowedMatches,
            js: item.js,
            runAt: "document_idle",
            persistAcrossSessions: true
          };
          if (item.allFrames) reg.allFrames = true;
          if (item.matchOriginAsFallback) reg.matchOriginAsFallback = true;
          toRegister.push(reg);
        }
      } else if (existingIds.has(scriptId)) {
        toUnregister.push(scriptId);
      }
    }

    if (toUnregister.length > 0) {
      await chrome.scripting.unregisterContentScripts({ ids: toUnregister }).catch(() => {});
    }
    if (toRegister.length > 0) {
      await chrome.scripting.registerContentScripts(toRegister).catch(() => {});
    }
    await syncMissingBadge();
  } catch (_) {}
}

async function syncMissingBadge(state) {
  if (!chrome.action || !chrome.action.setBadgeText) return;
  try {
    let resolvedState = state;
    if (!resolvedState) {
      const data = await chrome.storage.local.get("state");
      resolvedState = data && data.state ? data.state : defaultState();
    }
    if (!isEnabled(resolvedState) || !chrome.permissions) {
      await chrome.action.setBadgeText({ text: "" });
      return;
    }
    const perms = await chrome.permissions.getAll();
    const granted = new Set((perms && perms.origins) || []);
    let missingCount = 0;
    for (const item of OPTIONAL_SCRIPTS) {
      if (item.hiddenFromBadge) continue;
      if (!item.matches.some((m) => granted.has(m))) {
        missingCount += 1;
      }
    }
    if (missingCount > 0) {
      await chrome.action.setBadgeBackgroundColor({ color: "#2563EB" });
      if (chrome.action.setBadgeTextColor) {
        await chrome.action.setBadgeTextColor({ color: "#FFFFFF" }).catch(() => {});
      }
      await chrome.action.setBadgeText({ text: String(missingCount) });
    } else {
      await chrome.action.setBadgeText({ text: "" });
    }
  } catch (_) {}
}

async function injectAllOptionalSites() {
  if (!chrome.scripting || !chrome.permissions) return;
  try {
    const perms = await chrome.permissions.getAll();
    const granted = new Set(perms.origins || []);
    for (const item of OPTIONAL_SCRIPTS) {
      const allowedMatches = item.matches.filter((m) => granted.has(m));
      if (allowedMatches.length > 0) {
        await injectOptionalSite(item.id);
      }
    }
  } catch (_) {}
}

async function injectOptionalSite(siteId) {
  if (!chrome.scripting) return;
  const item = OPTIONAL_SCRIPTS.find((s) => s.id === siteId);
  if (!item) return;
  try {
    const queryUrls = item.parentTabMatches || item.matches;
    const tabs = await chrome.tabs.query({ url: queryUrls });
    for (const tab of tabs) {
      if (!tab.id) continue;
      const target = { tabId: tab.id };
      if (item.allFrames) target.allFrames = true;
      chrome.scripting.executeScript({
        target,
        files: item.js
      }).catch(() => {});
    }
  } catch (_) {}
}

const ICONS = {
  on: {
    16: "icons/circleicon16.png",
    48: "icons/circleicon48.png",
    128: "icons/circleicon128.png"
  },
  off: {
    16: "icons/squareicon16.png",
    48: "icons/squareicon48.png",
    128: "icons/squareicon128.png"
  }
};

function defaultState() {
  const sites = {};
  SUPPORTED_SITES.forEach((host) => { sites[host] = true; });
  return { masterEnabled: true, sites, theme: "auto", lang: "auto", font: "estedad", fontSize: 15, lineHeight: 1.8, fontWeight: 400, customFont: "", dirMode: "smart" };
}

function isEnabled(state) {
  return !state || state.masterEnabled !== false;
}

function updateActionIcon(state) {
  chrome.action.setIcon({ path: isEnabled(state) ? ICONS.on : ICONS.off });
  syncMissingBadge(state);
}

function syncActionIcon() {
  chrome.storage.local.get("state", (data) => {
    updateActionIcon(data.state || defaultState());
  });
}

// Seed storage on install or upgrade so state always includes newly added sites.
chrome.runtime.onInstalled.addListener((details) => {
  chrome.storage.local.get("state", (data) => {
    const base = defaultState();
    const state = data.state || base;
    if (!state.sites) state.sites = {};
    SUPPORTED_SITES.forEach((host) => {
      if (state.sites[host] === undefined) {
        state.sites[host] = true;
      }
    });
    chrome.storage.local.set({ state }, () => updateActionIcon(state));
  });

  // Open the setup guide once, on a first install only. The icon starts in
  // Chrome's extensions menu rather than on the toolbar, so a brand new user
  // has no visible sign the extension is there and no reason to believe it is
  // doing anything; the guide is what turns an install into a working install.
  // The reason check matters: onInstalled also fires on every update and on
  // Chrome's own updates, and re-opening a tab under someone who has been
  // using the extension for months is an ambush, not onboarding. The URL has
  // no trailing slash to match what Vercel serves (trailingSlash: false); the
  // slashed form would take a redirect to say the same thing.
  if (details.reason === "install") {
    chrome.tabs.create({ url: "https://rust-chin.ir/welcome" });
  }
  syncOptionalScripts();
});

// Where the uninstall survey lives. Set on every service worker start rather
// than stored, because Chrome holds it per profile and drops it on some
// updates; the call is cheap and idempotent. Chrome opens this on its own
// "RustChin has been removed" page, which is the only moment an ex-user will
// ever answer a question about why they left.
const EXT_VERSION =
  chrome.runtime.getManifest ? chrome.runtime.getManifest().version : "";
chrome.runtime.setUninstallURL(
  EXT_VERSION
    ? "https://rust-chin.ir/goodbye?v=" + encodeURIComponent(EXT_VERSION)
    : "https://rust-chin.ir/goodbye"
);

// The action icon is session state, not stored state: Chrome discards what
// setIcon wrote when the browser exits and falls back to action.default_icon,
// which is the square. Nothing put the circle back, so a restart flipped a
// running extension's toolbar icon from circle to square and left it there
// until the user happened to change a setting. syncActionIcon was written for
// exactly this and was never called. Both hooks are here on purpose: onStartup
// covers a profile launch, and the bare call covers a service worker that
// wakes on its own mid-session.
chrome.runtime.onStartup.addListener(() => {
  syncActionIcon();
  syncOptionalScripts();
});
syncActionIcon();
syncOptionalScripts();

if (chrome.permissions && chrome.permissions.onAdded) {
  chrome.permissions.onAdded.addListener(async (addedPerms) => {
    const addedOrigins = new Set((addedPerms && addedPerms.origins) || []);
    if (addedOrigins.size > 0) {
      chrome.storage.local.get("state", (data) => {
        const state = data.state || defaultState();
        if (!state.sites) state.sites = {};
        for (const item of OPTIONAL_SCRIPTS) {
          if (item.matches.some((m) => addedOrigins.has(m))) {
            item.matches.forEach((m) => {
              const host = m.replace(/^https:\/\/(\*\.)?/, "").replace(/\/\*$/, "");
              if (host) state.sites[host] = true;
            });
          }
        }
        chrome.storage.local.set({ state }, () => {
          updateActionIcon(state);
        });
      });
    }
    await syncOptionalScripts();
    for (const item of OPTIONAL_SCRIPTS) {
      if (item.matches.some((m) => addedOrigins.has(m))) {
        injectOptionalSite(item.id);
      }
    }
  });
}

// Keyboard shortcut listener (Alt+Shift+X) to toggle input direction in the active tab.
chrome.commands.onCommand.addListener((command) => {
  if (command === "toggle-input-direction") {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (tabs[0] && tabs[0].id) {
        chrome.tabs
          .sendMessage(tabs[0].id, { type: "TOGGLE_INPUT_DIRECTION" })
          .catch(() => {});
      }
    });
  }
});

const FONT_B64_CACHE = {};

async function getFontBase64(relativePath) {
  if (!relativePath || !relativePath.startsWith("fonts/") || !relativePath.endsWith(".woff2")) {
    return null;
  }
  if (FONT_B64_CACHE[relativePath]) return FONT_B64_CACHE[relativePath];
  const resp = await fetch(chrome.runtime.getURL(relativePath));
  if (!resp.ok) return null;
  const buf = new Uint8Array(await resp.arrayBuffer());
  let bin = "";
  const chunk = 0x8000;
  for (let i = 0; i < buf.length; i += chunk) {
    bin += String.fromCharCode.apply(null, buf.subarray(i, i + chunk));
  }
  const b64 = btoa(bin);
  FONT_B64_CACHE[relativePath] = b64;
  return b64;
}

// Relay toggle updates from the popup to every open tab. Tabs without a
// RustChin content script simply reject; we swallow those silently.
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === "GET_FONT_BASE64") {
    getFontBase64(message.path)
      .then((dataBase64) => sendResponse({ ok: !!dataBase64, dataBase64 }))
      .catch(() => sendResponse({ ok: false, dataBase64: null }));
    return true;
  }
  if (message.type === "STATE_CHANGED") {
    updateActionIcon(message.state);
    chrome.tabs.query({}, (tabs) => {
      for (const tab of tabs) {
        chrome.tabs
          .sendMessage(tab.id, { type: "STATE_CHANGED", state: message.state })
          .catch(() => {}); // silently ignore tabs without our content script
      }
    });
    sendResponse({ ok: true });
  } else if (message.type === "SYNC_OPTIONAL_SCRIPTS") {
    syncOptionalScripts().then(() => {
      if (message.injectAll) {
        return injectAllOptionalSites();
      }
      if (message.injectSiteId) {
        return injectOptionalSite(message.injectSiteId);
      }
    }).finally(() => {
      sendResponse({ ok: true });
    });
    return true;
  } else if (message.type === "TOGGLE_INPUT_DIRECTION") {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (tabs[0] && tabs[0].id) {
        chrome.tabs
          .sendMessage(tabs[0].id, { type: "TOGGLE_INPUT_DIRECTION" })
          .catch(() => {});
      }
    });
    sendResponse({ ok: true });
  }
});
