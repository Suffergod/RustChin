/* ============================================================
   RustChin: flow (flow.google.com) site config
   Google Flow (AI Video & Image Studio)
   ============================================================ */

RustChin.start({
  siteId: "flow",
  host: "flow.google.com",
  containers: ".prompt-box-content, [class*=\"caption\" i], [class*=\"prompt-text\" i], [class*=\"scene\" i] p",
  extraSelector: ".editable-text-input, .search-input, [class*=\"project-title\" i]",
  exclude: "pre, code, .hljs, .katex, .math, [id^=\"g-recaptcha-response\"], .g-recaptcha-response, .prompt-controls, .model-selector",
  editableSelector: "flow-rich-text-editor .ProseMirror[contenteditable=\"true\"], .ProseMirror[contenteditable=\"true\"], input.editable-text-input, input.search-input",
  numberedLists: false,
  extraCss: `
    flow-rich-text-editor .ProseMirror.rc-input[dir="rtl"],
    flow-rich-text-editor .ProseMirror.rc-input[dir="rtl"] p {
      direction: rtl !important;
      text-align: right !important;
      font-family: var(--rc-font) !important;
      font-size: var(--rc-font-size) !important;
      line-height: var(--rc-line-height) !important;
      font-weight: var(--rc-font-weight) !important;
    }
    flow-rich-text-editor .ProseMirror[dir="rtl"] p.is-editor-empty:first-child::before {
      float: right !important;
    }
  `
});
