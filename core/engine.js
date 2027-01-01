/* ============================================================
   RustChin: Shared RTL Engine
   ------------------------------------------------------------
   One engine, many sites. Each site ships a small config file
   (see sites/*.js) that calls RustChin.start({...}).

   Design contract (do not regress these):
     1. Output parity: the direction-detection algorithm and the
        DOM mutations are identical to the original per-site scripts.
        Optimizations only change HOW OFTEN work runs, not the result.
     2. Live toggle: start()/stop() must be perfectly reversible.
        stop() reverts the page to its original state so toggling
        off never requires a reload.
     3. Hot-path invariants: see the comments marked [PERF].
   ============================================================ */

(function (global) {
  "use strict";

  // Unicode range covering Arabic, Persian, Arabic Supplement, Extended-A,
  // Presentation Forms (A + B). Used to detect RTL script content.
  var RTL_RE = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/g;
  var RTL_TEST_RE = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/;
  var LATIN_RE = /[a-zA-Z]/g;
  var LATIN_TEST_RE = /[a-zA-Z]/;
  var PERSIAN_DIGITS = ["\u06F0", "\u06F1", "\u06F2", "\u06F3", "\u06F4", "\u06F5", "\u06F6", "\u06F7", "\u06F8", "\u06F9"];

  function toPersianDigits(str) {
    return String(str).replace(/\d/g, function (d) {
      return PERSIAN_DIGITS[+d];
    });
  }

  function startsWithRTL(text) {
    if (!text) return false;
    var cleaned = text
      .replace(/https?:\/\/\S+/g, "")
      .replace(/`[^`]*`/g, "")
      .trim();
    for (var i = 0; i < cleaned.length; i++) {
      var ch = cleaned[i];
      if (RTL_TEST_RE.test(ch)) return true;
      if (/[a-zA-Z]/.test(ch)) return false;
    }
    return false;
  }

  /**
   * Decide paragraph direction from text content.
   * Strips URLs and inline code so technical tokens do not invert Persian sentences.
   * Uses first-strong character detection combined with balanced character ratio.
   * In "always" mode, any detected Persian content triggers RTL.
   * Pure function, deterministic.
   */
  function getDirection(text, dirMode) {
    if (!text) return "ltr";

    // Strip URLs and inline code/backticks from consideration so English identifiers or URLs
    // do not skew paragraph direction.
    var cleaned = text
      .replace(/https?:\/\/\S+/g, "")
      .replace(/`[^`]*`/g, "")
      .trim();
    if (!cleaned) cleaned = text;

    var pMatches = cleaned.match(RTL_RE);
    var pCount = pMatches ? pMatches.length : 0;
    if (pCount === 0) return "ltr";

    // In "always" mode, any Persian presence triggers RTL immediately
    if (dirMode === "always") return "rtl";

    var eMatches = cleaned.match(LATIN_RE);
    var eCount = eMatches ? eMatches.length : 0;
    if (eCount === 0) return "rtl";

    // Find first strong directional character (ignoring symbols, digits, punctuation)
    var firstStrong = "";
    for (var i = 0; i < cleaned.length; i++) {
      var ch = cleaned[i];
      if (RTL_TEST_RE.test(ch)) {
        firstStrong = "rtl";
        break;
      }
      if (LATIN_TEST_RE.test(ch)) {
        firstStrong = "ltr";
        break;
      }
    }

    // If the sentence begins with Persian, RTL wins as long as Persian is present (>= 20% ratio)
    if (firstStrong === "rtl") {
      if (pCount >= 2 && (pCount / (pCount + eCount)) >= 0.2) return "rtl";
    }

    // General ratio: RTL wins unless Latin heavily dominates (> 2.5x)
    if (eCount > pCount * 2.5) return "ltr";
    return "rtl";
  }

  /**
   * Build an engine instance for one site configuration.
   * Each config has:
   *   siteId, host,
   *   containers  -> CSS selector for message roots,
   *   scanBody    -> if true, scan the whole <body> (NotebookLM mode),
   *   scanSelector-> body-scan element selector (with scanBody),
   *   exclude     -> closest() selector of elements to skip,
   *   editableSelector -> CSS selector for the live prompt input boxes,
   *   fixMode     -> "default" | "notebooklm" (6-ancestor expansion),
   *   css         -> site-specific CSS template, uses {{FONT}} placeholder.
   */
  function createEngine(config) {
    var active = false;
    var styleEl = null;
    var cssText = "";
    var observer = null;
    var intervalId = null;
    var rafQueued = false;
    var currentDirMode = "smart";

    // [PERF] Memoization: remember which elements we already styled and the
    // text length we styled them for. Re-style only when the content changed.
    // WeakSet+WeakMap avoid leaks: entries vanish when elements are GC'd.
    var processed = new WeakSet();
    var processedLen = new WeakMap();
    var processedContainers = new WeakMap();
    var tableDirCache = new WeakMap();

    function getTableDir(tbl) {
      if (!tbl) return "";
      var txt = tbl.textContent || "";
      var tLen = txt.length;
      var cached = tableDirCache.get(tbl);
      if (cached && cached.len === tLen && cached.dirMode === currentDirMode) {
        return cached.dir;
      }
      var dir = getDirection(txt, currentDirMode);
      tableDirCache.set(tbl, { len: tLen, dirMode: currentDirMode, dir: dir });
      return dir;
    }

    /* ---------- CSS injection ---------- */

    var RUSTCHIN_FONT_NAMES = {
      vazirmatn: 1,
      estedad: 1,
      sahel: 1,
      arad: 1,
      mikhak: 1,
      dastkhat: 1,
      rustchincustomuploaded: 1,
    };

    function splitFontFamilies(str) {
      if (!str) return [];
      var out = [];
      var cur = "";
      var quote = "";
      for (var i = 0; i < str.length; i++) {
        var ch = str[i];
        if (quote) {
          cur += ch;
          if (ch === quote && str[i - 1] !== "\\") quote = "";
        } else if (ch === '"' || ch === "'") {
          quote = ch;
          cur += ch;
        } else if (ch === ",") {
          var t = cur.trim();
          if (t) out.push(t);
          cur = "";
        } else {
          cur += ch;
        }
      }
      var last = cur.trim();
      if (last) out.push(last);
      return out;
    }

    function normalizeFontToken(tok) {
      return tok.replace(/^['"]|['"]$/g, "").trim().toLowerCase();
    }

    function stripRustChinFonts(fontFamilyStr, prefixTokens) {
      var customName = (latestState && latestState.customFont)
        ? String(latestState.customFont).replace(/['";\\]/g, "").trim().toLowerCase()
        : "";
      var tokens = splitFontFamilies(fontFamilyStr);
      var cleaned = [];
      var startedNonRc = false;
      for (var i = 0; i < tokens.length; i++) {
        var norm = normalizeFontToken(tokens[i]);
        if (!norm) continue;
        if (RUSTCHIN_FONT_NAMES[norm]) continue;
        if (customName && norm === customName) continue;
        if (prefixTokens && prefixTokens[norm]) continue;
        // Skip duplicate "sans-serif" inserted before native fallback stacks
        if (!startedNonRc && norm === "sans-serif" && i < tokens.length - 1) continue;
        startedNonRc = true;
        cleaned.push(tokens[i]);
      }
      return cleaned.join(", ");
    }

    function applyPreservedFont(el) {
      if (!el || el.nodeType !== 1 || config.preserveNativeFont === false) return;
      var tag = el.tagName;
      if (tag === "CODE" || tag === "PRE" || tag === "SVG" || tag === "MATH" || tag === "I") return;
      if (el.closest && el.closest("pre, code, .katex, .math, [data-cds='Icon']")) return;

      var prefixStr = config.fontPrefix ? String(config.fontPrefix).trim() : "";
      var prefixTokens = null;
      if (prefixStr) {
        prefixTokens = {};
        splitFontFamilies(prefixStr).forEach(function (t) {
          var n = normalizeFontToken(t);
          if (n) prefixTokens[n] = 1;
        });
      }

      var orig = el.dataset.rcOrigFont;
      if (!orig) {
        var raw = "";
        try { raw = getComputedStyle(el).fontFamily || ""; } catch (e) { raw = ""; }
        orig = stripRustChinFonts(raw, prefixTokens);
        if (!orig) return;
        el.dataset.rcOrigFont = orig;
      }

      var stack = prefixStr
        ? (prefixStr + ", var(--rc-fa-font), " + orig)
        : ("var(--rc-fa-font), " + orig);
      el.style.setProperty("--rc-font", stack, "important");
      el.style.setProperty("font-family", stack, "important");
    }

    function injectCSS() {
      if (styleEl || !cssText) return;
      styleEl = document.createElement("style");
      styleEl.id = "rustchin-style-" + config.siteId;
      styleEl.textContent = cssText + `
        :root { --rc-fa-font: 'Estedad'; --rc-font-weight: 400; }
        :root[data-rc-font="vazirmatn"] { --rc-fa-font: 'Vazirmatn'; }
        :root[data-rc-font="estedad"]   { --rc-fa-font: 'Estedad'; }
        :root[data-rc-font="sahel"]     { --rc-fa-font: 'Sahel'; }
        :root[data-rc-font="arad"]      { --rc-fa-font: 'Arad'; }
        :root[data-rc-font="mikhak"]    { --rc-fa-font: 'Mikhak'; }
        :root[data-rc-font="dastkhat"]  { --rc-fa-font: 'Dastkhat'; }
        :root[data-rc-font="custom"]    { --rc-fa-font: var(--rc-custom-font, 'Estedad'); }
        .rc-input[data-rc-mixed-input="true"] [data-rc-dir="rtl"] {
          direction: rtl !important;
          text-align: right !important;
          unicode-bidi: plaintext !important;
          font-family: var(--rc-font) !important;
        }
        .rc-input[data-rc-mixed-input="true"] [data-rc-dir="ltr"] {
          direction: ltr !important;
          text-align: left !important;
          unicode-bidi: plaintext !important;
        }
        .bidi-scope .rc-done p:not(pre *):not(code *),
        .bidi-scope .rc-done li:not(pre *):not(code *),
        .bidi-scope .rc-done blockquote:not(pre *):not(code *),
        .bidi-scope .rc-done td:not(pre *):not(code *),
        .bidi-scope .rc-done div:not(pre *):not(code *):not(.katex):not(.katex *):not(.math):not(.math *),
        .bidi-scope p.rc-done:not(pre *):not(code *),
        .bidi-scope li.rc-done:not(pre *):not(code *),
        .bidi-scope blockquote.rc-done:not(pre *):not(code *),
        .bidi-scope td.rc-done:not(pre *):not(code *),
        .bidi-scope div.rc-done:not(pre *):not(code *):not(.katex):not(.katex *):not(.math):not(.math *),
        .bidi-scope p.rc-done span:not(pre *):not(code *):not(.katex *):not(.math *):not([class*="icon"]):not([class*="symbol"]):not(.google-symbols),
        .bidi-scope li.rc-done span:not(pre *):not(code *):not(.katex *):not(.math *):not([class*="icon"]):not([class*="symbol"]):not(.google-symbols),
        .bidi-scope blockquote.rc-done span:not(pre *):not(code *):not(.katex *):not(.math *):not([class*="icon"]):not([class*="symbol"]):not(.google-symbols),
        .bidi-scope td.rc-done span:not(pre *):not(code *):not(.katex *):not(.math *):not([class*="icon"]):not([class*="symbol"]):not(.google-symbols),
        .rc-input[dir="rtl"],
        .ProseMirror[dir="rtl"],
        [contenteditable="true"][dir="rtl"],
        [contenteditable="plaintext-only"][dir="rtl"] {
          font-weight: var(--rc-font-weight, 400) !important;
        }
        .bidi-scope .rc-done strong,
        .bidi-scope .rc-done b,
        .bidi-scope .rc-done th,
        .bidi-scope th.rc-done,
        .bidi-scope p.rc-done strong,
        .bidi-scope p.rc-done b,
        .bidi-scope li.rc-done strong,
        .bidi-scope li.rc-done b,
        .bidi-scope blockquote.rc-done strong,
        .bidi-scope blockquote.rc-done b,
        .bidi-scope td.rc-done strong,
        .bidi-scope td.rc-done b {
          font-weight: clamp(400, calc(var(--rc-font-weight, 400) + 200), 900) !important;
        }
        .bidi-scope h1.rc-done:not(pre *):not(code *),
        .bidi-scope h2.rc-done:not(pre *):not(code *),
        .bidi-scope h3.rc-done:not(pre *):not(code *),
        .bidi-scope h4.rc-done:not(pre *):not(code *),
        .bidi-scope h5.rc-done:not(pre *):not(code *),
        .bidi-scope h6.rc-done:not(pre *):not(code *) {
          font-weight: clamp(500, calc(var(--rc-font-weight, 400) + 250), 900) !important;
        }
        .bidi-scope pre {
          direction: ltr !important;
          text-align: left !important;
          unicode-bidi: isolate !important;
        }
        .bidi-scope code.rc-inline-code-rtl,
        code.rc-inline-code-rtl {
          direction: rtl !important;
          unicode-bidi: isolate !important;
          font-family: var(--rc-font) !important;
          line-height: 1.75 !important;
          padding-block: 2px !important;
          display: inline-block;
        }
        .bidi-scope .rc-bidi-num,
        .rc-bidi-num {
          direction: ltr !important;
          unicode-bidi: isolate !important;
          display: inline !important;
          white-space: nowrap !important;
        }
      `;
      (document.head || document.documentElement).appendChild(styleEl);
    }

    function removeCSS() {
      if (styleEl) {
        styleEl.remove();
        styleEl = null;
      }
    }

    /* ---------- Element-level fixing (preserves original behavior) ---------- */

    /**
     * We keep inline `!important` styles (exactly as the original scripts did)
     * so output is byte-identical: inline !important always beats page CSS.
     * A marker class (.rc-done) lets stop() find and revert every mutation,
     * so toggling off is clean without a reload. This hybrid preserves both
     * parity and the revert contract.
     */
    function getExplicitCenterAlign(el, scopeRoot) {
      if (!el || !el.closest) return false;
      var cur = el;
      var depth = 0;
      while (cur && cur.nodeType === 1 && depth < 6) {
        if (scopeRoot && scopeRoot.nodeType === 1 && cur !== scopeRoot && !scopeRoot.contains(cur)) {
          break;
        }
        var alignAttr = (cur.getAttribute && cur.getAttribute("align") || "").toLowerCase();
        if (alignAttr === "center") return true;
        if (cur.getAttribute && cur.getAttribute("data-rc-align") === "center") return true;
        var inlineStyle = cur.getAttribute ? (cur.getAttribute("style") || "") : "";
        if (!cur.classList.contains("rc-done") && /text-align\s*:\s*center\b/i.test(inlineStyle)) {
          return true;
        }
        if (cur === scopeRoot) break;
        cur = cur.parentElement;
        depth++;
      }
      return false;
    }

    function fixElement(el, scopeRoot) {
      // Never touch editable elements or their descendants (ProseMirror, textarea, input, contenteditable).
      // Editable fields are handled exclusively at the root container level by handleDynamicInput.
      if (el.isContentEditable || (el.matches && el.matches("input, textarea, select"))) return;
      if (config.exclude && el.closest(config.exclude)) return;

      var text = el.textContent || "";
      if (!text.trim()) return;

      // [PERF] Memoization with change re-check: skip elements whose text
      // length (and for table cells, parent table direction) is unchanged.
      // Streaming updates change length or table direction, so they re-process.
      var len = text.length;
      var parentTable = (el.matches && el.matches("th, td") && el.closest) ? el.closest("table") : null;
      var tableDir = parentTable ? getTableDir(parentTable) : "";
      var memoKey = currentDirMode + "|" + len + "|" + tableDir;
      if (processed.has(el) && processedLen.get(el) === memoKey && el.classList.contains("rc-done")) return;
      processed.add(el);
      processedLen.set(el, memoKey);

      var parentList = el.closest ? el.closest("ol, ul") : null;
      // Never let an outer layout/thread wrapper <ol>/<ul> outside the message
      // container (e.g. Sybil's thread <ol>) override alignment or display.
      if (parentList && scopeRoot && scopeRoot.nodeType === 1 && !scopeRoot.contains(parentList)) {
        parentList = null;
      }
      var listDir = parentList ? (parentList.getAttribute("dir") || getDirection(parentList.textContent || "", currentDirMode)) : null;

      var dir = getDirection(text, currentDirMode);

      // If this element is a list item or a Persian-leading wrapper inside an
      // RTL list (e.g. Sybil's `li.grid > div.min-w-0`), keep it aligned with
      // the list marker so items never separate from their numbers or bullets.
      if (parentList && listDir) {
        if (el.matches && el.matches("li")) {
          if (dir === "rtl" || listDir === "rtl") {
            dir = "rtl";
          }
        } else if (listDir === "rtl" && dir === "ltr" && startsWithRTL(text)) {
          dir = "rtl";
        }
      }

      el.setAttribute("dir", dir);
      el.style.setProperty("direction", dir, "important");

      var textAlign = dir === "rtl" ? "right" : "left";
      if (parentList && listDir && !(el.matches && el.matches("li"))) {
        textAlign = listDir === "rtl" ? "right" : "left";
        if (el.matches && el.matches("p") && dir !== listDir) {
          el.style.setProperty("display", "inline-block", "important");
        }
      }
      // Table cells: keep each cell's own smart `dir` (so English names/numbers stay LTR),
      // but align all cells uniformly with the parent table's computed direction so headers
      // and values in the same column always line up cleanly (never trusting stale dir="ltr").
      if (parentTable && tableDir) {
        textAlign = tableDir === "rtl" ? "right" : "left";
      }
      // Preserve intentional author-centered elements (e.g. GitHub README <h1 align="center">
      // or <div align="center">), keeping smart RTL direction for BiDi punctuation without
      // slamming centered titles/intros to the right edge.
      if (getExplicitCenterAlign(el, scopeRoot)) {
        textAlign = "center";
        el.setAttribute("data-rc-align", "center");
      } else if (el.getAttribute && el.getAttribute("data-rc-align") === "center") {
        el.removeAttribute("data-rc-align");
      }
      el.style.setProperty("text-align", textAlign, "important");
      applyPreservedFont(el);
      el.classList.add("rc-done");

      // NotebookLM-specific: expand ancestors so RTL content has width.
      // NOTE: we used to also force every RTL span to display:block + width:100%,
      // but that fragment-inline breaks the sentence: each span lands on its
      // own line, and an inline bold word (<b>/<strong>) between two block
      // spans gets shoved onto its own line. The ancestor expansion above is
      // what actually breaks NotebookLM's RTL width walls; the span block
      // styling was redundant and is what was forcing "فلش‌کارت" onto a new
      // line. Leaving spans inline preserves natural inline flow so bold words
      // sit inside the sentence where they belong.
      if (config.fixMode === "notebooklm") {
        if (dir === "rtl") {
          var msgWrapper = el.closest(
            '.to-user-container, .from-user-container, [class*="message-container"], [class*="message-card"], [class*="chat-message"], labs-tailwind-doc-viewer, element-list-renderer'
          );
          if (msgWrapper) {
            msgWrapper.classList.add("bidi-rtl-message");
            var parent = msgWrapper.parentElement;
            var depth = 0;
            // Walk up to 6 ancestors, but never cross the page skeleton so
            // we never break NotebookLM's overall layout.
            while (parent && depth < 6) {
              if (
                parent.tagName === "BODY" ||
                parent.tagName === "MAIN" ||
                parent.tagName.indexOf("SIDENAV") !== -1
              ) {
                break;
              }
              parent.classList.add("bidi-expanded-wrapper");
              parent = parent.parentElement;
              depth++;
            }
          }
        }
        var pList = el.closest ? el.closest("ul, ol") : null;
        if (pList) {
          var pListDir = getDirection(pList.textContent || "", currentDirMode);
          pList.setAttribute("dir", pListDir);
          pList.style.setProperty("direction", pListDir, "important");
          pList.classList.add("bidi-scope-list");
        }
      }
    }

    var LEAF_TAGS = "p, h1, h2, h3, h4, h5, h6, li, blockquote, td, th";

    /**
     * Fix inline <code> chips containing Persian text or Persian digits
     * (e.g. `۱۸ میلیارد و ۳۸۰ میلیون تومان` or `۳۳۰,۰۰۰` inside a sentence)
     * so they stay RTL-isolated and receive the active Persian font instead of
     * reversing word/number order under LTR monospace rules.
     * Block code (<pre><code> or <code-block>) is never touched.
     */
    var BLOCK_CODE_SEL =
      "pre, code-block, .prismjs, .hljs, .shiki, [class*='syntax-highlighter'], [class*='code-block']";

    function isBlockCode(el) {
      if (!el) return true;
      if (el.closest && el.closest(BLOCK_CODE_SEL)) return true;
      var cls = typeof el.className === "string" ? el.className : "";
      if (/\b(?:language|lang)-[a-z0-9_+-]+/i.test(cls)) return true;
      var t = (el.textContent || "").trim();
      if (t.indexOf("\n") !== -1) return true;
      return false;
    }

    function fixInlineCodes(root) {
      if (!root || !root.querySelectorAll) return;
      var codes = root.querySelectorAll("code, span.inline-code");
      for (var i = 0; i < codes.length; i++) {
        var c = codes[i];
        if (isBlockCode(c)) continue;
        var txt = c.textContent || "";
        if (!txt.trim()) continue;
        if (RTL_TEST_RE.test(txt) && !/^[a-zA-Z_$][\w$.]*\s*\(/.test(txt.trim()) && getDirection(txt, "smart") === "rtl") {
          if (!c.classList.contains("rc-inline-code-rtl")) {
            c.classList.add("rc-inline-code-rtl");
            c.setAttribute("dir", "rtl");
            c.style.setProperty("direction", "rtl", "important");
            c.style.setProperty("unicode-bidi", "isolate", "important");
          }
        }
      }
    }

    // Isolate leading-sign numbers (+۱۶۵۵, -۵۲۰, −۱۲.۵٪, ±۵, +1655) inside RTL blocks
    // so Unicode BiDi never flips the sign to the right edge (e.g. ۱۶۵۵+).
    // Strictly skips dates (۱۴۰۵-۰۱-۰۱), ranges (۱۰-۲۰), binary ops (۵۰۰ - ۲۰۰), and suffix plus (۵۰+).
    var SIGNED_NUM_RE = /(^|[\s(\[{«:،؛])([+\-−±][0-9\u0660-\u0669\u06F0-\u06F9]+(?:[.,٬٫][0-9\u0660-\u0669\u06F0-\u06F9]+)*[%٪]?)(?=$|[\s)\]}».,،؛:!؟])/g;
    var SIGNED_NUM_TEST_RE = /[+\-−±][0-9\u0660-\u0669\u06F0-\u06F9]/;
    var SIGNED_SKIP_SEL = "pre, code, .katex, .math, [class*='math' i], [contenteditable], input, textarea, select, svg, script, style, .rc-bidi-num";
    var signedNumStable = new WeakMap();
    var wrappingSignedNums = false;
    var signedNumTimer = null;

    function wrapSignedNumbersInEl(el) {
      if (!el || el.nodeType !== 1 || !el.isConnected) return;
      if (el.getAttribute("dir") !== "rtl") return;
      if (el.closest && el.closest(SIGNED_SKIP_SEL)) return;

      var txt = el.textContent || "";
      if (!SIGNED_NUM_TEST_RE.test(txt)) return;

      var len = txt.length;
      var now = Date.now();
      var st = signedNumStable.get(el);
      if (!st || st.len !== len) {
        signedNumStable.set(el, { len: len, since: now, done: false });
        if (!signedNumTimer) {
          signedNumTimer = setTimeout(function () {
            signedNumTimer = null;
            if (active) scanSignedNumbers();
          }, 480);
        }
        return;
      }
      if (st.done) return;
      // Wait >= 400ms after last length change so live Angular/React streaming text nodes
      // are never detached mid-stream.
      if (now - st.since < 400) return;

      var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null);
      var targets = [];
      var node;
      while ((node = walker.nextNode())) {
        var val = node.nodeValue;
        if (!val || !SIGNED_NUM_TEST_RE.test(val)) continue;
        var parent = node.parentElement;
        if (!parent || parent.closest(SIGNED_SKIP_SEL)) continue;
        targets.push(node);
      }

      if (targets.length) {
        wrappingSignedNums = true;
        try {
          for (var i = 0; i < targets.length; i++) {
            var tn = targets[i];
            var raw = tn.nodeValue || "";
            SIGNED_NUM_RE.lastIndex = 0;
            if (!SIGNED_NUM_RE.test(raw)) continue;
            SIGNED_NUM_RE.lastIndex = 0;
            var frag = document.createDocumentFragment();
            var lastIdx = 0;
            var match;
            var changed = false;
            while ((match = SIGNED_NUM_RE.exec(raw)) !== null) {
              var prefix = match[1];
              var numStr = match[2];
              var numStart = match.index + prefix.length;
              if (numStart > lastIdx) {
                frag.appendChild(document.createTextNode(raw.slice(lastIdx, numStart)));
              }
              var span = document.createElement("span");
              span.className = "rc-bidi-num";
              span.setAttribute("dir", "ltr");
              span.textContent = numStr;
              frag.appendChild(span);
              lastIdx = numStart + numStr.length;
              changed = true;
            }
            if (changed && tn.parentNode) {
              if (lastIdx < raw.length) {
                frag.appendChild(document.createTextNode(raw.slice(lastIdx)));
              }
              tn.parentNode.replaceChild(frag, tn);
            }
          }
        } finally {
          wrappingSignedNums = false;
        }
      }
      st.done = true;
    }

    function scanSignedNumbers() {
      if (!active || config.fixSignedNumbers === false) return;
      var els = document.querySelectorAll(
        ".bidi-scope td.rc-done[dir='rtl'], .bidi-scope th.rc-done[dir='rtl'], .bidi-scope p.rc-done[dir='rtl'], .bidi-scope li.rc-done[dir='rtl'], .bidi-scope blockquote.rc-done[dir='rtl'], .bidi-scope h1.rc-done[dir='rtl'], .bidi-scope h2.rc-done[dir='rtl'], .bidi-scope h3.rc-done[dir='rtl'], .bidi-scope h4.rc-done[dir='rtl'], .bidi-scope h5.rc-done[dir='rtl'], .bidi-scope h6.rc-done[dir='rtl']"
      );
      for (var i = 0; i < els.length; i++) {
        wrapSignedNumbersInEl(els[i]);
      }
    }

    function markPersianListMarkers(root) {
      if (!config.gridListMarkerSelector || !root || !root.querySelectorAll) return;
      var markers = root.querySelectorAll(config.gridListMarkerSelector);
      for (var i = 0; i < markers.length; i++) {
        var sp = markers[i];
        if (!sp.closest || !sp.closest("li")) continue;
        var raw = (sp.textContent || "").trim();
        if (/^\d+\.$/.test(raw)) {
          var fa = toPersianDigits(raw);
          if (sp.getAttribute("data-rc-num") !== fa) {
            sp.setAttribute("data-rc-num", fa);
          }
          if (!sp.classList.contains("rc-persian-num")) {
            sp.classList.add("rc-persian-num");
          }
        }
      }
    }

    function processContainer(container) {
      if (container.isContentEditable || (container.matches && container.matches("input, textarea, select"))) return;
      if (config.exclude && container.matches && container.matches(config.exclude)) return;
      if (container.closest && container.closest("pre, code, [class*='not-prose']")) return;

      // [PERF] Container memoization: if container text length, child count,
      // edge child references (catches innerHTML swaps of equal length), and
      // dirMode haven't changed since last scan, skip re-querying descendants.
      var cLen = (container.textContent || "").length;
      var cChildren = container.childElementCount || 0;
      var cFirst = container.firstElementChild || null;
      var cLast = container.lastElementChild || null;
      var cCached = processedContainers.get(container);
      if (
        cCached &&
        container.classList.contains("bidi-scope") &&
        cCached.len === cLen &&
        cCached.children === cChildren &&
        cCached.first === cFirst &&
        cCached.last === cLast &&
        cCached.dirMode === currentDirMode
      ) {
        return;
      }
      processedContainers.set(container, {
        len: cLen,
        children: cChildren,
        first: cFirst,
        last: cLast,
        dirMode: currentDirMode,
      });

      if (!container.classList.contains("bidi-scope")) {
        container.classList.add("bidi-scope");
      }
      // Some site configs (generic.js) point "containers" straight at
      // text-bearing tags instead of a wrapper div, so fix the container
      // itself too -- not just its descendants.
      if (container.matches(LEAF_TAGS)) fixElement(container, container);

      // Text-bearing tags inside a message root.
      container.querySelectorAll(LEAF_TAGS).forEach(function (el) {
        fixElement(el, container);
      });

      // If container contains no LEAF_TAGS, it may be a direct text bubble (e.g. user prompt card)
      if (!container.querySelector(LEAF_TAGS)) {
        var ct = container.textContent || "";
        if (ct.trim() && /[؀-ۿ]/.test(ct)) {
          fixElement(container, container);
        }
      }

      // Direct text divs inside the container that act as paragraphs (e.g. Claude or DeepSeek prompt bubbles)
      container.querySelectorAll("div").forEach(function (d) {
        if (d.closest && d.closest("pre, code, [class*='not-prose']")) return;
        if (d.querySelector(LEAF_TAGS)) return;
        var dt = d.textContent || "";
        if (dt.trim() && /[؀-ۿ]/.test(dt)) {
          fixElement(d, container);
        }
      });

      // Ordered lists: set direction and numbering
      if (config.numberedLists !== false) {
        container.querySelectorAll("ol").forEach(function (ol) {
          var t = ol.textContent || "";
          var dir = getDirection(t, currentDirMode);
          ol.setAttribute("dir", dir);
          ol.style.setProperty("direction", dir, "important");
          ol.style.setProperty("text-align", dir === "rtl" ? "right" : "left", "important");
          ol.classList.add("bidi-scope-list");
        });
      }

      // Unordered lists: set direction and alignment
      container.querySelectorAll("ul").forEach(function (ul) {
        var t = ul.textContent || "";
        var dir = getDirection(t, currentDirMode);
        ul.setAttribute("dir", dir);
        ul.style.setProperty("direction", dir, "important");
        ul.style.setProperty("text-align", dir === "rtl" ? "right" : "left", "important");
        ul.classList.add("bidi-scope-list");
      });

      // Tables: detect direction from their content. If Persian text is
      // present, the table itself becomes RTL so the first column starts
      // on the right. English/code tables stay safely LTR.
      container.querySelectorAll("table").forEach(function (table) {
        var tDir = getTableDir(table);
        table.setAttribute("dir", tDir);
        table.style.setProperty("direction", tDir, "important");
        table.style.setProperty("text-align", tDir === "rtl" ? "right" : "left", "important");
        table.querySelectorAll("th, td").forEach(function (cell) {
          fixElement(cell, container);
        });
      });

      // Inline <code> chips with Persian text/numbers inside paragraphs/lists
      fixInlineCodes(container);
      // Optional site-specific pseudo-grid ordered list markers (e.g. Sybil `1.` -> `۱.`)
      markPersianListMarkers(container);
    }

    /* ---------- Scanning ---------- */

    /**
     * Has the extension itself gone away?
     *
     * Chrome tears down an extension's runtime but leaves every DOM mutation
     * its content scripts already made: the injected <style>, the marker
     * classes, the inline direction/alignment, and the typography custom
     * properties on <html>. Toggling RustChin off from the popup reverts all of
     * that live, but disabling it from chrome://extensions used to leave the
     * page restyled until a reload.
     *
     * This script keeps running after such a disable (measured, not assumed)
     * and chrome.runtime.id reads back undefined at that moment without
     * throwing, so the engine can notice the extension is gone and revert the
     * page itself. No extra permission is involved.
     */
    function extensionGone() {
      try {
        return !(chrome && chrome.runtime && chrome.runtime.id);
      } catch (e) {
        // Reading from an invalidated runtime throws outright on some Chrome
        // builds; that is just as conclusive.
        return true;
      }
    }

    function bailIfExtensionGone() {
      if (!active) return false;
      if (!extensionGone()) return false;
      stop();
      return true;
    }

    function scanAll() {
      if (!active) return;

      if (config.scanBody) {
        // NotebookLM: whole-body scan of specific tags.
        document.body
          .querySelectorAll(config.scanSelector)
          .forEach(function (el) { fixElement(el, null); });
      } else {
        var containers = document.querySelectorAll(config.containers);
        containers.forEach(function (c) {
          if (c.matches("pre, code, [class*='not-prose']")) return;
          if (c.closest("pre, code, [class*='not-prose']")) return;
          processContainer(c);
        });
      }

      // Optional: standalone leaf elements outside the normal container/tag
      // scan (a sidebar chat-title span, an echoed-prompt div with no <p>
      // inside it, etc). Pass el itself as scopeRoot so outer sidebar lists
      // never hijack text alignment.
      if (config.extraSelector) {
        document.querySelectorAll(config.extraSelector).forEach(function (el) {
          fixElement(el, el);
        });
      }

      // Keep active prompt boxes synchronized even if text was pasted before
      // boot or the SPA swapped the input element after submitting a prompt.
      scanEditables();

      // Isolate signed numbers (+۱۶۵۵, -۵۲۰, etc.) in settled RTL blocks.
      scanSignedNumbers();
    }

    /**
     * [PERF] Incremental scan: given a set of mutation target nodes, process
     * ONLY them and their descendants instead of re-scanning the document.
     * Coverage is preserved because every added/changed node is still visited.
     */
    function scanNodes(nodes) {
      if (!active) return;
      nodes.forEach(function (node) {
        if (node.nodeType !== 1) return; // elements only
        if (config.editableSelector && node.matches && node.matches(config.editableSelector)) {
          syncEditable(node);
          return;
        }
        // Skip anything inside an editable surface (ProseMirror, textarea, input)
        if (node.isContentEditable || (node.matches && node.matches("input, textarea, select"))) return;
        if (node.closest && node.closest('[contenteditable="true"], [contenteditable="plaintext-only"], textarea, input')) return;
        if (config.exclude && node.matches && node.matches(config.exclude)) return;
        if (node.closest && node.closest("pre, code, [class*='not-prose']")) return;

        // Treat the node itself as a potential message root or text tag.
        try {
          var scopeEl = node.closest(".bidi-scope") || (config.containers && node.closest(config.containers));
          if (config.scanBody) {
            if (node.matches(config.scanSelector)) fixElement(node, null);
          } else if (node.matches(config.containers)) {
            processContainer(node);
          } else if (config.extraSelector && node.matches(config.extraSelector)) {
            fixElement(node, node);
          } else if (scopeEl) {
            // Node was inserted into an existing message container
            if (node.matches(LEAF_TAGS)) fixElement(node, scopeEl);
            node.querySelectorAll(LEAF_TAGS).forEach(function (el) { fixElement(el, scopeEl); });
            if (config.extraSelector) {
              if (node.matches && node.matches(config.extraSelector)) fixElement(node, node);
              node.querySelectorAll(config.extraSelector).forEach(function (el) { fixElement(el, el); });
            }
            if (node.tagName === "DIV" && !node.querySelector(LEAF_TAGS)) {
              var nt = node.textContent || "";
              if (nt.trim() && /[؀-ۿ]/.test(nt)) fixElement(node, scopeEl);
            }
            node.querySelectorAll("div").forEach(function (d) {
              if (d.closest && d.closest("pre, code, [class*='not-prose']")) return;
              if (d.querySelector(LEAF_TAGS)) return;
              var dt = d.textContent || "";
              if (dt.trim() && /[؀-ۿ]/.test(dt)) fixElement(d, scopeEl);
            });
            if (node.matches("table")) {
              var tDir = getTableDir(node);
              node.setAttribute("dir", tDir);
              node.style.setProperty("direction", tDir, "important");
              node.style.setProperty("text-align", tDir === "rtl" ? "right" : "left", "important");
              node.querySelectorAll("th, td").forEach(function (cell) { fixElement(cell, scopeEl); });
            } else if (node.querySelectorAll) {
              node.querySelectorAll("table").forEach(function (tbl) {
                var tDir = getTableDir(tbl);
                tbl.setAttribute("dir", tDir);
                tbl.style.setProperty("direction", tDir, "important");
                tbl.style.setProperty("text-align", tDir === "rtl" ? "right" : "left", "important");
                tbl.querySelectorAll("th, td").forEach(function (cell) { fixElement(cell, scopeEl); });
              });
            }
            if (config.numberedLists !== false) {
              if (node.matches("ol")) {
                var oDir = getDirection(node.textContent || "", currentDirMode);
                node.setAttribute("dir", oDir);
                node.style.setProperty("direction", oDir, "important");
                node.style.setProperty("text-align", oDir === "rtl" ? "right" : "left", "important");
                node.classList.add("bidi-scope-list");
              } else if (node.querySelectorAll) {
                node.querySelectorAll("ol").forEach(function (ol) {
                  var oDir = getDirection(ol.textContent || "", currentDirMode);
                  ol.setAttribute("dir", oDir);
                  ol.style.setProperty("direction", oDir, "important");
                  ol.style.setProperty("text-align", oDir === "rtl" ? "right" : "left", "important");
                  ol.classList.add("bidi-scope-list");
                });
              }
            }
            if (node.matches("ul")) {
              var uDir = getDirection(node.textContent || "", currentDirMode);
              node.setAttribute("dir", uDir);
              node.style.setProperty("direction", uDir, "important");
              node.style.setProperty("text-align", uDir === "rtl" ? "right" : "left", "important");
              node.classList.add("bidi-scope-list");
            } else if (node.querySelectorAll) {
              node.querySelectorAll("ul").forEach(function (ul) {
                var uDir = getDirection(ul.textContent || "", currentDirMode);
                ul.setAttribute("dir", uDir);
                ul.style.setProperty("direction", uDir, "important");
                ul.style.setProperty("text-align", uDir === "rtl" ? "right" : "left", "important");
                ul.classList.add("bidi-scope-list");
              });
            }
            if ((node.tagName === "CODE" || (node.matches && node.matches("span.inline-code"))) && !isBlockCode(node)) {
              var ct = node.textContent || "";
              if (RTL_TEST_RE.test(ct) && !/^[a-zA-Z_$][\w$.]*\s*\(/.test(ct.trim()) && getDirection(ct, "smart") === "rtl" && !node.classList.contains("rc-inline-code-rtl")) {
                node.classList.add("rc-inline-code-rtl");
                node.setAttribute("dir", "rtl");
                node.style.setProperty("direction", "rtl", "important");
                node.style.setProperty("unicode-bidi", "isolate", "important");
              }
            } else {
              fixInlineCodes(node);
            }
            markPersianListMarkers(node);
          }
        } catch (e) {
          /* node may be detached; ignore */
        }
        // And process any relevant descendants if the node is not a leaf element.
        if (node.nodeType === 1 && (!node.matches || !node.matches(LEAF_TAGS))) {
          if (config.scanBody) {
            node.querySelectorAll(config.scanSelector).forEach(function (el) { fixElement(el, null); });
          } else {
            node
              .querySelectorAll(config.containers)
              .forEach(processContainer);
            if (config.extraSelector) {
              node.querySelectorAll(config.extraSelector).forEach(function (el) { fixElement(el, el); });
            }
          }
        }
      });
    }

    /* ---------- Live input direction (per keystroke) ---------- */

    var MODAL_INPUT_SEL = 'input[type="text"], input:not([type]), input[type="search"]';

    function getEditableSelector() {
      return config.editableSelector ? (config.editableSelector + ", " + MODAL_INPUT_SEL) : MODAL_INPUT_SEL;
    }

    function resolveEditable(target) {
      if (!target) return null;
      if (target.nodeType === 3) target = target.parentElement;
      if (!target || target.nodeType !== 1) return null;
      var sel = getEditableSelector();
      if (target.matches && target.matches(sel)) return target;
      if (target.closest) return target.closest(sel);
      return null;
    }

    function applyInputDirection(inputEl, dir) {
      var needsUpdate =
        inputEl.getAttribute("dir") !== dir ||
        inputEl.style.direction !== dir ||
        !inputEl.classList.contains("rc-input") ||
        inputEl.dataset.rcAppliedDir !== dir;

      if (needsUpdate) {
        inputEl.setAttribute("dir", dir);
        inputEl.dataset.rcAppliedDir = dir;
        inputEl.style.setProperty("text-align", dir === "rtl" ? "right" : "left", "important");
        inputEl.style.setProperty("direction", dir, "important");
        if (dir === "rtl") {
          if (config.preserveNativeFont !== false) {
            applyPreservedFont(inputEl);
          } else {
            inputEl.style.setProperty("font-family", "var(--rc-font)", "important");
          }
        } else {
          inputEl.style.removeProperty("font-family");
          inputEl.style.removeProperty("--rc-font");
        }
        if (!inputEl.classList.contains("rc-input")) {
          inputEl.classList.add("rc-input");
        }
      }

      // Gemini support: sync outer rich-textarea if present
      var richParent = inputEl.closest ? inputEl.closest("rich-textarea") : null;
      if (richParent && richParent !== inputEl) {
        if (richParent.getAttribute("dir") !== dir || !richParent.classList.contains("rc-input")) {
          richParent.setAttribute("dir", dir);
          richParent.style.setProperty("direction", dir, "important");
          richParent.style.setProperty("text-align", dir === "rtl" ? "right" : "left", "important");
          if (!richParent.classList.contains("rc-input")) {
            richParent.classList.add("rc-input");
          }
        }
      }
    }

    function syncEditableParagraphs(inputEl) {
      if (!config.perParagraphInput || !inputEl) return false;
      var blocks = inputEl.querySelectorAll(":scope > p, :scope > div, :scope > li, :scope > h1, :scope > h2, :scope > h3, :scope > h4, :scope > h5, :scope > h6, :scope > blockquote");
      if (!blocks || !blocks.length) {
        delete inputEl.dataset.rcMixedInput;
        return false;
      }
      var hasRtl = false;
      var hasLtr = false;
      for (var i = 0; i < blocks.length; i++) {
        var b = blocks[i];
        if (b.classList && (b.classList.contains("gmail_signature") || b.classList.contains("gmail_signature_prefix"))) continue;
        var bt = (b.textContent || "").trim();
        if (!bt) {
          if (b.hasAttribute("data-rc-dir")) b.removeAttribute("data-rc-dir");
          continue;
        }
        var bDir = getDirection(bt, currentDirMode);
        if (bDir === "rtl") hasRtl = true;
        else hasLtr = true;
        if (b.getAttribute("data-rc-dir") !== bDir) {
          b.setAttribute("data-rc-dir", bDir);
        }
      }
      if (hasRtl && hasLtr) {
        if (inputEl.getAttribute("data-rc-mixed-input") !== "true") {
          inputEl.setAttribute("data-rc-mixed-input", "true");
        }
        return true;
      }
      if (inputEl.hasAttribute("data-rc-mixed-input")) {
        inputEl.removeAttribute("data-rc-mixed-input");
      }
      return false;
    }

    function syncEditable(inputEl) {
      if (!inputEl || !active) return;
      var isFormControl = inputEl.tagName === "TEXTAREA" || inputEl.tagName === "INPUT";
      var text = isFormControl ? (inputEl.value || "") : (inputEl.textContent || "");

      if (!text.trim()) {
        delete inputEl.dataset.rcManualDir;
        if (inputEl.hasAttribute("data-rc-mixed-input")) inputEl.removeAttribute("data-rc-mixed-input");
      }
      var isMixed = !isFormControl && syncEditableParagraphs(inputEl);
      var manualDir = inputEl.dataset.rcManualDir;
      var sample = text.length > 400 ? text.slice(0, 400) : text;
      var dir = (manualDir === "rtl" || manualDir === "ltr")
        ? manualDir
        : (isMixed && !manualDir ? "ltr" : getDirection(sample, currentDirMode));

      applyInputDirection(inputEl, dir);
    }

    function scanEditables() {
      if (!active) return;
      document.querySelectorAll(getEditableSelector()).forEach(function (el) {
        if (config.exclude && el.matches && el.matches(config.exclude)) return;
        if (config.exclude && el.closest && el.closest(config.exclude)) return;
        if (el.getAttribute("aria-hidden") === "true" && el.getAttribute("tabindex") === "-1") return;
        syncEditable(el);
      });
    }

    var lastToggleAt = 0;
    var lastInputAt = 0;

    // [PERF] Throttle to one check per animation frame while typing.
    function handleDynamicInput(e) {
      if (bailIfExtensionGone()) return;
      lastInputAt = Date.now();
      // Do not overwrite manual direction right after Alt+Shift+X keyup
      if (e && e.type === "keyup" && (e.altKey || e.shiftKey || e.ctrlKey || e.metaKey || e.key === "Alt" || e.key === "Shift" || e.key === "Control" || e.key === "Meta")) {
        return;
      }
      var target = e.target;
      var inputEl = resolveEditable(target);
      if (!inputEl) return;

      if (e && e.type === "beforeinput") {
        // Lexical/Fluent editors (e.g. Microsoft Copilot) preventDefault() beforeinput
        // and mutate the DOM asynchronously without bubbling a native `input` event.
        setTimeout(function () {
          if (active) syncEditable(inputEl);
        }, 0);
        setTimeout(function () {
          if (active) syncEditable(inputEl);
        }, 50);
      }

      if (rafQueued) return;
      rafQueued = true;
      var update = function () {
        rafQueued = false;
        syncEditable(inputEl);
      };
      if (global.requestAnimationFrame) {
        requestAnimationFrame(update);
      } else {
        setTimeout(update, 16);
      }
    }

    /**
     * Keyboard shortcut handler (Alt+Shift+X): toggle direction of active input or focused element.
     */
    function toggleActiveInputDirection() {
      if (!active) return;
      var now = Date.now();
      if (now - lastToggleAt < 120) return;
      lastToggleAt = now;

      var activeEl = document.activeElement;
      var inputEl = resolveEditable(activeEl);
      if (!inputEl) {
        inputEl = document.querySelector(config.editableSelector);
      }
      if (!inputEl) return;

      var currentDir = inputEl.getAttribute("dir") || getComputedStyle(inputEl).direction || "ltr";
      var nextDir = currentDir === "rtl" ? "ltr" : "rtl";
      inputEl.dataset.rcManualDir = nextDir;
      applyInputDirection(inputEl, nextDir);
    }

    function handleKeydown(e) {
      if (!active) return;
      if (e.altKey && e.shiftKey && (e.key === "X" || e.key === "x" || e.code === "KeyX")) {
        e.preventDefault();
        toggleActiveInputDirection();
      }
    }

    /* ---------- Observer (debatched) ---------- */

    var batchNodes = new Set();
    var batchScheduled = false;

    function scheduleBatch() {
      if (batchScheduled) return;
      batchScheduled = true;
      // Coalesce mutations in an animation frame instead of a microtask to
      // prevent microtask starvation and allow smooth browser rendering.
      requestAnimationFrame(function () {
        batchScheduled = false;
        if (!active || !batchNodes.size) {
          batchNodes.clear();
          return;
        }
        var nodes = Array.from(batchNodes);
        batchNodes.clear();
        scanNodes(nodes);
      });
    }

    function onMutation(mutations) {
      if (wrappingSignedNums) return;
      if (bailIfExtensionGone()) return;
      for (var i = 0; i < mutations.length; i++) {
        var m = mutations[i];
        var tgt = m.target;
        // [PERF] Fast-skip mutations inside contenteditable (e.g. Quill/ProseMirror typing)
        if (tgt) {
          if (tgt.nodeType === 1 && tgt.isContentEditable) continue;
          if (tgt.nodeType === 3 && tgt.parentElement && tgt.parentElement.isContentEditable) continue;
        }
        if (m.type === "childList") {
          for (var j = 0; j < m.addedNodes.length; j++) {
            batchNodes.add(m.addedNodes[j]);
          }
        } else if (m.type === "characterData") {
          var p = tgt && tgt.parentElement;
          if (
            p &&
            !p.isContentEditable &&
            (!p.closest || !p.closest('[contenteditable="true"], [contenteditable="plaintext-only"], textarea, input'))
          ) {
            batchNodes.add(p);
          }
        }
      }
      if (batchNodes.size) scheduleBatch();
    }

    function handleVisibilityChange() {
      if (!active || document.hidden) return;
      if (bailIfExtensionGone()) return;
      scanAll();
    }

    /* ---------- Engine lifecycle ---------- */

    function start() {
      if (active) return;
      active = true;
      injectCSS();

      // [PERF] Defer the first pass so the page paints before we scan.
      var runFirst = function () {
        if (!active) return;
        scanAll();
        if (signedNumTimer) clearTimeout(signedNumTimer);
        signedNumTimer = setTimeout(function () {
          signedNumTimer = null;
          if (active) scanSignedNumbers();
        }, 480);
      };
      if (global.requestIdleCallback) {
        requestIdleCallback(runFirst, { timeout: 500 });
      } else {
        setTimeout(runFirst, 16);
      }

      if (observer) observer.disconnect();
      observer = new MutationObserver(onMutation);
      // subtree:true keeps coverage across SPA re-renders. characterData:true
      // catches streaming tokens in real time on the next animation frame.
      observer.observe(document.body, { childList: true, characterData: true, subtree: true });

      document.addEventListener("beforeinput", handleDynamicInput, true);
      document.addEventListener("input", handleDynamicInput, true);
      document.addEventListener("keyup", handleDynamicInput, true);
      document.addEventListener("paste", handleDynamicInput, true);
      document.addEventListener("focusin", handleDynamicInput, true);
      document.addEventListener("compositionend", handleDynamicInput, true);
      document.addEventListener("keydown", handleKeydown, true);
      document.addEventListener("visibilitychange", handleVisibilityChange);
      scanEditables();

      // [PERF] Safety net: re-scan every 2s unconditionally. fixElement()
      // already memoizes per element (skips anything unchanged), so this is
      // a cheap no-op on a stable page. We used to gate this on
      // document.scrollHeight changing, but panel/sidebar toggles (Claude's
      // right-hand panel, Gemini's route swap) can restyle the page WITHOUT
      // changing its height, so that gate silently skipped the recovery
      // scan. Unconditional + memoized is simpler and doesn't regress.
      intervalId = setInterval(function () {
        /* This tick is also the extension's own death check: disabling RustChin
           from chrome://extensions leaves the page restyled because Chrome
           cannot run cleanup for a script it has just detached. Within two
           seconds of that happening the engine reverts the page itself. */
        if (bailIfExtensionGone()) return;
        // [PERF] Skip periodic scans on hidden background tabs; visibilitychange scans on return.
        if (document.hidden) return;
        // [PERF] Never interrupt active typing with a full DOM safety scan
        if (Date.now() - lastInputAt < 1800) return;
        if (global.requestIdleCallback) {
          requestIdleCallback(function () {
            if (active && Date.now() - lastInputAt >= 1500) scanAll();
          }, { timeout: 1500 });
        } else {
          scanAll();
        }
      }, 2000);
    }

    /**
     * Revert contract: stop() removes EVERYTHING start()/fixElement() added,
     * so toggling off returns the page to its original look: no reload needed.
     */
    function stop() {
      active = false;
      removeCSS();

      if (observer) {
        observer.disconnect();
        observer = null;
      }
      if (intervalId) {
        clearInterval(intervalId);
        intervalId = null;
      }
      if (signedNumTimer) {
        clearTimeout(signedNumTimer);
        signedNumTimer = null;
      }
      document.removeEventListener("beforeinput", handleDynamicInput, true);
      document.removeEventListener("input", handleDynamicInput, true);
      document.removeEventListener("keyup", handleDynamicInput, true);
      document.removeEventListener("paste", handleDynamicInput, true);
      document.removeEventListener("focusin", handleDynamicInput, true);
      document.removeEventListener("compositionend", handleDynamicInput, true);
      document.removeEventListener("keydown", handleKeydown, true);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      batchNodes.clear();

      // [PERF] Reset memoization so a later start() re-processes everything
      // fresh. Old WeakSet/WeakMap are GC'd; can't iterate them to clear.
      processed = new WeakSet();
      processedLen = new WeakMap();
      processedContainers = new WeakMap();
      tableDirCache = new WeakMap();
      signedNumStable = new WeakMap();
      rafQueued = false;

      // 0. Unwrap isolated signed-number spans back into original single Text nodes.
      wrappingSignedNums = true;
      try {
        document.querySelectorAll(".rc-bidi-num").forEach(function (span) {
          var parent = span.parentNode;
          if (!parent) return;
          parent.replaceChild(document.createTextNode(span.textContent || ""), span);
          parent.normalize();
        });
      } finally {
        wrappingSignedNums = false;
      }

      // 1. Remove marker classes from containers and ancestors (no inline styles).
      var classSelectors = [
        ".bidi-scope",
        ".bidi-rtl-message",
        ".bidi-expanded-wrapper",
        ".bidi-scope-list",
      ];
      document.querySelectorAll(classSelectors.join(",")).forEach(function (el) {
        el.classList.remove("bidi-scope", "bidi-rtl-message", "bidi-expanded-wrapper", "bidi-scope-list");
        // Containers also got dir from our numbered-list processing.
        el.removeAttribute("dir");
      });

      // 2. Revert elements that received inline style mutations (.rc-done).
      document.querySelectorAll(".rc-done").forEach(function (el) {
        el.classList.remove("rc-done");
        el.removeAttribute("dir");
        el.removeAttribute("data-rc-align");
        el.style.removeProperty("text-align");
        el.style.removeProperty("font-family");
        el.style.removeProperty("--rc-font");
        delete el.dataset.rcOrigFont;
        // NotebookLM-specific inline styles.
        el.style.removeProperty("direction");
        el.style.removeProperty("display");
        el.style.removeProperty("width");
      });

      // 3. Revert live-input markers (prompt boxes we set dir on).
      document.querySelectorAll(".rc-input").forEach(function (el) {
        el.classList.remove("rc-input");
        el.removeAttribute("dir");
        el.removeAttribute("data-rc-mixed-input");
        el.style.removeProperty("text-align");
        el.style.removeProperty("direction");
        el.style.removeProperty("font-family");
        el.style.removeProperty("--rc-font");
        delete el.dataset.rcOrigFont;
        delete el.dataset.rcManualDir;
        delete el.dataset.rcAppliedDir;
      });
      document.querySelectorAll("[data-rc-dir]").forEach(function (el) {
        el.removeAttribute("data-rc-dir");
      });

      // 4. Revert tables, lists, and inline RTL code chips where dir was set.
      document.querySelectorAll("table[dir], ol[dir], ul[dir]").forEach(function (el) {
        el.removeAttribute("dir");
        el.style.removeProperty("direction");
        el.style.removeProperty("text-align");
      });
      document.querySelectorAll(".rc-inline-code-rtl").forEach(function (el) {
        el.classList.remove("rc-inline-code-rtl");
        el.removeAttribute("dir");
        el.style.removeProperty("direction");
        el.style.removeProperty("unicode-bidi");
      });
      document.querySelectorAll(".rc-persian-num").forEach(function (el) {
        el.classList.remove("rc-persian-num");
        el.removeAttribute("data-rc-num");
      });

      // 5. Remove font preference attribute and typography metrics from root.
      document.documentElement.removeAttribute("data-rc-font");
      document.documentElement.style.removeProperty("--rc-font-size");
      document.documentElement.style.removeProperty("--rc-line-height");
      document.documentElement.style.removeProperty("--rc-font-weight");
      document.documentElement.style.removeProperty("--rc-custom-font");
    }

    /* ---------- Boot: load font, read state, maybe start ---------- */

    var latestState = null;
    var hasUploadedFont = false;
    var uploadedFontFace = null;
    var lastUploadedFileObj = null;
    var lastUploadedScope = "persian";
    var PERSIAN_UNICODE_RANGE = "U+0600-06FF, U+0750-077F, U+08A0-08FF, U+FB50-FDFF, U+FE70-FEFF, U+200C-200F";

    function syncUploadedFont(fileObj, customFontScope) {
      lastUploadedFileObj = fileObj || null;
      var scope = customFontScope === "all" ? "all" : "persian";
      lastUploadedScope = scope;
      if (uploadedFontFace && document.fonts && document.fonts.delete) {
        try { document.fonts.delete(uploadedFontFace); } catch (e) {}
        uploadedFontFace = null;
      }
      hasUploadedFont = false;
      if (!fileObj || !fileObj.dataBase64 || typeof FontFace === "undefined" || !document.fonts || !document.fonts.add) {
        return;
      }
      try {
        var bin = atob(fileObj.dataBase64);
        var bytes = new Uint8Array(bin.length);
        for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        var ffDesc = {
          weight: "100 900",
          style: "normal",
          display: "swap",
        };
        if (scope !== "all") {
          ffDesc.unicodeRange = PERSIAN_UNICODE_RANGE;
        }
        var ff = new FontFace("RustChinCustomUploaded", bytes.buffer, ffDesc);
        document.fonts.add(ff);
        uploadedFontFace = ff;
        hasUploadedFont = true;
        ff.load().catch(function () {});
      } catch (e) {
        hasUploadedFont = false;
      }
    }

    function applyState(state) {
      latestState = state;
      var nextScope = (state && state.customFontScope === "all") ? "all" : "persian";
      if (lastUploadedFileObj && nextScope !== lastUploadedScope) {
        syncUploadedFont(lastUploadedFileObj, nextScope);
      } else {
        lastUploadedScope = nextScope;
      }
      var prevDirMode = currentDirMode;
      currentDirMode = (state && state.dirMode) || "smart";

      var fontPref = (state && state.font) || "estedad";
      ensureFontLoaded(fontPref);
      document.documentElement.setAttribute("data-rc-font", fontPref);

      var fontSize = (state && state.fontSize) ? Number(state.fontSize) : 15;
      var lineHeight = (state && state.lineHeight) ? Number(state.lineHeight) : 1.8;
      var fontWeight = (state && state.fontWeight) ? Number(state.fontWeight) : 400;
      var customFont = (state && state.customFont) ? String(state.customFont).trim() : "";

      document.documentElement.style.setProperty("--rc-font-size", fontSize + "px");
      document.documentElement.style.setProperty("--rc-line-height", String(lineHeight));
      document.documentElement.style.setProperty("--rc-font-weight", String(fontWeight));

      if (hasUploadedFont || customFont) {
        var parts = [];
        if (hasUploadedFont) parts.push("'RustChinCustomUploaded'");
        if (customFont) parts.push("'" + customFont.replace(/['";\\]/g, "") + "'");
        parts.push("'Estedad'", "'Vazirmatn'");
        document.documentElement.style.setProperty("--rc-custom-font", parts.join(", "));
      } else {
        document.documentElement.style.removeProperty("--rc-custom-font");
      }

      var siteEnabled = true;
      if (state && state.sites) {
        if (state.sites[config.host] !== undefined) {
          siteEnabled = state.sites[config.host] !== false;
        } else if (config.altHost && state.sites[config.altHost] !== undefined) {
          siteEnabled = state.sites[config.altHost] !== false;
        }
      }
      var on = state && state.masterEnabled !== false && siteEnabled;
      if (on) {
        if (active && prevDirMode !== currentDirMode) {
          // Re-evaluate direction across the entire page when direction mode changes
          processed = new WeakSet();
          processedLen = new WeakMap();
          processedContainers = new WeakMap();
          tableDirCache = new WeakMap();
          scanAll();
        } else {
          start();
        }
      } else {
        stop();
      }
    }

    function boot() {
      chrome.storage.local.get(["state", "customFontFile"], function (data) {
        var state = data.state || { masterEnabled: true, sites: {} };
        syncUploadedFont(data.customFontFile || null, state.customFontScope);
        applyState(state);
      });
    }

    if (chrome.storage && chrome.storage.onChanged) {
      chrome.storage.onChanged.addListener(function (changes, area) {
        if (area === "local" && changes.customFontFile) {
          syncUploadedFont(changes.customFontFile.newValue || null, latestState && latestState.customFontScope);
          if (latestState) applyState(latestState);
        } else if (area === "local" && changes.state && changes.state.newValue) {
          applyState(changes.state.newValue);
        }
      });
    }

    // Toggle messages from the popup (relayed by the background worker).
    chrome.runtime.onMessage.addListener(function (msg) {
      if (msg && msg.type === "STATE_CHANGED") {
        applyState(msg.state);
      } else if (msg && msg.type === "TOGGLE_INPUT_DIRECTION") {
        toggleActiveInputDirection();
      }
    });

    // Respond to the popup's "are you active here?" ping so the UI can glow
    // the row for the site the user is currently on.
    chrome.runtime.onMessage.addListener(function (msg, sender, sendResponse) {
      if (msg && msg.type === "RC_PING") {
        sendResponse({ siteId: config.siteId, active: active });
        return false;
      }
    });

    // Public handle so the site config can hand us the assembled CSS.
    return {
      setCSS: function (text) {
        cssText = text;
      },
      boot: boot,
    };
  }

  /* ---------- Public API ---------- */

  function buildDefaultCSS(extraCss) {
    return `
      @font-face {
        font-family: 'Vazirmatn';
        src: url({{VAZIR_FONT}}) format('woff2');
        font-weight: 100 900; font-style: normal; font-display: swap;
        unicode-range: U+0600-06FF, U+0750-077F, U+08A0-08FF, U+FB50-FDFF, U+FE70-FEFF, U+200C-200F;
      }
      @font-face {
        font-family: 'Estedad';
        src: url({{ESTEDAD_FONT}}) format('woff2');
        font-weight: 100 900; font-style: normal; font-display: swap;
        unicode-range: U+0600-06FF, U+0750-077F, U+08A0-08FF, U+FB50-FDFF, U+FE70-FEFF, U+200C-200F;
      }
      @font-face {
        font-family: 'Sahel';
        src: url({{SAHEL_FONT}}) format('woff2');
        font-weight: 100 900; font-style: normal; font-display: swap;
        unicode-range: U+0600-06FF, U+0750-077F, U+08A0-08FF, U+FB50-FDFF, U+FE70-FEFF, U+200C-200F;
      }
      @font-face {
        font-family: 'Arad';
        src: url({{ARAD_FONT}}) format('woff2');
        font-weight: 100 900; font-style: normal; font-display: swap;
        unicode-range: U+0600-06FF, U+0750-077F, U+08A0-08FF, U+FB50-FDFF, U+FE70-FEFF, U+200C-200F;
      }
      @font-face {
        font-family: 'Mikhak';
        src: url({{MIKHAK_FONT}}) format('woff2');
        font-weight: 100 900; font-style: normal; font-display: swap;
        unicode-range: U+0600-06FF, U+0750-077F, U+08A0-08FF, U+FB50-FDFF, U+FE70-FEFF, U+200C-200F;
      }
      @font-face {
        font-family: 'Dastkhat';
        src: url({{DASTKHAT_FONT}}) format('woff2');
        font-weight: 100 900; font-style: normal; font-display: swap;
        unicode-range: U+0600-06FF, U+0750-077F, U+08A0-08FF, U+FB50-FDFF, U+FE70-FEFF, U+200C-200F;
      }
      :root {
        --rc-font: 'Estedad', system-ui, sans-serif;
        --rc-font-size: 15px;
        --rc-line-height: 1.8;
        --rc-font-weight: 400;
      }
      :root[data-rc-font="vazirmatn"] { --rc-font: 'Vazirmatn', system-ui, sans-serif; }
      :root[data-rc-font="sahel"]     { --rc-font: 'Sahel', system-ui, sans-serif; }
      :root[data-rc-font="arad"]      { --rc-font: 'Arad', system-ui, sans-serif; }
      :root[data-rc-font="mikhak"]    { --rc-font: 'Mikhak', system-ui, sans-serif; }
      :root[data-rc-font="dastkhat"]  { --rc-font: 'Dastkhat', system-ui, sans-serif; }
      :root[data-rc-font="custom"]    { --rc-font: var(--rc-custom-font, 'Estedad'), system-ui, sans-serif; }

      .bidi-scope .rc-done:not(code):not(pre):not(.hljs):not(.katex):not(.katex *):not(.math):not(.math *):not(i):not([class*="devicon"]):not([class*="codicon"]):not([role="img"]),
      .bidi-scope .rc-done :not(svg):not(code):not(code *):not(pre):not(pre *):not(.hljs):not(.hljs *):not(.katex):not(.katex *):not(.math):not(.math *):not(i):not([class*="devicon"]):not([class*="codicon"]):not([class*="material-"]):not([role="img"]),
      .rc-done:not(code):not(pre):not(.hljs):not(.katex):not(.katex *):not(.math):not(.math *):not(i):not([class*="devicon"]):not([class*="codicon"]):not([role="img"]),
      .rc-done :not(svg):not(code):not(code *):not(pre):not(pre *):not(.hljs):not(.hljs *):not(.katex):not(.katex *):not(.math):not(.math *):not(i):not([class*="devicon"]):not([class*="codicon"]):not([class*="material-"]):not([role="img"]) {
        font-family: var(--rc-font) !important;
      }
      .bidi-scope p.rc-done[dir="rtl"],
      .bidi-scope li.rc-done[dir="rtl"],
      .bidi-scope blockquote.rc-done[dir="rtl"],
      .rc-input[dir="rtl"] {
        font-size: var(--rc-font-size) !important;
        line-height: var(--rc-line-height) !important;
        font-weight: var(--rc-font-weight) !important;
      }
      .bidi-scope .rc-done[dir="rtl"]:not([align="center"]):not([data-rc-align="center"]),
      .rc-done[dir="rtl"]:not([align="center"]):not([data-rc-align="center"]),
      .rc-input[dir="rtl"] {
        direction: rtl !important;
        text-align: right !important;
        unicode-bidi: normal !important;
      }
      .bidi-scope .rc-done[dir="rtl"][align="center"],
      .rc-done[dir="rtl"][align="center"],
      .bidi-scope .rc-done[dir="rtl"][data-rc-align="center"],
      .rc-done[dir="rtl"][data-rc-align="center"] {
        direction: rtl !important;
        text-align: center !important;
        unicode-bidi: normal !important;
      }
      .bidi-scope .rc-done[dir="ltr"]:not([align="center"]):not([data-rc-align="center"]),
      .rc-done[dir="ltr"]:not([align="center"]):not([data-rc-align="center"]),
      .rc-input[dir="ltr"] {
        direction: ltr !important;
        text-align: left !important;
      }
      .bidi-scope ul.bidi-scope-list[dir="rtl"],
      .bidi-scope ol.bidi-scope-list[dir="rtl"],
      .bidi-scope ul[dir="rtl"],
      .bidi-scope ol[dir="rtl"] {
        padding-right: 1.6em !important;
        padding-left: 0 !important;
        margin-right: 0 !important;
      }
      .bidi-scope ol.bidi-scope-list[dir="rtl"],
      .bidi-scope ol[dir="rtl"],
      ol.bidi-scope-list[dir="rtl"],
      ol[dir="rtl"] { list-style-type: persian !important; list-style-position: outside !important; direction: rtl !important; text-align: right !important; }
      .bidi-scope ol.bidi-scope-list[dir="rtl"] li,
      .bidi-scope ol[dir="rtl"] li { list-style-type: persian !important; direction: rtl !important; text-align: right !important; }
      .bidi-scope ul.bidi-scope-list[dir="rtl"],
      .bidi-scope ul[dir="rtl"] { list-style: disc !important; list-style-position: outside !important; direction: rtl !important; text-align: right !important; }
      .bidi-scope blockquote.rc-done[dir="rtl"] {
        border-inline-start: 3px solid rgba(148, 163, 184, 0.4) !important;
        border-inline-end: none !important;
        border-right: 3px solid rgba(148, 163, 184, 0.4) !important;
        border-left: none !important;
        padding-right: 1em !important;
        padding-left: 0 !important;
      }
      .bidi-scope table[dir="rtl"] {
        direction: rtl !important;
        text-align: right !important;
        margin-right: 0 !important;
        margin-left: auto !important;
      }
      .bidi-scope table[dir="rtl"] th:not([align="center"]):not([data-rc-align="center"]):not([align="left"]),
      .bidi-scope table[dir="rtl"] td:not([align="center"]):not([data-rc-align="center"]):not([align="left"]) { text-align: right !important; }
      .bidi-scope table[dir="ltr"] th.rc-done[dir="ltr"]:not([align="center"]):not([data-rc-align="center"]),
      .bidi-scope table[dir="ltr"] td.rc-done[dir="ltr"]:not([align="center"]):not([data-rc-align="center"]) { text-align: left !important; }
      .bidi-scope pre,
      .bidi-scope code,
      .bidi-scope .katex,
      .bidi-scope .math,
      pre, code, .katex, .math {
        direction: ltr !important;
        text-align: left !important;
        unicode-bidi: isolate !important;
      }
      .bidi-scope code.rc-inline-code-rtl,
      code.rc-inline-code-rtl,
      .bidi-scope span.inline-code.rc-inline-code-rtl,
      span.inline-code.rc-inline-code-rtl {
        direction: rtl !important;
        unicode-bidi: isolate !important;
        font-family: var(--rc-font) !important;
        line-height: 1.75 !important;
        padding-block: 2px !important;
      }
      ${extraCss || ""}
    `;
  }

  global.RustChin = {
    buildDefaultCSS: buildDefaultCSS,
    /**
     * Called by each sites/<x>.js with its config.
     * Loads the bundled fonts as base64 data URLs (page CSP blocks external
     * font URLs, so we embed once and cache), then boots the engine.
     */
    start: function (config) {
      if (config && !config.css) {
        config.css = buildDefaultCSS(config.extraCss || "");
      }
      var engine = createEngine(config);

      chrome.runtime.getURL
        ? loadFontAndStart(engine, config)
        : engine.boot();
    },
  };

  var FONT_SPECS_MAP = {
    vazirmatn: ["Vazirmatn", "fonts/Vazirmatn-Variable.woff2"],
    estedad: ["Estedad", "fonts/Estedad-Variable.woff2"],
    sahel: ["Sahel", "fonts/Sahel-Variable.woff2"],
    arad: ["Arad", "fonts/Arad-Variable.woff2"],
    mikhak: ["Mikhak", "fonts/Mikhak-Variable.woff2"],
    dastkhat: ["Dastkhat", "fonts/Dastkhat-Variable.woff2"],
  };
  var loadedFontKeys = {};
  var FONT_UNICODE_RANGE =
    "U+0600-06FF, U+0750-077F, U+08A0-08FF, U+FB50-FDFF, U+FE70-FEFF, U+200C-200F";

  function registerFontFace(family, relativePath) {
    var url = chrome.runtime.getURL(relativePath);
    return fetch(url)
      .then(function (r) {
        if (!r.ok) throw new Error("HTTP " + r.status + " for " + relativePath);
        return r.arrayBuffer();
      })
      .then(function (buf) {
        var ff = new FontFace(family, buf, {
          weight: "100 900",
          style: "normal",
          display: "swap",
          unicodeRange: FONT_UNICODE_RANGE,
        });
        document.fonts.add(ff);
        return ff.load();
      });
  }

  function ensureFontLoaded(fontKey) {
    var key = FONT_SPECS_MAP[fontKey] ? fontKey : "estedad";
    if (loadedFontKeys[key]) return;
    loadedFontKeys[key] = true;
    if (typeof FontFace !== "undefined" && document.fonts && document.fonts.add && chrome && chrome.runtime && chrome.runtime.getURL) {
      var spec = FONT_SPECS_MAP[key];
      registerFontFace(spec[0], spec[1]).catch(function () {});
    }
  }

  function loadFontAndStart(engine, config) {
    // Boot immediately with direct extension font URLs so initial prompt inputs
    // are styled before the user types or pastes, while binary FontFace
    // registration loads ONLY the active selected font (lazy-loading others
    // only if the user switches fonts) to save per-tab RAM & startup CPU.
    var css = config.css
      .split("{{VAZIR_FONT}}").join(chrome.runtime.getURL("fonts/Vazirmatn-Variable.woff2"))
      .split("{{ESTEDAD_FONT}}").join(chrome.runtime.getURL("fonts/Estedad-Variable.woff2"))
      .split("{{SAHEL_FONT}}").join(chrome.runtime.getURL("fonts/Sahel-Variable.woff2"))
      .split("{{ARAD_FONT}}").join(chrome.runtime.getURL("fonts/Arad-Variable.woff2"))
      .split("{{MIKHAK_FONT}}").join(chrome.runtime.getURL("fonts/Mikhak-Variable.woff2"))
      .split("{{DASTKHAT_FONT}}").join(chrome.runtime.getURL("fonts/Dastkhat-Variable.woff2"))
      .split("{{FONT}}").join(chrome.runtime.getURL("fonts/Estedad-Variable.woff2"));
    engine.setCSS(css);
    engine.boot();
  }
})(window);
