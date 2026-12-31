/* ============================================================
   RustChin: LinkedIn (linkedin.com) site config
   Minimal, surgical, future-proof design:
     1. Applies Estedad (unicode-range restricted to Persian/Arabic)
        while preserving LinkedIn's native system UI font for English.
     2. Fixes RTL alignment & punctuation on Persian feed posts,
        poll questions, comments, messages, and articles across both
        LinkedIn's 2026 hashed-class feed and classic DOM.
     3. Fixes live Persian/mixed writing in the Tiptap ProseMirror
        post composer, comment box, and Messaging drawer.
     4. Protects nav, sidebars, author header links, and centered
        poll/action buttons from layout interference.
   ============================================================ */

RustChin.start({
  siteId: "linkedin",
  host: "linkedin.com",
  altHost: "www.linkedin.com",
  containers:
    "main [role='listitem'], [role='article'], main section p, main section blockquote, .feed-shared-update-v2__description, .update-components-text, .comments-comment-item__main-content, .msg-s-event-listitem__body, .article-content, .pv-shared-text-with-see-more",
  exclude:
    "nav, footer, aside:not([aria-label='Sidebar']), [role='navigation'], [role='tablist'], button, [role='button'], pre, code, .hljs, .katex, .math, svg",
  editableSelector:
    "div.tiptap.ProseMirror[role='textbox'], .ql-editor[contenteditable='true'], [contenteditable='true'][role='textbox'], .msg-form__contenteditable, textarea:not([aria-hidden='true'])",
  // Left profile-card sidebar (`<aside aria-label="Sidebar">`): the bio headline
  // `<p>` lives in `<a><div>` outside main/listitem, so containers never see it.
  extraSelector: "aside[aria-label='Sidebar'] p",
  perParagraphInput: true,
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
      --rc-font: 'Estedad', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Ubuntu, Oxygen, Cantarell, 'Helvetica Neue', Arial, sans-serif;
      --rc-font-size: 14.5px;
      --rc-line-height: 1.8;
    }
    :root[data-rc-font="vazirmatn"] { --rc-font: 'Vazirmatn', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Ubuntu, Oxygen, Cantarell, 'Helvetica Neue', Arial, sans-serif; }
    :root[data-rc-font="estedad"]   { --rc-font: 'Estedad', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Ubuntu, Oxygen, Cantarell, 'Helvetica Neue', Arial, sans-serif; }
    :root[data-rc-font="sahel"]     { --rc-font: 'Sahel', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Ubuntu, Oxygen, Cantarell, 'Helvetica Neue', Arial, sans-serif; }
    :root[data-rc-font="arad"]      { --rc-font: 'Arad', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Ubuntu, Oxygen, Cantarell, 'Helvetica Neue', Arial, sans-serif; }
    :root[data-rc-font="mikhak"]    { --rc-font: 'Mikhak', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Ubuntu, Oxygen, Cantarell, 'Helvetica Neue', Arial, sans-serif; }
    :root[data-rc-font="dastkhat"]  { --rc-font: 'Dastkhat', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Ubuntu, Oxygen, Cantarell, 'Helvetica Neue', Arial, sans-serif; }
    :root[data-rc-font="custom"]    { --rc-font: var(--rc-custom-font, 'Estedad'), system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Ubuntu, Oxygen, Cantarell, 'Helvetica Neue', Arial, sans-serif; }

    /* Future-proof Persian font upgrade page-wide (unicode-range protects 100% of English text) */
    html,
    body,
    p,
    h1,
    h2,
    h3,
    h4,
    li,
    blockquote,
    .bidi-scope .rc-done,
    .rc-done,
    main [role="listitem"] button {
      font-family: var(--rc-font) !important;
    }

    /* Gentle readable font-size, weight & line-height on Persian post/comment/article paragraphs without overriding headline sizes */
    .bidi-scope p.rc-done[dir="rtl"],
    .bidi-scope li.rc-done[dir="rtl"],
    .bidi-scope blockquote.rc-done[dir="rtl"],
    .feed-shared-update-v2__description .rc-done[dir="rtl"],
    .update-components-text .rc-done[dir="rtl"],
    .comments-comment-item__main-content .rc-done[dir="rtl"],
    .msg-s-event-listitem__body .rc-done[dir="rtl"],
    .rc-input[dir="rtl"],
    .rc-input[dir="rtl"] p,
    .rc-input [data-rc-dir="rtl"] {
      font-size: var(--rc-font-size) !important;
      line-height: calc(var(--rc-line-height) * 0.95) !important;
      font-weight: var(--rc-font-weight, 400) !important;
    }

    .bidi-scope [dir="rtl"],
    .rc-done[dir="rtl"] {
      direction: rtl !important;
      text-align: right !important;
    }
    .bidi-scope p.rc-done[dir="ltr"],
    .bidi-scope li.rc-done[dir="ltr"],
    .bidi-scope blockquote.rc-done[dir="ltr"],
    .rc-done[dir="ltr"] {
      direction: ltr !important;
      text-align: left !important;
      unicode-bidi: isolate !important;
    }

    /* Live composer (Tiptap ProseMirror, Quill, comments, Messaging) */
    .rc-input[dir="rtl"],
    .rc-input[dir="rtl"] p,
    .rc-input [data-rc-dir="rtl"] {
      font-family: var(--rc-font) !important;
      direction: rtl !important;
      text-align: right !important;
    }
    .rc-input[data-rc-mixed-input="true"] [data-rc-dir="ltr"] {
      direction: ltr !important;
      text-align: left !important;
      unicode-bidi: plaintext !important;
    }

    .bidi-scope ol[dir="rtl"],
    ol.bidi-scope-list[dir="rtl"] {
      direction: rtl !important;
      text-align: right !important;
      list-style-type: persian !important;
      padding-inline-start: 22px !important;
      padding-inline-end: 0 !important;
    }
    .bidi-scope ul[dir="rtl"],
    ul.bidi-scope-list[dir="rtl"] {
      direction: rtl !important;
      text-align: right !important;
      padding-inline-start: 20px !important;
      padding-inline-end: 0 !important;
    }
    .bidi-scope blockquote[dir="rtl"],
    .bidi-scope blockquote.rc-done[dir="rtl"] {
      border-inline-start: 3px solid rgba(10, 102, 194, 0.5) !important;
      border-inline-end: none !important;
      border-left: none !important;
      padding-inline-start: 14px !important;
      padding-inline-end: 0 !important;
      direction: rtl !important;
      text-align: right !important;
    }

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
