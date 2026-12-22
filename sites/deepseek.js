/* ============================================================
   RustChin: DeepSeek site config
   Widens the chat frame ~50% and applies Persian numbering.
   ============================================================ */

RustChin.start({
  siteId: "deepseek",
  host: "chat.deepseek.com",
  containers: ".ds-message, .ds-markdown",
  // Your own sent-prompt bubble is a plain <div> directly inside
  // .ds-message (no <p> tag), so it's invisible to the normal p/li/etc
  // scan. Sidebar/reasoning selectors are direct text targets only;
  // getDirection() keeps non-Persian UI untouched.
  extraSelector:
    ".ds-message > div, a[href^='/a/chat/s/'] div.c08e6e93, a[href^='/a/chat/s/'] > div:not(.ds-focus-ring):not([class*='button' i]):not([class*='icon' i]), [class*='conversation' i] [class*='title' i], [class*='chat' i] [class*='title' i], [class*='session' i] [class*='title' i], [class*='think' i], [class*='reason' i]",
  exclude: "pre, code, .katex, .math, [class*='math' i]",
  editableSelector:
    'textarea, input, [contenteditable="true"]',
  numberedLists: true,
  css: `
    @font-face {
      font-family: 'Vazirmatn';
      src: url({{VAZIR_FONT}}) format('woff2');
      font-weight: 100 900;
      font-style: normal;
      font-display: swap;
      /* Only Persian/Arabic code points use this font. Latin letters,
         digits, punctuation, code, etc. fall through to the next font in
         the stack below automatically, per character, even mid-sentence. */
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
    :root[data-rc-font="estedad"] {
      --rc-font: 'Estedad', system-ui, sans-serif;
    }
    :root[data-rc-font="sahel"] {
      --rc-font: 'Sahel', system-ui, sans-serif;
    }
    :root[data-rc-font="arad"] {
      --rc-font: 'Arad', system-ui, sans-serif;
    }
    :root[data-rc-font="mikhak"] {
      --rc-font: 'Mikhak', system-ui, sans-serif;
    }
    :root[data-rc-font="dastkhat"] {
      --rc-font: 'Dastkhat', system-ui, sans-serif;
    }
    :root[data-rc-font="custom"] {
      --rc-font: var(--rc-custom-font, 'Vazirmatn'), system-ui, sans-serif;
    }

    .bidi-scope code:not(pre code) {
      direction: ltr !important;
      unicode-bidi: isolate !important;
      display: inline-block;
    }

    /* Apply active font (--rc-font) to all processed content.
       Since Vazirmatn/Estedad define unicode-range strictly for Persian/Arabic
       code points (U+0600-06FF, etc.), Latin characters naturally fall through
       without distorting English typography. */
    .bidi-scope .rc-done:not(code):not(pre):not(.ds-icon):not(.ds-icon *):not(.katex):not(.katex *):not(.math):not(.math),
    .bidi-scope .rc-done :not(svg):not(code):not(pre):not(.ds-icon):not(.ds-icon *):not(.katex):not(.katex *):not(.math):not(.math),
    .rc-done:not(code):not(pre):not(.ds-icon):not(.ds-icon *):not(.katex):not(.katex *):not(.math):not(.math),
    .rc-done :not(svg):not(code):not(pre):not(.ds-icon):not(.ds-icon *):not(.katex):not(.katex *):not(.math):not(.math) {
      font-family: var(--rc-font) !important;
    }

    /* Typography metrics for RTL content */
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

    /* Prompt/textarea areas: the live-input handler marks these with .rc-input
       instead of .rc-done, so a separate rule is needed for active font. */
    .rc-input[dir="rtl"] {
      font-family: var(--rc-font) !important;
    }

    /* Widen DeepSeek's chat frame (~50% larger). */
    :root {
      --message-list-max-width: 1200px !important;
    }

    /* DeepSeek chat-history titles. Keep this gated by rc-done+RTL so
       English titles and action/menu wrappers are not visually flipped. */
    a[href^="/a/chat/s/"] div.c08e6e93.rc-done[dir="rtl"],
    a[href^="/a/chat/s/"] > div.rc-done[dir="rtl"]:not(.ds-focus-ring):not([class*="button" i]):not([class*="icon" i]) {
      display: block !important;
      width: 100% !important;
      direction: rtl !important;
      unicode-bidi: isolate !important;
      text-align: right !important;
    }

    /* Persian numbering for RTL ordered lists; <ul> stays disc. */
    .bidi-scope ol[dir="rtl"],
    ol.bidi-scope-list[dir="rtl"],
    ol[dir="rtl"] {
      direction: rtl !important;
      text-align: right !important;
      list-style-type: persian !important;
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
    }
    .bidi-scope ul { list-style-type: disc !important; }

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
    .bidi-scope blockquote[dir="rtl"],
    blockquote.rc-done[dir="rtl"],
    .bidi-scope blockquote {
      border-inline-start: 4px solid rgba(150,150,150,0.5) !important;
      border-inline-end: none !important;
      padding-inline-start: 16px !important;
      direction: rtl !important;
      text-align: right !important;
    }
    .bidi-scope pre, .bidi-scope code:not(.rc-inline-code-rtl),
    .bidi-scope pre *, .bidi-scope code:not(.rc-inline-code-rtl) * {
      direction: ltr !important;
      unicode-bidi: isolate !important;
    }

    .bidi-scope .katex,
    .bidi-scope .math,
    .bidi-scope [class*='math' i],
    .bidi-scope code:not(pre code):not(.rc-inline-code-rtl) {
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
    /* Math (.katex/math) is already excluded from the global rule above.
       Do NOT override its font-family: KaTeX picks its own size variants
       per symbol; forcing one font breaks large operators like ∫. */
  `,
});
