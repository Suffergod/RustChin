/* ============================================================
   RustChin: Hark (hark.com) site config
   Covers chat message bubbles, inline summary/artifact cards,
   full-screen Summary Reader modal (headings, prose, tables,
   blockquotes, Persian ordered/unordered lists, LTR code),
   projects panel, and live chat input.
   Preserves native 'GT Standard L' for body English and
   'Hark Serif' for editorial headings.
   ============================================================ */

RustChin.start({
  siteId: "hark",
  host: "hark.com",
  altHost: "www.hark.com",
  containers:
    "[data-testid='message-text'], [data-testid='summary-reader'], [data-testid='summary-card'], [data-testid='summary-preview'], [data-artifact-card='true'], [data-testid='projects-panel'], [data-testid='panel-flow-band']",
  extraSelector:
    "[data-testid='projects-panel'] a",
  exclude:
    "pre, code, .hljs, .katex, .math, [class*='math' i], svg, button",
  editableSelector:
    "textarea[data-testid='chat-input'], textarea:not([aria-hidden='true'])",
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
      --rc-font: 'Estedad', 'GT Standard L', 'GT Standard L Fallback', -apple-system, BlinkMacSystemFont, sans-serif;
      --rc-font-serif: 'Estedad', 'Hark Serif', Georgia, serif;
      --rc-font-size: 15px;
      --rc-line-height: 1.85;
    }
    :root[data-rc-font="vazirmatn"] {
      --rc-font: 'Vazirmatn', 'GT Standard L', 'GT Standard L Fallback', -apple-system, BlinkMacSystemFont, sans-serif;
      --rc-font-serif: 'Vazirmatn', 'Hark Serif', Georgia, serif;
    }
    :root[data-rc-font="estedad"] {
      --rc-font: 'Estedad', 'GT Standard L', 'GT Standard L Fallback', -apple-system, BlinkMacSystemFont, sans-serif;
      --rc-font-serif: 'Estedad', 'Hark Serif', Georgia, serif;
    }
    :root[data-rc-font="sahel"] {
      --rc-font: 'Sahel', 'GT Standard L', 'GT Standard L Fallback', -apple-system, BlinkMacSystemFont, sans-serif;
      --rc-font-serif: 'Sahel', 'Hark Serif', Georgia, serif;
    }
    :root[data-rc-font="arad"] {
      --rc-font: 'Arad', 'GT Standard L', 'GT Standard L Fallback', -apple-system, BlinkMacSystemFont, sans-serif;
      --rc-font-serif: 'Arad', 'Hark Serif', Georgia, serif;
    }
    :root[data-rc-font="mikhak"] {
      --rc-font: 'Mikhak', 'GT Standard L', 'GT Standard L Fallback', -apple-system, BlinkMacSystemFont, sans-serif;
      --rc-font-serif: 'Mikhak', 'Hark Serif', Georgia, serif;
    }
    :root[data-rc-font="dastkhat"] {
      --rc-font: 'Dastkhat', 'GT Standard L', 'GT Standard L Fallback', -apple-system, BlinkMacSystemFont, sans-serif;
      --rc-font-serif: 'Dastkhat', 'Hark Serif', Georgia, serif;
    }
    :root[data-rc-font="custom"] {
      --rc-font: var(--rc-custom-font, 'Estedad'), 'GT Standard L', 'GT Standard L Fallback', -apple-system, BlinkMacSystemFont, sans-serif;
      --rc-font-serif: var(--rc-custom-font, 'Estedad'), 'Hark Serif', Georgia, serif;
    }

    .bidi-scope .rc-done,
    .rc-done {
      font-family: var(--rc-font) !important;
    }

    /* Preserve Hark Serif for English words inside editorial summary headings */
    [data-testid="summary-reader"] h1.rc-done,
    [data-testid="summary-card"] p:first-of-type.rc-done {
      font-family: var(--rc-font-serif) !important;
    }

    /* Chat bubbles */
    [data-testid="message-text"].rc-done[dir="rtl"],
    .bidi-scope p.rc-done[dir="rtl"],
    .bidi-scope li.rc-done[dir="rtl"],
    .bidi-scope blockquote.rc-done[dir="rtl"] {
      font-size: var(--rc-font-size) !important;
      line-height: var(--rc-line-height) !important;
    }

    /* Editorial Summary Reader scales slightly larger to match Hark's 18px reader */
    [data-testid="summary-reader"] p.rc-done[dir="rtl"],
    [data-testid="summary-reader"] li.rc-done[dir="rtl"],
    [data-testid="summary-reader"] blockquote.rc-done[dir="rtl"] {
      font-size: calc(var(--rc-font-size) * 1.1) !important;
      line-height: var(--rc-line-height) !important;
    }
    [data-testid="summary-reader"] td.rc-done[dir="rtl"],
    [data-testid="summary-reader"] th.rc-done[dir="rtl"] {
      font-size: calc(var(--rc-font-size) * 0.94) !important;
      line-height: 1.65 !important;
    }
    [data-testid="summary-reader"] h1.rc-done[dir="rtl"] {
      font-size: clamp(26px, calc(var(--rc-font-size) * 2.1), 42px) !important;
      line-height: 1.35 !important;
    }
    .bidi-scope h2.rc-done[dir="rtl"] { font-size: calc(var(--rc-font-size) * 1.4) !important; line-height: 1.4 !important; }
    .bidi-scope h3.rc-done[dir="rtl"] { font-size: calc(var(--rc-font-size) * 1.2) !important; line-height: 1.45 !important; }

    /* Compact single-line composer (native height 48px, line-height 19px) */
    .rc-input[dir="rtl"] {
      font-family: var(--rc-font) !important;
      font-size: var(--rc-font-size) !important;
      direction: rtl !important;
      text-align: right !important;
      line-height: 1.35 !important;
    }

    .bidi-scope [dir="rtl"],
    .rc-done[dir="rtl"] {
      direction: rtl !important;
      text-align: right !important;
    }

    .bidi-scope ol[dir="rtl"],
    ol.bidi-scope-list[dir="rtl"] {
      direction: rtl !important;
      text-align: right !important;
      list-style-type: persian !important;
      padding-inline-start: 24px !important;
      padding-inline-end: 0 !important;
    }
    .bidi-scope ol[dir="rtl"] li,
    ol.bidi-scope-list[dir="rtl"] li {
      direction: rtl !important;
      text-align: right !important;
      list-style-type: persian !important;
    }
    .bidi-scope ul[dir="rtl"],
    ul.bidi-scope-list[dir="rtl"] {
      direction: rtl !important;
      text-align: right !important;
      padding-inline-start: 22px !important;
      padding-inline-end: 0 !important;
    }

    .bidi-scope blockquote[dir="rtl"],
    .bidi-scope blockquote.rc-done[dir="rtl"] {
      border-inline-start: 3px solid rgba(160, 160, 175, 0.55) !important;
      border-inline-end: none !important;
      border-left: none !important;
      padding-inline-start: 16px !important;
      padding-inline-end: 0 !important;
      direction: rtl !important;
      text-align: right !important;
    }

    /* Tables: flip direction & align headers/cells cleanly to the right */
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

    /* Code blocks & inline English code stay strictly LTR */
    .bidi-scope pre,
    .bidi-scope pre *,
    .bidi-scope code:not(.rc-inline-code-rtl) {
      direction: ltr !important;
      unicode-bidi: isolate !important;
      text-align: left !important;
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace !important;
    }
    .bidi-scope code:not(pre code):not(.rc-inline-code-rtl) {
      display: inline-block;
    }
    .bidi-scope code.rc-inline-code-rtl {
      direction: rtl !important;
      unicode-bidi: isolate !important;
      font-family: var(--rc-font) !important;
      line-height: 1.7 !important;
      padding-block: 1px !important;
    }
  `,
});
