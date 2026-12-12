/* ============================================================
   RustChin: sider (sider.ai) site config
   ============================================================ */

RustChin.start({
  siteId: "sider",
  host: "sider.ai",
  containers: ".answer-markdown-box, .sider-claw-message-bubble, .prose, [class*=\"markdown\" i]",
  extraSelector: "aside a span, aside div span, nav a span, [class*=\"sidebar\" i] span, [class*=\"history\" i] span, [class*=\"workspace-heading\"] span",
  exclude: "pre, code, .hljs, .katex, .math, [class*=\"math\" i], [id^=\"g-recaptcha-response\"], .g-recaptcha-response",
  editableSelector: "textarea, [contenteditable=\"true\"]",
  numberedLists: true
});
