/* ============================================================
   RustChin: emergent (app.emergent.sh) site config
   ============================================================ */

RustChin.start({
  siteId: "emergent",
  host: "app.emergent.sh",
  altHost: "emergent.sh",
  containers: ".prose, [class*=\"markdown\"]",
  extraSelector: "aside span, p.font-geist, [class*=\"ask-human\"] p, [class*=\"ask-human\"] span",
  exclude: "pre, code, .hljs, .katex, .math, [class*=\"math\" i], [id^=\"g-recaptcha-response\"], .g-recaptcha-response",
  editableSelector: "textarea[data-testid=\"home-v2-composer-input\"], textarea",
  numberedLists: true
});
