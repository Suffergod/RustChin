/* ============================================================
   RustChin: pi (pi.ai) site config
   ============================================================ */

RustChin.start({
  siteId: "pi",
  host: "pi.ai",
  containers: "[class*=\"message\"], .prose, main p",
  extraSelector: "aside span, nav span, span.text-body-s.truncate, span.truncate",
  exclude: "pre, code, .hljs, .katex, .math, [class*=\"math\" i], [id^=\"g-recaptcha-response\"], .g-recaptcha-response",
  editableSelector: "textarea[data-testid=\"chat-composer-textbox\"], textarea",
  numberedLists: true
});
