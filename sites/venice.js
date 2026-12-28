/* ============================================================
   RustChin: Venice AI (venice.ai) site config
   Covers both Agentic Chat (/chat/agent) and Classic Chat
   (/chat/classic): markdown prose, user prompt bubbles, tables,
   blockquotes, ordered/unordered lists, LTR code blocks,
   sidebar chat titles, and live chat composer.
   Preserves native 'aeonik' display & system UI fonts for English.
   ============================================================ */

RustChin.start({
  siteId: "venice",
  host: "venice.ai",
  containers:
    ".assistant-content, .chat-messages-content, [data-testid='text-chat-message'], [data-testid='user-message'], .prose, [class*='markdown']",
  extraSelector:
    "a[href^='/chat/agent/'] > div > div > div, a[href^='/chat/classic/'] > div > div > div",
  exclude:
    "pre, code, .codeblock, [class*='codeblock'], svg, .katex, .math",
  editableSelector:
    "textarea[data-slot='composer-field'], textarea[placeholder*='privately'], textarea.chakra-textarea, textarea:not([aria-hidden='true'])",
  numberedLists: true,
  css: `
    @font-face {
      font-family: 'Vazirmatn';
      src: url({{VAZIR_FONT}}) format('woff2');
      font-weight: 100 900;
      font-style: normal;
      font-display: swap;
      unicode-range: U+0600-06FF, U+0750-077F, U+08A0-08FF, U+FB50-FDFF,
        U+FE70-FEFF, U+200C-200F;
    }
    @font-face {
      font-family: 'Estedad';
      src: url({{ESTEDAD_FONT}}) format('woff2');
      font-weight: 100 900;
      font-style: normal;
      font-display: swap;
      unicode-range: U+0600-06FF, U+0750-077F, U+08A0-08FF, U+FB50-FDFF,
        U+FE70-FEFF, U+200C-200F;
    }
    @font-face {
      font-family: 'Sahel';
      src: url({{SAHEL_FONT}}) format('woff2');
      font-weight: 100 900;
      font-style: normal;
      font-display: swap;
      unicode-range: U+0600-06FF, U+0750-077F, U+08A0-08FF, U+FB50-FDFF,
        U+FE70-FEFF, U+200C-200F;
    }
    @font-face {
      font-family: 'Arad';
      src: url({{ARAD_FONT}}) format('woff2');
      font-weight: 100 900;
      font-style: normal;
      font-display: swap;
      unicode-range: U+0600-06FF, U+0750-077F, U+08A0-08FF, U+FB50-FDFF,
        U+FE70-FEFF, U+200C-200F;
    }
    @font-face {
      font-family: 'Mikhak';
      src: url({{MIKHAK_FONT}}) format('woff2');
      font-weight: 100 900;
      font-style: normal;
      font-display: swap;
      unicode-range: U+0600-06FF, U+0750-077F, U+08A0-08FF, U+FB50-FDFF,
        U+FE70-FEFF, U+200C-200F;
    }
    @font-face {
      font-family: 'Dastkhat';
      src: url({{DASTKHAT_FONT}}) format('woff2');
      font-weight: 100 900;
      font-style: normal;
      font-display: swap;
      unicode-range: U+0600-06FF, U+0750-077F, U+08A0-08FF, U+FB50-FDFF,
        U+FE70-FEFF, U+200C-200F;
    }

    :root {
      --rc-font: 'Estedad', 'aeonik', 'aeonik Fallback', -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif;
      --rc-font-size: 15px;
      --rc-line-height: 1.85;
    }
    :root[data-rc-font="vazirmatn"] { --rc-font: 'Vazirmatn', 'aeonik', 'aeonik Fallback', -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif; }
    :root[data-rc-font="estedad"]   { --rc-font: 'Estedad', 'aeonik', 'aeonik Fallback', -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif; }
    :root[data-rc-font="sahel"]     { --rc-font: 'Sahel', 'aeonik', 'aeonik Fallback', -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif; }
    :root[data-rc-font="arad"]      { --rc-font: 'Arad', 'aeonik', 'aeonik Fallback', -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif; }
    :root[data-rc-font="mikhak"]    { --rc-font: 'Mikhak', 'aeonik', 'aeonik Fallback', -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif; }
    :root[data-rc-font="dastkhat"]  { --rc-font: 'Dastkhat', 'aeonik', 'aeonik Fallback', -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif; }
    :root[data-rc-font="custom"]    { --rc-font: var(--rc-custom-font, 'Estedad'), 'aeonik', 'aeonik Fallback', -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif; }

    .bidi-scope .rc-done,
    .rc-done {
      font-family: var(--rc-font) !important;
    }

    .bidi-scope p.rc-done[dir="rtl"],
    .bidi-scope li.rc-done[dir="rtl"],
    .bidi-scope blockquote.rc-done[dir="rtl"],
    .bidi-scope td.rc-done[dir="rtl"],
    .bidi-scope th.rc-done[dir="rtl"],
    [data-testid="user-message"] .rc-done[dir="rtl"] {
      font-size: var(--rc-font-size) !important;
      line-height: var(--rc-line-height) !important;
    }
    .bidi-scope h1.rc-done[dir="rtl"] { font-size: calc(var(--rc-font-size) * 1.5) !important; line-height: 1.35 !important; }
    .bidi-scope h2.rc-done[dir="rtl"] { font-size: calc(var(--rc-font-size) * 1.32) !important; line-height: 1.4 !important; }
    .bidi-scope h3.rc-done[dir="rtl"] { font-size: calc(var(--rc-font-size) * 1.18) !important; line-height: 1.45 !important; }

    .rc-input[dir="rtl"] {
      font-family: var(--rc-font) !important;
      font-size: var(--rc-font-size) !important;
      direction: rtl !important;
      text-align: right !important;
      line-height: 1.45 !important;
    }

    .bidi-scope [dir="rtl"],
    .rc-done[dir="rtl"] {
      direction: rtl !important;
      text-align: right !important;
    }

    .bidi-scope ol[dir="rtl"],
    ol.bidi-scope-list[dir="rtl"] {
      direction: rtl !important;
      text-align: right !important;
      list-style-type: persian !important;
      padding-inline-start: 22px !important;
      padding-inline-end: 0 !important;
    }
    .bidi-scope ol[dir="rtl"] li,
    ol.bidi-scope-list[dir="rtl"] li {
      direction: rtl !important;
      text-align: right !important;
      list-style-type: persian !important;
    }
    .bidi-scope ul[dir="rtl"],
    ul.bidi-scope-list[dir="rtl"] {
      direction: rtl !important;
      text-align: right !important;
      padding-inline-start: 20px !important;
      padding-inline-end: 0 !important;
    }

    .bidi-scope blockquote[dir="rtl"],
    .bidi-scope blockquote.rc-done[dir="rtl"] {
      border-inline-start: 3px solid rgba(160, 160, 175, 0.5) !important;
      border-inline-end: none !important;
      padding-inline-start: 14px !important;
      padding-inline-end: 0 !important;
      direction: rtl !important;
      text-align: right !important;
    }

    /* Tables: flip header/cell alignment right cleanly */
    .bidi-scope table[dir="rtl"],
    .bidi-scope table:has([dir="rtl"]) {
      direction: rtl !important;
      text-align: right !important;
    }
    .bidi-scope table[dir="rtl"] th,
    .bidi-scope table[dir="rtl"] td,
    .bidi-scope table:has([dir="rtl"]) th,
    .bidi-scope table:has([dir="rtl"]) td {
      text-align: right !important;
    }

    /* Code blocks & technical chips stay strictly LTR */
    .bidi-scope .codeblock,
    .bidi-scope .codeblock *,
    .bidi-scope pre,
    .bidi-scope pre *,
    .bidi-scope code:not(.rc-inline-code-rtl) {
      direction: ltr !important;
      unicode-bidi: isolate !important;
      text-align: left !important;
      font-family: ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, monospace !important;
    }
    .bidi-scope code:not(pre code):not(.rc-inline-code-rtl) {
      display: inline-block;
    }
    .bidi-scope code.rc-inline-code-rtl {
      direction: rtl !important;
      unicode-bidi: isolate !important;
      font-family: var(--rc-font) !important;
      line-height: 1.7 !important;
      padding-block: 1px !important;
    }

    /* Sidebar chat history Persian titles: keep the parent <a> & icon LTR so the
       right-edge hover options button (...) never collides with the chat icon. */
    a[href^="/chat/agent/"] > div > div > div.rc-done[dir="rtl"],
    a[href^="/chat/classic/"] > div > div > div.rc-done[dir="rtl"] {
      direction: rtl !important;
      text-align: right !important;
      font-family: var(--rc-font) !important;
      min-width: 0;
    }
  `,
});
