/* ============================================================
   RustChin: Gemini Notebook (NotebookLM) site config
   Most layout-invasive target. Uses whole-body scanning and a
   "6-ancestor expansion" to break Gemini Notebook's RTL width walls,
   with a 12px sidebar gutter for RTL messages.
   ============================================================ */

RustChin.start({
  siteId: "notebooklm",
  host: "notebooklm.google.com",
  altHost: "notebook.google.com",
  // NotebookLM has no clean message-root selector, so we scan the body.
  scanBody: true,
  scanSelector:
    "p, h1, h2, h3, h4, h5, h6, li, blockquote, td, th, div.paragraph, span.project-button-title",
  // Broad exclusion list: NotebookLM's UI chrome must NOT get flipped.
  exclude:
    "button, nav, header, footer, [role='toolbar'], pre, code, .katex, .math, mat-icon, svg, [class*='icon' i]",
  extraSelector:
    "span.project-button-title, div.paragraph, .title-input",
  editableSelector:
    'textarea, input, [contenteditable="true"]',
  numberedLists: true,
  fixMode: "notebooklm",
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
      --rc-font: 'Vazirmatn', 'Google Sans', 'IRANSans', sans-serif;
      --rc-font-size: 15px;
      --rc-line-height: 1.8;
    }
    :root[data-rc-font="estedad"] {
      --rc-font: 'Estedad', 'Google Sans', 'IRANSans', sans-serif;
    }
    :root[data-rc-font="sahel"] {
      --rc-font: 'Sahel', 'Google Sans', 'IRANSans', sans-serif;
    }
    :root[data-rc-font="arad"] {
      --rc-font: 'Arad', 'Google Sans', 'IRANSans', sans-serif;
    }
    :root[data-rc-font="mikhak"] {
      --rc-font: 'Mikhak', 'Google Sans', 'IRANSans', sans-serif;
    }
    :root[data-rc-font="dastkhat"] {
      --rc-font: 'Dastkhat', 'Google Sans', 'IRANSans', sans-serif;
    }
    :root[data-rc-font="custom"] {
      --rc-font: var(--rc-custom-font, 'Vazirmatn'), 'Google Sans', 'IRANSans', sans-serif;
    }

    code:not(pre code) {
      direction: ltr !important;
      unicode-bidi: isolate !important;
      display: inline-block;
    }

    /* Global font, excluding icons, code and math. */
    body *:not(mat-icon):not([class*="icon" i]):not([class*="symbol" i]):not(svg):not(i):not(code):not(pre):not(.katex):not(.katex *):not(.math):not(math) {
      font-family: var(--rc-font) !important;
    }

    pre, code, pre *, code * {
      font-family: Consolas, Monaco, 'Courier New', monospace !important;
      direction: ltr !important;
    }
    /* Math (.katex/math) is already excluded from the global rule above.
       Do NOT override its font-family: KaTeX picks its own size variants
       per symbol; forcing one font breaks large operators like ∫. */

    p, li, blockquote, td, th, div.paragraph {
      font-size: var(--rc-font-size) !important;
      line-height: var(--rc-line-height) !important;
    }
    h1 { font-size: calc(var(--rc-font-size) * 1.55) !important; line-height: 1.35 !important; }
    h2 { font-size: calc(var(--rc-font-size) * 1.35) !important; line-height: 1.4 !important; }
    h3 { font-size: calc(var(--rc-font-size) * 1.2) !important; line-height: 1.45 !important; }

    /* The paragraph wrapper (div.paragraph) in NotebookLM */
    div.paragraph[dir="rtl"],
    div.paragraph.rc-done[dir="rtl"],
    div.paragraph:has(> .rc-done[dir="rtl"]) {
      direction: rtl !important;
      text-align: right !important;
    }

    span.project-button-title[dir="rtl"],
    span.project-button-title.rc-done[dir="rtl"] {
      direction: rtl !important;
      text-align: right !important;
      display: block !important;
    }

    /* Break RTL width walls on up to 6 ancestor layers. */
    .bidi-expanded-wrapper {
      max-width: 100% !important;
      width: 100% !important;
      padding-right: 0 !important;
    }

    /* RTL message box: 12px gutter from the sidebar. Uses a fixed
       inline-end margin instead of "margin-left: auto" -- an auto margin
       absorbs any leftover flex/grid space, which is exactly what created
       the stray empty gap after removing NotebookLM's own side panel. */
    .bidi-rtl-message {
      width: calc(100% - 12px) !important;
      max-width: calc(100% - 12px) !important;
      margin-inline-end: 12px !important;
      margin-inline-start: 0 !important;
      box-sizing: border-box !important;
    }
    .bidi-rtl-message .to-user-message-card-content,
    .bidi-rtl-message .to-user-message-inner-content,
    .bidi-rtl-message .from-user-message-content,
    .bidi-rtl-message .message-text-content,
    .bidi-rtl-message [class*="message-text"],
    .bidi-rtl-message [class*="message-content"],
    .bidi-rtl-message [class*="response"],
    .bidi-rtl-message labs-tailwind-doc-viewer,
    .bidi-rtl-message element-list-renderer,
    .bidi-rtl-message mat-card {
      width: 100% !important;
      max-width: 100% !important;
      box-sizing: border-box !important;
    }

    blockquote[dir="rtl"], blockquote {
      border-inline-start: 4px solid rgba(150,150,150,0.5) !important;
      border-inline-end: none !important;
      padding-inline-start: 16px !important;
      direction: rtl !important;
      text-align: right !important;
    }

    /* Persian numbering for RTL ordered lists.
       NotebookLM hides ::marker and renders numbers via li.ordered-list-item::before
       with counter(list-item) ".". Override the counter style to persian and keep
       the numeral isolated RTL so it renders as "۱." instead of ".1". */
    ol.bidi-scope-list[dir="rtl"],
    ol.bidi-scope-list[dir="rtl"] li {
      direction: rtl !important;
      text-align: right !important;
      list-style-type: persian !important;
    }
    ol.bidi-scope-list[dir="rtl"] li.ordered-list-item::before,
    ol[dir="rtl"] li.ordered-list-item::before {
      content: counter(list-item, persian) "." !important;
      direction: rtl !important;
      unicode-bidi: isolate !important;
    }
    ul.bidi-scope-list[dir="rtl"],
    ul.bidi-scope-list[dir="rtl"] li,
    .paragraph.list-item[dir="rtl"],
    li.paragraph.list-item[dir="rtl"],
    li.rc-done[dir="rtl"] {
      direction: rtl !important;
      text-align: right !important;
    }
    ul.bidi-scope-list {
      list-style-type: disc !important;
    }

    .bidi-scope code:not(pre code),
    .bidi-scope .katex,
    .bidi-scope .math,
    .bidi-scope [class*='math' i] {
      direction: ltr !important;
      unicode-bidi: isolate !important;
      display: inline-block;
    }
  `,
});
