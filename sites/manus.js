/* ============================================================
   RustChin: manus (manus.im) site config
   ============================================================ */

RustChin.start({
  siteId: "manus",
  host: "manus.im",
  containers: ".limited-markdown-content, .chat-message-body, .prose, [class*=\"markdown\"]",
  extraSelector: "aside span, nav span, .group.clickable span, [class*=\"sidebar\" i] span, [class*=\"task\" i] span",
  exclude: "pre, code, .hljs, .katex, .math, [class*=\"math\" i], [id^=\"g-recaptcha-response\"], .g-recaptcha-response",
  editableSelector: ".ProseMirror[contenteditable=\"true\"], textarea",
  numberedLists: true
});
