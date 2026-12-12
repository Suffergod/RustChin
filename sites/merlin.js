/* ============================================================
   RustChin: merlin (www.getmerlin.in) site config
   ============================================================ */

RustChin.start({
  siteId: "merlin",
  host: "www.getmerlin.in",
  altHost: "getmerlin.in",
  containers: ".chat-reply-markdown, .prose, [class*=\"markdown\"]",
  extraSelector: ".whitespace-pre-wrap, .whitespace-pre-wrap > span, aside a span, aside span.truncate, nav a span, header span.truncate, div.inline-flex span.truncate",
  exclude: "pre, code, .hljs, .katex, .math, [class*=\"math\" i], [id^=\"g-recaptcha-response\"], .g-recaptcha-response",
  editableSelector: ".ProseMirror[contenteditable=\"true\"], textarea",
  numberedLists: true
});
