/* ============================================================
   RustChin: Google Search & AI Mode (www.google.com, google.com)
   Minimal, surgical, scoped strictly to www.google.com / google.com
   (never *.google.com so Gemini, Gmail, AI Studio, Translate, Flow
   and Notebook remain independent).
   Preserves Google Sans, STIXTwoMath, URL breadcrumbs (LTR), and
   native search result heading sizes while fixing Persian typography
   and RTL alignment across Search, AI Overview, and AI Mode (udm=50).
   ============================================================ */

RustChin.start({
  siteId: "google",
  host: "www.google.com",
  altHost: "google.com",
  containers:
    "#rso, #search, .mZJni, .pWvJNd, .FkX2oe, .Zkbeff, .n6owBd, .ZLzG0d, [data-attrid], [role='main'], [role='listbox'], .Se0jFd, [role='heading'].VndcI",
  extraSelector:
    "#rso h3, .VwiC3b, [data-sncf], .IsZvec, .hgKElc, .n6owBd, .ZLzG0d, .iNqyIf, .Se0jFd, span[role='heading'].VndcI, [role='listbox'] li, [role='option']",
  exclude:
    "nav, footer, cite, .tjvcx, .qLRx3b, .TbwUpd, .byrV5b, .material-icons, .google-material-icons, [class*='material-symbols'], pre, code, .hljs, .katex, .math, mjx-container, svg, button[aria-haspopup]",
  editableSelector:
    "textarea[name='q'], input[name='q'], textarea.ITIRGe, textarea[aria-label*='Ask' i], textarea:not([aria-hidden='true']), [contenteditable='true'][role='textbox']",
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
      --rc-font: 'Estedad', 'Google Sans', Arial, sans-serif, 'Noto Color Emoji';
      --rc-font-size: 15px;
      --rc-line-height: 1.8;
    }
    :root[data-rc-font="vazirmatn"] { --rc-font: 'Vazirmatn', 'Google Sans', Arial, sans-serif, 'Noto Color Emoji'; }
    :root[data-rc-font="estedad"]   { --rc-font: 'Estedad', 'Google Sans', Arial, sans-serif, 'Noto Color Emoji'; }
    :root[data-rc-font="sahel"]     { --rc-font: 'Sahel', 'Google Sans', Arial, sans-serif, 'Noto Color Emoji'; }
    :root[data-rc-font="arad"]      { --rc-font: 'Arad', 'Google Sans', Arial, sans-serif, 'Noto Color Emoji'; }
    :root[data-rc-font="mikhak"]    { --rc-font: 'Mikhak', 'Google Sans', Arial, sans-serif, 'Noto Color Emoji'; }
    :root[data-rc-font="dastkhat"]  { --rc-font: 'Dastkhat', 'Google Sans', Arial, sans-serif, 'Noto Color Emoji'; }
    :root[data-rc-font="custom"]    { --rc-font: var(--rc-custom-font, 'Estedad'), 'Google Sans', Arial, sans-serif, 'Noto Color Emoji'; }

    /* Page-wide unicode-range-safe Persian font upgrade (keeps English in Google Sans) */
    html,
    body,
    #rso,
    #rso span:not(.material-icons):not(.google-material-icons):not([class*="material-symbols"]),
    #rso div:not(.katex):not(.katex *):not(mjx-container):not(mjx-container *),
    #rso a,
    #search,
    [role="main"],
    [role="main"] p,
    [role="main"] li,
    [role="main"] td,
    [role="main"] th,
    [role="main"] span:not(.material-icons):not(.google-material-icons):not([class*="material-symbols"]):not(.katex *),
    .VuuXrf,
    .stuLp,
    .Se0jFd,
    [role="listbox"],
    textarea[name="q"],
    input[name="q"],
    textarea.ITIRGe,
    .bidi-scope .rc-done,
    .rc-done {
      font-family: var(--rc-font) !important;
    }

    /* Readable font-size, weight & line-height only on AI Overview / AI Mode prose */
    .mZJni .rc-done[dir="rtl"],
    .Zkbeff .rc-done[dir="rtl"],
    .n6owBd.rc-done[dir="rtl"],
    .iNqyIf.rc-done[dir="rtl"] {
      font-size: var(--rc-font-size) !important;
      line-height: calc(var(--rc-line-height) * 0.95) !important;
      font-weight: var(--rc-font-weight, 400) !important;
    }

    .bidi-scope [dir="rtl"],
    .rc-done[dir="rtl"] {
      direction: rtl !important;
      text-align: right !important;
    }

    .rc-input[dir="rtl"] {
      font-family: var(--rc-font) !important;
      direction: rtl !important;
      text-align: right !important;
    }
    textarea[name="q"].rc-input[dir="rtl"],
    input[name="q"].rc-input[dir="rtl"] {
      padding-inline-start: 10px !important;
      mask-image: none !important;
      -webkit-mask-image: none !important;
    }

    .bidi-scope ol[dir="rtl"],
    ol.bidi-scope-list[dir="rtl"] {
      direction: rtl !important;
      text-align: right !important;
      list-style-type: persian !important;
      padding-inline-start: 22px !important;
      padding-inline-end: 0 !important;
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
      border-inline-start: 3px solid rgba(66, 133, 244, 0.55) !important;
      border-inline-end: none !important;
      border-left: none !important;
      padding-inline-start: 14px !important;
      padding-inline-end: 0 !important;
      direction: rtl !important;
      text-align: right !important;
    }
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

    /* Strict LTR protection for URL breadcrumbs, math, and code blocks */
    cite,
    .TbwUpd,
    .tjvcx,
    .byrV5b {
      direction: ltr !important;
      unicode-bidi: isolate !important;
      text-align: left !important;
    }
    .katex,
    .katex *,
    mjx-container,
    mjx-container * {
      direction: ltr !important;
      unicode-bidi: isolate !important;
      font-family: 'STIXTwoMath-Regular', 'KaTeX_Main', 'Times New Roman', serif !important;
    }
    pre,
    pre *,
    code:not(.rc-inline-code-rtl),
    .bidi-scope pre,
    .bidi-scope pre *,
    .bidi-scope code:not(.rc-inline-code-rtl) {
      direction: ltr !important;
      unicode-bidi: isolate !important;
      text-align: left !important;
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace !important;
    }
  `,
});
