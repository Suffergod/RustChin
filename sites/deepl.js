/* ============================================================
   RustChin: DeepL Translator (deepl.com) site config
   Preserves DeepL's native English typography (robotoLatin/Roboto/Inter)
   and responsive d-textarea font-size while applying Persian fonts
   (unicode-range scoped) and RTL alignment across source/target boxes,
   alternatives, dictionary popovers, glossaries, and dialogs.
   ============================================================ */

RustChin.start({
  siteId: "deepl",
  host: "deepl.com",
  altHost: "www.deepl.com",
  containers:
    "d-textarea[data-testid='translator-target-input'], d-textarea[data-testid='translator-source-input'], d-textarea, [data-testid*='alternative'], [data-testid*='dictionary'], [data-testid*='glossary'], [data-testid*='history'], [role='listbox'], [role='dialog']",
  extraSelector:
    "[data-testid*='alternative'] button, [data-testid*='alternative'] span, [data-testid*='dictionary'] span, [role='option'], [role='menuitem']",
  exclude:
    "nav, header, footer, pre, code, .hljs, .katex, .math, svg, [data-testid='translator-source-lang-btn'], [data-testid='translator-target-lang-btn']",
  editableSelector:
    "d-textarea[data-testid='translator-source-input'] [contenteditable='true'], d-textarea[data-testid='translator-target-input'] [contenteditable='true'], d-textarea [contenteditable='true'], [contenteditable='true'][role='textbox'], textarea:not([aria-hidden='true'])",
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
      --rc-font: 'Estedad', robotoLatin, 'robotoLatin Fallback', Roboto, Inter, -apple-system, BlinkMacSystemFont, sans-serif;
      --dui-typography-font-family-default: var(--rc-font) !important;
      --dui-font-family-roboto: var(--rc-font) !important;
      --dui-font-family-inter: var(--rc-font) !important;
      --rc-font-size: 15px;
      --rc-line-height: 1.8;
    }
    :root[data-rc-font="vazirmatn"] { --rc-font: 'Vazirmatn', robotoLatin, 'robotoLatin Fallback', Roboto, Inter, -apple-system, BlinkMacSystemFont, sans-serif; }
    :root[data-rc-font="estedad"]   { --rc-font: 'Estedad', robotoLatin, 'robotoLatin Fallback', Roboto, Inter, -apple-system, BlinkMacSystemFont, sans-serif; }
    :root[data-rc-font="sahel"]     { --rc-font: 'Sahel', robotoLatin, 'robotoLatin Fallback', Roboto, Inter, -apple-system, BlinkMacSystemFont, sans-serif; }
    :root[data-rc-font="arad"]      { --rc-font: 'Arad', robotoLatin, 'robotoLatin Fallback', Roboto, Inter, -apple-system, BlinkMacSystemFont, sans-serif; }
    :root[data-rc-font="mikhak"]    { --rc-font: 'Mikhak', robotoLatin, 'robotoLatin Fallback', Roboto, Inter, -apple-system, BlinkMacSystemFont, sans-serif; }
    :root[data-rc-font="dastkhat"]  { --rc-font: 'Dastkhat', robotoLatin, 'robotoLatin Fallback', Roboto, Inter, -apple-system, BlinkMacSystemFont, sans-serif; }
    :root[data-rc-font="custom"]    { --rc-font: var(--rc-custom-font, 'Estedad'), robotoLatin, 'robotoLatin Fallback', Roboto, Inter, -apple-system, BlinkMacSystemFont, sans-serif; }

    /* Page-wide unicode-range-safe Persian font upgrade (keeps 100% of English in robotoLatin/Roboto/Inter) */
    html,
    body,
    d-textarea,
    d-textarea *,
    [role="textbox"],
    [role="textbox"] *,
    [role="listbox"],
    [role="listbox"] *,
    [role="dialog"] p,
    [role="dialog"] li,
    [role="dialog"] span,
    .bidi-scope .rc-done,
    .rc-done {
      font-family: var(--rc-font) !important;
    }

    /* Do not override DeepL's responsive font-size on d-textarea; only tune gentle Persian line-height */
    d-textarea [dir="rtl"] p,
    d-textarea[dir="rtl"] p,
    .rc-input[dir="rtl"] p {
      line-height: 1.7 !important;
    }

    .rc-input[dir="rtl"],
    .rc-input[dir="rtl"] p,
    .bidi-scope [dir="rtl"],
    .rc-done[dir="rtl"],
    d-textarea[lang="fa"] [role="textbox"],
    d-textarea[lang="ar"] [role="textbox"] {
      direction: rtl !important;
      text-align: right !important;
    }

    /* Code blocks & inline code stay strictly LTR */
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
