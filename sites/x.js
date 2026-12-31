/* ============================================================
   RustChin: X / Twitter (x.com, twitter.com) site config
   Minimal, surgical, future-proof design:
     1. Fixes Persian typography using Estedad (unicode-range
        restricted to Persian/Arabic) while preserving native
        XEmojiOverrides & TwitterChirp for English & emojis.
     2. Fixes mixed Persian tweets starting with English/mentions
        (where browser dir="auto" breaks into LTR) across both
        X's 2026 web client and legacy DOM.
     3. Fixes Persian tweet/DM/reply composers live per keystroke.
     4. Zero layout, flex, nav, media, or English-tweet interference.
   ============================================================ */

RustChin.start({
  siteId: "x",
  host: "x.com",
  altHost: "twitter.com",
  containers:
    "main [dir='auto'][lang='fa'], main [dir='auto'][lang='ar'], main [dir='auto'][lang='ur'], main [dir='auto'][lang='ps'], main [dir='auto'][class*='whitespace-pre-wrap'], article [class*='whitespace-pre-wrap'], article [class*='line-clamp-'], [data-testid='tweetText'], [data-testid='UserDescription'], [data-testid='grok-message'], [data-testid='messageEntry'], [data-testid='longformRichTextComponent']",
  exclude:
    "nav, time, [role='tablist'], [data-testid='User-Name'], pre, code, .hljs, .katex, .math, svg, button",
  editableSelector:
    "[data-testid='tweetTextarea_0'], [data-testid='dmComposerTextInput'], [contenteditable='true'][role='textbox'], textarea:not([aria-hidden='true'])",
  fontPrefix: "XEmojiOverrides",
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
      --rc-font: XEmojiOverrides, 'Estedad', TwitterChirp, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, 'Apple Color Emoji', 'Noto Color Emoji', XEmojiFlags, 'Segoe UI Emoji', 'Twemoji Mozilla', sans-serif;
      --x-font-sans: var(--rc-font) !important;
      --rc-font-size: 15px;
      --rc-line-height: 1.8;
    }
    :root[data-rc-font="vazirmatn"] { --rc-font: XEmojiOverrides, 'Vazirmatn', TwitterChirp, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, 'Apple Color Emoji', 'Noto Color Emoji', XEmojiFlags, 'Segoe UI Emoji', 'Twemoji Mozilla', sans-serif; }
    :root[data-rc-font="estedad"]   { --rc-font: XEmojiOverrides, 'Estedad', TwitterChirp, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, 'Apple Color Emoji', 'Noto Color Emoji', XEmojiFlags, 'Segoe UI Emoji', 'Twemoji Mozilla', sans-serif; }
    :root[data-rc-font="sahel"]     { --rc-font: XEmojiOverrides, 'Sahel', TwitterChirp, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, 'Apple Color Emoji', 'Noto Color Emoji', XEmojiFlags, 'Segoe UI Emoji', 'Twemoji Mozilla', sans-serif; }
    :root[data-rc-font="arad"]      { --rc-font: XEmojiOverrides, 'Arad', TwitterChirp, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, 'Apple Color Emoji', 'Noto Color Emoji', XEmojiFlags, 'Segoe UI Emoji', 'Twemoji Mozilla', sans-serif; }
    :root[data-rc-font="mikhak"]    { --rc-font: XEmojiOverrides, 'Mikhak', TwitterChirp, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, 'Apple Color Emoji', 'Noto Color Emoji', XEmojiFlags, 'Segoe UI Emoji', 'Twemoji Mozilla', sans-serif; }
    :root[data-rc-font="dastkhat"]  { --rc-font: XEmojiOverrides, 'Dastkhat', TwitterChirp, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, 'Apple Color Emoji', 'Noto Color Emoji', XEmojiFlags, 'Segoe UI Emoji', 'Twemoji Mozilla', sans-serif; }
    :root[data-rc-font="custom"]    { --rc-font: XEmojiOverrides, var(--rc-custom-font, 'Estedad'), TwitterChirp, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, 'Apple Color Emoji', 'Noto Color Emoji', XEmojiFlags, 'Segoe UI Emoji', 'Twemoji Mozilla', sans-serif; }

    /* Future-proof Persian/Arabic font upgrade page-wide (unicode-range protects English & emojis) */
    html,
    body,
    .font-chirp,
    .font-article,
    .bidi-scope .rc-done,
    .rc-done,
    [dir="auto"] {
      font-family: var(--rc-font) !important;
    }

    .font-emoji {
      font-family: XEmojiOverrides, 'Apple Color Emoji', 'Noto Color Emoji', XEmojiFlags, 'Segoe UI Emoji', 'Twemoji Mozilla', sans-serif !important;
    }

    /* Gentle readable line-height & user font-size only on Persian tweet/post bodies
       (never override headline sizes on X Article cards) */
    main [dir="rtl"][class*="whitespace-pre-wrap"].rc-done,
    article [dir="rtl"][class*="whitespace-pre-wrap"].rc-done,
    [data-testid="tweetText"].rc-done[dir="rtl"],
    [data-testid="UserDescription"].rc-done[dir="rtl"],
    [data-testid="grok-message"] p.rc-done[dir="rtl"],
    [data-testid="grok-message"] li.rc-done[dir="rtl"],
    [data-testid="longformRichTextComponent"] p.rc-done[dir="rtl"],
    [data-testid="longformRichTextComponent"] li.rc-done[dir="rtl"] {
      font-size: var(--rc-font-size) !important;
      line-height: calc(var(--rc-line-height) * 0.92) !important;
      font-weight: var(--rc-font-weight, 400) !important;
    }

    .bidi-scope [dir="rtl"],
    .rc-done[dir="rtl"] {
      direction: rtl !important;
      text-align: right !important;
    }

    /* Live composer & search box RTL without overriding X's container dimensions */
    .rc-input[dir="rtl"] {
      font-family: var(--rc-font) !important;
      direction: rtl !important;
      text-align: right !important;
    }

    /* Lists, blockquotes & tables (X Articles & Grok side panel) */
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
      border-inline-start: 3px solid rgba(139, 152, 165, 0.5) !important;
      border-inline-end: none !important;
      padding-inline-start: 14px !important;
      padding-inline-end: 0 !important;
      direction: rtl !important;
      text-align: right !important;
    }
    .bidi-scope table[dir="rtl"],
    .bidi-scope table:has([dir="rtl"]) {
      direction: rtl !important;
      text-align: right !important;
    }
    .bidi-scope table[dir="rtl"] th,
    .bidi-scope table[dir="rtl"] td,
    .bidi-scope table:has([dir="rtl"]) th,
    .bidi-scope table:has([dir="rtl"]) td {
      text-align: right !important;
    }

    /* Code blocks & inline code stay strictly LTR */
    .font-mono,
    .font-mono *,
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
