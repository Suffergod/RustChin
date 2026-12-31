/* ============================================================
   RustChin: Gmail (mail.google.com) site config
   Applies Persian typography (unicode-range scoped) across inbox
   rows, subjects, email bodies, quoted replies, search, and Compose
   while preserving Google Sans/Roboto for English and protecting
   HTML newsletter layout tables from forced RTL flipping.
   ============================================================ */

RustChin.start({
  siteId: "gmail",
  host: "mail.google.com",
  containers:
    "h2.hP, .a3s, .ii.gt, .gmail_quote, [role='dialog'] [role='textbox']",
  extraSelector:
    "h2.hP, .bog, .bqe, .y2, h2.a3E, .aYF, .aYF span",
  exclude:
    "nav, [role='navigation'], [role='tablist'], [role='toolbar'], .G-Ni, .T-I, .material-icons, .google-material-icons, [class*='material-symbols'], pre, code, .hljs, .katex, .math, svg, button",
  editableSelector:
    "div.Am.Al.editable[contenteditable='true'], div[role='textbox'][contenteditable='true'], input[name='subjectbox'], input[name='q'], textarea:not([aria-hidden='true'])",
  numberedLists: true,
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
      --rc-font: 'Estedad', 'Google Sans', Roboto, RobotoDraft, Helvetica, Arial, sans-serif;
      --rc-font-size: 14.5px;
      --rc-line-height: 1.8;
    }
    :root[data-rc-font="vazirmatn"] { --rc-font: 'Vazirmatn', 'Google Sans', Roboto, RobotoDraft, Helvetica, Arial, sans-serif; }
    :root[data-rc-font="estedad"]   { --rc-font: 'Estedad', 'Google Sans', Roboto, RobotoDraft, Helvetica, Arial, sans-serif; }
    :root[data-rc-font="sahel"]     { --rc-font: 'Sahel', 'Google Sans', Roboto, RobotoDraft, Helvetica, Arial, sans-serif; }
    :root[data-rc-font="arad"]      { --rc-font: 'Arad', 'Google Sans', Roboto, RobotoDraft, Helvetica, Arial, sans-serif; }
    :root[data-rc-font="mikhak"]    { --rc-font: 'Mikhak', 'Google Sans', Roboto, RobotoDraft, Helvetica, Arial, sans-serif; }
    :root[data-rc-font="dastkhat"]  { --rc-font: 'Dastkhat', 'Google Sans', Roboto, RobotoDraft, Helvetica, Arial, sans-serif; }
    :root[data-rc-font="custom"]    { --rc-font: var(--rc-custom-font, 'Estedad'), 'Google Sans', Roboto, RobotoDraft, Helvetica, Arial, sans-serif; }

    /* Page-wide unicode-range-safe Persian font upgrade (English stays in Google Sans/Roboto) */
    html,
    body,
    .a3s,
    .a3s p,
    .a3s div,
    .a3s span,
    .a3s li,
    .a3s td,
    .a3s th,
    h2.hP,
    .bog,
    .bqe,
    .y2,
    input[name="subjectbox"],
    input[name="q"],
    div[role="textbox"],
    h2.a3E,
    .aYF,
    .aYF span,
    [role="dialog"] h2,
    [role="dialog"] .aYF,
    .bidi-scope .rc-done,
    .rc-done {
      font-family: var(--rc-font) !important;
    }

    /* Compose dialog header title: fix clipping, font, and RTL alignment */
    .Hp {
      padding-top: 8px !important;
      padding-bottom: 8px !important;
    }
    h2.a3E,
    .aYF {
      line-height: 24px !important;
      min-height: 24px !important;
      height: auto !important;
    }
    h2.a3E:has(.aYF[dir="rtl"]),
    h2.a3E:has(.aYF span[dir="rtl"]),
    h2.a3E.rc-done[dir="rtl"],
    .aYF:has(> span[dir="rtl"]),
    .aYF.rc-done[dir="rtl"] {
      direction: rtl !important;
      text-align: right !important;
    }

    /* Surgical RTL only on text blocks (never force RTL onto HTML newsletter layout tables) */
    .a3s p.rc-done[dir="rtl"],
    .a3s li.rc-done[dir="rtl"],
    .a3s blockquote.rc-done[dir="rtl"],
    .a3s div.rc-done[dir="rtl"],
    h2.hP.rc-done[dir="rtl"] {
      direction: rtl !important;
      text-align: right !important;
    }
    .a3s p.rc-done[dir="rtl"],
    .a3s li.rc-done[dir="rtl"],
    .a3s blockquote.rc-done[dir="rtl"],
    .a3s div.rc-done[dir="rtl"]:not(:has(strong)):not(:has(b)),
    div.Am.Al.editable.rc-input[dir="rtl"],
    div.Am.Al.editable.rc-input[dir="rtl"] .gmail_default {
      font-size: var(--rc-font-size) !important;
      line-height: calc(var(--rc-line-height) * 0.96) !important;
      font-weight: var(--rc-font-weight, 400) !important;
    }

    .a3s ol[dir="rtl"] {
      direction: rtl !important;
      text-align: right !important;
      list-style-type: persian !important;
      padding-inline-start: 22px !important;
      padding-inline-end: 0 !important;
    }
    .a3s ul[dir="rtl"] {
      direction: rtl !important;
      text-align: right !important;
      padding-inline-start: 20px !important;
      padding-inline-end: 0 !important;
    }
    .a3s blockquote[dir="rtl"],
    .a3s blockquote.rc-done[dir="rtl"] {
      border-inline-start: 3px solid rgba(234, 67, 53, 0.55) !important;
      border-inline-end: none !important;
      border-left: none !important;
      padding-inline-start: 12px !important;
      padding-inline-end: 0 !important;
      direction: rtl !important;
      text-align: right !important;
    }

    /* Live Compose box keeps Gmail's native English font (including default inline
       styles like Georgia, Verdana, Tahoma, etc.) while ALWAYS rendering Persian
       glyphs in --rc-fa-font — pure CSS so outgoing email HTML stays 100% clean! */
    div.Am.Al.editable,
    div.Am.Al.editable .rc-done,
    div.Am.Al.editable .gmail_default {
      font-family: var(--rc-fa-font), Arial, Helvetica, sans-serif !important;
    }
    div.Am.Al.editable .gmail_default[style*="georgia" i],
    div.Am.Al.editable [style*="font-family:georgia" i],
    div.Am.Al.editable [style*="font-family: georgia" i],
    .a3s .gmail_default[style*="georgia" i] {
      font-family: var(--rc-fa-font), Georgia, serif !important;
    }
    div.Am.Al.editable .gmail_default[style*="times" i],
    div.Am.Al.editable [style*="font-family:times" i],
    div.Am.Al.editable [style*="font-family: times" i],
    .a3s .gmail_default[style*="times" i] {
      font-family: var(--rc-fa-font), "Times New Roman", serif !important;
    }
    div.Am.Al.editable .gmail_default[style*="garamond" i],
    div.Am.Al.editable [style*="font-family:garamond" i],
    div.Am.Al.editable [style*="font-family: garamond" i],
    .a3s .gmail_default[style*="garamond" i] {
      font-family: var(--rc-fa-font), Garamond, serif !important;
    }
    div.Am.Al.editable .gmail_default[style*="verdana" i],
    div.Am.Al.editable [style*="font-family:verdana" i],
    div.Am.Al.editable [style*="font-family: verdana" i],
    .a3s .gmail_default[style*="verdana" i] {
      font-family: var(--rc-fa-font), Verdana, sans-serif !important;
    }
    div.Am.Al.editable .gmail_default[style*="tahoma" i],
    div.Am.Al.editable [style*="font-family:tahoma" i],
    div.Am.Al.editable [style*="font-family: tahoma" i],
    .a3s .gmail_default[style*="tahoma" i] {
      font-family: var(--rc-fa-font), Tahoma, sans-serif !important;
    }
    div.Am.Al.editable .gmail_default[style*="trebuchet" i],
    div.Am.Al.editable [style*="font-family:trebuchet" i],
    div.Am.Al.editable [style*="font-family: trebuchet" i],
    .a3s .gmail_default[style*="trebuchet" i] {
      font-family: var(--rc-fa-font), "Trebuchet MS", sans-serif !important;
    }
    div.Am.Al.editable .gmail_default[style*="comic" i],
    div.Am.Al.editable [style*="font-family:comic" i],
    div.Am.Al.editable [style*="font-family: comic" i],
    .a3s .gmail_default[style*="comic" i] {
      font-family: var(--rc-fa-font), "Comic Sans MS", sans-serif !important;
    }
    div.Am.Al.editable .gmail_default[style*="monospace" i],
    div.Am.Al.editable [style*="font-family:monospace" i],
    div.Am.Al.editable [style*="font-family: monospace" i],
    .a3s .gmail_default[style*="monospace" i] {
      font-family: var(--rc-fa-font), monospace !important;
    }
    div.Am.Al.editable .gmail_default[style*="arial" i],
    div.Am.Al.editable [style*="font-family:arial" i],
    div.Am.Al.editable [style*="font-family: arial" i],
    .a3s .gmail_default[style*="arial" i] {
      font-family: var(--rc-fa-font), Arial, Helvetica, sans-serif !important;
    }

    /* Live Compose box, subject input, and Gmail search bar */
    .rc-input[dir="rtl"],
    .rc-input[dir="rtl"] > div:not(.gmail_signature):not(.gmail_signature_prefix),
    .rc-input[dir="rtl"] > p {
      direction: rtl !important;
      text-align: right !important;
    }
    .rc-input[dir="rtl"]:not(.Am) {
      font-family: var(--rc-font) !important;
    }
    .rc-input .gmail_signature_prefix {
      display: block !important;
      width: 100% !important;
      direction: ltr !important;
      text-align: left !important;
      unicode-bidi: isolate !important;
    }
    .rc-input .gmail_signature_prefix + br {
      display: none !important;
    }
    .rc-input .gmail_signature:not([dir="rtl"]),
    .rc-input .gmail_signature:not([dir="rtl"]) div,
    .rc-input .gmail_signature:not([dir="rtl"]) p {
      direction: ltr !important;
      text-align: left !important;
      unicode-bidi: isolate !important;
    }

    /* Strict LTR monospace protection for code inside emails */
    pre,
    pre *,
    code:not(.rc-inline-code-rtl),
    .bidi-scope pre,
    .bidi-scope pre *,
    .bidi-scope code:not(.rc-inline-code-rtl) {
      direction: ltr !important;
      unicode-bidi: isolate !important;
      text-align: left !important;
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace !important;
    }
  `,
});
