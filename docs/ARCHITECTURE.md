# RustChin Architecture Guide

This document describes the internal structure, message flow, performance invariants, and design contracts of the **RustChin** Chrome Extension (Manifest V3).

---

## 1. Directory Layout

```text
RustChin Extension/
├── manifest.json              # MV3 manifest (content scripts, commands, web_accessible_resources)
├── background.js              # Service worker: state defaults, install/uninstall hooks, icon sync, message relay
├── _locales/
│   ├── en/messages.json       # English store name & 132-char summary
│   └── fa/messages.json       # Persian store name & 132-char summary
├── core/
│   └── engine.js              # Shared RTL detection, DOM scanner, MutationObserver, live input, revert contract
├── sites/                     # Declarative per-platform configs calling RustChin.start({...}) (15 platforms)
│   ├── chatgpt.js
│   ├── claude.js
│   ├── gemini.js
│   ├── notebooklm.js
│   ├── deepseek.js
│   ├── copilot.js
│   ├── perplexity.js
│   ├── poe.js
│   ├── qwen.js
│   ├── grok.js
│   ├── aistudio.js
│   ├── zai.js
│   ├── duckai.js
│   ├── t3.js
│   └── kimi.js
├── fonts/                     # Bundled variable WOFF2 fonts (100-900 weight, unicode-range filtered)
│   ├── SpaceGrotesk-Variable.woff2
│   ├── Vazirmatn-Variable.woff2
│   ├── Estedad-Variable.woff2
│   ├── Sahel-Variable.woff2
│   ├── Arad-Variable.woff2
│   └── Mikhak-Variable.woff2
├── icons/                     # Extension toolbar icons (circle=on, square=off) + brand/UI SVGs
├── popup/                     # Browser action popup (quick toggles, font picker, scale/line-height steppers)
├── options/                   # Options Studio (full typography workbench, live sandbox, site grid)
├── docs/                      # Architecture and contributor guides
├── scripts/                   # Build/packaging and promo asset utilities
├── promo_assets/              # Chrome Web Store tiles and slides
├── screenshots/               # Verified UI screenshots referenced in README
├── CHANGELOG.md               # Release history
├── DEBUG-LOG.md               # Root-cause postmortems and verification logs
├── PRIVACY.md                 # Zero-data privacy policy
├── TRADEMARK.md               # RustChin name/logo/icon ownership rules
└── README.md                  # Persian project overview and installation guide
```

---

## 2. Runtime Architecture & State Sync

All preferences live under `chrome.storage.local` key `"state"`:

```json
{
  "masterEnabled": true,
  "sites": {
    "chatgpt.com": true,
    "claude.ai": true,
    "gemini.google.com": true,
    "notebook.google.com": true,
    "notebooklm.google.com": true,
    "chat.deepseek.com": true,
    "copilot.microsoft.com": true,
    "perplexity.ai": true,
    "poe.com": true
  },
  "theme": "auto",
  "lang": "auto",
  "font": "vazirmatn",
  "fontSize": 15,
  "lineHeight": 1.8,
  "customFont": "",
  "dirMode": "smart"
}
```

### Synchronization Flow
1. **Popup / Options -> Storage -> Background -> Content Scripts:**
   - User changes a toggle, font, scale, line height, or `dirMode` in `popup/` or `options/`.
   - UI writes `state` to `chrome.storage.local` and sends `{ type: "STATE_CHANGED", state }` to `background.js`.
   - `background.js` updates the toolbar icon (`circleicon` when enabled, `squareicon` when paused) and relays `STATE_CHANGED` to all open tabs.
   - Each content script runs `applyState(state)` immediately without requiring a page reload.
2. **Popup Site Detection (`RC_PING`):**
   - When the popup opens, it queries the active tab via `activeTab` and sends `{ type: "RC_PING" }`.
   - The active site's engine replies with `{ siteId, active }`, lighting up the live indicator dot for that platform.
3. **Keyboard Shortcut (`Alt+Shift+X`):**
   - Registered both in `manifest.json` (`commands.toggle-input-direction`) and via a capture-phase `keydown` listener inside `core/engine.js` for zero-latency direction flipping on the active input box.

---

## 3. Core Engine (`core/engine.js`) Contracts

1. **Direction Detection (`getDirection(text, dirMode)`):**
   - Strips URLs (`https?://\S+`) and inline backtick code (`` `...` ``) so technical tokens do not flip Persian paragraphs to LTR.
   - In `"always"` mode, any RTL script character triggers `"rtl"`.
   - In `"smart"` mode, combines first-strong directional character detection with character ratio (`>= 20%` RTL if first-strong is RTL, otherwise RTL unless Latin > 2.5x RTL).
2. **Reversible Mutation Contract (`start()` / `stop()`):**
   - Every DOM mutation uses explicit marker classes (`.bidi-scope`, `.rc-done`, `.rc-input`, `.bidi-scope-list`, `.bidi-rtl-message`, `.bidi-expanded-wrapper`) and an injected `<style id="rustchin-style-<siteId>">`.
   - Calling `stop()` (via master toggle, per-site toggle, or extension disable detection `chrome.runtime.id === undefined`) must completely revert every style, attribute, and marker class so the page returns to its original state without reloading.
3. **Editable DOM Safety (No ProseMirror Deadlocks):**
   - `fixElement()`, `processContainer()`, and `scanNodes()` must NEVER mutate descendants of `[contenteditable="true"]`, `.ProseMirror`, `textarea`, `input`, or `select`.
   - Live input styling is applied only to the root editable element (plus Gemini's `<rich-textarea>` wrapper) via `handleDynamicInput()` throttled with `requestAnimationFrame`.
4. **Performance Invariants:**
   - Element-level memoization (`processed` WeakSet + `processedLen` WeakMap) and container-level memoization (`processedContainers` WeakMap) avoid redundant scans on idle 2s ticks.
   - Use `textContent` (never `innerText`) inside `handleDynamicInput()` to prevent forced synchronous layout reflows while typing.
   - `MutationObserver` batches updates into `requestAnimationFrame` (never microtasks) to avoid event-loop starvation during fast token streaming.
5. **Template Literal Safety:**
   - Site CSS is stored inside JS template literals (`css: \`...\``). Never put raw backtick characters inside CSS comments or strings within `sites/*.js`.

---

## 4. Privacy & Store Compliance

- Permissions are strictly limited to `["storage", "activeTab"]` with zero `host_permissions` (only declarative `content_scripts` matches).
- All fonts are bundled locally in `fonts/` and loaded as base64 data URLs via `chrome.runtime.getURL()` to comply with strict site CSP policies without any external network requests.
- `background.js` opens `https://rust-chin.ir/welcome` only on `details.reason === "install"` and sets `chrome.runtime.setUninstallURL("https://rust-chin.ir/goodbye")`.
