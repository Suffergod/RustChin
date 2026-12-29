/* ============================================================
   RustChin: Cerebras Inference Chat (chat.cerebras.ai) site config
   Preserves Cerebras's native English display font (Manrope) and
   monospace font (Sometype Mono) while applying Persian fonts
   (unicode-range scoped), RTL prose/tables/lists/blockquotes, and
   live RTL composer support.
   ============================================================ */

RustChin.start({
  siteId: "cerebras",
  host: "chat.cerebras.ai",
  containers:
    ".playgroundMessage, .user-message, main, [role='main'], [class*='prose'], [class*='markdown'], [data-message-role], article",
  extraSelector: ".user-message",
  exclude:
    "nav, header, footer, button, pre, code, .hljs, .katex, .math, svg, .cky-consent-container, .cky-modal, .g-recaptcha-response",
  editableSelector:
    "textarea:not(.g-recaptcha-response):not([aria-hidden='true']), [contenteditable='true'][role='textbox']",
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
      --rc-font: 'Estedad', Manrope, 'Manrope Fallback', ui-sans-serif, system-ui, sans-serif;
      --rc-font-size: 15px;
      --rc-line-height: 1.8;
    }
    :root[data-rc-font="vazirmatn"] { --rc-font: 'Vazirmatn', Manrope, 'Manrope Fallback', ui-sans-serif, system-ui, sans-serif; }
    :root[data-rc-font="estedad"]   { --rc-font: 'Estedad', Manrope, 'Manrope Fallback', ui-sans-serif, system-ui, sans-serif; }
    :root[data-rc-font="sahel"]     { --rc-font: 'Sahel', Manrope, 'Manrope Fallback', ui-sans-serif, system-ui, sans-serif; }
    :root[data-rc-font="arad"]      { --rc-font: 'Arad', Manrope, 'Manrope Fallback', ui-sans-serif, system-ui, sans-serif; }
    :root[data-rc-font="mikhak"]    { --rc-font: 'Mikhak', Manrope, 'Manrope Fallback', ui-sans-serif, system-ui, sans-serif; }
    :root[data-rc-font="dastkhat"]  { --rc-font: 'Dastkhat', Manrope, 'Manrope Fallback', ui-sans-serif, system-ui, sans-serif; }
    :root[data-rc-font="custom"]    { --rc-font: var(--rc-custom-font, 'Estedad'), Manrope, 'Manrope Fallback', ui-sans-serif, system-ui, sans-serif; }

    /* Page-wide unicode-range-safe Persian font upgrade (keeps 100% of English in Manrope) */
    html,
    body,
    main,
    .bidi-scope .rc-done,
    .rc-done {
      font-family: var(--rc-font) !important;
    }

    /* Readable Persian prose sizing and line-height */
    .bidi-scope p.rc-done[dir="rtl"],
    .bidi-scope li.rc-done[dir="rtl"],
    .bidi-scope blockquote.rc-done[dir="rtl"],
    .bidi-scope td.rc-done[dir="rtl"],
    .user-message.rc-done[dir="rtl"],
    .playgroundMessage .rc-done[dir="rtl"] {
      font-size: var(--rc-font-size) !important;
      line-height: var(--rc-line-height) !important;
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
      border-inline-start: 3px solid rgba(241, 90, 41, 0.55) !important;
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

    /* Strict LTR monospace preserving Cerebras's Sometype Mono */
    pre,
    pre *,
    code:not(.rc-inline-code-rtl),
    .font-mono,
    .font-mono *,
    .bidi-scope pre,
    .bidi-scope pre *,
    .bidi-scope code:not(.rc-inline-code-rtl) {
      direction: ltr !important;
      unicode-bidi: isolate !important;
      text-align: left !important;
      font-family: var(--font-sometype, 'Sometype Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace) !important;
    }
  `,
});
