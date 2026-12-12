/* ============================================================
   RustChin: bolt (bolt.new) site config
   ============================================================ */

RustChin.start({
  siteId: "bolt",
  host: "bolt.new",
  containers: ".prose, [class*=\"markdown\"], [class*=\"Markdown\"]",
  exclude: "pre, code, .hljs, .katex, .math, [class*=\"math\" i], [id^=\"g-recaptcha-response\"], .g-recaptcha-response",
  editableSelector: "textarea, [contenteditable=\"true\"]",
  numberedLists: true
});
