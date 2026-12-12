/* ============================================================
   RustChin: character (character.ai) site config
   ============================================================ */

RustChin.start({
  siteId: "character",
  host: "character.ai",
  containers: ".prose, [class*=\"markdown\"], [data-testid*=\"message\"] p",
  exclude: "pre, code, .hljs, .katex, .math, [class*=\"math\" i], [id^=\"g-recaptcha-response\"], .g-recaptcha-response",
  editableSelector: "textarea, [contenteditable=\"true\"]",
  numberedLists: true
});
