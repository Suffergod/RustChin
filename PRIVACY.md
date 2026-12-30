# RustChin: Privacy Policy

**Effective date: 2026**

RustChin is built with one overriding principle: **your conversations never
leave your device, and we never see them.** This page documents exactly what
the extension does and does not touch, so you can verify it yourself: the
source code is open under the GNU GPL-3.0 license.

## Summary

- **Zero data collection.** RustChin does not collect, store, or transmit any
  personal data or conversation content. None.
- **No remote server.** The extension has no API endpoint and sends no analytics,
  no telemetry, no "phone home", and no error reporting to any server. All
  processing happens locally in your browser.
- **Minimal, transparent permissions:**
  - `storage`: stores your preferences (`font`, `fontSize`, `lineHeight`, `fontWeight`, `dirMode`, `theme`, `lang`, per-site toggles, and optional user-uploaded local font data) strictly on your device.
  - `activeTab`: lets the popup detect which supported site you're currently viewing, so it can show a live/paused status indicator. No conversation content is read for this.
  - `scripting` & `optional_host_permissions`: enables RustChin to inject its RTL engine on opt-in AI/web platforms (such as Mistral, Lovable, Telegram Web, Miniapps.ai, PocketBot, Sybil, Venice AI, Free.ai, Hark, X, Proton Lumo, ChatPDF, LinkedIn, DeepL, Cerebras, GitHub, Google Search, Gmail, YouTube, etc.) and Gemini's sandboxed interactive chart/widget frames (`https://*.scf.usercontent.goog/*`) **only** after you explicitly grant permission in the popup, keeping updates seamless for existing users without requesting broad access.
- **Fully auditable.** Every line of code is public.

## What RustChin does

RustChin fixes right-to-left (RTL) text rendering and applies high-quality
Persian variable fonts (Estedad, Vazirmatn, Dastkhat, Sahel, Arad, Mikhak, or
user-selected local font files) on supported AI chat and web platforms. To do this it:

1. **Reads the text of message elements in the page** (locally, in your
   browser) to decide whether each paragraph should be right- or
   left-aligned. This reading is done only to set a `dir` attribute; the text
   itself is never stored or sent anywhere.
2. **Adds CSS and a few HTML attributes/classes** to make Persian/Farsi text
   render correctly. These changes are reverted the moment you toggle the
   extension off.
3. **Stores your on/off preferences** (which sites are enabled) using Chrome's
   local storage. This stays on your device.
4. **First-run setup and feedback links:** Upon first install only, the
   extension opens `https://rust-chin.ir/welcome` to guide you through pinning
   the toolbar icon. If uninstalled, Chrome opens `https://rust-chin.ir/goodbye`
   with only the extension version (`?v=...`). When you click Feedback from the
   popup, only non-identifying extension preferences (`site`, `v`, `mode`, `font`)
   are prefilled in the form URL. Nothing is ever sent automatically; data is
   only submitted if you explicitly fill out and submit the website form.

## What RustChin does NOT do

- ❌ Does **not** read, log, or store the content of your conversations.
- ❌ Does **not** send any data to any server. There is no backend.
- ❌ Does **not** use analytics, telemetry, or tracking of any kind.
- ❌ Does **not** request permissions beyond `storage`, `activeTab`, `scripting`, and explicit per-site `optional_host_permissions`.
- ❌ Does **not** sell, share, or transfer any data (because there is no data).

## Permissions

| Permission | Why |
|---|---|
| `storage` | Remember your master on/off toggle, per-site toggles, typography settings, optional local font file, theme, and language preference locally. |
| `activeTab` | When you open the popup, lets RustChin detect which supported site you're on so the UI can show whether the engine is live or paused on that tab (or pre-fill the domain if you click "Request Site"). No conversation content is read. |
| `scripting` | Dynamically injects `core/engine.js` and the matching `sites/<id>.js` script on optional AI and web platforms after you click to grant permission. |
| `optional_host_permissions` | Lists optional opt-in AI/web platforms and Gemini chart widget frames (`*.scf.usercontent.goog`) so RustChin never requests blanket access to websites and only runs on sites you explicitly enable. |

The extension does **not** request `tabs`, `history`, `cookies`,
`webRequest`, or `<all_urls>`.
The minimal, consent-first permission footprint is itself a privacy guarantee:
the extension has no network backend and cannot transmit your data.

## The bundled fonts

RustChin ships with six open-source variable Persian fonts:
- [Estedad](https://github.com/aminabedi68/Estedad) (by Amin Abedi — default)
- [Vazirmatn](https://github.com/rastikerdar/vazirmatn) (by Saber Rastikerdar / Saeed Bahmanabad)
- [Dastkhat](https://github.com/dastyar-io/dastkhat-font) (by Dastyar)
- [Sahel](https://github.com/rastikerdar/sahel-font) (by Saber Rastikerdar)
- [Arad](https://github.com/MDarvishi5124/Arad) (by Mostafa Darvishi)
- [Mikhak](https://github.com/aminabedi68/mikhak) (by Amin Abedi)

All fonts are loaded locally from the extension package, never fetched over the network. When a user selects a custom local font file, it is processed entirely inside the browser's local memory and stays on the device.

## Verifying it yourself

Because the code is open source, you don't have to take our word for it:

- Search the codebase for `fetch`, `XMLHttpRequest`, `navigator.sendBeacon`,
  or `WebSocket`; you will find **none** used to contact any server. The only
  `fetch` call retrieves the locally-bundled font file.
- Review `manifest.json`: `permissions` contains only `["storage", "activeTab", "scripting"]` paired with explicit per-site `optional_host_permissions`.

## Changes to this policy

Any future changes will be documented in this file and in the release notes on
the project's GitHub repository.

## Contact

To report a privacy concern, submit feedback, or ask a question, please use:
- Official Feedback form: https://rust-chin.ir/feedback
- GitHub Repository issues: https://github.com/suffergod/RustChin/issues

## Credits

- **Logo** designed by [MahanCN](https://www.linkedin.com/in/mahancn/)
- **Fonts**:
  - [Vazirmatn](https://github.com/rastikerdar/vazirmatn) by Saber Rastikerdar / Saeed Bahmanabad
  - [Estedad](https://github.com/aminabedi68/Estedad) by Amin Abedi
  - [Sahel](https://github.com/rastikerdar/sahel-font) by Saber Rastikerdar
  - [Arad](https://github.com/MDarvishi5124/Arad) by Mostafa Darvishi
  - [Dastkhat](https://github.com/dastyar-io/dastkhat-font) by Dastyar
  - [Mikhak](https://github.com/aminabedi68/mikhak) by Amin Abedi
