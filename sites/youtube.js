/* ============================================================
   RustChin: YouTube (youtube.com, www.youtube.com, m.youtube.com)
   Applies Persian typography (unicode-range scoped) and RTL alignment
   across search results, video titles, descriptions, comments, live
   chat, community posts, and comment/search composers while keeping
   English in YouTube Sans / YouTube Marquee / Roboto and never touching
   the video player, captions, or chrome buttons.
   ============================================================ */

RustChin.start({
  siteId: "youtube",
  host: "youtube.com",
  altHost: "www.youtube.com",
  containers:
    "ytd-watch-metadata h1, #description-inline-expander, ytd-text-inline-expander, ytd-expandable-video-description-body-renderer, ytd-expandable-metadata-renderer #collapsed-title, ytd-comment-thread-renderer #content-text, ytd-comment-view-model #content-text, yt-attributed-string#content-text, ytd-backstage-post-renderer #content-text, ytd-video-renderer #video-title, ytd-video-renderer #description-text, h3.ytLockupMetadataViewModelHeadingReset, .ytContentMetadataViewModelMetadataText, ytd-live-chat-text-message-renderer #message, ytd-playlist-panel-video-renderer #video-title",
  extraSelector:
    "ytd-watch-metadata h1 yt-formatted-string, yt-attributed-string#content-text, #description-inline-expander yt-attributed-string, a#video-title, yt-formatted-string#video-title, .ytAttributedStringHost",
  exclude:
    "nav, #guide, ytd-mini-guide-renderer, .html5-video-player, .ytp-chrome-bottom, .ytp-caption-window-container, yt-icon, ytd-thumbnail-overlay-time-status-renderer, .badge-shape-wiz, #chips-wrapper, button, [role='button'], [role='tablist'], pre, code, .hljs, .katex, .math, svg",
  editableSelector:
    "#contenteditable-root[contenteditable='true'], ytd-commentbox #contenteditable-root, input[name='search_query'], input.yt-searchbox-input, [contenteditable='true'][role='textbox'], textarea:not([aria-hidden='true'])",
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
      --rc-font: 'Estedad', 'YouTube Sans', 'YouTube Marquee', Roboto, Arial, sans-serif;
      --rc-font-size: 14.5px;
      --rc-line-height: 1.8;
    }
    :root[data-rc-font="vazirmatn"] { --rc-font: 'Vazirmatn', 'YouTube Sans', 'YouTube Marquee', Roboto, Arial, sans-serif; }
    :root[data-rc-font="estedad"]   { --rc-font: 'Estedad', 'YouTube Sans', 'YouTube Marquee', Roboto, Arial, sans-serif; }
    :root[data-rc-font="sahel"]     { --rc-font: 'Sahel', 'YouTube Sans', 'YouTube Marquee', Roboto, Arial, sans-serif; }
    :root[data-rc-font="arad"]      { --rc-font: 'Arad', 'YouTube Sans', 'YouTube Marquee', Roboto, Arial, sans-serif; }
    :root[data-rc-font="mikhak"]    { --rc-font: 'Mikhak', 'YouTube Sans', 'YouTube Marquee', Roboto, Arial, sans-serif; }
    :root[data-rc-font="dastkhat"]  { --rc-font: 'Dastkhat', 'YouTube Sans', 'YouTube Marquee', Roboto, Arial, sans-serif; }
    :root[data-rc-font="custom"]    { --rc-font: var(--rc-custom-font, 'Estedad'), 'YouTube Sans', 'YouTube Marquee', Roboto, Arial, sans-serif; }

    /* Page-wide unicode-range-safe Persian font upgrade (keeps English in YouTube Sans/Marquee/Roboto) */
    html,
    body,
    yt-formatted-string,
    yt-attributed-string,
    .ytAttributedStringHost,
    input[name="search_query"],
    #contenteditable-root,
    .bidi-scope .rc-done,
    .rc-done {
      font-family: var(--rc-font) !important;
    }

    /* Readable font-size, weight & line-height only on Persian comments, community posts & video descriptions */
    yt-attributed-string#content-text.rc-done[dir="rtl"],
    ytd-backstage-post-renderer yt-formatted-string#content-text.rc-done[dir="rtl"],
    #description-inline-expander .rc-done[dir="rtl"] {
      font-size: var(--rc-font-size) !important;
      line-height: calc(var(--rc-line-height) * 0.94) !important;
      font-weight: var(--rc-font-weight, 400) !important;
    }

    /* Full-width flex expansion so short (<1-line) RTL video titles right-align cleanly */
    .ytLockupMetadataViewModelTextContainer:has([dir="rtl"]),
    ytd-rich-grid-media #meta:has([dir="rtl"]),
    ytd-grid-video-renderer #meta:has([dir="rtl"]) {
      flex: 1 1 auto !important;
      min-width: 0 !important;
      width: 100% !important;
    }
    .ytLockupMetadataViewModelTextContainer:has([dir="rtl"]) h3.ytLockupMetadataViewModelHeadingReset,
    .ytLockupMetadataViewModelTextContainer:has([dir="rtl"]) a.ytLockupMetadataViewModelTitle {
      width: 100% !important;
    }

    .bidi-scope [dir="rtl"],
    .rc-done[dir="rtl"],
    yt-attributed-string#content-text[dir="rtl"],
    yt-formatted-string#content-text[dir="rtl"],
    ytd-watch-metadata h1 [dir="rtl"] {
      direction: rtl !important;
      text-align: right !important;
    }

    /* Search result chapter preview strip (div#collapsed-title has role="button" so engine skips it) */
    ytd-expandable-metadata-renderer #collapsed-title yt-formatted-string {
      display: block !important;
      width: 100% !important;
      unicode-bidi: plaintext !important;
      text-align: start !important;
    }

    /* YouTube comments & community posts render #content-text inline, ignoring text-align */
    yt-attributed-string#content-text.rc-done[dir="rtl"],
    yt-attributed-string#content-text[dir="rtl"],
    ytd-backstage-post-renderer yt-formatted-string#content-text.rc-done[dir="rtl"],
    ytd-backstage-post-renderer yt-formatted-string#content-text[dir="rtl"] {
      display: block !important;
      width: 100% !important;
    }

    /* Live search bar & comment composer */
    .rc-input[dir="rtl"] {
      font-family: var(--rc-font) !important;
      direction: rtl !important;
      text-align: right !important;
    }
    input[name="search_query"].rc-input[dir="rtl"] {
      padding-inline-start: 10px !important;
    }

    /* Strict LTR monospace protection */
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
