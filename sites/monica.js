/* ============================================================
   RustChin: monica (monica.im) site config
   ============================================================ */

RustChin.start({
  siteId: "monica",
  host: "monica.im",
  containers: "[class*=\"chat-reply\"], [class*=\"chat-question\"], [class*=\"markdown\"], .prose",
  exclude: "pre, code, .hljs, .katex, .math, [class*=\"math\" i], [id^=\"g-recaptcha-response\"], .g-recaptcha-response",
  editableSelector: "textarea.ant-input, textarea, [contenteditable=\"true\"]",
  numberedLists: true,
  extraCss: `
    .bidi-scope table[dir="rtl"],
    .bidi-scope table[dir="rtl"] th,
    .bidi-scope table[dir="rtl"] td {
      direction: rtl !important;
      text-align: right !important;
    }
  `
});
