/* ============================================================
   RustChin: openrouter (openrouter.ai) site config
   ============================================================ */

RustChin.start({
  siteId: "openrouter",
  host: "openrouter.ai",
  containers: ".text-prose, .prose, [class*=\"markdown\"], [data-testid=\"user-message\"]",
  extraSelector: "aside span, aside a, nav a span, [class*=\"sidebar\" i] span",
  exclude: "pre, code, .hljs, .katex, .math, [class*=\"math\" i], [id^=\"g-recaptcha-response\"], .g-recaptcha-response",
  editableSelector: "textarea[data-testid=\"composer-input\"], textarea",
  numberedLists: true
});
