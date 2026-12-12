/* ============================================================
   RustChin: felo (felo.ai) site config
   ============================================================ */

RustChin.start({
  siteId: "felo",
  host: "felo.ai",
  containers: "[class*=\"markdown_markdown\"], .prose, [class*=\"markdown\"]",
  extraSelector: "aside span, aside a, div.line-clamp-1, div.text-felo-text-1, span.flex.items-center",
  exclude: "pre, code, .hljs, .katex, .math, [class*=\"math\" i], [id^=\"g-recaptcha-response\"], .g-recaptcha-response",
  editableSelector: "textarea",
  numberedLists: true
});
