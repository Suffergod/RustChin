/* ============================================================
   RustChin: ChatGPT site config
   Persian numbering for RTL ordered lists; code/math stay LTR.
   ============================================================ */

RustChin.start({
  siteId: "chatgpt",
  host: "chatgpt.com",
  containers:
    "article[data-message-author-role], article, .prose, [class*='prose']:not([class*='not-prose']):not(pre):not(code), .markdown, [class*='message-content'], [data-message-author-role='user'], [data-user-message-bubble], [data-markdown-text-tone='user-message'], .rich-text-user-turn, [data-markdown-text-style='assistant-message'], [data-response-body], [data-talvt-turn-state], nav a, nav li, [data-testid^='history-item']",
  extraSelector:
    "button[data-chat-title-menu='true'] span.block.truncate, [data-message-author-role='user'] [class*='whitespace-pre-wrap'], [data-message-author-role='user'] .user-message-bubble-color > div, [data-message-author-role='user'] p, [data-user-message-bubble] [class*='whitespace-pre-wrap'], [data-user-message-bubble] p, [data-markdown-text-tone='user-message'] p, .rich-text-user-turn p, [data-talvt-turn-state] h3, [data-talvt-turn-state] p, nav a span, [data-testid^='history-item'] span",
  exclude:
    "pre, code, .katex, .math, [class*='math' i], [contenteditable='true'], .ProseMirror, [class*='learning-block'], [class*='learning-block'] *",
  editableSelector:
    'textarea, input, [contenteditable="true"], [contenteditable=""], #prompt-textarea, .ProseMirror',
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
      --rc-font: 'Estedad', ui-sans-serif, system-ui, -apple-system, sans-serif;
      --rc-font-size: 15px;
      --rc-line-height: 1.8;
    }
    :root[data-rc-font="vazirmatn"] { --rc-font: 'Vazirmatn', ui-sans-serif, system-ui, -apple-system, sans-serif; }
    :root[data-rc-font="estedad"] {
      --rc-font: 'Estedad', ui-sans-serif, system-ui, -apple-system, sans-serif;
    }
    :root[data-rc-font="sahel"] {
      --rc-font: 'Sahel', ui-sans-serif, system-ui, -apple-system, sans-serif;
    }
    :root[data-rc-font="arad"] {
      --rc-font: 'Arad', ui-sans-serif, system-ui, -apple-system, sans-serif;
    }
    :root[data-rc-font="mikhak"] {
      --rc-font: 'Mikhak', ui-sans-serif, system-ui, -apple-system, sans-serif;
    }
    :root[data-rc-font="dastkhat"] {
      --rc-font: 'Dastkhat', ui-sans-serif, system-ui, -apple-system, sans-serif;
    }
    :root[data-rc-font="custom"] {
      --rc-font: var(--rc-custom-font, 'Estedad'), ui-sans-serif, system-ui, -apple-system, sans-serif;
    }

    .bidi-scope code:not(pre code) {
      direction: ltr !important;
      unicode-bidi: isolate !important;
      display: inline-block;
    }

    /* Top header chat title (only when RTL/Persian is detected) */
    button[data-chat-title-menu="true"] span.block.truncate.rc-done[dir="rtl"] {
      font-family: var(--rc-font) !important;
      direction: rtl !important;
      unicode-bidi: isolate !important;
      text-align: right !important;
    }

    /* Persian text uses active font (--rc-font); everything else falls through per-char.
       Scoped to RTL-detected text only so English paragraphs, headings, and
       the check glyph keep ChatGPT's native font. Excludes pre/code (monospace,
       including their descendants) and .katex/math (math symbols) so they
       keep their own fonts. */
    .bidi-scope .rc-done:not(pre):not(code):not(pre *):not(code *):not(.katex):not(.katex *):not(math):not(.math):not(i):not([class*="devicon"]):not([class*="codicon"]):not([role="img"]),
    .bidi-scope .rc-done :not(svg):not(pre):not(code):not(pre *):not(code *):not(.katex):not(.katex *):not(math):not(.math):not(i):not([class*="devicon"]):not([class*="codicon"]):not([role="img"]),
    [data-message-author-role='user'] [dir="rtl"]:not(pre):not(code):not(pre *):not(code *),
    [data-message-author-role='user'] .rc-done:not(pre):not(code):not(pre *):not(code *),
    [data-user-message-bubble] [dir="rtl"]:not(pre):not(code):not(pre *):not(code *),
    [data-user-message-bubble] .rc-done:not(pre):not(code):not(pre *):not(code *),
    .rich-text-user-turn [dir="rtl"]:not(pre):not(code):not(pre *):not(code *),
    .rich-text-user-turn .rc-done:not(pre):not(code):not(pre *):not(code *) {
      font-family: var(--rc-font) !important;
    }

    /* Typography metrics for RTL content */
    .bidi-scope .rc-done p:not(pre *):not(code *),
    .bidi-scope .rc-done li:not(pre *):not(code *),
    .bidi-scope .rc-done blockquote:not(pre *):not(code *),
    .bidi-scope .rc-done th:not(pre *):not(code *),
    .bidi-scope .rc-done td:not(pre *):not(code *),
    .bidi-scope p.rc-done:not(pre *):not(code *),
    .bidi-scope li.rc-done:not(pre *):not(code *),
    .bidi-scope blockquote.rc-done:not(pre *):not(code *),
    [data-message-author-role='user'] [class*='whitespace-pre-wrap'][dir="rtl"],
    [data-message-author-role='user'] .rc-done[dir="rtl"],
    [data-user-message-bubble] [class*='whitespace-pre-wrap'][dir="rtl"],
    [data-user-message-bubble] .rc-done[dir="rtl"],
    [data-user-message-bubble] p.rc-done[dir="rtl"],
    .rich-text-user-turn p.rc-done[dir="rtl"] {
      font-size: var(--rc-font-size) !important;
      line-height: var(--rc-line-height) !important;
      font-weight: var(--rc-font-weight, 400) !important;
    }
    .bidi-scope .rc-done h1:not(pre *):not(code *), .bidi-scope h1.rc-done:not(pre *):not(code *) {
      font-size: calc(var(--rc-font-size) * 1.55) !important;
      line-height: 1.35 !important;
    }
    .bidi-scope .rc-done h2:not(pre *):not(code *), .bidi-scope h2.rc-done:not(pre *):not(code *) {
      font-size: calc(var(--rc-font-size) * 1.35) !important;
      line-height: 1.4 !important;
    }
    .bidi-scope .rc-done h3:not(pre *):not(code *), .bidi-scope h3.rc-done:not(pre *):not(code *) {
      font-size: calc(var(--rc-font-size) * 1.2) !important;
      line-height: 1.45 !important;
    }
    [data-talvt-turn-state] h3.rc-done[dir="rtl"],
    [data-talvt-turn-state] p.rc-done[dir="rtl"] {
      font-size: var(--rc-font-size) !important;
      line-height: var(--rc-line-height) !important;
      font-weight: var(--rc-font-weight, 400) !important;
    }

    /* User sent messages */
    [data-message-author-role='user'] [class*='whitespace-pre-wrap'][dir="rtl"],
    [data-message-author-role='user'] .rc-done[dir="rtl"],
    [data-message-author-role='user'] [dir="rtl"]:not(pre):not(code):not(pre *):not(code *),
    [data-user-message-bubble] [class*='whitespace-pre-wrap'][dir="rtl"],
    [data-user-message-bubble] .rc-done[dir="rtl"],
    [data-user-message-bubble] [dir="rtl"]:not(pre):not(code):not(pre *):not(code *),
    .rich-text-user-turn .rc-done[dir="rtl"] {
      font-family: var(--rc-font) !important;
      font-weight: var(--rc-font-weight, 400) !important;
    }

    /* Prompt/textarea and Canvas/ProseMirror: Pure CSS styling avoids mutating editor DOM */
    .rc-input[dir="rtl"],
    .ProseMirror[dir="rtl"],
    .ProseMirror[dir="rtl"] *:not(pre):not(code):not(pre *):not(code *):not(.katex):not(.katex *):not(math):not(.math),
    [contenteditable="true"][dir="rtl"],
    [contenteditable="true"][dir="rtl"] *:not(pre):not(code):not(pre *):not(code *):not(.katex):not(.katex *):not(math):not(.math),
    .writing-block-surface [dir="rtl"],
    .writing-block-surface [dir="rtl"] *:not(pre):not(code):not(pre *):not(code *):not(.katex):not(.katex *):not(math):not(.math) {
      font-family: var(--rc-font) !important;
    }
    .rc-input[dir="rtl"],
    .ProseMirror[dir="rtl"],
    [contenteditable="true"][dir="rtl"],
    .writing-block-surface [dir="rtl"] {
      direction: rtl !important;
      text-align: right !important;
      font-size: var(--rc-font-size) !important;
      line-height: var(--rc-line-height) !important;
    }

    /* Ensure tables inside Canvas / ProseMirror render RTL without DOM fighting */
    .writing-block-surface table,
    .ProseMirror table {
      margin-top: 0.5rem;
    }
    .writing-block-surface table[dir="rtl"],
    .ProseMirror table[dir="rtl"] {
      direction: rtl !important;
      text-align: right !important;
    }
    .writing-block-surface table[dir="rtl"] th,
    .writing-block-surface table[dir="rtl"] td,
    .ProseMirror table[dir="rtl"] th,
    .ProseMirror table[dir="rtl"] td {
      font-family: var(--rc-font) !important;
      text-align: right !important;
    }
    .bidi-scope pre, .bidi-scope code:not(.rc-inline-code-rtl) {
      direction: ltr !important;
      text-align: left !important;
      unicode-bidi: isolate !important;
    }

    .bidi-scope .katex,
    .bidi-scope .math,
    .bidi-scope [class*='math' i] {
      direction: ltr !important;
      unicode-bidi: isolate !important;
      display: inline-block;
    }

    /* Keep ChatGPT interactive learning/visualizer widgets strictly LTR so
       array grids, step traces, and share icons never flip backwards. */
    .bidi-scope [class*="learning-block"],
    .bidi-scope div:has(> [class*="learning-block"]),
    .bidi-scope div:has(> div > [class*="learning-block"]) {
      direction: ltr !important;
      text-align: left !important;
      unicode-bidi: isolate !important;
    }

    /* Persian numbering only for RTL ordered lists; leave <ul> as disc. */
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

    .bidi-scope blockquote[dir="rtl"],
    blockquote.rc-done[dir="rtl"] {
      border-inline-start: 4px solid rgba(150,150,150,0.5) !important;
      border-inline-end: none !important;
      padding-inline-start: 16px !important;
      padding-inline-end: 0 !important;
      direction: rtl !important;
      text-align: right !important;
    }

    .bidi-scope [dir="rtl"],
    .rc-done[dir="rtl"] {
      direction: rtl !important;
      text-align: right !important;
    }
    .bidi-scope [dir="ltr"] {
      direction: ltr !important;
      text-align: left !important;
    }
    .bidi-scope p, .bidi-scope li, .bidi-scope blockquote {
      unicode-bidi: isolate !important;
    }
    .bidi-scope pre, .bidi-scope code:not(.rc-inline-code-rtl) {
      direction: ltr !important;
      text-align: left !important;
      unicode-bidi: isolate !important;
    }
    .bidi-scope code.rc-inline-code-rtl,
    code.rc-inline-code-rtl {
      direction: rtl !important;
      unicode-bidi: isolate !important;
      font-family: var(--rc-font) !important;
      line-height: 1.75 !important;
      padding-block: 2px !important;
    }
    /* [PERF] Virtualize off-screen turns on long ChatGPT threads */
    article[data-testid^="conversation-turn-"] {
      content-visibility: auto;
      contain-intrinsic-size: auto 500px;
    }

    /* Copy-table button: the toolbar uses 'absolute end-0' (a Tailwind
       utility mapping to the CSS logical property inset-inline-end:0).
       In LTR, end-0 resolves to right:0; in RTL, to left:0. For RTL
       tables we want the button on the left (start) side, so we set
       direction:rtl on the toolbar container. For LTR tables the
       default direction:ltr is correct. */
    .bidi-scope div:has(> table) > div:has(button) {
      direction: ltr !important;
    }
    .bidi-scope div:has(> table[dir="rtl"]) > div:has(button) {
      direction: rtl !important;
    }
    .bidi-scope table {
      margin-top: 0.5rem;
    }
    .bidi-scope table[dir="rtl"] {
      direction: rtl !important;
      text-align: right !important;
    }
    .bidi-scope button[aria-label="Copy table"] {
      position: relative !important;
      z-index: 20 !important;
    }
  `,
});
