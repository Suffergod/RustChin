/* ============================================================
   RustChin: Microsoft Copilot site config
   Persian numbering for RTL ordered lists; code/math stay LTR.
   ============================================================ */

RustChin.start({
  siteId: "copilot",
  host: "copilot.microsoft.com",
  altHost: "copilot.com",
  containers:
    "[data-content='user-message'], [data-content='ai-message'], .prose, [class*='prose']:not([class*='not-prose']):not(pre):not(code), .markdown, [class*='message' i], [data-testid*='message']",
  extraSelector:
    "[class*='title' i], [class*='history' i] span, [class*='thread' i] span, nav a span, a.fai-CopilotNavSubItem span, a.fui-NavSubItem span",
  exclude:
    "pre, code, .katex, .math, [class*='math' i], [class*='not-prose']",
  editableSelector:
    'textarea, input, #userInput, #m365-chat-editor-target-element, .fai-EditorInput__input, [role="textbox"], [contenteditable="true"]',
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
      --rc-font: 'Estedad', 'Segoe Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      --rc-font-size: 15px;
      --rc-line-height: 1.8;
    }
    :root[data-rc-font="vazirmatn"] { --rc-font: 'Vazirmatn', 'Segoe Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; }
    :root[data-rc-font="estedad"] {
      --rc-font: 'Estedad', 'Segoe Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    }
    :root[data-rc-font="sahel"] {
      --rc-font: 'Sahel', 'Segoe Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    }
    :root[data-rc-font="arad"] {
      --rc-font: 'Arad', 'Segoe Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    }
    :root[data-rc-font="mikhak"] {
      --rc-font: 'Mikhak', 'Segoe Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    }
    :root[data-rc-font="dastkhat"] {
      --rc-font: 'Dastkhat', 'Segoe Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    }
    :root[data-rc-font="custom"] {
      --rc-font: var(--rc-custom-font, 'Estedad'), 'Segoe Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    }

    .bidi-scope .rc-done:not(pre):not(code):not(pre *):not(code *):not(.katex):not(.katex *):not(math):not(.math),
    .bidi-scope .rc-done :not(pre):not(code):not(pre *):not(code *):not(.katex):not(.katex *):not(math):not(.math) {
      font-family: var(--rc-font) !important;
    }

    .bidi-scope .rc-done p:not(pre *):not(code *),
    .bidi-scope .rc-done li:not(pre *):not(code *),
    .bidi-scope .rc-done blockquote:not(pre *):not(code *),
    .bidi-scope .rc-done th:not(pre *):not(code *),
    .bidi-scope .rc-done td:not(pre *):not(code *),
    .bidi-scope p.rc-done:not(pre *):not(code *),
    .bidi-scope li.rc-done:not(pre *):not(code *),
    .bidi-scope blockquote.rc-done:not(pre *):not(code *) {
      font-size: var(--rc-font-size) !important;
      line-height: var(--rc-line-height) !important;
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

    .rc-input[dir="rtl"],
    .rc-input[dir="rtl"] *,
    .rc-input[dir="rtl"] p,
    #m365-chat-editor-target-element.rc-input[dir="rtl"],
    #m365-chat-editor-target-element.rc-input[dir="rtl"] *,
    #m365-chat-editor-target-element[data-rc-applied-dir="rtl"],
    #m365-chat-editor-target-element[data-rc-applied-dir="rtl"] *,
    #m365-chat-editor-target-element:has(p[dir="rtl"]),
    #m365-chat-editor-target-element:has(p[dir="rtl"]) p {
      font-family: var(--rc-font) !important;
      font-size: var(--rc-font-size) !important;
      line-height: var(--rc-line-height) !important;
      text-align: right !important;
      direction: rtl !important;
    }

    a.fai-CopilotNavSubItem span.rc-done[dir="rtl"],
    a.fui-NavSubItem span.rc-done[dir="rtl"] {
      direction: rtl !important;
      text-align: right !important;
      unicode-bidi: isolate !important;
      overflow: hidden !important;
      text-overflow: ellipsis !important;
      font-family: var(--rc-font) !important;
    }
    a.fai-CopilotNavSubItem:has(.rc-done[dir="rtl"]),
    a.fui-NavSubItem:has(.rc-done[dir="rtl"]) {
      direction: rtl !important;
      text-align: right !important;
    }

    .bidi-scope pre,
    .bidi-scope pre *,
    pre,
    pre code {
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

    .bidi-scope [dir="rtl"],
    .rc-done[dir="rtl"] {
      direction: rtl !important;
      text-align: right !important;
    }

    .bidi-scope ol[dir="rtl"],
    ol.bidi-scope-list[dir="rtl"],
    ol[dir="rtl"] {
      font-family: var(--rc-font) !important;
      direction: rtl !important;
      text-align: right !important;
      list-style-type: persian !important;
    }
    .bidi-scope ol[dir="rtl"] li,
    ol.bidi-scope-list[dir="rtl"] li,
    ol[dir="rtl"] li {
      font-family: var(--rc-font) !important;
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

    .bidi-scope blockquote[dir="rtl"],
    blockquote.rc-done[dir="rtl"] {
      border-inline-start: 4px solid rgba(150,150,150,0.5) !important;
      border-inline-end: none !important;
      padding-inline-start: 16px !important;
      padding-inline-end: 0 !important;
      direction: rtl !important;
      text-align: right !important;
    }

    ol[dir="rtl"] {
      list-style-type: persian !important;
    }
    .bidi-scope table[dir="rtl"],
    table[dir="rtl"] {
      font-family: var(--rc-font) !important;
      direction: rtl !important;
      text-align: right !important;
    }
    .bidi-scope table[dir="rtl"] th,
    .bidi-scope table[dir="rtl"] td,
    table[dir="rtl"] th,
    table[dir="rtl"] td {
      font-family: var(--rc-font) !important;
      direction: rtl !important;
      text-align: right !important;
    }
    /* Copilot Fluent UI tables hardcode physical LTR borders & 24px corner radii.
       Mirror them for RTL tables using Copilot's own design tokens (dark + light safe). */
    .bidi-scope table[dir="rtl"] tr th,
    .bidi-scope table[dir="rtl"] tr td,
    table[dir="rtl"] tr th,
    table[dir="rtl"] tr td {
      border-right: none !important;
      border-left: 1px solid var(--colorNeutralStrokeSubtle, rgba(128, 128, 128, 0.35)) !important;
    }
    .bidi-scope table[dir="rtl"] tr th:first-child,
    .bidi-scope table[dir="rtl"] tr td:first-child,
    table[dir="rtl"] tr th:first-child,
    table[dir="rtl"] tr td:first-child {
      border-right: 1px solid var(--colorNeutralStrokeSubtle, rgba(128, 128, 128, 0.35)) !important;
    }
    .bidi-scope table[dir="rtl"] thead tr:first-child th:first-child,
    table[dir="rtl"] thead tr:first-child th:first-child {
      border-top-left-radius: 0 !important;
      border-top-right-radius: var(--borderRadius4XL, 24px) !important;
    }
    .bidi-scope table[dir="rtl"] thead tr:first-child th:last-child,
    table[dir="rtl"] thead tr:first-child th:last-child {
      border-top-right-radius: 0 !important;
      border-top-left-radius: var(--borderRadius4XL, 24px) !important;
    }
    .bidi-scope table[dir="rtl"] tbody tr:last-child td:first-child,
    table[dir="rtl"] tbody tr:last-child td:first-child {
      border-bottom-left-radius: 0 !important;
      border-bottom-right-radius: var(--borderRadius4XL, 24px) !important;
    }
    .bidi-scope table[dir="rtl"] tbody tr:last-child td:last-child,
    table[dir="rtl"] tbody tr:last-child td:last-child {
      border-bottom-right-radius: 0 !important;
      border-bottom-left-radius: var(--borderRadius4XL, 24px) !important;
    }
    .bidi-scope table[dir="rtl"] thead tr:first-child th:only-child,
    table[dir="rtl"] thead tr:first-child th:only-child {
      border-top-left-radius: var(--borderRadius4XL, 24px) !important;
      border-top-right-radius: var(--borderRadius4XL, 24px) !important;
    }
    .bidi-scope table[dir="rtl"] tbody tr:last-child td:only-child,
    table[dir="rtl"] tbody tr:last-child td:only-child {
      border-bottom-left-radius: var(--borderRadius4XL, 24px) !important;
      border-bottom-right-radius: var(--borderRadius4XL, 24px) !important;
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
  `,
});
