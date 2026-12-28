/* ============================================================
   RustChin: openrouter (openrouter.ai) site config
   Preserves Plus Jakarta Sans & Geist Mono; fixes RTL user
   bubbles, Persian ordered lists, tables, and inline code.
   ============================================================ */

RustChin.start({
  siteId: "openrouter",
  host: "openrouter.ai",
  containers:
    ".text-prose, .prose, [class*=\"markdown\"], [data-testid=\"user-message\"], div.min-w-0.w-full:has(> ol, > ul, > table, > pre, > p)",
  extraSelector:
    "[data-testid=\"user-message\"] p, aside span, aside a, nav a span, [class*=\"sidebar\" i] span",
  exclude:
    "pre, code, .hljs, .katex, .math, [class*=\"math\" i], [id^=\"g-recaptcha-response\"], .g-recaptcha-response",
  editableSelector:
    "textarea[data-testid=\"composer-input\"], textarea",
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
      --rc-font: 'Estedad', 'Plus Jakarta Sans', jakarta, ui-sans-serif, system-ui, -apple-system, sans-serif;
      --rc-font-size: 15px;
      --rc-line-height: 1.8;
    }
    :root[data-rc-font="vazirmatn"] { --rc-font: 'Vazirmatn', 'Plus Jakarta Sans', jakarta, ui-sans-serif, system-ui, -apple-system, sans-serif; }
    :root[data-rc-font="estedad"]   { --rc-font: 'Estedad', 'Plus Jakarta Sans', jakarta, ui-sans-serif, system-ui, -apple-system, sans-serif; }
    :root[data-rc-font="sahel"]     { --rc-font: 'Sahel', 'Plus Jakarta Sans', jakarta, ui-sans-serif, system-ui, -apple-system, sans-serif; }
    :root[data-rc-font="arad"]      { --rc-font: 'Arad', 'Plus Jakarta Sans', jakarta, ui-sans-serif, system-ui, -apple-system, sans-serif; }
    :root[data-rc-font="mikhak"]    { --rc-font: 'Mikhak', 'Plus Jakarta Sans', jakarta, ui-sans-serif, system-ui, -apple-system, sans-serif; }
    :root[data-rc-font="dastkhat"]  { --rc-font: 'Dastkhat', 'Plus Jakarta Sans', jakarta, ui-sans-serif, system-ui, -apple-system, sans-serif; }
    :root[data-rc-font="custom"]    { --rc-font: var(--rc-custom-font, 'Estedad'), 'Plus Jakarta Sans', jakarta, ui-sans-serif, system-ui, -apple-system, sans-serif; }

    .bidi-scope .rc-done:not(pre):not(code):not(pre *):not(code *):not(.katex):not(.katex *):not(math):not(.math),
    .bidi-scope .rc-done :not(pre):not(code):not(pre *):not(code *):not(.katex):not(.katex *):not(math):not(.math),
    [data-testid="user-message"]:has(.rc-done[dir="rtl"]),
    [data-testid="user-message"]:has(.rc-done[dir="rtl"]) p {
      font-family: var(--rc-font) !important;
    }

    [data-testid="user-message"]:has(.rc-done[dir="rtl"]) {
      direction: rtl !important;
      text-align: right !important;
      align-items: flex-end !important;
    }

    .bidi-scope .rc-done p:not(pre *):not(code *),
    .bidi-scope .rc-done li:not(pre *):not(code *),
    .bidi-scope .rc-done blockquote:not(pre *):not(code *),
    .bidi-scope .rc-done th:not(pre *):not(code *),
    .bidi-scope .rc-done td:not(pre *):not(code *),
    .bidi-scope p.rc-done:not(pre *):not(code *),
    .bidi-scope li.rc-done:not(pre *):not(code *),
    .bidi-scope blockquote.rc-done:not(pre *):not(code *) {
      font-size: var(--rc-font-size) !important;
      line-height: var(--rc-line-height) !important;
    }

    .rc-input[dir="rtl"] {
      font-family: var(--rc-font) !important;
      direction: rtl !important;
      text-align: right !important;
    }
    textarea.rc-input[dir="rtl"] {
      font-size: var(--rc-font-size) !important;
      line-height: var(--rc-line-height) !important;
    }

    .bidi-scope pre,
    .bidi-scope pre *,
    pre,
    pre code {
      font-family: geistMono, ui-monospace, SFMono-Regular, 'Roboto Mono', Menlo, monospace !important;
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
    .bidi-scope code:not(pre code):not(.rc-inline-code-rtl) {
      font-family: geistMono, ui-monospace, SFMono-Regular, 'Roboto Mono', Menlo, monospace !important;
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

    .bidi-scope blockquote[dir="rtl"],
    blockquote.rc-done[dir="rtl"] {
      border-inline-start: 4px solid rgba(150,150,150,0.5) !important;
      border-inline-end: none !important;
      padding-inline-start: 16px !important;
      padding-inline-end: 0 !important;
      direction: rtl !important;
      text-align: right !important;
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
  `,
});
