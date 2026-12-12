/* ============================================================
   RustChin: arena (arena.ai) site config
   ============================================================ */

RustChin.start({
  siteId: "arena",
  host: "arena.ai",
  altHost: "lmarena.ai",
  containers: ".prose, [class*=\"markdown\"]",
  extraSelector: "aside span.truncate, header span.truncate, span.body-sm.truncate, span.max-w-44.truncate",
  exclude: "pre, code, .hljs, .katex, .math, [id^=\"g-recaptcha-response\"], .g-recaptcha-response",
  editableSelector: ".ProseMirror[contenteditable=\"true\"], textarea:not(.g-recaptcha-response)",
  numberedLists: true
});
