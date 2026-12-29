/* ============================================================
   RustChin: Proton Lumo (lumo.proton.me) site config
   Covers assistant markdown replies, user prompt bubbles,
   right-anchored blockquotes, RTL tables, Persian numbered
   lists, PrismJS/JetBrains Mono LTR code isolation, sidebar &
   header chat titles, and live chat composer.
   Preserves native 'Inter' for English and 'JetBrains Mono' for code.
   ============================================================ */

RustChin.start({
  siteId: "lumo",
  host: "lumo.proton.me",
  containers:
    ".progressive-markdown-content, .markdown-rendering, .user-msg-container .lumo-markdown, .lumo-markdown, .thinking-path",
  extraSelector:
    ".chat-history-list li a, .chat-history-list li button, header button.text-ellipsis, header .text-ellipsis, [class*='header' i] .text-ellipsis, [class*='title' i].text-ellipsis",
  exclude:
    ".prismjs, .lumo-syntax-highlighter, .code-container, .lumo-code-block, .lumo-code-block-copy-source, pre, code, .hljs, .katex, .math, [class*='math' i], svg, .lumo-avatar, .thinking-path-header",
  editableSelector:
    "textarea.composer, .ProseMirror[contenteditable='true'], textarea:not([aria-hidden='true'])",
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
      --rc-font: 'Estedad', 'Inter', system-ui, -apple-system, BlinkMacSystemFont, sans-serif;
      --rc-font-size: 15px;
      --rc-line-height: 1.85;
    }
    :root[data-rc-font="vazirmatn"] { --rc-font: 'Vazirmatn', 'Inter', system-ui, -apple-system, BlinkMacSystemFont, sans-serif; }
    :root[data-rc-font="estedad"]   { --rc-font: 'Estedad', 'Inter', system-ui, -apple-system, BlinkMacSystemFont, sans-serif; }
    :root[data-rc-font="sahel"]     { --rc-font: 'Sahel', 'Inter', system-ui, -apple-system, BlinkMacSystemFont, sans-serif; }
    :root[data-rc-font="arad"]      { --rc-font: 'Arad', 'Inter', system-ui, -apple-system, BlinkMacSystemFont, sans-serif; }
    :root[data-rc-font="mikhak"]    { --rc-font: 'Mikhak', 'Inter', system-ui, -apple-system, BlinkMacSystemFont, sans-serif; }
    :root[data-rc-font="dastkhat"]  { --rc-font: 'Dastkhat', 'Inter', system-ui, -apple-system, BlinkMacSystemFont, sans-serif; }
    :root[data-rc-font="custom"]    { --rc-font: var(--rc-custom-font, 'Estedad'), 'Inter', system-ui, -apple-system, BlinkMacSystemFont, sans-serif; }

    .bidi-scope .rc-done,
    .rc-done {
      font-family: var(--rc-font) !important;
    }

    .user-msg-container .lumo-markdown.rc-done[dir="rtl"],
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

    /* Blockquote: flip Proton's purple accent bar cleanly from left to right */
    .bidi-scope blockquote[dir="rtl"],
    .bidi-scope blockquote.rc-done[dir="rtl"] {
      border-inline-start: 3px solid #6D4AFF !important;
      border-inline-end: none !important;
      border-left: none !important;
      padding-inline-start: 14px !important;
      padding-inline-end: 12px !important;
      direction: rtl !important;
      text-align: right !important;
    }

    /* Tables: flip wrapper & column alignment cleanly */
    .bidi-scope .markdown-table-wrapper:has(table[dir="rtl"]),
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

    /* Code blocks & inline code stay strictly LTR in JetBrains Mono */
    .prismjs,
    .lumo-syntax-highlighter,
    .lumo-code-block,
    pre,
    .bidi-scope .prismjs,
    .bidi-scope .lumo-syntax-highlighter,
    .bidi-scope .lumo-code-block,
    .bidi-scope pre,
    .bidi-scope code:not(.rc-inline-code-rtl) {
      direction: ltr !important;
      unicode-bidi: isolate !important;
      text-align: left !important;
      font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace !important;
    }
    .prismjs *,
    .lumo-syntax-highlighter *,
    pre *,
    .bidi-scope .prismjs *,
    .bidi-scope .lumo-syntax-highlighter *,
    .bidi-scope pre * {
      direction: ltr !important;
      unicode-bidi: normal !important;
      text-align: left !important;
      font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace !important;
    }
    .bidi-scope code:not(pre code):not(.prismjs code):not(.rc-inline-code-rtl) {
      display: inline-block;
    }
    .bidi-scope code.rc-inline-code-rtl {
      direction: rtl !important;
      unicode-bidi: isolate !important;
      font-family: var(--rc-font) !important;
      line-height: 1.7 !important;
      padding-block: 1px !important;
    }
  `,
});
