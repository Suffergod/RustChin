/* ============================================================
   RustChin: v0 (v0.app) site config
   ============================================================ */

RustChin.start({
  siteId: "v0",
  host: "v0.app",
  altHost: "v0.dev",
  containers: ".prose, [class*=\"markdown\"], [data-testid*=\"message\"]",
  extraSelector: "aside a span, nav a span, [class*=\"sidebar\" i] a span",
  exclude: "pre, code, .hljs, .katex, .math, [class*=\"math\" i], [id^=\"g-recaptcha-response\"], .g-recaptcha-response",
  editableSelector: ".ProseMirror[contenteditable=\"true\"], [id^=\"prompt-composer-\"], [role=\"textbox\"][contenteditable=\"true\"], textarea",
  numberedLists: true
});
