/* ============================================================
   RustChin: scite (scite.ai) site config
   ============================================================ */

RustChin.start({
  siteId: "scite",
  host: "scite.ai",
  containers: ".prose, [class*=\"markdown\" i], [class*=\"Answer\" i], [class*=\"Message\" i], [class*=\"Assistant__\" i] [class*=\"content\" i]",
  extraSelector: "aside a span, nav a span, [class*=\"Recent\" i] a, [class*=\"Sidebar\" i] a",
  exclude: "pre, code, .hljs, .katex, .math, [class*=\"math\" i], [id^=\"g-recaptcha-response\"], .g-recaptcha-response",
  editableSelector: "textarea[class*=\"PromptInput__textarea\"], textarea",
  numberedLists: true
});
