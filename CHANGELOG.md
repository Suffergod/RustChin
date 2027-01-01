# Changelog

## [1.5.5] - 2027-01-01

### Added
- **Dynamic Native Latin Font Preservation (`core/engine.js`)**: Automatically captures each platform's real live computed English font (`data-rc-orig-font`) before stamping `.rc-done`, injects a shared `--rc-fa-font` variable, and sets both `--rc-font` and `font-family` so every descendant inherits the exact active native font (e.g., Perplexity `pplxSerif`/`pplxSans`, Claude `anthropic-serif`/`anthropic-sans`, ChatGPT `-apple-system-body`, X `XEmojiOverrides` + `TwitterChirp` via `fontPrefix`) without brittle hardcoded font names. Fully reversible on `stop()`.
- **Per-Paragraph Direction for Mixed-Language Rich Editors (`core/engine.js`, `sites/linkedin.js`)**: Added opt-in `perParagraphInput` mode using `data-rc-dir` + `data-rc-mixed-input` so bilingual rich-text composers (e.g., LinkedIn's Tiptap ProseMirror) keep English paragraphs LTR and Persian paragraphs RTL independently on the same canvas.
- **Centered Markdown Preservation (`core/engine.js`, `sites/github.js`)**: Added `getExplicitCenterAlign()` + `data-rc-align="center"` so author-centered headings and paragraphs (`<h1 align="center">`, `<p align="center">`, inline `text-align: center`) keep smart BiDi direction without getting slammed to the right edge.

### Fixed
- **Custom Font Fallback Swallowing Native English Fonts (`core/engine.js`)**: Removed the trailing `sans-serif` from `--rc-custom-font` so English/Latin characters always fall through to the platform's genuine native typeface even when a custom uploaded font is active.
- **Signed-Number BiDi Isolation (`core/engine.js`)**: Automatically isolates leading-sign numbers (`+۱۶۵۵`, `-۵۲۰`, `−۱۲.۵٪`, `±۵`, `+1655`) inside settled RTL blocks via `<span class="rc-bidi-num" dir="ltr">` (`unicode-bidi: isolate; white-space: nowrap`) so signs never jump to the right edge of digits—while leaving dates, ranges, binary ops, suffix plus (`۵۰+`), code, and math untouched, and preserving 100% clean copy-paste and full `stop()` revert.
- **Full `font-weight` Slider Coverage & Gemini Inline/Blockquote Fix (`core/engine.js`, `sites/gemini.js`)**: Added missing `.bidi-scope td.rc-done`, `th.rc-done`, `h1..h6.rc-done`, `div.rc-done`, and child `span` weight selectors (lowering bold `strong`/`b`/`th` floor from `600` to `400` so light weights respond visibly), ensured inline children (`strong`, `b`, `em`, `i`, `span`, `a`, `mark`) inside Gemini `.rc-done` always receive the active Persian font, and disabled synthetic faux-italic (`font-style: normal`) on Persian RTL Gemini blockquotes.
- **Perplexity User Prompt Bubble Support (`sites/perplexity.js`)**: Added `[class*='user-bubble']` to `containers` so Persian user prompts on Perplexity `/session/` threads receive the active Persian font, RTL alignment, weight, and size controls.
- **LinkedIn Font-Size Scaling & Bilingual Posts (`sites/linkedin.js`)**: Wired the previously unused `--rc-font-size` and `--rc-font-weight` variables onto Persian post/comment/message/composer text without altering profile headlines, and added explicit LTR alignment for standalone English paragraphs inside bilingual posts.
- **Full Font-Size, Weight & Line-Height Slider Coverage (`sites/github.js`, `sites/gmail.js`, `sites/google.js`, `sites/telegram.js`, `sites/youtube.js`, `sites/x.js`)**: Connected `--rc-font-size` and `--rc-font-weight` to Persian prose across GitHub Markdown, Gmail emails/Compose, Google AI Overview/Mode, Telegram messages, YouTube comments/community posts/descriptions, and X tweets (keeping `deepl.js` and `translate.js` native multi-size translation boxes untouched).
- **Gmail Compose Native Font & `.gmail_default` Override (`sites/gmail.js`)**: Kept Gmail's native English font (`Arial`, `Georgia`, `Verdana`, `Tahoma`, `Times New Roman`, `Garamond`, `Trebuchet MS`, `Comic Sans MS`, `monospace`) inside the Compose editor (`div.Am.Al.editable`) and received messages (`.a3s .gmail_default`) while always applying `--rc-fa-font` to Persian glyphs via pure CSS—without polluting outgoing email HTML.
- **YouTube Community Posts RTL Alignment (`sites/youtube.js`)**: Added `ytd-backstage-post-renderer yt-formatted-string#content-text` to the `display: block; width: 100%` rule so channel community posts align cleanly to the right edge.
- **Claude Dynamic Font Inheritance (`sites/claude.js`)**: Removed stale hardcoded `'Söhne'` and switched UI/prose rules to inherit Claude's live CSS font variables dynamically (`--font-anthropic-sans`, `--_prose-font-body`, `--font-claude-response`).

### Changed
- **Google AI Studio Four-Color Ribbon Icon (`icons/aistudio.svg`)**: Updated the icon to Google AI Studio's new 4-color S-ribbon mark as a crisp `2.3 KB` pure vector SVG matching both light and dark surfaces.

## [1.5.4] - 2026-12-30

### Changed
- **Compact `3×2` Horizontal Font Picker Popover (`popup/popup.html`, `popup/popup.css`, `popup/popup.js`)**: Replaced the tall vertical font dropdown with a balanced `3×2` horizontal grid matching the 3-column popup layout, zero redundant checkmarks on highlighted active tiles, and a jitter-free open transition (`translateY(-4px)` with exact integer icon centering and no redundant `backdrop-filter` or `scale`).
- **Two-State Custom Font Footer Row**: Dashed upload bar (`آپلود فونت دلخواه ↗` / `Upload custom font ↗`) when no custom font is uploaded; solid selectable card with a live native sliding segmented toggle (`فقط فارسی | کل متن` / `Persian | All text`) and a quick Studio swap button when a custom font is loaded.
- **License Migration to GNU GPL-3.0 (`LICENSE`, `README.md`, `PRIVACY.md`, `TRADEMARK.md`, `options/`)**: Relicensed RustChin source code from MIT to GNU GPL-3.0 (strong copyleft) starting in v1.5.4 while preserving `SIL OFL 1.1` for bundled fonts and exclusive brand protection in `TRADEMARK.md`.

### Fixed
- **Zero Firefox AMO `innerHTML` Warnings (`popup/popup.js`, `options/options.js`)**: Replaced all 4 remaining static `innerHTML` assignments (`updateVersionBadge`, `weightProbeContainer`, and `renderDefaultDemoParagraph`) with safe DOM APIs (`createElement` + `replaceChildren`).
- **Custom Font Scope Preservation (`popup/popup.js`)**: Added `customFontScope` to `defaultState()` and `getStateFromUI()` so toggling site switches or other controls never resets the selected scope (`persian` vs `all`).
- **Star Mascot Mid-Stroll Language Switch & Popup Overflow (`popup/popup.js`, `popup/popup.css`)**: Stopped the roaming star mascot cleanly before flipping `dir` on `FA ↔ EN` switches, added a direction guard inside `tickStarLoop`, and added `overflow-x: clip` on `html, body` so transforms can never stretch the popup horizontally.
- **Live Stepper Digit Localization (`popup/popup.js`)**: Updated font size, line height, and weight stepper numerals immediately when toggling between `فا` and `EN`.

## [1.5.3] - 2026-12-29

### Added
- **15 New Supported Platforms (54 Total via Zero-Disruption Optional Permissions)**:
  - **PocketBot (`pocketbot.gg`)**: Dedicated `sites/pocketbot.js` + `icons/pocketbot.svg` covering assistant markdown, user bubbles, RTL tables, Persian numbered lists, code block & Copy isolation, sidebar history titles, and composer inputs.
  - **Sybil (`sybil.com`)**: Dedicated `sites/sybil.js` + `icons/sybil.svg` preserving native `'Saira'` and `'berkeley'` fonts while fixing markdown, user bubbles, blockquotes, tables, pseudo-grid Persian numbered lists (`۱.`, `۲.`, `۳.`), sidebar hover, and single-line composer height.
  - **Venice AI (`venice.ai`)**: Dedicated `sites/venice.js` + `icons/venice.svg` covering both **Agentic Chat** (`/chat/agent`) and **Classic Chat** (`/chat/classic`), preserving native `'aeonik'` display & monospace fonts, RTL tables/lists/blockquotes, LTR code blocks, clean sidebar titles, and single-line composer height.
  - **Free.ai (`free.ai`)**: Dedicated `sites/freeai.js` + `icons/freeai.svg` covering user bubbles, direct-text AI replies, RTL tables, LTR code blocks & model telemetry badges, sidebar history titles with proper icon spacing, and single-line composer RTL.
  - **Hark (`hark.com`)**: Dedicated `sites/hark.js` + `icons/hark.svg` covering chat bubbles, inline summary cards, and the full **Summary Reader** modal (headings, prose, tables, blockquotes, Persian numbered lists, LTR code) while preserving native `'GT Standard L'` for body English and `'Hark Serif'` for editorial headings.
  - **X / Twitter (`x.com`, `twitter.com`)**: Minimal, future-proof `sites/x.js` + `icons/x.svg` applying Persian variable fonts via `unicode-range` (preserving native `XEmojiOverrides` & `TwitterChirp`), fixing mixed English-leading Persian tweets, profiles/bios, X Article cards, and live post/DM composers without touching X's layout, navigation, or English tweets.
  - **Proton Lumo (`lumo.proton.me`)**: Dedicated `sites/lumo.js` + `icons/lumo.svg` covering assistant markdown, user prompt bubbles, right-anchored blockquotes, RTL tables, Persian numbered lists, PrismJS/`JetBrains Mono` LTR code isolation, sidebar & header chat titles, and live chat composer.
  - **ChatPDF (`chatpdf.com`)**: Dedicated `sites/chatpdf.js` + `icons/chatpdf.svg` covering Persian chat answers, numbered lists, blockquotes, citation chips, and live composer while keeping the left PDF viewer and toolbar untouched.
  - **LinkedIn (`linkedin.com`)**: Dedicated `sites/linkedin.js` + `icons/linkedin.svg` covering feed posts, activity pages, comments, profile sidebar bios, messaging, and composers with full `Estedad` coverage and untouched English navigation/posts.
  - **DeepL (`deepl.com`)**: Dedicated `sites/deepl.js` + `icons/deepl.svg` covering source/target translation boxes, alternatives, dictionary/glossary snippets, and dropdowns while preserving LTR for English source text.
  - **Cerebras (`chat.cerebras.ai`)**: Dedicated `sites/cerebras.js` + `icons/cerebras.svg` covering user bubbles, assistant markdown, RTL tables/lists, LTR code/telemetry badges, and composer inputs.
  - **GitHub (`github.com`, `gist.github.com`)**: Dedicated `sites/github.js` + `icons/github.svg` covering Persian READMEs, issues, PRs, discussions, search results, profile bios, and tables while strictly protecting fenced code blocks, diffs, and ASCII monospace chips.
  - **Google Search & AI Mode (`www.google.com`, `google.com`)**: Dedicated `sites/google.js` + `icons/google.svg` covering AI Mode answers, RTL tables, citation cards, search result titles/snippets, autocomplete dropdowns, and search input RTL without the right-edge fade mask clipping.
  - **Gmail (`mail.google.com`)**: Dedicated `sites/gmail.js` + `icons/gmail.svg` covering inbox rows, subjects, email bodies, quoted replies, search, and Compose header/subject/body while keeping English signatures and HTML newsletter layout tables untouched.
  - **YouTube (`youtube.com`, `www.youtube.com`, `m.youtube.com`)**: Dedicated `sites/youtube.js` + `icons/youtube.svg` covering watch titles, descriptions, comments, search results, playlist/sidebar titles, and live chat messages with synced alt-host toggling (`m.youtube.com`).

### Fixed
- **Scoped List Alignment & Pseudo-Grid Persian List Markers (`core/engine.js`)**: Scoped `parentList = el.closest("ol, ul")` strictly inside `scopeRoot` so outer thread wrapper lists (such as Sybil's `<ol>`) never override message alignment; added `startsWithRTL()` for Persian-leading wrappers inside RTL lists and reversible `gridListMarkerSelector` -> `.rc-persian-num` (`data-rc-num`).
- **Gemini Widget CSP Error Elimination (`sites/gemini-widgets.js`)**: Removed the inline `<script>` injection in `triggerChartRedraw()` that triggered CSP violation errors inside `*.scf.usercontent.goog` iframes, replacing it with a clean `resize` event dispatch (0 extension errors verified in Chrome).
- **Microsoft Copilot RTL Tables & Composer (`sites/copilot.js`)**: Fixed inverted logical corner radii and broken cell borders on RTL tables in Copilot plus Lexical composer RTL sync.
- **Full Audit & Upgrade Across Flagship & Optional Sites (`sites/*.js`)**:
  - Upgraded 21 existing optional platform configs (`base44`, `bolt`, `character`, `consensus`, `emergent`, `felo`, `genspark`, `lovable`, `manus`, `merlin`, `meta`, `monica`, `openrouter`, `pi`, `scite`, `v0`, etc.) with consistent RTL tables, Persian numbered lists, inline code isolation, and clean composer sizing.
  - Restored native `'Inter'` Latin fallback inside `sites/aistudio.js` and fixed Kimi (`kimi.ai` + `kimi.com`) domain matching.
  - Preserved DeepSeek's native chat column width, right-aligned user bubble, top header title, right-side hover menu spacing, and LTR code block banners (`sites/deepseek.js`).
  - Added RTL top header chat titles on ChatGPT & Claude and isolated full Claude code-block cards (`sites/chatgpt.js`, `sites/claude.js`).
  - Hardened mixed inline `<code>` detection so function-call chips stay LTR monospace while Persian inline chips stay RTL-isolated (`core/engine.js` + flagship sites).
  - Fixed adaptive Light/Dark icon contrast and monochrome toggle polarity for `Venice AI`, `Hark`, `X`, `DeepL`, and `GitHub` in both Popup and Options Studio (`popup/popup.css`, `options/options.css`).
  - **Non-`<pre>` Fenced Code Block Isolation (`core/engine.js`, `sites/lumo.js`)**: Guarded `fixInlineCodes()` and `scanNodes()` with `isBlockCode()` (`.prismjs`, `.hljs`, `.shiki`, `language-*`, multiline code) and excluded Lumo code wrappers with normal inner token bidi so fenced Python/JS blocks containing Persian strings never reverse or receive `.rc-inline-code-rtl`.
  - **Google Search, Gmail, LinkedIn, X & YouTube Polish**: Removed Google Search RTL input right-edge fade mask (`sites/google.js`), fixed Gmail Compose header `.aYF` font/line-height/RTL alignment (`sites/gmail.js`), enabled LinkedIn profile activity sidebar bio RTL (`sites/linkedin.js`), ensured full profile/bio font coverage on X (`sites/x.js`), synced `m.youtube.com` with YouTube toggles (`popup/popup.js`, `options/options.js`), and updated `options.html` fallback count (`15/54`) and balanced web + AI subtitles.
- **Faceless Pixar Golden Star Mascot (`popup/*`, `options/*`)**: Pure inline SVG + JS physics animation (0 GIFs, 0 idle CPU) for the rated supporter star featuring an anticipation backflip, celebratory double-hop, LTR/RTL-safe popup footer stroll (auto-starts calmly after `1.5s`, max `2` per session, celebrates immediately on rating click) with instant hover-brake + golden glow for effortless clicking, and full `prefers-reduced-motion` support.

---

## [1.5.2] - 2026-12-23

### Added
- **Telegram Web Support (`web.telegram.org` — Web K & Web A)**: Added dedicated `sites/telegram.js` and full-color official `icons/telegram.svg` (38th supported platform via optional permissions) covering Persian messages, blockquotes, markdown tables, pinned messages, reply previews, sidebar chat titles, and live composers while strictly protecting `.tgico` icon fonts, timestamps/views, reactions, custom emojis, and code blocks.
- **Miniapps.ai Support (`miniapps.ai`)**: Added dedicated `sites/miniapps.js` and official `icons/miniapps.svg` (39th supported platform via optional permissions) covering Mia multi-model chat, user bubbles, Web Search citations, right-anchored RTL tables, inline Persian code chips, Shiki code block isolation, sidebar conversation titles, Discover Persian cards, and Create forms.
- **Gemini Interactive Visual & Chart Widgets (`sites/gemini-widgets.js`)**: Added optional-permission support (`https://*.scf.usercontent.goog/*`, tied to Gemini's toggle) that injects bundled and custom uploaded Persian fonts via background `GET_FONT_BASE64` `FontFace` (bypassing strict widget CSPs) and automatically redraws Chart.js `<canvas>` axes and tooltips in the active Persian font.

### Performance & Size Optimization
- **Long-Chat Anti-Lag Booster (17x–48x Faster Typing on Long Gemini Threads)**: Added `content-visibility: auto; contain-intrinsic-size: auto 600px;` virtualization for off-screen conversation turns on Gemini (`.conversation-container`), ChatGPT (`article[data-testid^="conversation-turn-"]`), and Claude (`[data-test-render-count]`), plus `contain: layout style` on prompt composers. Measured on a live 36,600-node / 40-turn Gemini chat: per-keystroke sync latency dropped from **1,046 ms → 62.5 ms** and frame time dropped from **45+ s → ~1.1 s**.
- **Lossless 40% Font Bundle Size Reduction (−219 KB)**: Subsetted all 6 bundled Persian variable fonts (`Estedad`, `Vazirmatn`, `Dastkhat`, `Mikhak`, `Arad`, `Sahel`) + `SpaceGrotesk` using `fontTools.subset` (`546.7 KB → 327.4 KB`), preserving 100% of Persian, Arabic, Kurdish, Urdu, and Pashto glyphs and all variable axes (`wght`, `DSTY`, `KSHD`) with zero quality loss.
- **Engine Hot-Path & Memory Optimizations (`core/engine.js`)**:
  - Replaced eager 6-font decoding on every tab with lazy loading of only the active selected font (~83% lower per-tab font RAM/CPU).
  - Fast-skipped `MutationObserver` callbacks inside `contenteditable` editors, deferred 2s safety scans to `requestIdleCallback` when not actively typing, and capped direction sampling for long prompts to 400 chars.
  - Replaced heavy 14-clause `:not(*)` CSS selectors in `sites/gemini.js` and `sites/aistudio.js` with fast inherited rules + explicit icon/code protection, reducing periodic selector scan cost by ~10x.

### Fixed
- **Gemini Luminous Updates (`sites/gemini.js`)**: Fixed summary `<callout>` blocks above responses, uploaded file attachment labels (`user-query-file-preview .filename-label`), generated downloadable file chips (`generated-file .file-name-lr`), and KaTeX Persian `\text{...}` segments.
- **Persian Inline Code Chips & Line-Height (`core/engine.js`, all flagship sites)**: Inline `<code>` and AI Studio `<span class="inline-code">` chips containing Persian text or digits (e.g., `۲ میلیارد و ۷۰۰ میلیون تومان`) now stay RTL-isolated in the active Persian font with `line-height: 1.75` so multi-line chips never reverse or collide vertically, while ASCII/code chips stay LTR monospace.
- **Google AI Studio Full 9-Tab Coverage (`sites/aistudio.js`, `core/engine.js`)**: Audited and fixed every AI Studio surface — Playground, History (`ms-library-table a.name-link`), Build / New app (`contenteditable="plaintext-only"`, `.compact-markdown`, `ms-flipping-card`, `.page-header h1.page-title`), Audio/Live (`ms-bidi-chat`), My apps, and Gallery — while protecting the Monaco code editor (`textarea.monaco-mouse-cursor-text`).
- **Uniform Table Cell Alignment & Streamed Lists/Tables (`core/engine.js`)**: Aligned all `th`/`td` cells uniformly with their parent table's direction (`right` in RTL tables) while preserving each cell's smart `dir` (so English model names stay LTR without breaking column alignment), and fixed `scanNodes` so streamed `<ol>`, `<ul>`, and `<table>` elements always receive Persian numbering and RTL direction immediately.

---

## [1.5.1] - 2026-12-16

### Added
- **Google Translate Support (`translate.google.com`)**: Added dedicated `sites/translate.js` and official `icons/translate.svg` (37th supported platform) for clean RTL direction and Persian typography across both source and translation boxes while keeping English text LTR.
- **Custom Font Scope Toggle (`Persian-only` vs `All text`)**: Added granular scoping in `core/engine.js`, `popup/popup.js`, and `options/options.js` so uploaded local fonts (`.woff2`, `.woff`, `.ttf`, `.otf`) style Persian/Arabic text by default without altering English characters, with an optional bilingual toggle.
- **Dynamic Light/Dark Icons & Studio Parity**: Extended automatic light/dark icon polarity and popup/studio visual sync across all newly added platforms.

### Fixed
- **ChatGPT DOM Update (`sites/chatgpt.js`)**: Updated selectors for ChatGPT's latest `[data-user-message-bubble]`, `[data-markdown-text-tone='user-message']`, `.rich-text-user-turn`, `[data-markdown-text-style='assistant-message']`, `[data-response-body]`, and `[data-talvt-turn-state]` blocks.
- **Persian Naming Sync**: Standardized Persian platform naming to **`کلاد`** across extension UI, store locales, website, and blog guides.

---

## [1.5.0] - 2026-12-12

### Added
- **21 New Supported AI Platforms (36 Total via Zero-Disruption Optional Permissions)**: Added dedicated, live-tested `sites/*.js` scripts and official brand logos for **Infinall** (`app.infinall.ai`), **Mistral** (`chat.mistral.ai`), **OpenRouter** (`openrouter.ai`), **Manus** (`manus.im`), **Meta AI** (`meta.ai`), **Arena** (`arena.ai`), **Lovable** (`lovable.dev`), **Google Flow** (`flow.google.com`), **Scite** (`scite.ai`), **Monica** (`monica.im`), **Consensus** (`consensus.app`), **Bolt.new** (`bolt.new`), **v0** (`v0.app`), **Base44** (`app.base44.com`), **Emergent** (`app.emergent.sh`), **Genspark** (`genspark.ai`), **Felo** (`felo.ai`), **Merlin** (`getmerlin.in`), **Pi** (`pi.ai`), **Sider** (`sider.ai`), and **Character.AI** (`character.ai`). Using `scripting` + `optional_host_permissions` with one-step `chrome.permissions.onAdded` auto-enable & injection ensures existing users are never disabled on update.
- **6th Bundled Variable Font — Dastkhat (`fonts/Dastkhat-Variable.woff2`) + Estedad Default**: Added **Dastkhat** (`دستخط`) by Dastyar alongside **Estedad** (now default), **Vazirmatn**, **Sahel**, **Arad**, and **Mikhak**.
- **Direct Local Font File Upload & Full Weight Control (`100–900`)**: Added direct `.woff2` / `.woff` / `.ttf` / `.otf` file upload in both the popup and Options Studio (`chrome.storage.local` `ArrayBuffer` + `FontFace`), full `100–900` weight slider support, localized Persian/English numerals and tooltips, and RTL slider polish in Options Studio.
- **Bespoke RustChin UI Iconography & Smooth Popup Micro-Interactions**: Replaced popup icons with custom RustChin thin-stroke vector icons, smooth sliding `.seg-thumb` segmented controls, jitter-free `<g>` theme rotation, and organic bug-leg hover animation.
- **Store Locales (`_locales/{en,fa,ar}`)**: Updated Chrome Web Store & Firefox AMO localization with Persian/Iranian-first titles (`<= 45` chars, no "Arabic" in titles), zero keyword stuffing, and `<= 132`-character summaries.

### Fixed
- **Code Block & Icon-Font Isolation (`core/engine.js`)**: Excluded `pre *`, `code *`, `.hljs *`, `i`, `[class*="devicon"]`, `[class*="codicon"]`, `[class*="material-"]`, and `[role="img"]` from `--rc-font` override and preserved each platform's native code font and language icons (e.g. `devicon-python-plain` in Mistral).
- **RTL Tables, Modal Rename Inputs, Lists & Sidebar/Header Titles**: Aligned `fit-content` RTL tables (`Manus`, `Sider`, `Monica`) right, added rename/project modal input RTL support (`Lovable`, `Pi`, `Base44`), fixed `Consensus` right-aligned disc bullets (`ul.markdown-ul`), and captured sidebars/headers/follow-ups across `Mistral`, `OpenRouter`, `Meta AI`, `Genspark`, `Merlin`, `Arena`, `Felo`, and `Emergent`.

---

## [1.4.2] - 2026-12-09 (Merged into 1.5.0 Release)

### Added
- **Custom Local Font File Upload (`core/engine.js`, `options/options.html`, `options/options.js`, `popup/popup.js`)**: Users can now upload their own `.woff2`, `.woff`, `.ttf`, or `.otf` font files (up to 3 MB) directly in the Typography Studio, stored locally in `chrome.storage.local` and registered via `FontFace` `ArrayBuffer` (with `weight: "100 900"` variable-axis support) to bypass strict page CSPs across all supported AI platforms with zero network requests.
- **Smart Font-Weight Detection (`options/options.js`)**: Dynamically probes whether a selected local system font or uploaded font file supports multiple font weights (using `font-synthesis: none` width measurement) and automatically shows or hides the Font Weight slider in Typography Studio accordingly.
- **Infinall AI Support (`app.infinall.ai`)**: Added `sites/infinall.js`, `icons/infinall.svg`, manifest host/resource entries, popup/options switches with violet-magenta gradient, and live RTL verification covering `.prose-chat`, `.user-bubble`, full-width RTL tables, code/math isolation, sidebar titles, and prompt inputs.

### Changed
- **Extension Store & Repo SEO/GEO (`_locales/*/messages.json`, `README.md`, `docs/CWS-LISTING.md`)**: Highlighted custom local font upload and balanced multi-platform AI chatbot coverage across English, Persian, and Arabic Chrome Web Store metadata and GitHub README.

### Website SEO & GEO Update (Ready to Deploy Now — Synced to Live v1.4.1)
- [x] `index.html` & `en/index.html`: Added `Organization` + `sameAs` entity linking, `featureList`, visible `FAQPage` parity (including custom OS font Q&A), `max-snippet:-1` `robots` meta, `og:locale:alternate`, and `/llms.txt` discovery `<link>`.
- [x] `api/_seed.mjs`, `api/blog.js`, `api/llms.js`, `sitemap.xml`: Added `best-rtl-ai-extensions` comparison guides (`fa`, `en`, `ar`), English `chatgpt-font` guide, `IRANSans`/Stylus copyright clarification, `TechArticle` `about` entities, `x-default` `hreflang`, and `max-snippet:-1`.
- [x] `robots.txt` & `vercel.json`: Explicit allow rules for `GPTBot`, `OAI-SearchBot`, `Google-Extended`, `ClaudeBot`, `PerplexityBot`, plus `Disallow: /goodbye` and `X-Robots-Tag: noindex, nofollow`.
- [ ] **Deploy Website** to Vercel, run `node scripts/sync-blog-posts.mjs`, and submit `https://rust-chin.ir/sitemap.xml` to Google Search Console + Bing Webmaster Tools.

### Extension v1.4.2 Release Checklist (When Shipping v1.4.2 to Stores)
- [ ] Package extension builds via `scripts/package.ps1` and upload to Chrome Web Store & Firefox Add-ons.
- [ ] Paste updated `docs/CWS-LISTING.md` copy into Chrome Web Store Developer Dashboard & update GitHub repo About **Topics** (`chatgpt`, `gemini`, `claude`, `rtl`, `persian-font`, `custom-font`, `chrome-extension`).
- [ ] Update `softwareVersion` to `"1.4.2"` in `RustChin Website/index.html` and `RustChin Website/en/index.html`.
- [ ] Add custom local font file upload (`.woff2`, `.ttf`, `.otf`) and dynamic font-weight detection to `index.html`, `en/index.html`, `api/llms.js`, and `api/_seed.mjs` (`chatgpt-font` and `gemini-rtl` guides).
- [ ] Sync newly added platforms (once batched to 18 in multiples of 3 per workspace rules) across `index.html`, `en/index.html`, `/feedback`, `api/llms.js`, and blog guides.

## [1.4.1] - 2026-12-07

### Added
- **Inline 5-Star Rating Pill in Popup Footer**: Added a compact frosted-glass rating capsule (`امتیاز ۵ ستاره` / `Rate us`) integrated into the popup footer with horizontal star expansion (`1..5`), direct Chrome Web Store `/reviews` link, and one-click dismiss (`rcRated` / `rcRateMuted` persistence).
- **Firefox AMO (MV3) Build Target (`scripts/package.ps1`)**: Generates `RustChin-v1.4.1-firefox.zip` alongside the Chrome Web Store package with `background.scripts` and `browser_specific_settings.gecko` (`strict_min_version: 140.0`, `data_collection_permissions.required: ["none"]`).
- **Store Discovery Locale (`_locales/ar/messages.json`)**: Added Arabic Web Store metadata for search indexing while keeping the extension popup UI clean (`Auto | EN | فا`).

### Changed
- **Gemini Notebook Branding**: Updated `NotebookLM` display labels across popup, options dashboard, and CWS listing docs to **Gemini Notebook** (`جمنای نوت‌بوک`) with crisp spacing at `524px` popup width so no title truncates.
- **Permission Parity Guard**: Kept `manifest.json` `permissions` and content script `matches` identical to `v1.4.0` so existing Chrome users receive seamless silent updates.

### Fixed
- **ChatGPT Typing & Composition Responsiveness (`core/engine.js`, `sites/chatgpt.js`)**: Guarded redundant inline style writes via `dataset.rcAppliedDir`, removed redundant `keyup` & universal `.rc-input *` selectors in ChatGPT ProseMirror, skipped `characterData` mutations inside active editors, and cleared `dataset.rcAppliedDir` cleanly in `stop()`.
- **Popup File-Preview Safety (`popup/popup.js`)**: Guarded `chrome.tabs.query` when opening `popup.html` outside extension context.

## [1.4.0] - 2026-12-03

### Added
- **7 New Supported AI Platforms (15 Total)**: Added dedicated, live-tested configs and official brand SVG icons for **Qwen** (`chat.qwen.ai`), **Grok** (`grok.com`), **Google AI Studio** (`aistudio.google.com`), **Z.ai** (`chat.z.ai`), **Duck.ai** (`duck.ai`), **T3 Chat** (`t3.chat`), and **Kimi** (`kimi.com` / `kimi.ai`).
- **Compact 3-Column Popup, Space Grotesk Typography & Soft Ivory + Indigo Palette**: Redesigned the popup into a compact `488px` `5x3` grid where clicking a chatbot name opens the site directly, paired with refined lighter weights, **Space Grotesk** Latin UI typography, distinct per-platform brand switch colors/gradients, and the Soft Ivory, Royal Indigo, and Steel Blue palette (`#f8f5f5`, `#314275`, `#4b79b2`).
- **One-Click "Request Site" Button in Popup & Settings**: Added a subtle pill button in the Supported Sites header that opens `rust-chin.ir/feedback?category=platform` (and passes only the active tab's hostname via `activeTab` when on an unsupported site) so users can suggest new AI tools effortlessly without needing a GitHub account or risking layout breakage from blind auto-injection.
- **Actionable Feedback & Uninstall Diagnostics Context**: Added version, active platform, direction mode, and active font query parameters (`v`, `site`, `mode`, `font`) to feedback and uninstall URLs so bug reports arrive with reproduction context instead of empty "did not work" notes.
- **Developer Guides & Clean Packaging Script**: Added `docs/ARCHITECTURE.md`, `docs/ADDING-A-SITE.md`, `docs/CWS-LISTING.md`, and `scripts/package.ps1` to keep repository organization clear and prevent zipping dev/scratch files.
- **Chrome Web Store SEO Optimization**: Updated `_locales/en/messages.json` and `_locales/fa/messages.json` to include Persian keywords (`راست چین` and `راست‌چین`) alongside top AI platform names within Chrome's 132-character limit.

### Fixed
- **Clean `stop()` / `applyState()` Container Cache Reset**: Fixed a bug in `core/engine.js` where `processedContainers` was not re-instantiated in `stop()` or `applyState()`, which could leave already-visited message wrappers skipped when toggling RustChin OFF and back ON in the same tab.
- **`Alt+Shift+X` Persistence Across Continued Typing**: Added `dataset.rcManualDir`, modifier `keyup` skip, and 120ms debounce in `core/engine.js` so manually toggled input direction holds steady while continuing to type.
- **Copilot Modern Domain (`copilot.com`) & Selector Tightening**: Added `https://copilot.com/*` and `https://*.copilot.com/*` to match Microsoft's redirect target and removed overly broad `main` / `[class*='content' i]` containers.
- **NotebookLM Ordered List Counter Fix & Perplexity Scope Tightening**: Enforced Persian counter isolation on `ol.bidi-scope-list[dir="rtl"] li.ordered-list-item::before`, removed broad `main` container from Perplexity, and styled Perplexity session history titles.

## [1.3.3] - 2026-10-25

### Performance & Optimization
- **Gemini Container Query Elimination**: Replaced generic wildcard container selectors (`[class*='response']`, `[class*='query']`) with exact semantic elements (`message-content, user-query, .model-response-text, side-panel .markdown`). Reduced matching container elements from over 1,005 to 15, reducing DOM traversal overhead by 98.5% and eliminating lag during streaming responses.
- **Container-Level Memoization**: Added structural and content-length memoization to `processContainer` in `core/engine.js`. Stable, completed messages bypass recurring DOM queries, list traversals, and text parsing on idle intervals and unrelated page mutations.
- **Synchronous Layout Reflow Elimination**: Replaced `innerText` with `textContent` on contenteditable elements in `handleDynamicInput`. Eliminates forced synchronous style recalculations and layout thrashing (~18ms per keystroke) while typing in rich-text input areas such as Google Gemini's Quill editor.
- **Incremental Mutation Leaf Bypass**: Configured `scanNodes` to skip querying descendant container trees when incoming mutation nodes are already leaf text elements (`p`, `li`, `span`), cutting frame times during fast token streaming.

## [1.3.2] - 2026-10-15

### Fixed
- **Gemini Ordered List Numbering Anchor**: Fixed horizontal list marker detachment where direction on li::before caused Gemini native inset-inline-start to compute to the left, leaving list numbers stranded on the far left edge away from right-aligned Persian text. Scoped RTL direction and explicit right positioning to RTL list items while preserving LTR digit isolation for English lists.
- **Gemini Canvas Interactive Card Header and Toolbar**: Protected .inline-preview-container, immersive-entry-chip, inline-preview, and gem-processing-card from flexbox row inversion. Action buttons (Close, Expand, Share, Export) and view toggle tabs (Code / Preview) remain properly spaced without clipping or overlapping.
- **Gemini Canvas Document Editor (ProseMirror)**: Added unicode-bidi plaintext and font styling to .immersive-editor .ProseMirror blocks, resolving bidirectional paragraph alignment and preventing inverted trailing punctuation (such as colons jumping to the beginning of lines) without mutating the active contentEditable DOM tree.
- **DeepSeek & Claude Unicode-Range Font Harmonization**: Extended font-family declarations to all processed content in DeepSeek and Claude, enabling Persian words embedded in English technical sentences to render in the active variable font without distorting English typography.
- **Gemini Notebook (NotebookLM) List Item Alignment and Citation Flow**: Fixed an issue where child citation spans or numbers inside list items could corrupt parent list direction to LTR, causing the first list item's text to align to the left and leaving bullets and citation brackets stranded across lines. Enforced self-determined RTL alignment on Persian list items and stabilized list container direction detection.

## [1.3.1] - 2026-10-09

### Added
- **Direction Mode Segmented Toggle (Smart vs Always)**: Added a segmented control directly in the popup preferences row (`Smart | Always` in English, `هوشمند | همیشه` in Persian). Smart mode uses balanced ratio and token stripping for natural mixed prose, while Always mode forces RTL on any paragraph containing Persian characters, ideal for developer prompts with heavy English technical jargon. Live re-evaluation resets memoization caches and updates open chat tabs instantly.

### Enhanced & Fixed
- **Gemini Blockquote Centering & Dotted Indicator Restored**: Eliminated destructive `margin-inline-start: 0` that pushed quotes 528px across the screen. Preserved Gemini's native dotted line indicator (`blockquote::before` with `inset-inline-start: 0.1875rem`) and 32.5px inline padding, while applying direction and text alignment strictly per content.
- **Uploaded File Preview & Carousel Protection**: Excluded `user-query-file-preview`, `user-query-file-carousel`, and file upload previews from direction mutations, keeping uploaded file cards locked in place above prompt bubbles.
- **Persian Font Ubiquity via Unicode-Range**: Removed the `[dir="rtl"]` gating on font-family rules. Embedded Persian words in predominantly English sentences now render in the active Persian variable font without disturbing English typography.
- **List Item Alignment & Counter Isolation**: Ensured list item text stays anchored to list markers (`ol` and `ul`), preventing Persian items in English lists from flying to the opposite side of the screen. Added counter direction isolation for Gemini list numbers to prevent `.2` digit inversion.

## [1.3.0] - 2026-09-25

### Added
- **3 New Supported AI Platforms**: Added dedicated site integrations for Microsoft Copilot (`copilot.microsoft.com`), Perplexity AI (`perplexity.ai`), and Poe (`poe.com`) with authentic brand SVG icons, custom message container selectors, input listeners, and site-specific CSS scopes. Total supported platforms scaled from 5 to 8.
- **Custom Local System Font Support**: Enabled user-defined typography without bundling extra font assets. Users can specify any font installed on their operating system (e.g. Shabnam, Samim, IRANSans, B Nazanin) with clean fallback to Vazirmatn. Configurable via both the popup dropdown and the Settings & Typography Studio.
- **Zero-Latency Keyboard Shortcut Engine (`Alt+Shift+X`)**: Registered `toggle-input-direction` in manifest commands and added an in-DOM capture-phase keydown handler in the core engine. Users can toggle the active input box between RTL and LTR instantly with 0ms latency.
- **Persian Ordered List Numerals**: Enforced `ol[dir="rtl"] { list-style-type: persian !important; }` across all platforms so enumerated lists render with Persian digits (۱، ۲، ۳).
- **Line Height Stepper in Popup**: Added a compact stepper control (`[−] 1.8 [+]`) directly to the left of the font scale stepper, so line height can be tuned without opening the Settings & Typography Studio. Steps 0.1 per click across the 1.4 to 2.6 range and rounds onto the same 1/20 grid as the dashboard slider, so the two surfaces can never disagree and floating point drift never reaches the display. Both buttons disable at the range ends. Changes relay through the existing `STATE_CHANGED` path and reflow open conversations instantly, matching the font scale stepper exactly.
- **Trademark and Branding Policy (`TRADEMARK.md`)**: Declared the project name "RustChin", its Persian form, the logo, and the extension icon as exclusive property of the author, separate from the MIT license that covers the source code. The document states what is permitted (referring to the extension by name, linking to the official listing, stating compatibility) and what is not (publishing any copy, fork, rebuilt package, or modified version under the RustChin name, logo, or icon). Its Fork section records the exact position under MIT: the code is free to reuse, the identity is not, so every fork must be renamed and re-iconed. This is the basis for a Chrome Web Store impersonation complaint against a rebranded copy.
- **Project Homepage (`homepage_url`)**: Declared `https://rust-chin.ir/` in the manifest, so Chrome's extension details page and the Web Store listing both link to a real site instead of offering nowhere to go. Until this release the extension had no homepage at all.
- **First-Install Setup Guide**: `chrome.runtime.onInstalled` now opens `https://rust-chin.ir/welcome` on an install. The icon lands in Chrome's extensions menu rather than on the toolbar, so a new user has no visible sign the extension is present and no reason to think it is doing anything; a three-step Persian guide with the toolbar labels in both Persian and English is what turns an install into a working install. The tab opens on `details.reason === "install"` only, because `onInstalled` also fires on every update and on Chrome's own updates, and re-opening a tab under someone who has used the extension for months is an ambush, not onboarding.
- **Uninstall Survey Hook (`setUninstallURL`)**: Chrome's own "RustChin has been removed" page now offers `https://rust-chin.ir/goodbye`, a short bilingual survey. It is the only moment an ex-user will ever say why they left, and it was previously being thrown away.
- **Feedback Page as the Support Channel**: The popup's report button and the Settings Studio's support link now point at `https://rust-chin.ir/feedback` instead of the raw GitHub issue list. The page asks which platform, which layout, and what the text looked like, copies the write-up to the clipboard, and only then opens a prefilled issue. It also serves the visitor who wants to write in Persian but will not create a GitHub account to do it.
- **Setup Guide Link in Settings Studio**: A second support link beside Send Feedback, for anyone who dismissed the install tab and later wants the pinning steps back.
- **Updated Store Promo Assets and Graphic Suite**: Replaced all store presentation assets in `promo_assets/` with the new claymorphic visual identity. Features high-fidelity 1280x800 slides for hero onboarding, Persian typography customization, DeepSeek code and table layout, and Claude reading ergonomics, paired with standardized 440x280 and 1400x560 promo tiles.
- **Store Summary and Feature Rebalance**: Rebalanced extension summaries (`appDesc`) across English and Persian to emphasize standard table layouts, ordered list numbering, and 5 Persian variable fonts alongside AI chat support, adhering strictly to Chrome's 132-character ceiling.

### Enhanced & Fixed
- **First-Strong & Token-Stripped Bidirectional Algorithm**: Upgraded `getDirection(text)` in `core/engine.js` to strip URLs (`https?://\S+`) and inline code backticks (`` `...` ``) before computing character frequencies, combined with first-strong character detection. Technical Persian sentences containing English method names or URLs never mistakenly snap to LTR.
- **Smart Input Synchronizer & Rich-Textarea Web Component Binding**: Fixed Google Gemini input styling where Quill editors assign `dir="rtl"` without enforcing text alignment. In v1.3.0, `handleDynamicInput` unconditionally enforces `text-align: right !important`, `direction: rtl !important`, and `--rc-font`, while bidirectionally synchronizing both the inner `.ql-editor` and the outer `<rich-textarea>` custom element.
- **Inline Code & LaTeX Shielding**: Enforced `direction: ltr !important; unicode-bidi: isolate !important; display: inline-block;` on `.bidi-scope code:not(pre code)`. Eliminates punctuation inversions, parenthesis flips, and dot mangling in inline code (e.g. `user.getName()`) embedded within Persian sentences.
- **Stable Popup Height When the Master Switch Is Off**: Turning the master switch off used to replace the 8 site rows with a single hint line, collapsing the popup by 141px. Chrome sizes the popup window once when it opens, so the freed space stayed behind as an empty band below the panel. The grid now stays rendered in both states and is blurred and desaturated in place (`filter: blur(4px) grayscale(1); opacity: .5`) behind a feathered scrim that carries the hint text. `inert` is set on the grid so pointer, focus, and screen reader access all close together. The popup measures 485px in both states and nothing shifts.
- **Backdrop Filter Nesting Trap in the Popup**: The locked-state veil first used `backdrop-filter` on its overlay, which rendered at a small fraction of the requested radius because `.panel` carries its own `backdrop-filter` and therefore becomes a backdrop root. Requesting `blur(24px)` there looked closer to `blur(2px)`, so the site rows stayed readable under a gray haze and the veil read as a smudge rather than frosted glass. The veil now blurs the grid element directly, since an element `filter` is not subject to backdrop roots. Worth remembering before adding any further `backdrop-filter` inside `.panel`, as `getComputedStyle` reports the requested radius and gives no hint that the rendered one differs.
- **Per-Site Preferences Survive the Master Switch**: Because the site checkboxes are no longer torn out of the DOM when the master switch is off, `getStateFromUI()` reads their real values instead of returning an empty map. Toggling the master switch off and back on no longer resets every individual site to enabled.
- **Official Distribution Notice in `README.md`**: Added an `[!IMPORTANT]` callout to the install section stating that the official extension is published only from the Chrome Web Store listing, and that any other build carrying the RustChin name or logo is unofficial and unsupported.
- **License Section Cross-Link in `README.md`**: The license section now links to `TRADEMARK.md` and states that the name, logo, and icon carry their own terms. The source license is unchanged and remains MIT.
- **Expanded Options Studio Grid**: Scaled the supported platforms grid to 8 services with live toggles, authentic brand colors, and status indicators.
- **Page Staying Restyled After Disabling RustChin From `chrome://extensions`**: Chrome tears down an extension's runtime but keeps every DOM mutation its content scripts already made, and it cannot run cleanup for a script it has just detached, so the injected styles, marker classes and typography custom properties survived until a reload. Switching the extension off from the popup had always reverted correctly; only the extensions page was affected. The engine now checks `chrome.runtime.id` on each two second recovery tick and on every mutation and input event. It reads back `undefined` once the extension is gone, without throwing, so the engine reverts the page itself. No additional permission is involved, which matters because `PRIVACY.md` and the store listing both promise the extension asks for nothing beyond `storage` and `activeTab`.
- **Toolbar Icon Reverting to the Square After a Browser Restart**: `chrome.action.setIcon` writes session state, not stored state. Chrome discards it on exit and falls back to `action.default_icon`, which is the square, so a restart silently flipped a running extension's toolbar icon and left it flipped until the user happened to change a setting. `syncActionIcon` existed for exactly this and was never called. It is now wired to `chrome.runtime.onStartup` and also invoked on every service worker wake.
- **Settings Studio Reading Its Version From Static Markup**: The version pill in `options/options.html` was hardcoded and nothing ever rewrote it, so it was correct only because the manifest version and the hardcoded string happened to agree. It now reads `chrome.runtime.getManifest().version`, with the markup value kept as a fallback for a plain `file://` preview. The popup already read the manifest; the two surfaces now agree, and the next release cannot ship a dashboard that contradicts its own manifest.
- **Report Button Labelled as a GitHub Link**: The popup tooltip and the Persian and English strings still described the button as a GitHub issue link after it was repointed at the site, which would have been the first thing a user saw on hover. Both locales updated, and the button's static `title` and `aria-label` no longer contradict the runtime strings.

## [1.2.1] - 2026-09-18

### Fixed & Enhanced
- **Live Typography Metrics on Websites**: Connected font scale and line height directly to content scripts across all supported platforms (ChatGPT, Claude, Gemini, DeepSeek, Google Notebook). Dynamic CSS custom properties (`--rc-font-size`, `--rc-line-height`) now immediately scale RTL paragraphs, lists, blockquotes, user messages, inputs, and proportional headings without reload.
- **Quick Font Scale Stepper in Popup**: Added compact stepper controls (`[−] 15px [+]`) directly beside the font picker in the popup for instant 1-click resizing without leaving the chat.
- **State Preservation Across Contexts**: Fixed state synchronization between popup, options studio, and content scripts so typography metrics are never reset or overwritten when toggling sites or switching fonts.
- **Bidirectional Live Synchronization**: Sliders in the options studio and steppers in the popup now stay in sync across storage updates and active tabs.

## [1.2.0] - 2026-09-13

### Added
- **5 Bundled Variable Fonts**: Added `Estedad-Variable.woff2`, `Sahel-Variable.woff2`, `Arad-Variable.woff2`, and `Mikhak-Variable.woff2` alongside `Vazirmatn-Variable.woff2` (all 100-900 variable weight, under 380 KB total package footprint).
- **Interactive Vector Footer Buttons**: Replaced plain text links with centered vector buttons for rating on Chrome Web Store (Star) and reporting issues on GitHub (Bug), with branded hover feedback.
- **Scalable Frosted Popover Font Picker**: Compact frosted pill selector in the extension popup that expands into an authentic typography menu with category badges and active checkmarks.
- **Full Settings & Typography Studio Dashboard**: Dedicated options page (`options/options.html`) accessible via popup and Chrome context menu with interactive live preview sandbox, code/KaTeX isolation testing, site management grid, and theme controls.
- **Tactile Drag Engine for Toggle Switches**: Implemented smooth pointer dragging and click support for all switch knobs with real-time 60fps tracking (`--drag-x`), 50% threshold snapping, and synthetic click suppression.
- **Metrics Default Reset**: Added one-click "Default" button in Typography Metrics to restore default Font Scale (15px) and Line Height (1.8) across sliders, badges, and preview canvas.
- **Solar Icon Integration**: Replaced raster/generic icons with clean SVG vector icons from the Solar icon set.
- **Zero-Latency Dynamic Font Switching**: Powered by CSS custom properties (`--rc-font`) and dynamic `:root[data-rc-font="..."]` attributes, allowing instant cross-tab font switching without page reload.
- **Enhanced Live Typing Engine**: Real-time Persian input handling with automatic RTL orientation for rich text editors and prompt boxes.

### Changed & Improved
- **Concentric Vector Group Transforms & Zero Icon Jitter**: Transferred all CSS transforms and transitions from root `<svg>` elements to internal `<g>` containers with `transform-origin: 12px 12px` and `0.35s cubic-bezier(0.2, 0, 0, 1)`. Eliminates GraphicsLayer raster texture promotion, subpixel pixel-snapping crawl on Windows 11 high-DPI scaling, and bounding box expansion, preserving 0.0px layout stability.
- **Mathematically Centered Star and Bug Geometry**: Standardized the Star icon to an exact 5-point symmetric polygon centered at (12.0, 12.0) with radius 9.5, and shifted the Bug icon coordinates by -0.5 on Y to align its center of mass precisely at (12.0, 12.0), eliminating all orbital precession and lateral swing during hover.
- **Refined Moon Icon Theme Animation**: Applied calm -15deg rotation on internal `<g>` vector group, eliminating jitter in both active and inactive states in popup and options studio.
- **Compact Center-Aligned Typography Cards**: Center-aligned all font cards in the options dashboard, removed redundant 100-900 weight indicators, and eliminated the active text badge in favor of clean accent border highlights and subtle glow, reducing card height to ~143px.
- **Responsive Monochromatic ChatGPT Toggle**: Engineered an authentic OpenAI monochromatic design for ChatGPT toggles (Obsidian Black `#111111` with crisp white knob in light mode; Luminous Snow White `#ffffff` with diffuse glow and obsidian knob in dark mode), synchronized across popup and settings studio.
- **Direction-Aware Squash-and-Stretch Toggle Physics**: Implemented responsive tactile deformation where the switch knob dynamically stretches 3px in its exact movement direction (3px leftward when turning OFF, 3px rightward when turning ON) with deterministic physical coordinates across both English (LTR) and Persian (RTL) locales.
- **Eye-Pleasing Emerald Green Master Switch**: Updated the global master switch from blue to authentic emerald green (`#1f9d55` in light mode, `#22c55e` in dark mode) perfectly matched with the active status badge.
- **Jitter-Free, Concentric Vector Icon Rotation**: Fixed rotation and motion bugs on theme selection buttons and settings gear; standardized dimensions to integer 16px, replaced `fill-box` with `view-box`, enabled `overflow: visible`, wrapped child elements in unified `<g>` containers, and aligned rotation angles with 8-fold and 6-fold radial symmetries (45deg for sun, 60deg for gear) to achieve zero subpixel shimmer and zero center drift.
- **Strict Zero Em Dash Policy**: Standardized all project documentation, code comments, and metadata to eliminate em dashes, replacing them with standard colons, pipes, or hyphens.
- **Full Brand Colors for Platform SVGs**: Updated all 5 AI platform vectors to render with their authentic brand colors (ChatGPT emerald `#10A37F`, Claude terracotta `#D97757`, Gemini Google Aurora gradient, Gemini Notebook multi-tone blue/lavender `#3186FF`/`#4FA0FF`/`#76BBFF`/`#A9A8FF`, and DeepSeek cobalt `#4D6BFE`), providing rich contrast and visibility in both dark and light modes.
- **Gemini Notebook (formerly NotebookLM) Renaming**: Updated platform name and UI references across popup, options dashboard, site config, and repository documentation to match Google's official rebrand.
- **Brand-Colored Active Toggles**: Each platform toggle switch illuminates in that service's authentic brand color (ChatGPT green, Claude terracotta, Gemini blue, Notebook azure, DeepSeek cobalt).
- **Draggable Toggles in Popup & Options**: Implemented pointer capture drag tracking and Apple HIG spring bounce curves across both popup and dashboard toggles.
- **Independent Font Title Preview**: Scoped unique font families directly to each font card title in the dashboard and each dropdown row in the popup, providing authentic previews independent of the active font.
- **Google NotebookLM Domain Migration**: Added full support for Google's new `notebook.google.com` domain across content scripts, engine, and UI toggles.
- **Refined Active Indicator**: Replaced noisy neon border glow on active site rows with a clean, calm pulsing status dot.
- **Fluent Persian Documentation**: Completely rewrote `README.md` in natural, modern Persian tailored to the Iranian tech community.
- **Dashboard Visual & Motion Refinement**: Removed redundant active font header badge in favor of clean font cards; added dynamic dual-color slider gradient track fills (`--slider-fill`).
- **Extension Name & Subtitle**: Renamed to "RustChin: RTL & Persian Fonts" in manifest and popup UI ("RTL & Persian Fonts for AI chat").
- **Fixed ProseMirror / Canvas Freeze**: Eliminated tab freezing when typing Persian or opening Canvas/Writing blocks by guarding editable DOM trees against external mutations and debatching via `requestAnimationFrame`.
- **Eliminated Live Streaming Lag**: Observed `characterData` in `MutationObserver` to style incoming streaming tokens on the next animation frame (~16ms).
- **Universal Multi-Font Engine**: Propagated dynamic font variable architecture across all supported sites (ChatGPT, Claude, Gemini, DeepSeek, NotebookLM).
- **Zero Data & No Donations**: Completely removed donation heart link; affirmed 100% free and private architecture with zero data collection.

## [1.1.0] - 2026-07-11

Published on Chrome Web Store!

### Features
- Automatic RTL direction detection for Persian/Farsi text on AI chat sites.
- Vazirmatn font applied across all supported sites (bundled locally, no network fetch).
- Persian numbering for ordered lists in RTL contexts.
- Code and math blocks kept strictly LTR (KaTeX, fenced code, inline code).
- Live per-site toggling without page reload.
- Active-site glow indicator in the popup (detects which supported tab is open).
- Adaptive frosted-glass popup UI with system light/dark theme support.
- Bilingual UI (English / Persian) with automatic locale detection.
- Master enable/disable toggle with status bar.
- Circle icon (ON) / Square icon (OFF) toolbar badge.
- Reload hint for tabs opened before installation.
- Donate button in the popup footer.

### Supported sites
- ChatGPT (`chatgpt.com`)
- Claude (`claude.ai`)
- Gemini (`gemini.google.com`)
- DeepSeek (`chat.deepseek.com`)
- NotebookLM (`notebooklm.google.com`)

### Privacy
- No analytics, no telemetry, no remote server.
- `storage` permission: local preferences only.
- `activeTab` permission: popup site-detection ping only.
- No conversation content is collected, stored, or transmitted.
