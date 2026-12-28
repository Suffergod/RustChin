/* ============================================================
   RustChin: Felo (felo.ai) site config
   Preserves Poppins / Noto Sans; fixes scrambled RTL top
   user query heading, Persian ordered lists/tables, and keeps
   p.text-felo-text-2 + lucide-dot styling intact.
   ============================================================ */

RustChin.start({
  siteId: "felo",
  host: "felo.ai",
  containers: "[class*=\"markdown_markdown\"], .prose, [class*=\"markdown\"]",
  extraSelector: "h1.flex, h1 > div.overflow-hidden, h1 div.relative, aside span, aside a, div.line-clamp-1, div.text-felo-text-1, div.left-topic-container span, span.flex.items-center, p.text-felo-text-2",
  exclude: "pre, code, .hljs, .katex, .math, [class*=\"math\" i], .monaco-editor, .cm-editor, .xterm, [id^=\"g-recaptcha-response\"], [id^=\"h-captcha-response\"], .g-recaptcha-response",
  editableSelector: "textarea",
  numberedLists: true,
  css: `
    @font-face { font-family: 'Vazirmatn'; src: url({{VAZIR_FONT}}) format('woff2'); font-weight: 100 900; font-style: normal; font-display: swap; unicode-range: U+0600-06FF, U+0750-077F, U+08A0-08FF, U+FB50-FDFF, U+FE70-FEFF, U+200C-200F; }
    @font-face { font-family: 'Estedad'; src: url({{ESTEDAD_FONT}}) format('woff2'); font-weight: 100 900; font-style: normal; font-display: swap; unicode-range: U+0600-06FF, U+0750-077F, U+08A0-08FF, U+FB50-FDFF, U+FE70-FEFF, U+200C-200F; }
    @font-face { font-family: 'Sahel'; src: url({{SAHEL_FONT}}) format('woff2'); font-weight: 100 900; font-style: normal; font-display: swap; unicode-range: U+0600-06FF, U+0750-077F, U+08A0-08FF, U+FB50-FDFF, U+FE70-FEFF, U+200C-200F; }
    @font-face { font-family: 'Arad'; src: url({{ARAD_FONT}}) format('woff2'); font-weight: 100 900; font-style: normal; font-display: swap; unicode-range: U+0600-06FF, U+0750-077F, U+08A0-08FF, U+FB50-FDFF, U+FE70-FEFF, U+200C-200F; }
    @font-face { font-family: 'Mikhak'; src: url({{MIKHAK_FONT}}) format('woff2'); font-weight: 100 900; font-style: normal; font-display: swap; unicode-range: U+0600-06FF, U+0750-077F, U+08A0-08FF, U+FB50-FDFF, U+FE70-FEFF, U+200C-200F; }
    @font-face { font-family: 'Dastkhat'; src: url({{DASTKHAT_FONT}}) format('woff2'); font-weight: 100 900; font-style: normal; font-display: swap; unicode-range: U+0600-06FF, U+0750-077F, U+08A0-08FF, U+FB50-FDFF, U+FE70-FEFF, U+200C-200F; }

    :root {
      --rc-font: 'Estedad', Poppins, "Noto Sans", system-ui, -apple-system, sans-serif;
      --rc-font-size: 15px;
      --rc-line-height: 1.8;
    }
    :root[data-rc-font="vazirmatn"] { --rc-font: 'Vazirmatn', Poppins, "Noto Sans", system-ui, -apple-system, sans-serif; }
    :root[data-rc-font="estedad"]   { --rc-font: 'Estedad', Poppins, "Noto Sans", system-ui, -apple-system, sans-serif; }
    :root[data-rc-font="sahel"]     { --rc-font: 'Sahel', Poppins, "Noto Sans", system-ui, -apple-system, sans-serif; }
    :root[data-rc-font="arad"]      { --rc-font: 'Arad', Poppins, "Noto Sans", system-ui, -apple-system, sans-serif; }
    :root[data-rc-font="mikhak"]    { --rc-font: 'Mikhak', Poppins, "Noto Sans", system-ui, -apple-system, sans-serif; }
    :root[data-rc-font="dastkhat"]  { --rc-font: 'Dastkhat', Poppins, "Noto Sans", system-ui, -apple-system, sans-serif; }
    :root[data-rc-font="custom"]    { --rc-font: var(--rc-custom-font, 'Estedad'), Poppins, "Noto Sans", system-ui, -apple-system, sans-serif; }

    .bidi-scope .rc-done:not(pre):not(code):not(pre *):not(code *):not(.katex):not(.katex *):not(.math):not(.math *),
    .bidi-scope .rc-done :not(svg):not(pre):not(code):not(pre *):not(code *):not(.katex):not(.katex *):not(.math):not(.math *),
    .rc-done[dir="rtl"]:not(pre):not(code) {
      font-family: var(--rc-font) !important;
    }

    /* Fix scrambled RTL top user query heading & sticky bar */
    h1.rc-done[dir="rtl"],
    h1.flex:has(.rc-done[dir="rtl"]),
    h1 .rc-done[dir="rtl"],
    div.line-clamp-1.rc-done[dir="rtl"] {
      direction: rtl !important;
      text-align: right !important;
      unicode-bidi: isolate !important;
      font-family: var(--rc-font) !important;
    }
    div.line-clamp-1.rc-done[dir="rtl"] {
      overflow: hidden !important;
      text-overflow: ellipsis !important;
    }

    p.text-felo-text-2.rc-done[dir="rtl"],
    p.text-felo-text-2:has(.rc-done[dir="rtl"]) {
      direction: rtl !important;
      text-align: right !important;
      justify-content: flex-start !important;
      font-family: var(--rc-font) !important;
    }
    p.text-felo-text-2.rc-done[dir="rtl"] > span,
    p.text-felo-text-2:has(.rc-done[dir="rtl"]) > span {
      direction: rtl !important;
      text-align: right !important;
      gap: 2px !important;
      font-family: var(--rc-font) !important;
    }
    p.text-felo-text-2.rc-done[dir="rtl"] svg.lucide-dot,
    p.text-felo-text-2:has(.rc-done[dir="rtl"]) svg.lucide-dot {
      flex-shrink: 0 !important;
      width: 18px !important;
      height: 18px !important;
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
