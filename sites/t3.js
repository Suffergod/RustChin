/* ============================================================
   RustChin: T3 Chat (t3.chat) site config
   Targets Tailwind .prose message containers, thread links,
   and #chat-input live direction while excluding captcha fields.
   ============================================================ */

RustChin.start({
  siteId: "t3",
  host: "t3.chat",
  containers: ".prose, [class*='unicode-bidi:plaintext']",
  extraSelector:
    "[data-sidebar='content'] a, [data-sidebar='content'] a span, [data-sidebar='content'] a div, [data-sidebar='content'] .truncate, [data-sidebar='sidebar'] a span, [data-sidebar='sidebar'] .truncate, a[href^='/chat/'], a[href^='/chat/'] span, [role='log'] p",
  exclude: "pre, code, .katex, .math, [class*='math' i], [id^='g-recaptcha-response'], [id^='h-captcha-response']",
  editableSelector: 'textarea#chat-input, form textarea, [contenteditable="true"]',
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
      --rc-font: 'Vazirmatn', system-ui, sans-serif;
      --rc-font-size: 15px;
      --rc-line-height: 1.8;
    }
    :root[data-rc-font="estedad"] { --rc-font: 'Estedad', system-ui, sans-serif; }
    :root[data-rc-font="sahel"]   { --rc-font: 'Sahel', system-ui, sans-serif; }
    :root[data-rc-font="arad"]    { --rc-font: 'Arad', system-ui, sans-serif; }
    :root[data-rc-font="mikhak"]  { --rc-font: 'Mikhak', system-ui, sans-serif; }
    :root[data-rc-font="dastkhat"] { --rc-font: 'Dastkhat', system-ui, sans-serif; }
    :root[data-rc-font="custom"]  { --rc-font: var(--rc-custom-font, 'Vazirmatn'), system-ui, sans-serif; }

    .bidi-scope .rc-done:not(code):not(pre):not(.katex):not(.katex *):not(.math):not(.math *),
    .bidi-scope .rc-done :not(svg):not(code):not(pre):not(.katex):not(.katex *):not(.math):not(.math *),
    .rc-done:not(code):not(pre):not(.katex):not(.katex *):not(.math):not(.math *),
    .rc-done :not(svg):not(code):not(pre):not(.katex):not(.katex *):not(.math):not(.math *) {
      font-family: var(--rc-font) !important;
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
    .bidi-scope p.rc-done[dir="rtl"],
    .bidi-scope li.rc-done[dir="rtl"],
    .bidi-scope blockquote.rc-done[dir="rtl"],
    [data-sidebar="content"] .rc-done[dir="rtl"],
    [data-sidebar="sidebar"] a.rc-done[dir="rtl"],
    [data-sidebar="sidebar"] a .rc-done[dir="rtl"],
    a[href^="/chat/"] .rc-done[dir="rtl"],
    a[href^="/chat/"].rc-done[dir="rtl"] {
      unicode-bidi: isolate !important;
      direction: rtl !important;
      text-align: right !important;
      font-family: var(--rc-font) !important;
    }

    [data-sidebar="content"] a:has(.rc-done[dir="rtl"]),
    [data-sidebar="content"] .truncate.rc-done[dir="rtl"],
    [data-sidebar="content"] a span.rc-done[dir="rtl"],
    [data-sidebar="sidebar"] .truncate.rc-done[dir="rtl"] {
      display: block !important;
      width: 100% !important;
      min-width: 0 !important;
      flex: 1 1 0% !important;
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
    blockquote.rc-done[dir="rtl"],
    .bidi-scope blockquote {
      border-inline-start: 4px solid rgba(150, 150, 150, 0.5) !important;
      border-inline-end: none !important;
      padding-inline-start: 16px !important;
      direction: rtl !important;
      text-align: right !important;
    }

    .bidi-scope pre,
    .bidi-scope code,
    .bidi-scope pre *,
    .bidi-scope code * {
      direction: ltr !important;
      unicode-bidi: isolate !important;
      text-align: left !important;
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
