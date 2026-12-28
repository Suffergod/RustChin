/* ============================================================
   RustChin: PocketBot (pocketbot.gg) site config
   Covers assistant markdown replies, user message bubbles,
   tables, code blocks (preserving copy button), sidebar chat
   history titles, and chat input composer.
   ============================================================ */

RustChin.start({
  siteId: "pocketbot",
  host: "pocketbot.gg",
  containers:
    ".markdown-content, [id^='msg-'] p.whitespace-pre-wrap",
  extraSelector:
    "nav button.truncate",
  exclude:
    "pre, code, button[aria-label='Copy code'], svg, .katex, .math",
  editableSelector:
    "textarea, [contenteditable='true']",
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
      --rc-font: 'Estedad', ui-sans-serif, system-ui, sans-serif;
      --rc-font-size: 15px;
      --rc-line-height: 1.85;
    }
    :root[data-rc-font="vazirmatn"] { --rc-font: 'Vazirmatn', ui-sans-serif, system-ui, sans-serif; }
    :root[data-rc-font="estedad"]   { --rc-font: 'Estedad', ui-sans-serif, system-ui, sans-serif; }
    :root[data-rc-font="sahel"]     { --rc-font: 'Sahel', ui-sans-serif, system-ui, sans-serif; }
    :root[data-rc-font="arad"]      { --rc-font: 'Arad', ui-sans-serif, system-ui, sans-serif; }
    :root[data-rc-font="mikhak"]    { --rc-font: 'Mikhak', ui-sans-serif, system-ui, sans-serif; }
    :root[data-rc-font="dastkhat"]  { --rc-font: 'Dastkhat', ui-sans-serif, system-ui, sans-serif; }
    :root[data-rc-font="custom"]    { --rc-font: var(--rc-custom-font, 'Estedad'), ui-sans-serif, system-ui, sans-serif; }

    .bidi-scope .rc-done,
    .rc-done {
      font-family: var(--rc-font) !important;
    }

    .bidi-scope p.rc-done[dir="rtl"],
    .bidi-scope li.rc-done[dir="rtl"],
    .bidi-scope blockquote.rc-done[dir="rtl"],
    .bidi-scope td.rc-done[dir="rtl"],
    .bidi-scope th.rc-done[dir="rtl"],
    p.whitespace-pre-wrap.rc-done[dir="rtl"],
    .rc-input[dir="rtl"] {
      font-size: var(--rc-font-size) !important;
      line-height: var(--rc-line-height) !important;
    }
    .bidi-scope h1.rc-done[dir="rtl"] { font-size: calc(var(--rc-font-size) * 1.55) !important; line-height: 1.35 !important; }
    .bidi-scope h2.rc-done[dir="rtl"] { font-size: calc(var(--rc-font-size) * 1.35) !important; line-height: 1.4 !important; }
    .bidi-scope h3.rc-done[dir="rtl"] { font-size: calc(var(--rc-font-size) * 1.2) !important; line-height: 1.45 !important; }

    .rc-input[dir="rtl"] {
      font-family: var(--rc-font) !important;
      direction: rtl !important;
      text-align: right !important;
    }

    .bidi-scope [dir="rtl"],
    .rc-done[dir="rtl"] {
      direction: rtl !important;
      text-align: right !important;
    }

    .markdown-content[dir="rtl"],
    .markdown-content.bidi-scope[dir="rtl"] {
      direction: rtl !important;
      text-align: right !important;
    }

    .bidi-scope ol[dir="rtl"],
    ol.bidi-scope-list[dir="rtl"],
    ol[dir="rtl"] {
      direction: rtl !important;
      text-align: right !important;
      list-style-type: persian !important;
      padding-inline-start: 22px !important;
      padding-inline-end: 0 !important;
    }
    .bidi-scope ol[dir="rtl"] li,
    ol.bidi-scope-list[dir="rtl"] li,
    ol[dir="rtl"] li {
      direction: rtl !important;
      text-align: right !important;
      list-style-type: persian !important;
    }
    .bidi-scope ul[dir="rtl"],
    ul.bidi-scope-list[dir="rtl"],
    ul[dir="rtl"] {
      direction: rtl !important;
      text-align: right !important;
      list-style-type: disc !important;
      padding-inline-start: 22px !important;
      padding-inline-end: 0 !important;
    }

    .bidi-scope blockquote.rc-done[dir="rtl"] {
      border-inline-start: 4px solid rgba(148, 163, 184, 0.45) !important;
      border-inline-end: none !important;
      padding-inline-start: 14px !important;
      padding-inline-end: 0 !important;
      direction: rtl !important;
      text-align: right !important;
    }

    .bidi-scope table[dir="rtl"] {
      direction: rtl !important;
      text-align: right !important;
      margin-right: 0 !important;
      margin-left: auto !important;
    }
    .bidi-scope table[dir="rtl"] th,
    .bidi-scope table[dir="rtl"] td {
      text-align: right !important;
    }

    .bidi-scope pre,
    .bidi-scope pre *,
    .bidi-scope code:not(.rc-inline-code-rtl) {
      direction: ltr !important;
      unicode-bidi: isolate !important;
      text-align: left !important;
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace !important;
    }

    .bidi-scope code.rc-inline-code-rtl,
    code.rc-inline-code-rtl {
      direction: rtl !important;
      unicode-bidi: isolate !important;
      font-family: var(--rc-font) !important;
      line-height: 1.75 !important;
      padding-block: 2px !important;
      display: inline-block;
    }

    /* Isolate Copy button on top-right of LTR code blocks */
    .markdown-content .relative:has(> pre) {
      direction: ltr !important;
    }
    .markdown-content .relative:has(> pre) > button[aria-label="Copy code"] {
      right: 6px !important;
      left: auto !important;
    }

    /* Sidebar chat history Persian titles */
    nav button.truncate.rc-done[dir="rtl"] {
      direction: rtl !important;
      text-align: right !important;
      padding-left: 10px !important;
      padding-right: 9px !important;
      font-family: var(--rc-font) !important;
    }
  `,
});
