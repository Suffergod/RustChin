/* ============================================================
   RustChin: consensus (consensus.app) site config
   ============================================================ */

RustChin.start({
  siteId: "consensus",
  host: "consensus.app",
  containers: ".prose, [class*=\"markdown\"], [data-testid*=\"answer\"], [class*=\"answer\"], [class*=\"summary\"]",
  extraSelector: "aside span, nav span, [class*=\"sidebar\" i] span, [class*=\"history\" i] span, [class*=\"NavigationButton\"] span, h2 span.whitespace-pre-wrap, h3.line-clamp-2",
  extraCss: ".bidi-scope ul.markdown-ul[dir=\"rtl\"] { list-style: disc !important; list-style-position: outside !important; padding-right: 1.5em !important; padding-left: 0 !important; } .bidi-scope ul.markdown-ul[dir=\"rtl\"] > li::before { display: none !important; content: none !important; }",
  exclude: "pre, code, .hljs, .katex, .math, [class*=\"math\" i], [id^=\"g-recaptcha-response\"], .g-recaptcha-response",
  editableSelector: "textarea[data-testid=\"new-thread-input\"], textarea",
  numberedLists: true
});
