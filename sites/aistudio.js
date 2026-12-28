/* ============================================================
   RustChin: Google AI Studio (aistudio.google.com) site config
   Targets Angular markdown chunks while shielding Material icon
   ligatures (.material-symbols-outlined / mat-icon).
   ============================================================ */

RustChin.start({
  siteId: "aistudio",
  host: "aistudio.google.com",
  containers:
    ".markdown-wrapper, .v4-prose-markdown, .compact-markdown, ms-cmark-node, ms-text-chunk, ms-thought-chunk, ms-chat-turn .turn-content, ms-prompt-chunk, ms-bidi-chat, ms-flipping-card",
  extraSelector:
    "ms-chat-turn .turn-content p, ms-chat-turn ms-cmark-node, ms-library-table a.name-link, ms-gallery-user-apps a, .page-header h1.page-title, [class*='history' i] a, ms-system-instructions-panel textarea",
  exclude:
    "pre, code, .katex, .math, [class*='math' i], mat-icon, .material-symbols-outlined, .material-icons, .monaco-editor, textarea.monaco-mouse-cursor-text",
  editableSelector:
    'ms-prompt-box textarea, ms-autosize-textarea textarea, ms-system-instructions-panel textarea, ms-autocomplete-textarea [role="textbox"], ms-input-field input, input.compact-input, textarea, [contenteditable="true"], [contenteditable="plaintext-only"]',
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
      --rc-font: 'Estedad', 'Inter', system-ui, sans-serif;
      --rc-font-size: 15px;
      --rc-line-height: 1.8;
    }
    :root[data-rc-font="vazirmatn"] { --rc-font: 'Vazirmatn', 'Inter', system-ui, sans-serif; }
    :root[data-rc-font="estedad"] { --rc-font: 'Estedad', 'Inter', system-ui, sans-serif; }
    :root[data-rc-font="sahel"]   { --rc-font: 'Sahel', 'Inter', system-ui, sans-serif; }
    :root[data-rc-font="arad"]    { --rc-font: 'Arad', 'Inter', system-ui, sans-serif; }
    :root[data-rc-font="mikhak"]  { --rc-font: 'Mikhak', 'Inter', system-ui, sans-serif; }
    :root[data-rc-font="dastkhat"] { --rc-font: 'Dastkhat', 'Inter', system-ui, sans-serif; }
    :root[data-rc-font="custom"]  { --rc-font: var(--rc-custom-font, 'Estedad'), 'Inter', system-ui, sans-serif; }

    /* [PERF] Fast inherited font rule instead of heavy multi-clause :not(*) selector.
       Material icon ligatures, code blocks, and KaTeX math are explicitly protected below. */
    .bidi-scope .rc-done,
    .rc-done {
      font-family: var(--rc-font) !important;
    }
    .bidi-scope .rc-done mat-icon,
    .bidi-scope .rc-done .material-symbols-outlined,
    .bidi-scope .rc-done .material-icons,
    .bidi-scope .rc-done .google-symbols {
      font-family: 'Material Symbols Outlined', 'Google Symbols', 'Material Icons' !important;
    }
    .bidi-scope pre,
    .bidi-scope pre code,
    .bidi-scope code:not(.rc-inline-code-rtl),
    .bidi-scope span.inline-code:not(.rc-inline-code-rtl) {
      font-family: 'Google Sans Code', 'Roboto Mono', monospace !important;
    }
    .bidi-scope .katex .mord.text {
      font-family: var(--rc-font), KaTeX_Main, serif !important;
    }
    ms-prompt-box {
      contain: layout style;
    }

    .bidi-scope p.rc-done[dir="rtl"],
    .bidi-scope li.rc-done[dir="rtl"],
    .bidi-scope blockquote.rc-done[dir="rtl"],
    .rc-input[dir="rtl"] {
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

    .rc-input[dir="rtl"],
    [contenteditable="plaintext-only"].rc-input[dir="rtl"] {
      font-family: var(--rc-font) !important;
      direction: rtl !important;
      text-align: right !important;
    }
    ms-library-table a.name-link.rc-done[dir="rtl"] {
      display: inline-block;
      direction: rtl !important;
      unicode-bidi: isolate !important;
      font-family: var(--rc-font) !important;
    }
    .page-header h1.page-title.rc-done[dir="rtl"] {
      font-family: var(--rc-font) !important;
      direction: rtl !important;
      text-align: center !important;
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

    .bidi-scope ol[dir="rtl"],
    ol.bidi-scope-list[dir="rtl"],
    ol[dir="rtl"] {
      direction: rtl !important;
      text-align: right !important;
      list-style-type: persian !important;
      padding-inline-start: 22px !important;
      padding-inline-end: 0 !important;
      margin-inline: 0 !important;
      width: 100% !important;
      box-sizing: border-box !important;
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
      padding-inline-end: 0 !important;
      margin-inline: 0 !important;
      width: 100% !important;
      box-sizing: border-box !important;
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
    blockquote.rc-done[dir="rtl"],
    .bidi-scope blockquote {
      border-inline-start: 4px solid rgba(150, 150, 150, 0.5) !important;
      border-inline-end: none !important;
      padding-inline-start: 16px !important;
      direction: rtl !important;
      text-align: right !important;
    }

    .bidi-scope pre,
    .bidi-scope code:not(.rc-inline-code-rtl),
    .bidi-scope span.inline-code:not(.rc-inline-code-rtl),
    .bidi-scope pre *,
    .bidi-scope code:not(.rc-inline-code-rtl) *,
    .bidi-scope span.inline-code:not(.rc-inline-code-rtl) * {
      direction: ltr !important;
      unicode-bidi: isolate !important;
      text-align: left !important;
    }

    .bidi-scope code:not(pre code):not(.rc-inline-code-rtl),
    .bidi-scope span.inline-code:not(.rc-inline-code-rtl),
    .bidi-scope .katex,
    .bidi-scope .math,
    .bidi-scope [class*='math' i] {
      direction: ltr !important;
      unicode-bidi: isolate !important;
      display: inline-block;
    }
    .bidi-scope code.rc-inline-code-rtl,
    code.rc-inline-code-rtl,
    .bidi-scope span.inline-code.rc-inline-code-rtl,
    span.inline-code.rc-inline-code-rtl {
      direction: rtl !important;
      unicode-bidi: isolate !important;
      font-family: var(--rc-font) !important;
      line-height: 1.75 !important;
      padding-block: 2px !important;
      display: inline-block;
    }
  `,
});
