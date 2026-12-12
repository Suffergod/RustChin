/* ============================================================
   RustChin: lovable (lovable.dev) site config
   ============================================================ */

RustChin.start({
  siteId: "lovable",
  host: "lovable.dev",
  containers: ".prose, .pulse1mzt3pk, [class*=\"markdown\"]",
  extraSelector: "aside a span, aside button span, nav a span, [class*=\"sidebar\" i] span, header p.truncate, [class*=\"max-w-\"] > p.truncate",
  exclude: "pre, code, .hljs, .katex, .math, [class*=\"math\" i], [id^=\"g-recaptcha-response\"], .g-recaptcha-response",
  editableSelector: ".ProseMirror[contenteditable=\"true\"], [role=\"textbox\"][contenteditable=\"true\"], textarea",
  numberedLists: true
});
