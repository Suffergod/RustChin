/* ============================================================
   RustChin: Monica (monica.im) site config
   Preserves native system Latin font stack; adds Persian
   Estedad font switching, RTL tables/lists/blockquotes,
   suggested follow-up arrow flip, and LTR pre/code/math.
   ============================================================ */

RustChin.start({
  siteId: "monica",
  host: "monica.im",
  containers: "[class*=\"chat-reply\"], [class*=\"chat-question\"], [class*=\"markdown\"], .prose",
  extraSelector: "[class*=\"suggested-follow-ups\"] button[class*=\"item--\"], [class*=\"suggested-follow-ups\"] span[class*=\"text--\"], aside span, nav span, div[class*=\"recent\"] span, div[class*=\"conv\"] span",
  exclude: "pre, code, .hljs, .katex, .math, [class*=\"math\" i], .monaco-editor, .cm-editor, .xterm, [id^=\"g-recaptcha-response\"], [id^=\"h-captcha-response\"], .g-recaptcha-response",
  editableSelector: "textarea.ant-input, textarea, [contenteditable=\"true\"]",
  numberedLists: true,
  css: `
    @font-face { font-family: 'Vazirmatn'; src: url({{VAZIR_FONT}}) format('woff2'); font-weight: 100 900; font-style: normal; font-display: swap; unicode-range: U+0600-06FF, U+0750-077F, U+08A0-08FF, U+FB50-FDFF, U+FE70-FEFF, U+200C-200F; }
    @font-face { font-family: 'Estedad'; src: url({{ESTEDAD_FONT}}) format('woff2'); font-weight: 100 900; font-style: normal; font-display: swap; unicode-range: U+0600-06FF, U+0750-077F, U+08A0-08FF, U+FB50-FDFF, U+FE70-FEFF, U+200C-200F; }
    @font-face { font-family: 'Sahel'; src: url({{SAHEL_FONT}}) format('woff2'); font-weight: 100 900; font-style: normal; font-display: swap; unicode-range: U+0600-06FF, U+0750-077F, U+08A0-08FF, U+FB50-FDFF, U+FE70-FEFF, U+200C-200F; }
    @font-face { font-family: 'Arad'; src: url({{ARAD_FONT}}) format('woff2'); font-weight: 100 900; font-style: normal; font-display: swap; unicode-range: U+0600-06FF, U+0750-077F, U+08A0-08FF, U+FB50-FDFF, U+FE70-FEFF, U+200C-200F; }
    @font-face { font-family: 'Mikhak'; src: url({{MIKHAK_FONT}}) format('woff2'); font-weight: 100 900; font-style: normal; font-display: swap; unicode-range: U+0600-06FF, U+0750-077F, U+08A0-08FF, U+FB50-FDFF, U+FE70-FEFF, U+200C-200F; }
    @font-face { font-family: 'Dastkhat'; src: url({{DASTKHAT_FONT}}) format('woff2'); font-weight: 100 900; font-style: normal; font-display: swap; unicode-range: U+0600-06FF, U+0750-077F, U+08A0-08FF, U+FB50-FDFF, U+FE70-FEFF, U+200C-200F; }

    :root {
      --rc-font: 'Estedad', -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif;
      --rc-font-size: 15px;
      --rc-line-height: 1.8;
    }
    :root[data-rc-font="vazirmatn"] { --rc-font: 'Vazirmatn', -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif; }
    :root[data-rc-font="estedad"]   { --rc-font: 'Estedad', -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif; }
    :root[data-rc-font="sahel"]     { --rc-font: 'Sahel', -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif; }
    :root[data-rc-font="arad"]      { --rc-font: 'Arad', -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif; }
    :root[data-rc-font="mikhak"]    { --rc-font: 'Mikhak', -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif; }
    :root[data-rc-font="dastkhat"]  { --rc-font: 'Dastkhat', -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif; }
    :root[data-rc-font="custom"]    { --rc-font: var(--rc-custom-font, 'Estedad'), -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif; }

    .bidi-scope .rc-done:not(pre):not(code):not(pre *):not(code *):not(.katex):not(.katex *):not(.math):not(.math *),
    .bidi-scope .rc-done :not(svg):not(pre):not(code):not(pre *):not(code *):not(.katex):not(.katex *):not(.math):not(.math *),
    .rc-done[dir="rtl"]:not(pre):not(code) {
      font-family: var(--rc-font) !important;
    }

    .bidi-scope p.rc-done[dir="rtl"],
    .bidi-scope li.rc-done[dir="rtl"],
    .bidi-scope blockquote.rc-done[dir="rtl"],
    .bidi-scope th.rc-done[dir="rtl"],
    .bidi-scope td.rc-done[dir="rtl"] {
      font-size: var(--rc-font-size) !important;
      line-height: var(--rc-line-height) !important;
    }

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

    /* Suggested follow-up chips: align RTL text cleanly & mirror arrow icon */
    [class*="suggested-follow-ups"] button[class*="item--"].rc-done[dir="rtl"],
    [class*="suggested-follow-ups"] button[class*="item--"]:has(.rc-done[dir="rtl"]) {
      direction: rtl !important;
      text-align: right !important;
      font-family: var(--rc-font) !important;
    }
    [class*="suggested-follow-ups"] button[class*="item--"].rc-done[dir="rtl"] > svg,
    [class*="suggested-follow-ups"] button[class*="item--"]:has(.rc-done[dir="rtl"]) > svg {
      transform: scaleX(-1) !important;
      flex-shrink: 0 !important;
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
