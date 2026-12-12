/* ============================================================
   RustChin: base44 (app.base44.com) site config
   ============================================================ */

RustChin.start({
  siteId: "base44",
  host: "app.base44.com",
  altHost: "base44.com",
  containers: ".base44-markdown, .prose, [class*=\"markdown\"]",
  extraSelector: "header button span.truncate, [class*=\"header\" i] span.truncate, aside span, nav span",
  exclude: "pre, code, .hljs, .katex, .math, [class*=\"math\" i], [id^=\"g-recaptcha-response\"], .g-recaptcha-response",
  editableSelector: "textarea[data-testid=\"chat-message-input\"], textarea",
  numberedLists: true
});
