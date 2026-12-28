/* ============================================================
   RustChin: Free.ai (free.ai) site config
   Covers AI & user chat bubbles, side-by-side compare responses,
   markdown tables, blockquotes, ordered/unordered lists, LTR
   code blocks, sidebar chat history, and live chat composer.
   Preserves native system UI font stack for English and locks
   model telemetry badges & action bars safely to LTR.
   ============================================================ */

RustChin.start({
  siteId: "freeai",
  host: "free.ai",
  altHost: "www.free.ai",
  containers:
    ".ai-msg, .user-msg, .chat-msg-text, #chat-messages .rounded-3, .prose, [class*='markdown']",
  extraSelector:
    ".ai-msg.chat-msg-text, #chat-history-list .chat-session-item > .flex-grow-1.text-truncate",
  exclude:
    ".chat-model-label, .chat-msg-actions, #chat-compare-cta, pre, code, .hljs, .katex, .math, [class*='math' i], .monaco-editor, .cm-editor, .xterm, svg, [id^='g-recaptcha-response'], [id^='h-captcha-response'], .g-recaptcha-response",
  editableSelector:
    "#chat-input, #canvas-editor, textarea:not([aria-hidden='true'])",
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
      --rc-font: 'Estedad', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
      --rc-font-size: 15px;
      --rc-line-height: 1.85;
    }
    :root[data-rc-font="vazirmatn"] { --rc-font: 'Vazirmatn', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; }
    :root[data-rc-font="estedad"]   { --rc-font: 'Estedad', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; }
    :root[data-rc-font="sahel"]     { --rc-font: 'Sahel', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; }
    :root[data-rc-font="arad"]      { --rc-font: 'Arad', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; }
    :root[data-rc-font="mikhak"]    { --rc-font: 'Mikhak', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; }
    :root[data-rc-font="dastkhat"]  { --rc-font: 'Dastkhat', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; }
    :root[data-rc-font="custom"]    { --rc-font: var(--rc-custom-font, 'Estedad'), system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; }

    .bidi-scope .rc-done,
    .rc-done {
      font-family: var(--rc-font) !important;
    }

    .ai-msg.chat-msg-text.rc-done[dir="rtl"],
    .user-msg .chat-msg-text.rc-done[dir="rtl"],
    .bidi-scope p.rc-done[dir="rtl"],
    .bidi-scope li.rc-done[dir="rtl"],
    .bidi-scope blockquote.rc-done[dir="rtl"],
    .bidi-scope td.rc-done[dir="rtl"],
    .bidi-scope th.rc-done[dir="rtl"] {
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
      border-inline-start: 3px solid rgba(22, 163, 74, 0.5) !important;
      border-inline-end: none !important;
      border-left: none !important;
      padding-inline-start: 14px !important;
      padding-inline-end: 0 !important;
      direction: rtl !important;
      text-align: right !important;
    }

    /* Tables: flip header/cell alignment right cleanly */
    .bidi-scope .chat-md-table:has(table[dir="rtl"]),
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

    /* Code blocks & inline English code stay strictly LTR */
    .bidi-scope pre,
    .bidi-scope pre *,
    .bidi-scope code:not(.rc-inline-code-rtl) {
      direction: ltr !important;
      unicode-bidi: isolate !important;
      text-align: left !important;
      font-family: SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace !important;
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

    /* Keep model telemetry header & vote action bar neatly LTR inside RTL messages */
    .ai-msg .chat-model-label {
      direction: ltr !important;
      text-align: left !important;
      unicode-bidi: isolate !important;
    }
    .ai-msg[dir="rtl"] .chat-model-label {
      margin-left: 6px !important;
      margin-right: 0 !important;
    }
    .ai-msg > .mt-1.d-flex {
      direction: ltr !important;
    }

    /* Sidebar chat history Persian titles */
    #chat-history-list .chat-session-item > .flex-grow-1.text-truncate.rc-done[dir="rtl"] {
      direction: rtl !important;
      text-align: right !important;
      font-family: var(--rc-font) !important;
    }
    #chat-history-list .chat-session-item > .flex-grow-1.text-truncate.rc-done[dir="rtl"] > i.bi {
      margin-left: 5px !important;
      margin-right: 0 !important;
    }
    #chat-history-list .chat-session-item > .flex-grow-1.text-truncate.rc-done[dir="rtl"] span {
      unicode-bidi: isolate;
    }
  `,
});
