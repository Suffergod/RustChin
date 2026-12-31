/* ============================================================
   RustChin: Telegram Web (web.telegram.org — Web K & Web A)
   Supports both /k/ and /a/ clients while shielding Telegram's
   icon font (.tgico / .icon), timestamps, reactions, custom
   emojis, and code blocks.
   ============================================================ */

RustChin.start({
  siteId: "telegram",
  host: "web.telegram.org",
  containers:
    ".message, .translatable-message, .Message .text-content, .bubble-content .message, .pinned-message-subtitle, .reply-subtitle, .reply-title",
  extraSelector:
    ".chatlist .peer-title, .chatlist .dialog-subtitle, .chat-info .peer-title, .ListItem .fullName, .ListItem .last-message-summary, .PinnedMessage .subtitle",
  exclude:
    "pre, code, .code-code, .code-block, .tgico, [class*='tgico'], .time, .time-inner, .MessageMeta, .reactions-element, .Reactions, custom-emoji-element, .custom-emoji, svg, canvas",
  editableSelector:
    '.input-message-input, #editable-message-text, [contenteditable="true"], input.input-search-input, input[type="text"], textarea',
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
      --rc-font: 'Estedad', Roboto, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      --rc-font-size: 15px;
      --rc-line-height: 1.8;
    }
    :root[data-rc-font="vazirmatn"] { --rc-font: 'Vazirmatn', Roboto, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; }
    :root[data-rc-font="estedad"]   { --rc-font: 'Estedad', Roboto, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; }
    :root[data-rc-font="sahel"]     { --rc-font: 'Sahel', Roboto, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; }
    :root[data-rc-font="arad"]      { --rc-font: 'Arad', Roboto, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; }
    :root[data-rc-font="mikhak"]    { --rc-font: 'Mikhak', Roboto, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; }
    :root[data-rc-font="dastkhat"]  { --rc-font: 'Dastkhat', Roboto, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; }
    :root[data-rc-font="custom"]    { --rc-font: var(--rc-custom-font, 'Estedad'), Roboto, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; }

    /* Apply active Persian font cleanly across messages, quotes, sidebar titles, and composers.
       unicode-range restricts our font strictly to Persian/Arabic code points so Latin,
       emojis, and UI icons stay untouched. */
    .bidi-scope,
    .bidi-scope .rc-done,
    .rc-done,
    .message,
    .translatable-message,
    .Message .text-content,
    .peer-title,
    .dialog-subtitle,
    .pinned-message-subtitle,
    .reply-subtitle,
    .reply-title,
    .ListItem .fullName,
    .ListItem .last-message-summary,
    .rc-input[dir="rtl"],
    .rc-input[dir="rtl"] *,
    .input-message-input[dir="rtl"],
    .input-message-input[dir="rtl"] *,
    #editable-message-text[dir="rtl"],
    #editable-message-text[dir="rtl"] * {
      font-family: var(--rc-font) !important;
    }

    /* Strictly protect Telegram's icon font (Web K .tgico & Web A .icon) and monospace code */
    .tgico,
    [class*="tgico"],
    .tgico::before,
    .tgico::after {
      font-family: 'tgico' !important;
    }
    .bidi-scope pre,
    .bidi-scope pre *,
    .bidi-scope code:not(.rc-inline-code-rtl),
    .bidi-scope code.code-code,
    .bidi-scope code.monospace-text:not(.rc-inline-code-rtl),
    .code-block,
    .code-block * {
      font-family: 'Roboto Mono', ui-monospace, SFMono-Regular, Menlo, monospace !important;
      direction: ltr !important;
      unicode-bidi: isolate !important;
      text-align: left !important;
    }

    .bidi-scope code.rc-inline-code-rtl,
    code.rc-inline-code-rtl {
      direction: rtl !important;
      unicode-bidi: isolate !important;
      font-family: var(--rc-font) !important;
      line-height: 1.75 !important;
      padding-block: 2px !important;
    }

    /* Message body typography for RTL messages (keep compact UI titles at native sizes) */
    .message.rc-done[dir="rtl"],
    .message.bidi-scope[dir="rtl"],
    .Message .text-content.rc-done[dir="rtl"],
    .bidi-scope blockquote.rc-done[dir="rtl"] {
      font-size: var(--rc-font-size) !important;
      line-height: var(--rc-line-height, 1.75) !important;
      font-weight: var(--rc-font-weight, 400) !important;
    }

    /* Preserve Telegram timestamps, views, and reactions LTR so floats never overlap text */
    .time,
    .time-inner,
    .MessageMeta,
    .reactions-element,
    .Reactions {
      direction: ltr !important;
      unicode-bidi: isolate !important;
    }

    /* RTL alignment for messages, quotes, and tables */
    .bidi-scope [dir="rtl"],
    .rc-done[dir="rtl"] {
      direction: rtl !important;
      text-align: right !important;
    }
    .bidi-scope [dir="ltr"],
    .rc-done[dir="ltr"] {
      direction: ltr !important;
      text-align: left !important;
    }

    /* Telegram markdown tables inside channel/bot messages */
    .bidi-scope table[dir="rtl"],
    .message table[dir="rtl"] {
      direction: rtl !important;
      text-align: right !important;
    }
    .bidi-scope table[dir="rtl"] th,
    .bidi-scope table[dir="rtl"] td,
    .message table[dir="rtl"] th,
    .message table[dir="rtl"] td {
      font-family: var(--rc-font) !important;
      text-align: right !important;
      line-height: 1.65 !important;
    }

    /* Live composer direction */
    .input-message-input[dir="rtl"],
    #editable-message-text[dir="rtl"],
    .rc-input[dir="rtl"] {
      direction: rtl !important;
      text-align: right !important;
    }
  `,
});
