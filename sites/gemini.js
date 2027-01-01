/* ============================================================
   RustChin: Gemini site config
   Gemini uses web components (custom elements). Layout-safe:
   we never flip the container itself, only its inner text tags.
   ============================================================ */

RustChin.start({
  siteId: "gemini",
  host: "gemini.google.com",
  containers:
    "message-content, user-query, .model-response-text, callout, .callout-content, side-panel .markdown",
  exclude:
    "pre, code, .katex, .math, [class*='math' i], mat-icon, gem-icon, code-block, user-query-file-preview, user-query-file-carousel, [class*='file-preview'], [class*='file-carousel'], inline-preview, [class*='inline-preview'], immersive-entry-chip, gem-processing-card, .inline-preview-container",
  editableSelector:
    'textarea, input, [contenteditable="true"], rich-textarea',
  // Sidebar chat-title text and generated downloadable file chips.
  // Fast class/tag selectors avoid 35ms+ case-insensitive substring scans on long chats.
  extraSelector:
    ".title-text, generated-file .file-name-lr",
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
      --rc-font: 'Estedad', 'Google Sans Flex', 'Google Sans', system-ui, sans-serif;
      --rc-font-size: 15px;
      --rc-line-height: 1.8;
    }
    :root[data-rc-font="vazirmatn"] { --rc-font: 'Vazirmatn', 'Google Sans Flex', 'Google Sans', system-ui, sans-serif; }
    :root[data-rc-font="estedad"] {
      --rc-font: 'Estedad', 'Google Sans Flex', 'Google Sans', system-ui, sans-serif;
    }
    :root[data-rc-font="sahel"] {
      --rc-font: 'Sahel', 'Google Sans Flex', 'Google Sans', system-ui, sans-serif;
    }
    :root[data-rc-font="arad"] {
      --rc-font: 'Arad', 'Google Sans Flex', 'Google Sans', system-ui, sans-serif;
    }
    :root[data-rc-font="mikhak"] {
      --rc-font: 'Mikhak', 'Google Sans Flex', 'Google Sans', system-ui, sans-serif;
    }
    :root[data-rc-font="dastkhat"] {
      --rc-font: 'Dastkhat', 'Google Sans Flex', 'Google Sans', system-ui, sans-serif;
    }
    :root[data-rc-font="custom"] {
      --rc-font: var(--rc-custom-font, 'Estedad'), 'Google Sans Flex', 'Google Sans', system-ui, sans-serif;
    }

    .bidi-scope code:not(pre code) {
      direction: ltr !important;
      unicode-bidi: isolate !important;
      display: inline-block;
    }

    /* Inline <code> chips containing Persian text or Persian digits:
       keep RTL direction so phrases like "۲ میلیارد و ۷۰۰ میلیون تومان" never invert,
       and apply the active Persian font (Latin characters still fall through via unicode-range). */
    .bidi-scope code.rc-inline-code-rtl,
    code.rc-inline-code-rtl {
      direction: rtl !important;
      unicode-bidi: isolate !important;
      font-family: var(--rc-font) !important;
      line-height: 1.75 !important;
      padding-block: 2px !important;
      display: inline-block;
    }

    /* [PERF] Fast targeted font rule covering inline children (strong/b/em/i/span/a/mark)
       so Gemini's own rules can never leave bold words or callouts in a fallback font.
       Icon fonts, code blocks, and KaTeX math are explicitly preserved below. */
    .bidi-scope .rc-done,
    .rc-done,
    .bidi-scope .rc-done strong,
    .bidi-scope .rc-done b,
    .bidi-scope .rc-done em,
    .bidi-scope .rc-done i,
    .bidi-scope .rc-done a,
    .bidi-scope .rc-done mark,
    .bidi-scope .rc-done small,
    .bidi-scope .rc-done sub,
    .bidi-scope .rc-done sup,
    .bidi-scope .rc-done span:not(.google-symbols):not(.material-symbols-outlined):not(.material-icons):not([class*="icon"]):not(.katex):not(.katex *):not(.math):not(.math *) {
      font-family: var(--rc-font) !important;
    }
    .bidi-scope .rc-done mat-icon,
    .bidi-scope .rc-done gem-icon,
    .bidi-scope .rc-done .mat-icon,
    .bidi-scope .rc-done .google-symbols,
    .bidi-scope .rc-done .material-symbols-outlined,
    .bidi-scope .rc-done .material-icons {
      font-family: 'Google Symbols', 'Material Symbols Outlined', 'Material Icons' !important;
    }
    .bidi-scope pre,
    .bidi-scope pre code,
    .bidi-scope code:not(.rc-inline-code-rtl) {
      font-family: 'Google Sans Code', 'Google Sans Mono', monospace !important;
    }

    /* Gemini Luminous summary callout blocks */
    callout .callout-content.rc-done[dir="rtl"],
    callout.rc-done[dir="rtl"] .callout-content,
    callout.bidi-scope .callout-content {
      font-family: var(--rc-font) !important;
    }

    /* Uploaded file attachment labels & generated downloadable file chips:
       keep outer carousel/card layout LTR while styling Persian filenames cleanly. */
    user-query-file-preview .filename-label,
    user-query-file-preview .filename-label *,
    generated-file .file-name-lr {
      font-family: var(--rc-font) !important;
      unicode-bidi: plaintext !important;
      text-align: start !important;
    }

    /* KaTeX Persian \\text{...} segments: unicode-range restricts var(--rc-font)
       strictly to Persian/Arabic glyphs, leaving all math/Latin glyphs in KaTeX_Main. */
    .bidi-scope .katex .mord.text {
      font-family: var(--rc-font), KaTeX_Main, serif !important;
    }

    /* [PERF] Long-chat anti-lag optimization:
       Virtualize off-screen conversation turns so 20-100+ turn Gemini threads
       skip layout/paint on off-screen turns (measured 17x-48x faster typing). */
    .conversation-container {
      content-visibility: auto !important;
      contain-intrinsic-size: auto 600px !important;
    }
    input-area-v2,
    .input-area-container {
      contain: layout style;
    }

    /* Typography metrics for RTL content */
    .bidi-scope p.rc-done[dir="rtl"],
    .bidi-scope li.rc-done[dir="rtl"],
    .bidi-scope blockquote.rc-done[dir="rtl"],
    .bidi-scope td.rc-done[dir="rtl"],
    .bidi-scope th.rc-done[dir="rtl"],
    .rc-input[dir="rtl"] {
      font-size: var(--rc-font-size) !important;
      line-height: var(--rc-line-height) !important;
    }
    .bidi-scope p.rc-done[dir="rtl"],
    .bidi-scope li.rc-done[dir="rtl"],
    .bidi-scope blockquote.rc-done[dir="rtl"],
    .bidi-scope td.rc-done[dir="rtl"],
    .rc-input[dir="rtl"] {
      font-weight: var(--rc-font-weight, 400) !important;
    }
    .bidi-scope th.rc-done[dir="rtl"],
    .bidi-scope .rc-done[dir="rtl"] strong,
    .bidi-scope .rc-done[dir="rtl"] b {
      font-weight: clamp(400, calc(var(--rc-font-weight, 400) + 200), 900) !important;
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
    .rc-input[dir="rtl"],
    .rc-input[dir="rtl"] *,
    rich-textarea[dir="rtl"],
    rich-textarea[dir="rtl"] *,
    .ql-editor[dir="rtl"],
    .ql-editor[dir="rtl"] * {
      font-family: var(--rc-font) !important;
    }
    .rc-input[dir="rtl"],
    rich-textarea[dir="rtl"],
    .ql-editor[dir="rtl"] {
      direction: rtl !important;
      text-align: right !important;
    }

    /* Sidebar conversation titles: the engine sets dir/text-align on the
       title span, but Material's LTR list layout can keep inline text from
       visually moving. Make only processed Persian titles occupy the line. */
    gem-nav-list-item[data-test-id="conversation"] a[aria-label] span.title-text.rc-done[dir="rtl"] {
      display: block !important;
      width: 100% !important;
      direction: rtl !important;
      unicode-bidi: isolate !important;
      text-align: right !important;
    }

    .bidi-scope pre, .bidi-scope code:not(.rc-inline-code-rtl), .bidi-scope pre code, .code-block,
    .bidi-scope pre *, .bidi-scope code:not(.rc-inline-code-rtl) * {
      direction: ltr !important;
      text-align: left !important;
    }
    /* Math (.katex/math) is already excluded from the global rule above.
       Do NOT override its font-family: KaTeX picks its own size variants
       per symbol; forcing one font breaks large operators like ∫. */
    .bidi-scope :not(pre) > code:not(.rc-inline-code-rtl),
    .bidi-scope .katex,
    .bidi-scope .math,
    .bidi-scope [class*='math' i] {
      unicode-bidi: isolate !important;
      direction: ltr !important;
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

    /* Gemini numbered list counter isolation:
       For LTR lists, keep LTR isolate so Latin digits (.2 -> 2.) don't invert.
       For RTL lists, keep RTL and anchor right so inset-inline-start:0 stays at right:0 */
    .bidi-scope ol:not([dir="rtl"]) li::before,
    .bidi-scope ol li:not([dir="rtl"])::before {
      direction: ltr !important;
      unicode-bidi: isolate !important;
    }
    .bidi-scope ol[dir="rtl"] li::before,
    .bidi-scope ol.bidi-scope-list[dir="rtl"] li::before,
    .bidi-scope ol li.rc-done[dir="rtl"]::before {
      content: counter(list-item, persian) "." !important;
      direction: rtl !important;
      unicode-bidi: isolate !important;
      inset-inline-start: 0 !important;
      right: 0 !important;
      left: auto !important;
      text-align: right !important;
    }

    /* Gemini Canvas (interactive preview cards): keep toolbar, flex headers, and buttons LTR */
    .inline-preview-container,
    .inline-preview-container .title-container,
    immersive-entry-chip,
    inline-preview,
    gem-processing-card,
    [class*='attachment-container']:has(inline-preview),
    response-element:has(inline-preview) {
      direction: ltr !important;
      text-align: left !important;
    }

    /* Gemini Canvas document editor (ProseMirror): dynamically resolve paragraph direction
       and apply active font without mutating the editable DOM tree, preventing inverted punctuation (. : etc.) */
    .immersive-editor .ProseMirror,
    .immersive-editor .ProseMirror p,
    .immersive-editor .ProseMirror h1,
    .immersive-editor .ProseMirror h2,
    .immersive-editor .ProseMirror h3,
    .immersive-editor .ProseMirror li {
      font-family: var(--rc-font) !important;
      unicode-bidi: plaintext !important;
    }

    /* Gemini blockquotes: keep native dotted ::before border and centered margins intact.
       Disable faux-italic on Persian RTL text so bold/normal glyphs stay upright and crisp
       (bundled Persian variable fonts have no true italic design). */
    .bidi-scope blockquote.rc-done[dir="rtl"],
    blockquote.rc-done[dir="rtl"],
    .bidi-scope blockquote.rc-done[dir="rtl"] p,
    .bidi-scope blockquote.rc-done[dir="rtl"] strong,
    .bidi-scope blockquote.rc-done[dir="rtl"] b,
    .bidi-scope blockquote.rc-done[dir="rtl"] span:not(.google-symbols):not(.material-symbols-outlined):not(.material-icons) {
      direction: rtl !important;
      text-align: right !important;
      font-style: normal !important;
    }
    .bidi-scope blockquote.rc-done[dir="ltr"],
    blockquote.rc-done[dir="ltr"] {
      direction: ltr !important;
      text-align: left !important;
    }

    /* Keep file upload previews and carousels strictly LTR */
    user-query-file-preview,
    user-query-file-carousel,
    [class*='file-preview'],
    [class*='file-carousel'] {
      direction: ltr !important;
      text-align: left !important;
    }

    .bidi-scope ul, .bidi-scope ol {
      padding-left: 0 !important;
      padding-right: 0 !important;
      padding-inline-start: 1.5em !important;
    }

    .bidi-scope th, .bidi-scope td {
      padding: 8px 12px !important;
      border: 1px solid rgba(150,150,150,0.3) !important;
    }
    .bidi-scope table[dir="rtl"],
    table[dir="rtl"] {
      direction: rtl !important;
      text-align: right !important;
    }
    .bidi-scope table[dir="rtl"] th,
    .bidi-scope table[dir="rtl"] td,
    table[dir="rtl"] th,
    table[dir="rtl"] td {
      direction: rtl !important;
      text-align: right !important;
    }
  `,
});
