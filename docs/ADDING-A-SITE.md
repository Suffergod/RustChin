# Guide: Adding or Updating a Supported AI Platform

Adding a new site to RustChin requires touching **6 places** in sync and completing a full live-browser verification pass before shipping.

---

## 1. Files to Update

1. **`sites/<siteId>.js`**: Create a site config calling `RustChin.start({ ... })`.
   - `siteId`: lowercase identifier (e.g. `"qwen"`).
   - `host`: primary hostname (e.g. `"chat.qwen.ai"`). Optional `altHost` if multiple domains exist.
   - `containers`: narrow, semantic selectors for message roots (avoid overly broad selectors like `main` or `[class*='response']` that match hundreds of non-message elements).
   - `extraSelector`: sidebar conversation titles or plain-div user prompts that lack `<p>`/`<li>` tags.
   - `exclude`: `pre, code, .katex, .math, [class*='math' i]`, plus any icon components, file upload previews, or interactive card toolbars.
   - `editableSelector`: prompt input box selectors (`textarea, input, [contenteditable="true"]`, etc.).
   - `numberedLists`: `true` (enables Persian numerals `۱، ۲، ۳` on RTL `<ol>`).
   - `css`: include the 5 `@font-face` blocks (`{{VAZIR_FONT}}`, etc.), `:root[data-rc-font="..."]`, `.rc-done` font & typography metrics, `.rc-input[dir="rtl"]`, code/math LTR isolation, RTL lists/blockquotes/tables, and any site-specific toolbar/layout fixes. **Never use backticks inside the CSS template string.**
2. **`manifest.json`**:
   - Add a `content_scripts` entry with `matches`, `js: ["core/engine.js", "sites/<siteId>.js"]`, `run_at: "document_idle"`.
   - Add the same `matches` patterns to `web_accessible_resources[0].matches` so bundled WOFF2 fonts can load.
3. **`background.js`**:
   - Add the hostname(s) to `SUPPORTED_SITES`.
4. **`icons/<siteId>.svg`**:
   - Add a clean square-viewBox SVG brand logo.
5. **`popup/popup.js` & `popup/popup.css`**:
   - Add the site entry to `SITES` (`host`, `name`, `nameFa`, `color`, `logo`, `siteId`).
   - Add brand toggle styling in `popup/popup.css` if needed (note: `popup.js` also sets `--site-color`).
6. **`options/options.js` & `options/options.css`**:
   - Add the matching site entry to `SITES` and any brand toggle rule in `options/options.css`.
7. **Docs**:
   - Update `README.md` supported platforms table and project tree, `CHANGELOG.md`, and `DEBUG-LOG.md`.

---

## 2. Mandatory Live Verification Checklist

Before considering any site "done", verify ALL of the following in a real browser session:

- [ ] **Content script injection:** `<style id="rustchin-style-<siteId>">` is present and `RC_PING` returns `{ siteId, active: true }`.
- [ ] **Persian & mixed RTL:** Pure Persian paragraphs and mixed Persian+English sentences align right (`dir="rtl"`, `text-align: right`) with the active Persian font (`Vazirmatn`, etc.), while English-only paragraphs remain `dir="ltr"`.
- [ ] **Code & Math isolation:** Fenced code blocks (`pre`, `code`), inline `` `code` `` snippets, and KaTeX/math formulas remain `dir="ltr"` with monospace/KaTeX fonts and uncorrupted punctuation/parentheses.
- [ ] **Lists & Tables:** RTL `<ol>` uses Persian numerals (`۱، ۲، ۳`) anchored on the right; `<ul>` bullets sit on the right; `<table>` flows right-to-left with clean borders and intact copy/action buttons.
- [ ] **Blockquotes & Headings:** `h1`-`h3` scale proportionally with `--rc-font-size`; `blockquote[dir="rtl"]` has its accent border on the right (`border-inline-start`).
- [ ] **Live Input & `Alt+Shift+X`:** Typing Persian into the prompt box switches it smoothly to RTL without layout thrashing or editor freezes; `Alt+Shift+X` flips direction instantly.
- [ ] **Sidebar & Artifacts/Canvas:** Persian chat titles in the sidebar align right cleanly; UI icons, toolbars, file upload cards, and code/preview split views are NOT inverted or broken.
- [ ] **Live Toggle & Revert Contract:** Toggling the site or master switch OFF immediately removes `.bidi-scope`, `.rc-done`, `.rc-input`, and `<style id="rustchin-style-*">` without reload; toggling ON restores styling cleanly.
