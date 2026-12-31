/* ============================================================
   RustChin: GitHub (github.com, gist.github.com) site config
   Minimal, surgical, future-proof design:
     1. Applies Persian typography (unicode-range scoped) via Primer
        sans-serif font vars while preserving Mona Sans VF for English
        and GitHub's native monospace stack for all code views.
     2. Fixes RTL alignment across Persian READMEs, Markdown tables,
        blockquotes, alerts, task lists, ordered lists (Persian digits),
        issues, discussions, PRs, search results, bios, and releases.
     3. Fixes live RTL inside comment/issue/PR/discussion Markdown
        composers and the top search bar while strictly protecting
        code editors, diffs, and read-only blob textareas.
   ============================================================ */

RustChin.start({
  siteId: "github",
  host: "github.com",
  altHost: "gist.github.com",
  containers:
    ".markdown-body, [data-testid='issue-title'], .gh-header-title, [class*='PageHeader_Title'], .js-issue-title, [data-testid='results-list'], [class*='sidebarSection'] p, .BorderGrid-cell p, .pinned-item-desc, .user-profile-bio, .p-note, a.markdown-title, a[class*='inlineCodeTitle'], .js-navigation-open[href*='/issues/'], .js-navigation-open[href*='/pull/'], .js-navigation-open[href*='/discussions/'], .commit-title, .commit-desc, [data-testid='commit-row-item']",
  exclude:
    "nav, footer, [role='navigation'], [role='tablist'], pre, code, kbd, samp, .highlight, .snippet-clipboard-content, .zeroclipboard-container, clipboard-copy, .blob-wrapper, .blob-code, .blob-code-inner, .react-code-lines, .react-code-text, .react-file-line, [data-testid='read-only-cursor-text-area'], .react-blob-print-hide, .cm-editor, .diff-table, .file-diff-split, .js-file-content, .react-directory-filename-column, .hljs, .katex, .math, svg, button, .btn, .Label, .IssueLabel, .topic-tag",
  editableSelector:
    "textarea[name='comment[body]'], textarea[name='issue[body]'], textarea[name='pull_request[body]'], textarea[name='discussion[body]'], textarea[name='repository[description]'], textarea.js-comment-field, textarea[class*='MarkdownInput'], textarea[aria-label*='Markdown'], textarea[aria-label*='comment' i], textarea[aria-label*='description' i], textarea:not([data-testid='read-only-cursor-text-area']):not(.react-blob-print-hide):not([aria-hidden='true']), input#issue_title, input[name='issue[title]'], input[name='discussion[title]'], input#query-builder-test, input[name='q'], [contenteditable='true'][role='textbox']",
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
      --rc-font: 'Estedad', 'Mona Sans VF', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Noto Sans Backtick Fix', 'Noto Sans', Helvetica, Arial, sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji';
      --fontStack-sansSerif: var(--rc-font) !important;
      --fontStack-sansSerifDisplay: var(--rc-font) !important;
      --fontStack-system: var(--rc-font) !important;
      --rc-font-size: 15px;
      --rc-line-height: 1.8;
    }
    :root[data-rc-font="vazirmatn"] { --rc-font: 'Vazirmatn', 'Mona Sans VF', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Noto Sans Backtick Fix', 'Noto Sans', Helvetica, Arial, sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji'; }
    :root[data-rc-font="estedad"]   { --rc-font: 'Estedad', 'Mona Sans VF', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Noto Sans Backtick Fix', 'Noto Sans', Helvetica, Arial, sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji'; }
    :root[data-rc-font="sahel"]     { --rc-font: 'Sahel', 'Mona Sans VF', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Noto Sans Backtick Fix', 'Noto Sans', Helvetica, Arial, sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji'; }
    :root[data-rc-font="arad"]      { --rc-font: 'Arad', 'Mona Sans VF', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Noto Sans Backtick Fix', 'Noto Sans', Helvetica, Arial, sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji'; }
    :root[data-rc-font="mikhak"]    { --rc-font: 'Mikhak', 'Mona Sans VF', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Noto Sans Backtick Fix', 'Noto Sans', Helvetica, Arial, sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji'; }
    :root[data-rc-font="dastkhat"]  { --rc-font: 'Dastkhat', 'Mona Sans VF', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Noto Sans Backtick Fix', 'Noto Sans', Helvetica, Arial, sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji'; }
    :root[data-rc-font="custom"]    { --rc-font: var(--rc-custom-font, 'Estedad'), 'Mona Sans VF', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Noto Sans Backtick Fix', 'Noto Sans', Helvetica, Arial, sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji'; }

    /* Page-wide unicode-range-safe Persian font upgrade (keeps 100% of English in Mona Sans VF) */
    html,
    body,
    .markdown-body,
    .bidi-scope .rc-done,
    .rc-done {
      font-family: var(--rc-font) !important;
    }

    /* Readable font-size, weight & line-height on Persian Markdown prose (never override heading sizes) */
    .markdown-body p.rc-done[dir="rtl"],
    .markdown-body li.rc-done[dir="rtl"],
    .markdown-body blockquote.rc-done[dir="rtl"] {
      font-size: var(--rc-font-size) !important;
      line-height: calc(var(--rc-line-height) * 0.96) !important;
      font-weight: var(--rc-font-weight, 400) !important;
    }

    .bidi-scope [dir="rtl"]:not([align="center"]):not([data-rc-align="center"]),
    .rc-done[dir="rtl"]:not([align="center"]):not([data-rc-align="center"]) {
      direction: rtl !important;
      text-align: right !important;
    }

    .bidi-scope [dir="rtl"][align="center"],
    .rc-done[dir="rtl"][align="center"],
    .bidi-scope [dir="rtl"][data-rc-align="center"],
    .rc-done[dir="rtl"][data-rc-align="center"],
    .markdown-body div[align="center"] [dir="rtl"],
    .markdown-body p[align="center"][dir="rtl"] {
      direction: rtl !important;
      text-align: center !important;
    }

    .markdown-body .markdown-heading:has([dir="rtl"]:not([align="center"]):not([data-rc-align="center"])) {
      direction: rtl !important;
      text-align: right !important;
      justify-content: flex-start !important;
    }

    .markdown-body .markdown-heading:has([dir="rtl"][align="center"]),
    .markdown-body .markdown-heading:has([dir="rtl"][data-rc-align="center"]) {
      direction: rtl !important;
      text-align: center !important;
      justify-content: center !important;
    }
    .markdown-body .markdown-heading:has([dir="ltr"][align="center"]),
    .markdown-body .markdown-heading:has([dir="ltr"][data-rc-align="center"]) {
      text-align: center !important;
      justify-content: center !important;
    }

    .markdown-body ol[dir="rtl"] {
      direction: rtl !important;
      text-align: right !important;
      list-style-type: persian !important;
      padding-left: 0 !important;
      padding-right: 2em !important;
    }
    .markdown-body ul[dir="rtl"] {
      direction: rtl !important;
      text-align: right !important;
      padding-left: 0 !important;
      padding-right: 2em !important;
    }
    .markdown-body ul.contains-task-list[dir="rtl"] {
      padding-right: 0 !important;
    }
    .markdown-body ul.contains-task-list[dir="rtl"] .task-list-item-checkbox {
      margin: 0 0 0.25em 0.45em !important;
    }
    .markdown-body blockquote[dir="rtl"],
    .markdown-body blockquote:has([dir="rtl"]) {
      direction: rtl !important;
      text-align: right !important;
      border-left: none !important;
      border-right: 0.25em solid var(--borderColor-default, #d0d7de) !important;
      padding: 0 1em !important;
    }
    .markdown-body .markdown-alert:has([dir="rtl"]) {
      direction: rtl !important;
      text-align: right !important;
      border-left: none !important;
      border-inline-start: 0.25em solid currentColor !important;
      padding-left: 0 !important;
      padding-right: 1em !important;
    }
    .markdown-body table[dir="rtl"],
    .markdown-body table:has([dir="rtl"]) {
      direction: rtl !important;
      text-align: right !important;
    }
    .markdown-body table[dir="rtl"] th:not([align="center"]):not([data-rc-align="center"]):not([align="left"]),
    .markdown-body table[dir="rtl"] td:not([align="center"]):not([data-rc-align="center"]):not([align="left"]),
    .markdown-body table:has([dir="rtl"]) th:not([align="center"]):not([data-rc-align="center"]):not([align="left"]),
    .markdown-body table:has([dir="rtl"]) td:not([align="center"]):not([data-rc-align="center"]):not([align="left"]) {
      text-align: right !important;
    }
    .markdown-body details:has([dir="rtl"]) summary {
      direction: rtl !important;
      text-align: right !important;
    }

    /* Live composers & search input */
    .rc-input[dir="rtl"] {
      font-family: var(--rc-font) !important;
      direction: rtl !important;
      text-align: right !important;
    }

    /* Keep GitHub code/snippet wrappers & copy buttons strictly LTR */
    .snippet-clipboard-content,
    .zeroclipboard-container,
    .highlight {
      direction: ltr !important;
      text-align: left !important;
    }

    /* Strict LTR monospace protection for all code blocks, diffs, and code views */
    pre,
    pre *,
    code:not(.rc-inline-code-rtl),
    kbd,
    samp,
    .highlight,
    .highlight *,
    .blob-code,
    .blob-code *,
    .blob-code-inner,
    .react-code-lines,
    .react-code-text,
    .react-file-line,
    .cm-editor,
    .cm-editor *,
    [data-testid="read-only-cursor-text-area"],
    .bidi-scope pre,
    .bidi-scope pre *,
    .bidi-scope code:not(.rc-inline-code-rtl) {
      direction: ltr !important;
      unicode-bidi: isolate !important;
      text-align: left !important;
      font-family: var(--fontStack-monospace, ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, 'Liberation Mono', monospace) !important;
    }
  `,
});
