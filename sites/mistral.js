/* ============================================================
   RustChin: mistral (chat.mistral.ai) site config
   ============================================================ */

RustChin.start({
  siteId: "mistral",
  host: "chat.mistral.ai",
  containers: ".prose, [data-message-author-role], [class*=\"markdown\"]",
  extraSelector: "[data-message-author-role=\"user\"] > div, .hover-scroll-content, .hover-scroll-content span, aside span, header button span, button span.truncate",
  exclude: "pre, code, .hljs, .katex, .math, [class*=\"math\" i], [id^=\"g-recaptcha-response\"], .g-recaptcha-response",
  editableSelector: ".ProseMirror[contenteditable=\"true\"], textarea",
  numberedLists: true
});
