/* ============================================================
   RustChin: Manus (manus.im) site config
   Preserves native sans/LibreBaskerville display headings;
   fixes clipped Persian sidebar Tasks, applies Persian font
   to ordered lists/tables/blockquotes, and isolates code.
   ============================================================ */

RustChin.start({
  siteId: "manus",
  host: "manus.im",
  containers: ".limited-markdown-content, .chat-message-body, .prose, [class*=\"markdown\"]",
  extraSelector: "aside span, nav span, .group.clickable span, [class*=\"nav-tab\"] span, [class*=\"sidebar\" i] span, [class*=\"task\" i] span",
  exclude: "pre, code, .hljs, .katex, .math, [class*=\"math\" i], .monaco-editor, .cm-editor, .xterm, [id^=\"g-recaptcha-response\"], [id^=\"h-captcha-response\"], .g-recaptcha-response",
  editableSelector: ".ProseMirror[contenteditable=\"true\"], textarea",
  numberedLists: true,
  css: `
    @font-face {
      font-family: 'Vazirmatn';
      src: url({{VAZIR_FONT}}) format('woff2');
      font-weight: 100 900;
      font-style: normal;
      font-display: swap;
      unicode-range: U+0600-06FF, U+0750-077F, U+08A0-08FF, U+FB50-FDFF, U+FE70-FEFF, U+200C-200F;
    }
    @font-face {
      font-family: 'Estedad';
      src: url({{ESTEDAD_FONT}}) format('woff2');
      font-weight: 100 900;
      font-style: normal;
      font-display: swap;
      unicode-range: U+0600-06FF, U+0750-077F, U+08A0-08FF, U+FB50-FDFF, U+FE70-FEFF, U+200C-200F;
    }
    @font-face {
      font-family: 'Sahel';
      src: url({{SAHEL_FONT}}) format('woff2');
      font-weight: 100 900;
      font-style: normal;
      font-display: swap;
      unicode-range: U+0600-06FF, U+0750-077F, U+08A0-08FF, U+FB50-FDFF, U+FE70-FEFF, U+200C-200F;
    }
    @font-face {
      font-family: 'Arad';
      src: url({{ARAD_FONT}}) format('woff2');
      font-weight: 100 900;
      font-style: normal;
      font-display: swap;
      unicode-range: U+0600-06FF, U+0750-077F, U+08A0-08FF, U+FB50-FDFF, U+FE70-FEFF, U+200C-200F;
    }
    @font-face {
      font-family: 'Mikhak';
      src: url({{MIKHAK_FONT}}) format('woff2');
      font-weight: 100 900;
      font-style: normal;
      font-display: swap;
      unicode-range: U+0600-06FF, U+0750-077F, U+08A0-08FF, U+FB50-FDFF, U+FE70-FEFF, U+200C-200F;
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
      --rc-font: 'Estedad', -apple-system, BlinkMacSystemFont, "Segoe UI Variable Display", "Segoe UI", Helvetica, Arial, sans-serif;
      --rc-font-size: 15px;
      --rc-line-height: 1.8;
    }
    :root[data-rc-font="vazirmatn"] { --rc-font: 'Vazirmatn', -apple-system, BlinkMacSystemFont, "Segoe UI Variable Display", "Segoe UI", Helvetica, Arial, sans-serif; }
    :root[data-rc-font="estedad"]   { --rc-font: 'Estedad', -apple-system, BlinkMacSystemFont, "Segoe UI Variable Display", "Segoe UI", Helvetica, Arial, sans-serif; }
    :root[data-rc-font="sahel"]     { --rc-font: 'Sahel', -apple-system, BlinkMacSystemFont, "Segoe UI Variable Display", "Segoe UI", Helvetica, Arial, sans-serif; }
    :root[data-rc-font="arad"]      { --rc-font: 'Arad', -apple-system, BlinkMacSystemFont, "Segoe UI Variable Display", "Segoe UI", Helvetica, Arial, sans-serif; }
    :root[data-rc-font="mikhak"]    { --rc-font: 'Mikhak', -apple-system, BlinkMacSystemFont, "Segoe UI Variable Display", "Segoe UI", Helvetica, Arial, sans-serif; }
    :root[data-rc-font="dastkhat"]  { --rc-font: 'Dastkhat', -apple-system, BlinkMacSystemFont, "Segoe UI Variable Display", "Segoe UI", Helvetica, Arial, sans-serif; }
    :root[data-rc-font="custom"]    { --rc-font: var(--rc-custom-font, 'Estedad'), -apple-system, BlinkMacSystemFont, "Segoe UI Variable Display", "Segoe UI", Helvetica, Arial, sans-serif; }

    .bidi-scope .rc-done:not(pre):not(code):not(pre *):not(code *):not(.katex):not(.katex *):not(.math):not(.math *),
    .bidi-scope .rc-done :not(svg):not(pre):not(code):not(pre *):not(code *):not(.katex):not(.katex *):not(.math):not(.math *),
    .limited-markdown-content.rc-done[dir="rtl"],
    .limited-markdown-content.rc-done[dir="rtl"] :not(svg):not(pre):not(code):not(pre *):not(code *),
    .chat-message-body.rc-done[dir="rtl"],
    .chat-message-body.rc-done[dir="rtl"] :not(svg):not(pre):not(code):not(pre *):not(code *),
    .rc-done[dir="rtl"]:not(pre):not(code) {
      font-family: var(--rc-font) !important;
    }

    .bidi-scope p.rc-done[dir="rtl"],
    .bidi-scope li.rc-done[dir="rtl"],
    .bidi-scope blockquote.rc-done[dir="rtl"],
    .bidi-scope th.rc-done[dir="rtl"],
    .bidi-scope td.rc-done[dir="rtl"],
    .limited-markdown-content li[dir="rtl"],
    .limited-markdown-content p[dir="rtl"] {
      font-size: var(--rc-font-size) !important;
      line-height: var(--rc-line-height) !important;
    }

    .rc-input[dir="rtl"],
    .rc-input[dir="rtl"] p {
      font-family: var(--rc-font) !important;
      direction: rtl !important;
      text-align: right !important;
      unicode-bidi: plaintext;
    }

    /* Fix clipped Persian task titles in left sidebar */
    [class*="nav-tab"] div.overflow-hidden:has(.rc-done[dir="rtl"]),
    [class*="nav-tab"] div.min-w-0:has(> span.rc-done[dir="rtl"]) {
      direction: rtl !important;
      min-width: 0 !important;
      max-width: 100% !important;
      overflow: hidden !important;
    }
    [class*="nav-tab"] span.rc-done[dir="rtl"],
    aside span.rc-done[dir="rtl"],
    nav span.rc-done[dir="rtl"] {
      font-family: var(--rc-font) !important;
      display: block !important;
      width: 100% !important;
      max-width: 100% !important;
      overflow: hidden !important;
      text-overflow: ellipsis !important;
      white-space: nowrap !important;
      direction: rtl !important;
      text-align: right !important;
      unicode-bidi: isolate !important;
    }

    .bidi-scope [dir="rtl"],
    .rc-done[dir="rtl"] {
      direction: rtl !important;
      text-align: right !important;
    }

    .bidi-scope ol[dir="rtl"],
    ol.bidi-scope-list[dir="rtl"],
    ol[dir="rtl"] {
      font-family: var(--rc-font) !important;
      direction: rtl !important;
      text-align: right !important;
      list-style-type: persian !important;
      padding-inline-start: 28px !important;
      padding-inline-end: 0 !important;
    }
    .bidi-scope ol[dir="rtl"] li,
    ol.bidi-scope-list[dir="rtl"] li,
    ol[dir="rtl"] li {
      font-family: var(--rc-font) !important;
      direction: rtl !important;
      text-align: right !important;
      list-style-type: persian !important;
    }
    .bidi-scope ul[dir="rtl"],
    ul.bidi-scope-list[dir="rtl"],
    ul[dir="rtl"] {
      font-family: var(--rc-font) !important;
      direction: rtl !important;
      text-align: right !important;
      padding-inline-start: 24px !important;
      padding-inline-end: 0 !important;
    }

    .bidi-scope table[dir="rtl"],
    table[dir="rtl"] {
      font-family: var(--rc-font) !important;
      direction: rtl !important;
      text-align: right !important;
    }
    .bidi-scope [class*="group/table"]:has(table[dir="rtl"]),
    [class*="group/table"]:has(table[dir="rtl"]) {
      margin-left: auto !important;
      margin-right: 0 !important;
    }
    .bidi-scope table[dir="rtl"] thead tr:first-child th:first-child,
    table[dir="rtl"] thead tr:first-child th:first-child {
      border-top-left-radius: 0 !important;
      border-top-right-radius: 0.5rem !important;
    }
    .bidi-scope table[dir="rtl"] thead tr:first-child th:last-child,
    table[dir="rtl"] thead tr:first-child th:last-child {
      border-top-right-radius: 0 !important;
      border-top-left-radius: 0.5rem !important;
    }
    .bidi-scope table[dir="rtl"] th,
    .bidi-scope table[dir="rtl"] td,
    table[dir="rtl"] th,
    table[dir="rtl"] td {
      font-family: var(--rc-font) !important;
      direction: rtl !important;
      text-align: right !important;
    }

    .bidi-scope blockquote[dir="rtl"],
    blockquote.rc-done[dir="rtl"] {
      border-inline-start: 4px solid rgba(150, 150, 150, 0.5) !important;
      border-inline-end: none !important;
      padding-inline-start: 16px !important;
      padding-inline-end: 0 !important;
      direction: rtl !important;
      text-align: right !important;
    }

    .bidi-scope pre,
    .bidi-scope pre *,
    .monaco-editor,
    .cm-editor,
    .xterm {
      direction: ltr !important;
      unicode-bidi: isolate !important;
      text-align: left !important;
    }
    .bidi-scope code:not(pre code):not(.rc-inline-code-rtl),
    .bidi-scope .katex,
    .bidi-scope .math,
    .bidi-scope [class*="math" i] {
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
