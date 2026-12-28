/* ============================================================
   RustChin: Google Translate site config
   Preserves phonetic transliteration (LTR) and Material icons;
   keeps native Google Translate responsive font sizing intact.
   ============================================================ */

RustChin.start({
  siteId: "translate",
  host: "translate.google.com",
  containers:
    ".usGWQd, [jsname='r5xl4'], .lRu31, .NWlwsb, .dw827e, [role='dialog']",
  extraSelector:
    "span.ryNqvb, span[jsname='W297wb'], span.HwtZe, span.jCAhz, div.eDXd3b, div.xUPQqb, .kgnlhe, .FWg92e",
  exclude:
    ".UdTY9, [jsname='ymb6re'], [jsname='c3wAjc'], [jsname='Xk9Utf'], .aJIq1d, .google-material-icons, .material-icons, .material-symbols-outlined, [class*='material-icons'], [class*='material-symbols'], svg, i, pre, code",
  editableSelector:
    "textarea.er8xn, textarea.ZJtmid, textarea, input, [contenteditable='true']",
  css: `
    @font-face {
      font-family: 'Vazirmatn';
      src: url({{VAZIR_FONT}}) format('woff2');
      font-weight: 100 900;
      font-style: normal;
      font-display: swap;
      unicode-range: U+0600-06FF, U+0750-077F, U+08A0-08FF, U+FB50-FDFF,
        U+FE70-FEFF, U+200C-200F;
    }

    @font-face {
      font-family: 'Estedad';
      src: url({{ESTEDAD_FONT}}) format('woff2');
      font-weight: 100 900;
      font-style: normal;
      font-display: swap;
      unicode-range: U+0600-06FF, U+0750-077F, U+08A0-08FF, U+FB50-FDFF,
        U+FE70-FEFF, U+200C-200F;
    }

    @font-face {
      font-family: 'Sahel';
      src: url({{SAHEL_FONT}}) format('woff2');
      font-weight: 100 900;
      font-style: normal;
      font-display: swap;
      unicode-range: U+0600-06FF, U+0750-077F, U+08A0-08FF, U+FB50-FDFF,
        U+FE70-FEFF, U+200C-200F;
    }

    @font-face {
      font-family: 'Arad';
      src: url({{ARAD_FONT}}) format('woff2');
      font-weight: 100 900;
      font-style: normal;
      font-display: swap;
      unicode-range: U+0600-06FF, U+0750-077F, U+08A0-08FF, U+FB50-FDFF,
        U+FE70-FEFF, U+200C-200F;
    }

    @font-face {
      font-family: 'Mikhak';
      src: url({{MIKHAK_FONT}}) format('woff2');
      font-weight: 100 900;
      font-style: normal;
      font-display: swap;
      unicode-range: U+0600-06FF, U+0750-077F, U+08A0-08FF, U+FB50-FDFF,
        U+FE70-FEFF, U+200C-200F;
    }

    @font-face {
      font-family: 'Dastkhat';
      src: url({{DASTKHAT_FONT}}) format('woff2');
      font-weight: 100 900;
      font-style: normal;
      font-display: swap;
      unicode-range: U+0600-06FF, U+0750-077F, U+08A0-08FF, U+FB50-FDFF,
        U+FE70-FEFF, U+200C-200F;
    }

    :root {
      --rc-font: 'Estedad', 'Google Sans', Roboto, system-ui, sans-serif;
      --rc-font-size: 15px;
      --rc-line-height: 1.8;
    }
    :root[data-rc-font="vazirmatn"] { --rc-font: 'Vazirmatn', 'Google Sans', Roboto, system-ui, sans-serif; }
    :root[data-rc-font="estedad"] {
      --rc-font: 'Estedad', 'Google Sans', Roboto, system-ui, sans-serif;
    }
    :root[data-rc-font="sahel"] {
      --rc-font: 'Sahel', 'Google Sans', Roboto, system-ui, sans-serif;
    }
    :root[data-rc-font="arad"] {
      --rc-font: 'Arad', 'Google Sans', Roboto, system-ui, sans-serif;
    }
    :root[data-rc-font="mikhak"] {
      --rc-font: 'Mikhak', 'Google Sans', Roboto, system-ui, sans-serif;
    }
    :root[data-rc-font="dastkhat"] {
      --rc-font: 'Dastkhat', 'Google Sans', Roboto, system-ui, sans-serif;
    }
    :root[data-rc-font="custom"] {
      --rc-font: var(--rc-custom-font, 'Estedad'), 'Google Sans', Roboto, system-ui, sans-serif;
    }

    .bidi-scope .rc-done:not(.google-material-icons):not(.material-icons):not([class*="material-icons"]):not([class*="material-symbols"]):not(svg):not(i):not(.UdTY9),
    .bidi-scope .rc-done :not(.google-material-icons):not(.material-icons):not([class*="material-icons"]):not([class*="material-symbols"]):not(svg):not(i):not(.UdTY9),
    .rc-done:not(.google-material-icons):not(.material-icons):not([class*="material-icons"]):not([class*="material-symbols"]):not(svg):not(i):not(.UdTY9),
    .rc-done :not(.google-material-icons):not(.material-icons):not([class*="material-icons"]):not([class*="material-symbols"]):not(svg):not(i):not(.UdTY9) {
      font-family: var(--rc-font) !important;
      font-weight: var(--rc-font-weight, 400) !important;
    }

    /* Keep Google Translate's big responsive font-size on primary boxes,
       applying line-height tuning only to secondary dictionary/history cards */
    .bidi-scope .NWlwsb .rc-done[dir="rtl"],
    .bidi-scope .me82ge .rc-done[dir="rtl"],
    .bidi-scope [role="dialog"] p.rc-done[dir="rtl"],
    .bidi-scope [role="dialog"] li.rc-done[dir="rtl"] {
      line-height: var(--rc-line-height) !important;
    }

    textarea.er8xn.rc-input[dir="rtl"],
    textarea.ZJtmid.rc-input[dir="rtl"],
    .rc-input[dir="rtl"] {
      font-family: var(--rc-font) !important;
      font-weight: var(--rc-font-weight, 400) !important;
      direction: rtl !important;
      text-align: right !important;
    }

    /* Keep Latin transliteration strictly LTR and in its native UI font */
    .bidi-scope .UdTY9,
    .bidi-scope [jsname="ymb6re"],
    .bidi-scope [jsname="c3wAjc"],
    .bidi-scope [jsname="Xk9Utf"],
    .bidi-scope .aJIq1d {
      direction: ltr !important;
      text-align: left !important;
      font-family: Roboto, RobotoDraft, Helvetica, Arial, sans-serif !important;
    }

    .bidi-scope [dir="rtl"],
    .rc-done[dir="rtl"] {
      direction: rtl !important;
      text-align: right !important;
    }
    .bidi-scope span.ryNqvb.rc-done[dir="rtl"],
    .bidi-scope span.HwtZe.rc-done[dir="rtl"],
    .bidi-scope span.jCAhz.rc-done[dir="rtl"] {
      unicode-bidi: isolate !important;
    }
    .bidi-scope .lRu31[dir="rtl"],
    .bidi-scope .usGWQd[dir="rtl"] {
      direction: rtl !important;
      text-align: right !important;
    }
  `,
});
