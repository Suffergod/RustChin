/* ============================================================
   RustChin: genspark (www.genspark.ai) site config
   ============================================================ */

RustChin.start({
  siteId: "genspark",
  host: "www.genspark.ai",
  altHost: "genspark.ai",
  containers: ".answer-markdown, .markdown-viewer, .prose, .answered-row, [class*=\"suggest\" i], [class*=\"follow\" i]",
  extraSelector: ".wb-msg-user-text, .wb-msg-user-text .arg-text, .answered-row-head, .answered-row-body, .project-name .text, aside span, [class*=\"suggest\" i] *, [class*=\"follow\" i] *",
  exclude: "pre, code, .hljs, .katex, .math, [id^=\"g-recaptcha-response\"], .g-recaptcha-response",
  editableSelector: ".ProseMirror[contenteditable=\"true\"], textarea:not(.g-recaptcha-response)",
  numberedLists: true
});
