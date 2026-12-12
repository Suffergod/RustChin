/* ============================================================
   RustChin: meta (www.meta.ai) site config
   ============================================================ */

RustChin.start({
  siteId: "meta",
  host: "www.meta.ai",
  altHost: "meta.ai",
  containers: ".ur-markdown, .markdown-content, .prose, [data-testid=\"assistant-message\"], div.max-w-full",
  extraSelector: "aside a span, nav a span, [class*=\"sidebar\" i] a span, button span.truncate, span.text-response",
  extraCss: ".bidi-scope pre, .bidi-scope [class*=\"code\" i] > div:first-child { direction: ltr !important; text-align: left !important; }",
  exclude: "pre, code, .hljs, .katex, .math, [class*=\"math\" i], [id^=\"g-recaptcha-response\"], .g-recaptcha-response",
  editableSelector: "textarea[data-testid=\"composer-input\"], [data-testid=\"composer-input\"][role=\"textbox\"], [contenteditable=\"true\"]",
  numberedLists: true
});
