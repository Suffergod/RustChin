/* ============================================================
   RustChin: Sybil (sybil.com) site config
   Covers assistant markdown replies, user message bubbles,
   tables, pseudo-grid numbered lists, code blocks (preserving
   language label & Copy button), reasoning details, sidebar
   chat history titles, and chat input composer.
   ============================================================ */

RustChin.start({
  siteId: "sybil",
  host: "sybil.com",
  containers:
    "li[data-message='assistant'] > div.flex-col.break-words, li[data-message='assistant'] details > div, li[data-message='user'] > div.whitespace-pre-wrap",
  extraSelector:
    "h1.min-w-0.flex-1.truncate.text-fg-header, li.group.relative.border-b.border-rule > a > span.min-w-0.flex-1.truncate",
  exclude:
    "pre, code, div.bg-bg-deep:has(pre), [data-turn-metrics], svg, .katex, .math",
  editableSelector:
    "textarea[placeholder*='Message'], textarea:not([name='command-bar-query'])",
  numberedLists: true,
  gridListMarkerSelector: "li.grid > span:first-child",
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
      --rc-font: 'Estedad', 'Saira', 'Saira Fallback', ui-sans-serif, system-ui, sans-serif;
      --rc-font-size: 15px;
      --rc-line-height: 1.85;
    }
    :root[data-rc-font="vazirmatn"] { --rc-font: 'Vazirmatn', 'Saira', 'Saira Fallback', ui-sans-serif, system-ui, sans-serif; }
    :root[data-rc-font="estedad"]   { --rc-font: 'Estedad', 'Saira', 'Saira Fallback', ui-sans-serif, system-ui, sans-serif; }
    :root[data-rc-font="sahel"]     { --rc-font: 'Sahel', 'Saira', 'Saira Fallback', ui-sans-serif, system-ui, sans-serif; }
    :root[data-rc-font="arad"]      { --rc-font: 'Arad', 'Saira', 'Saira Fallback', ui-sans-serif, system-ui, sans-serif; }
    :root[data-rc-font="mikhak"]    { --rc-font: 'Mikhak', 'Saira', 'Saira Fallback', ui-sans-serif, system-ui, sans-serif; }
    :root[data-rc-font="dastkhat"]  { --rc-font: 'Dastkhat', 'Saira', 'Saira Fallback', ui-sans-serif, system-ui, sans-serif; }
    :root[data-rc-font="custom"]    { --rc-font: var(--rc-custom-font, 'Estedad'), 'Saira', 'Saira Fallback', ui-sans-serif, system-ui, sans-serif; }

    .bidi-scope .rc-done,
    .rc-done {
      font-family: var(--rc-font) !important;
    }

    li[data-message="assistant"] > div.flex-col.break-words.bidi-scope[dir="rtl"],
    li[data-message="user"] > div.whitespace-pre-wrap.rc-done[dir="rtl"] {
      direction: rtl !important;
      text-align: right !important;
      font-family: var(--rc-font) !important;
    }

    .bidi-scope p.rc-done[dir="rtl"],
    .bidi-scope li.rc-done[dir="rtl"],
    .bidi-scope blockquote.rc-done[dir="rtl"],
    .bidi-scope td.rc-done[dir="rtl"],
    .bidi-scope th.rc-done[dir="rtl"],
    li[data-message="user"] > div.whitespace-pre-wrap.rc-done[dir="rtl"],
    .rc-input[dir="rtl"] {
      font-size: var(--rc-font-size) !important;
      line-height: var(--rc-line-height) !important;
    }
    .bidi-scope h1.rc-done[dir="rtl"] { font-size: calc(var(--rc-font-size) * 1.55) !important; line-height: 1.35 !important; }
    .bidi-scope h2.rc-done[dir="rtl"] { font-size: calc(var(--rc-font-size) * 1.35) !important; line-height: 1.4 !important; }
    .bidi-scope h3.rc-done[dir="rtl"] { font-size: calc(var(--rc-font-size) * 1.2) !important; line-height: 1.45 !important; }

    .rc-input[dir="rtl"] {
      font-family: var(--rc-font) !important;
      direction: rtl !important;
      text-align: right !important;
    }
    textarea.rc-input[dir="rtl"] {
      line-height: 1.45 !important;
      min-height: 32px !important;
    }

    .bidi-scope [dir="rtl"],
    .rc-done[dir="rtl"] {
      direction: rtl !important;
      text-align: right !important;
    }

    /* Sybil renders markdown lists as grid li items inside ul */
    .bidi-scope li.grid[dir="rtl"] {
      direction: rtl !important;
      text-align: right !important;
    }
    .bidi-scope li.grid[dir="rtl"] > span:first-child:not(.rc-persian-num) {
      direction: ltr !important;
      unicode-bidi: isolate !important;
      text-align: right !important;
    }
    .bidi-scope li.grid[dir="rtl"] > span.rc-persian-num {
      font-size: 0 !important;
      line-height: var(--rc-line-height) !important;
      direction: rtl !important;
      unicode-bidi: isolate !important;
      text-align: right !important;
      font-variant-numeric: normal !important;
    }
    .bidi-scope li.grid[dir="rtl"] > span.rc-persian-num::before {
      content: attr(data-rc-num);
      font-size: var(--rc-font-size) !important;
      line-height: var(--rc-line-height) !important;
      font-family: var(--rc-font) !important;
      display: inline-block;
    }
    .bidi-scope li.grid[dir="rtl"] > div.min-w-0[dir="rtl"] {
      direction: rtl !important;
      text-align: right !important;
      font-size: var(--rc-font-size) !important;
      line-height: var(--rc-line-height) !important;
    }

    .bidi-scope ol[dir="rtl"],
    ol.bidi-scope-list[dir="rtl"] {
      direction: rtl !important;
      text-align: right !important;
      list-style-type: persian !important;
      padding-inline-start: 22px !important;
      padding-inline-end: 0 !important;
    }
    .bidi-scope ul[dir="rtl"]:not(.flex-col),
    ul.bidi-scope-list[dir="rtl"]:not(.flex-col) {
      direction: rtl !important;
      text-align: right !important;
      padding-inline-start: 20px !important;
      padding-inline-end: 0 !important;
    }

    .bidi-scope blockquote.rc-done[dir="rtl"] {
      border-inline-start: 3px solid rgba(148, 163, 184, 0.45) !important;
      border-inline-end: none !important;
      padding-inline-start: 12px !important;
      padding-inline-end: 0 !important;
      direction: rtl !important;
      text-align: right !important;
    }

    /* Tables: flip header/cell borders and align right */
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
      border-right: none !important;
      border-left: 1px solid var(--rule, rgba(255, 255, 255, 0.08)) !important;
    }
    .bidi-scope table[dir="rtl"] th:last-child,
    .bidi-scope table[dir="rtl"] td:last-child,
    .bidi-scope table:has([dir="rtl"]) th:last-child,
    .bidi-scope table:has([dir="rtl"]) td:last-child {
      border-left: none !important;
    }

    /* Code blocks: lock wrapper LTR so language label & Copy stay clean */
    li[data-message="assistant"] div.bg-bg-deep:has(pre),
    li[data-message="assistant"] div.bg-bg-deep:has(pre) *,
    .bidi-scope pre,
    .bidi-scope pre *,
    .bidi-scope code:not(.rc-inline-code-rtl) {
      direction: ltr !important;
      unicode-bidi: isolate !important;
      text-align: left !important;
      font-family: 'berkeley', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace !important;
    }

    .bidi-scope code.rc-inline-code-rtl,
    li[data-message="assistant"] code.rc-inline-code-rtl {
      direction: rtl !important;
      unicode-bidi: isolate !important;
      font-family: var(--rc-font) !important;
      line-height: 1.7 !important;
      padding-block: 1px !important;
    }

    /* Top chat bar compact Persian title (override article h1 scale) */
    h1.min-w-0.flex-1.truncate.text-fg-header.rc-done[dir="rtl"] {
      direction: rtl !important;
      text-align: right !important;
      font-family: var(--rc-font) !important;
      font-size: 12px !important;
      line-height: 1.4 !important;
      font-weight: 500 !important;
      padding-inline: 6px !important;
    }

    /* Sidebar chat history Persian titles */
    li.group.relative.border-b.border-rule > a > span.min-w-0.flex-1.truncate.rc-done[dir="rtl"] {
      direction: rtl !important;
      text-align: right !important;
      font-family: var(--rc-font) !important;
      font-size: 13px !important;
      padding-right: 4px !important;
    }
    li.group.relative.border-b.border-rule > a:has(> span.rc-done[dir="rtl"]) {
      padding-right: 28px !important;
    }

    /* Preserve tabular English metrics & reasoning header in LTR */
    li[data-message="assistant"] [data-turn-metrics],
    li[data-message="assistant"] details > summary {
      direction: ltr !important;
      text-align: left !important;
    }
  `,
});
