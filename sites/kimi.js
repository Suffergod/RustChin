/* ============================================================
   RustChin: Kimi (kimi.com / kimi.ai) site config
   Targets markdown/message containers, Lexical .chat-input-editor
   prompt box, and sidebar conversation history titles.
   ============================================================ */

RustChin.start({
  siteId: "kimi",
  host: "kimi.com",
  altHost: "kimi.ai",
  containers:
    ".markdown-container, .markdown, .toolcall-content-text",
  extraSelector:
    ".user-content, .sidebar-slot a, .sidebar-slot a span, .sidebar-slot [class*='title' i], .sidebar-slot [class*='name' i], .sidebar-slot .truncate, [class*='history' i] a, [class*='history' i] span, [class*='chat-item' i]",
  exclude:
    "pre, code, .segment-code, .segment-code-inline, .katex, .katex-display, .math, [class*='math' i]",
  editableSelector:
    '.chat-input-editor, [data-lexical-editor="true"], textarea, [contenteditable="true"]',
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
      unicode-range: U+0600-06FF, U+0750-077F, U+08A0-08FF, U+FB50-FDFF, U+FE70-FEFF, U+200C-200F;
    }

    :root {
      --rc-font: 'Estedad', system-ui, sans-serif;
      --rc-font-size: 15px;
      --rc-line-height: 1.8;
    }
    :root[data-rc-font="vazirmatn"] { --rc-font: 'Vazirmatn', system-ui, sans-serif; }
    :root[data-rc-font="estedad"] { --rc-font: 'Estedad', system-ui, sans-serif; }
    :root[data-rc-font="sahel"]   { --rc-font: 'Sahel', system-ui, sans-serif; }
    :root[data-rc-font="arad"]    { --rc-font: 'Arad', system-ui, sans-serif; }
    :root[data-rc-font="mikhak"]  { --rc-font: 'Mikhak', system-ui, sans-serif; }
    :root[data-rc-font="dastkhat"] { --rc-font: 'Dastkhat', system-ui, sans-serif; }
    :root[data-rc-font="custom"]  { --rc-font: var(--rc-custom-font, 'Estedad'), system-ui, sans-serif; }

    .bidi-scope .rc-done:not(code):not(pre):not(.segment-code):not(.segment-code-inline):not(.katex):not(.katex *):not(.math):not(.math *),
    .bidi-scope .rc-done :not(svg):not(code):not(pre):not(.segment-code):not(.segment-code *):not(.segment-code-inline):not(.segment-code-inline *):not(.katex):not(.katex *):not(.math):not(.math *),
    .rc-done:not(code):not(pre):not(.segment-code):not(.segment-code-inline):not(.katex):not(.katex *):not(.math):not(.math *),
    .rc-done :not(svg):not(code):not(pre):not(.segment-code):not(.segment-code *):not(.segment-code-inline):not(.segment-code-inline *):not(.katex):not(.katex *):not(.math):not(.math *) {
      font-family: var(--rc-font) !important;
    }

    /* Keep Kimi's chat layout shells LTR so user bubbles stay right,
       assistant avatar + Thinking header stay left, and action icons stay ordered */
    .chat-content-container,
    .chat-content-list,
    .chat-content-item,
    .chat-content-item-user,
    .chat-content-item-assistant,
    .segment-user,
    .segment-assistant,
    .segment-container,
    .segment-assistant-actions,
    .segment-user-action-row {
      direction: ltr !important;
    }

    .bidi-scope p.rc-done[dir="rtl"],
    .bidi-scope li.rc-done[dir="rtl"],
    .bidi-scope blockquote.rc-done[dir="rtl"],
    .user-content.rc-done[dir="rtl"],
    .rc-input[dir="rtl"],
    .rc-input[dir="rtl"] p {
      font-size: var(--rc-font-size) !important;
      line-height: var(--rc-line-height) !important;
    }
    .bidi-scope h1.rc-done[dir="rtl"] {
      font-size: calc(var(--rc-font-size) * 1.55) !important;
      line-height: 1.35 !important;
    }
    .bidi-scope h2.rc-done[dir="rtl"] {
      font-size: calc(var(--rc-font-size) * 1.35) !important;
      line-height: 1.4 !important;
    }
    .bidi-scope h3.rc-done[dir="rtl"] {
      font-size: calc(var(--rc-font-size) * 1.2) !important;
      line-height: 1.45 !important;
    }

    .chat-input-editor.rc-input[dir="rtl"],
    .chat-input-editor.rc-input[dir="rtl"] *,
    .rc-input[dir="rtl"],
    .rc-input[dir="rtl"] p {
      font-family: var(--rc-font) !important;
      direction: rtl !important;
      text-align: right !important;
    }

    .bidi-scope [dir="rtl"],
    .rc-done[dir="rtl"] {
      direction: rtl !important;
      text-align: right !important;
    }
    .bidi-scope p.rc-done[dir="rtl"],
    .bidi-scope li.rc-done[dir="rtl"],
    .bidi-scope blockquote.rc-done[dir="rtl"] {
      unicode-bidi: isolate !important;
      direction: rtl !important;
      text-align: right !important;
    }

    .sidebar-slot .rc-done[dir="rtl"],
    [class*="history" i] .rc-done[dir="rtl"] {
      display: block !important;
      width: 100% !important;
      min-width: 0 !important;
      flex: 1 1 0% !important;
      direction: rtl !important;
      unicode-bidi: isolate !important;
      text-align: right !important;
      font-family: var(--rc-font) !important;
    }

    .bidi-scope ol[dir="rtl"],
    ol.bidi-scope-list[dir="rtl"],
    ol[dir="rtl"] {
      direction: rtl !important;
      text-align: right !important;
      list-style-type: persian !important;
      padding-inline-start: 22px !important;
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
      padding-inline-start: 22px !important;
    }
    .bidi-scope ul { list-style-type: disc !important; }

    .bidi-scope table[dir="rtl"] {
      direction: rtl !important;
      text-align: right !important;
    }
    .bidi-scope table[dir="rtl"] th,
    .bidi-scope table[dir="rtl"] td {
      text-align: right !important;
    }

    .bidi-scope blockquote[dir="rtl"],
    blockquote.rc-done[dir="rtl"] {
      border-inline-start: 4px solid rgba(150, 150, 150, 0.5) !important;
      border-inline-end: none !important;
      border-left: none !important;
      border-right: 4px solid rgba(150, 150, 150, 0.5) !important;
      padding: 2px 16px 2px 12px !important;
      direction: rtl !important;
      text-align: right !important;
    }
    .bidi-scope blockquote[dir="rtl"]::before,
    blockquote.rc-done[dir="rtl"]::before {
      content: none !important;
      display: none !important;
    }

    .bidi-scope pre,
    .bidi-scope code:not(.rc-inline-code-rtl),
    .bidi-scope .segment-code,
    .bidi-scope .segment-code-inline:not(.rc-inline-code-rtl),
    .bidi-scope pre *,
    .bidi-scope code:not(.rc-inline-code-rtl) *,
    .bidi-scope .segment-code * {
      direction: ltr !important;
      unicode-bidi: isolate !important;
      text-align: left !important;
    }
    .bidi-scope pre,
    .bidi-scope pre *,
    .bidi-scope code:not(.rc-inline-code-rtl),
    .bidi-scope code:not(.rc-inline-code-rtl) *,
    .bidi-scope .segment-code-inline:not(.rc-inline-code-rtl) {
      font-family: "Fira Code", "Fira Mono", Menlo, Consolas, "DejaVu Sans Mono", monospace !important;
    }

    .bidi-scope code:not(pre code):not(.rc-inline-code-rtl),
    .bidi-scope .segment-code-inline:not(.rc-inline-code-rtl),
    .bidi-scope .katex,
    .bidi-scope .math,
    .bidi-scope [class*='math' i] {
      direction: ltr !important;
      unicode-bidi: isolate !important;
      display: inline-block;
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
  `,
});
