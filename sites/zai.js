/* ============================================================
   RustChin: Z.ai (chat.z.ai) site config
   Targets .chat-user, .chat-assistant, and .markdown-prose
   containers plus #chat-input live direction.
   ============================================================ */

RustChin.start({
  siteId: "zai",
  host: "chat.z.ai",
  containers: ".chat-user, .chat-assistant, .markdown-prose, .markdown-body, .prose",
  extraSelector:
    "#sidebar [data-slot='sidebar-label'], #sidebar [data-slot='sidebar-menu-button'] span, #sidebar button span, #sidebar button div, #sidebar a, #sidebar a span, #sidebar .truncate, [id*='sidebar' i] a, [id*='sidebar' i] .truncate, [class*='sidebar' i] a, [class*='sidebar' i] .truncate, aside a, aside .truncate, nav .truncate, a[href^='/c/'], [class*='think' i] p, [class*='reason' i] p",
  exclude: "pre, code, .katex, .katex-display, .math, [class*='math' i], .buttons",
  editableSelector: 'textarea#chat-input, textarea, [contenteditable="true"]',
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

    .bidi-scope .rc-done:not(code):not(pre):not(.katex):not(.katex *):not(.math):not(.math *),
    .bidi-scope .rc-done :not(svg):not(code):not(pre):not(.katex):not(.katex *):not(.math):not(.math *),
    .rc-done:not(code):not(pre):not(.katex):not(.katex *):not(.math):not(.math *),
    .rc-done :not(svg):not(code):not(pre):not(.katex):not(.katex *):not(.math):not(.math *) {
      font-family: var(--rc-font) !important;
    }

    .bidi-scope p.rc-done[dir="rtl"],
    .bidi-scope li.rc-done[dir="rtl"],
    .bidi-scope blockquote.rc-done[dir="rtl"],
    .chat-user.rc-done[dir="rtl"],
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

    textarea#chat-input.rc-input[dir="rtl"],
    textarea.rc-input[dir="rtl"],
    .rc-input[dir="rtl"] {
      font-family: var(--rc-font) !important;
      font-size: var(--rc-font-size) !important;
      line-height: var(--rc-line-height) !important;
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
    #sidebar .rc-done[dir="rtl"],
    aside .rc-done[dir="rtl"],
    nav .rc-done[dir="rtl"],
    [id*="sidebar" i] .rc-done[dir="rtl"],
    [class*="sidebar" i] .rc-done[dir="rtl"],
    a[href^="/c/"] .rc-done[dir="rtl"],
    a[href^="/c/"].rc-done[dir="rtl"] {
      unicode-bidi: isolate !important;
      direction: rtl !important;
      text-align: right !important;
      font-family: var(--rc-font) !important;
    }

    #sidebar [data-slot="sidebar-menu-button"]:has(.rc-done[dir="rtl"]),
    #sidebar button:has(.rc-done[dir="rtl"]),
    #sidebar a:has(.rc-done[dir="rtl"]) {
      width: 100% !important;
      direction: rtl !important;
      text-align: right !important;
    }

    #sidebar [data-slot="sidebar-label"].rc-done[dir="rtl"],
    #sidebar .truncate.rc-done[dir="rtl"],
    aside .truncate.rc-done[dir="rtl"],
    nav .truncate.rc-done[dir="rtl"],
    [id*="sidebar" i] .truncate.rc-done[dir="rtl"],
    [class*="sidebar" i] .truncate.rc-done[dir="rtl"],
    [id*="sidebar" i] a.rc-done[dir="rtl"],
    [class*="sidebar" i] a.rc-done[dir="rtl"],
    a[href^="/c/"] .rc-done[dir="rtl"],
    a[href^="/c/"].rc-done[dir="rtl"] {
      display: block !important;
      width: 100% !important;
      max-width: 100% !important;
      min-width: 0 !important;
      flex: 1 1 0% !important;
      overflow: hidden !important;
      text-overflow: ellipsis !important;
      white-space: nowrap !important;
      direction: rtl !important;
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
    .bidi-scope pre *,
    .bidi-scope code:not(.rc-inline-code-rtl) * {
      direction: ltr !important;
      unicode-bidi: isolate !important;
      text-align: left !important;
    }

    .bidi-scope code:not(pre code):not(.rc-inline-code-rtl),
    .bidi-scope .katex,
    .bidi-scope .math,
    .bidi-scope [class*='math' i] {
      direction: ltr !important;
      unicode-bidi: isolate !important;
      display: inline-block;
    }
  `,
});
