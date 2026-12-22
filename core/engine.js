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
      if (RTL_RE.test(ch)) {
        firstStrong = "rtl";
        RTL_RE.lastIndex = 0;
        break;
      }
      if (LATIN_RE.test(ch)) {
        firstStrong = "ltr";
        LATIN_RE.lastIndex = 0;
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

    /* ---------- CSS injection ---------- */

    function injectCSS() {
      if (styleEl || !cssText) return;
      styleEl = document.createElement("style");
      styleEl.id = "rustchin-style-" + config.siteId;
      styleEl.textContent = cssText + `
        :root { --rc-font-weight: 400; }
        .bidi-scope .rc-done p:not(pre *):not(code *),
        .bidi-scope .rc-done li:not(pre *):not(code *),
        .bidi-scope .rc-done blockquote:not(pre *):not(code *),
        .bidi-scope .rc-done td:not(pre *):not(code *),
        .bidi-scope p.rc-done:not(pre *):not(code *),
        .bidi-scope li.rc-done:not(pre *):not(code *),
        .bidi-scope blockquote.rc-done:not(pre *):not(code *),
        .rc-input[dir="rtl"],
        .ProseMirror[dir="rtl"],
        [contenteditable="true"][dir="rtl"],
        [contenteditable="plaintext-only"][dir="rtl"] {
          font-weight: var(--rc-font-weight, 400) !important;
        }
        .bidi-scope .rc-done strong,
        .bidi-scope .rc-done b,
        .bidi-scope .rc-done th {
          font-weight: clamp(600, calc(var(--rc-font-weight, 400) + 250), 900) !important;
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
    function fixElement(el) {
      // Never touch editable elements or their descendants (ProseMirror, textarea, input, contenteditable).
      // Editable fields are handled exclusively at the root container level by handleDynamicInput.
      if (el.isContentEditable || (el.matches && el.matches("input, textarea, select"))) return;
      if (config.exclude && el.closest(config.exclude)) return;

      var text = el.textContent || "";
      if (!text.trim()) return;

      // [PERF] Memoization with change re-check: skip elements whose text
      // length is unchanged since we last styled them. Streaming updates
      // change length, so they still re-process; finished threads cost ~0.
      var len = text.length;
      if (processed.has(el) && processedLen.get(el) === len) return;
      processed.add(el);
      processedLen.set(el, len);

      var parentList = el.closest ? el.closest("ol, ul") : null;
      var listDir = parentList ? (parentList.getAttribute("dir") || getDirection(parentList.textContent || "", currentDirMode)) : null;

      var dir = getDirection(text, currentDirMode);

      // If this element is a list item or inside one, preserve list marker alignment
      // so items never separate from their bullets or numbers with awkward gaps.
      if (parentList && listDir) {
        if (el.matches && el.matches("li")) {
          if (dir === "rtl" || listDir === "rtl") {
            dir = "rtl";
          }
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
      // but align all cells uniformly with the parent table's direction so headers and
      // values in the same column always line up cleanly.
      if (el.matches && el.matches("th, td")) {
        var parentTable = el.closest ? el.closest("table") : null;
        var tableDir = parentTable ? (parentTable.getAttribute("dir") || getDirection(parentTable.textContent || "", currentDirMode)) : null;
        if (tableDir) {
          textAlign = tableDir === "rtl" ? "right" : "left";
        }
      }
      el.style.setProperty("text-align", textAlign, "important");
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
    function fixInlineCodes(root) {
      if (!root || !root.querySelectorAll) return;
      var codes = root.querySelectorAll("code, span.inline-code");
      for (var i = 0; i < codes.length; i++) {
        var c = codes[i];
        if (c.closest && c.closest("pre, code-block")) continue;
        var txt = c.textContent || "";
        if (!txt.trim()) continue;
        if (RTL_TEST_RE.test(txt)) {
          if (!c.classList.contains("rc-inline-code-rtl")) {
            c.classList.add("rc-inline-code-rtl");
            c.setAttribute("dir", "rtl");
            c.style.setProperty("direction", "rtl", "important");
            c.style.setProperty("unicode-bidi", "isolate", "important");
          }
        }
      }
    }

    function processContainer(container) {
      if (container.isContentEditable || (container.matches && container.matches("input, textarea, select"))) return;
      if (config.exclude && container.matches && container.matches(config.exclude)) return;
      if (container.closest && container.closest("pre, code, [class*='not-prose']")) return;

      // [PERF] Container memoization: if container text length, child count, and dirMode
      // haven't changed since last scan, skip re-querying all descendant elements.
      var cLen = (container.textContent || "").length;
      var cChildren = container.childElementCount || 0;
      var cCached = processedContainers.get(container);
      if (cCached && cCached.len === cLen && cCached.children === cChildren && cCached.dirMode === currentDirMode) {
        return;
      }
      processedContainers.set(container, { len: cLen, children: cChildren, dirMode: currentDirMode });

      if (!container.classList.contains("bidi-scope")) {
        container.classList.add("bidi-scope");
      }
      // Some site configs (generic.js) point "containers" straight at
      // text-bearing tags instead of a wrapper div, so fix the container
      // itself too -- not just its descendants.
      if (container.matches(LEAF_TAGS)) fixElement(container);

      // Text-bearing tags inside a message root.
      container.querySelectorAll(LEAF_TAGS).forEach(fixElement);

      // If container contains no LEAF_TAGS, it may be a direct text bubble (e.g. user prompt card)
      if (!container.querySelector(LEAF_TAGS)) {
        var ct = container.textContent || "";
        if (ct.trim() && /[؀-ۿ]/.test(ct)) {
          fixElement(container);
        }
      }

      // Direct text divs inside the container that act as paragraphs (e.g. Claude or DeepSeek prompt bubbles)
      container.querySelectorAll("div").forEach(function (d) {
        if (d.closest && d.closest("pre, code, [class*='not-prose']")) return;
        if (d.querySelector(LEAF_TAGS)) return;
        var dt = d.textContent || "";
        if (dt.trim() && /[؀-ۿ]/.test(dt)) {
          fixElement(d);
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
        var tableText = table.textContent || "";
        var tDir = getDirection(tableText, currentDirMode);
        table.setAttribute("dir", tDir);
        table.style.setProperty("direction", tDir, "important");
        table.style.setProperty("text-align", tDir === "rtl" ? "right" : "left", "important");
        table.querySelectorAll("th, td").forEach(fixElement);
      });

      // Inline <code> chips with Persian text/numbers inside paragraphs/lists
      fixInlineCodes(container);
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
          .forEach(fixElement);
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
      // inside it, etc). fixElement runs on them directly.
      if (config.extraSelector) {
        document.querySelectorAll(config.extraSelector).forEach(fixElement);
      }

      // Keep active prompt boxes synchronized even if text was pasted before
      // boot or the SPA swapped the input element after submitting a prompt.
      scanEditables();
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
          if (config.scanBody) {
            if (node.matches(config.scanSelector)) fixElement(node);
          } else if (node.matches(config.containers)) {
            processContainer(node);
          } else if (config.extraSelector && node.matches(config.extraSelector)) {
            fixElement(node);
          } else if (node.closest(".bidi-scope") || (config.containers && node.closest(config.containers))) {
            // Node was inserted into an existing message container
            if (node.matches(LEAF_TAGS)) fixElement(node);
            node.querySelectorAll(LEAF_TAGS).forEach(fixElement);
            if (config.extraSelector) {
              if (node.matches && node.matches(config.extraSelector)) fixElement(node);
              node.querySelectorAll(config.extraSelector).forEach(fixElement);
            }
            if (node.tagName === "DIV" && !node.querySelector(LEAF_TAGS)) {
              var nt = node.textContent || "";
              if (nt.trim() && /[؀-ۿ]/.test(nt)) fixElement(node);
            }
            node.querySelectorAll("div").forEach(function (d) {
              if (d.closest && d.closest("pre, code, [class*='not-prose']")) return;
              if (d.querySelector(LEAF_TAGS)) return;
              var dt = d.textContent || "";
              if (dt.trim() && /[؀-ۿ]/.test(dt)) fixElement(d);
            });
            if (node.matches("table")) {
              var tt = node.textContent || "";
              var tDir = getDirection(tt, currentDirMode);
              node.setAttribute("dir", tDir);
              node.style.setProperty("direction", tDir, "important");
              node.style.setProperty("text-align", tDir === "rtl" ? "right" : "left", "important");
              node.querySelectorAll("th, td").forEach(fixElement);
            } else if (node.querySelectorAll) {
              node.querySelectorAll("table").forEach(function (tbl) {
                var tDir = getDirection(tbl.textContent || "", currentDirMode);
                tbl.setAttribute("dir", tDir);
                tbl.style.setProperty("direction", tDir, "important");
                tbl.style.setProperty("text-align", tDir === "rtl" ? "right" : "left", "important");
                tbl.querySelectorAll("th, td").forEach(fixElement);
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
            if ((node.tagName === "CODE" || (node.matches && node.matches("span.inline-code"))) && (!node.closest || !node.closest("pre, code-block"))) {
              var ct = node.textContent || "";
              if (RTL_TEST_RE.test(ct) && !node.classList.contains("rc-inline-code-rtl")) {
                node.classList.add("rc-inline-code-rtl");
                node.setAttribute("dir", "rtl");
                node.style.setProperty("direction", "rtl", "important");
                node.style.setProperty("unicode-bidi", "isolate", "important");
              }
            } else {
              fixInlineCodes(node);
            }
          }
        } catch (e) {
          /* node may be detached; ignore */
        }
        // And process any relevant descendants if the node is not a leaf element.
        if (node.nodeType === 1 && (!node.matches || !node.matches(LEAF_TAGS))) {
          if (config.scanBody) {
            node.querySelectorAll(config.scanSelector).forEach(fixElement);
          } else {
            node
              .querySelectorAll(config.containers)
              .forEach(processContainer);
            if (config.extraSelector) {
              node.querySelectorAll(config.extraSelector).forEach(fixElement);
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
          inputEl.style.setProperty("font-family", "var(--rc-font)", "important");
        } else {
          inputEl.style.removeProperty("font-family");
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

    function syncEditable(inputEl) {
      if (!inputEl || !active) return;
      var text = (inputEl.value !== undefined && inputEl.value !== null && inputEl.tagName !== "DIV" && inputEl.tagName !== "P")
        ? inputEl.value
        : (inputEl.textContent || "");

      if (!text.trim()) {
        delete inputEl.dataset.rcManualDir;
      }
      var manualDir = inputEl.dataset.rcManualDir;
      var sample = text.length > 400 ? text.slice(0, 400) : text;
      var dir = (manualDir === "rtl" || manualDir === "ltr")
        ? manualDir
        : getDirection(sample, currentDirMode);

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

    var batchNodes = [];
    var batchScheduled = false;

    function scheduleBatch() {
      if (batchScheduled) return;
      batchScheduled = true;
      // Coalesce mutations in an animation frame instead of a microtask to
      // prevent microtask starvation and allow smooth browser rendering.
      requestAnimationFrame(function () {
        batchScheduled = false;
        var nodes = batchNodes;
        batchNodes = [];
        if (!active || !nodes.length) return;
        scanNodes(nodes);
      });
    }

    function onMutation(mutations) {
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
            batchNodes.push(m.addedNodes[j]);
          }
        } else if (m.type === "characterData") {
          var p = tgt && tgt.parentElement;
          if (
            p &&
            !p.isContentEditable &&
            (!p.closest || !p.closest('[contenteditable="true"], [contenteditable="plaintext-only"], textarea, input'))
          ) {
            batchNodes.push(p);
          }
        }
      }
      if (batchNodes.length) scheduleBatch();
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

      document.addEventListener("input", handleDynamicInput, true);
      document.addEventListener("paste", handleDynamicInput, true);
      document.addEventListener("focusin", handleDynamicInput, true);
      document.addEventListener("compositionend", handleDynamicInput, true);
      document.addEventListener("keydown", handleKeydown, true);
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
      document.removeEventListener("input", handleDynamicInput, true);
      document.removeEventListener("paste", handleDynamicInput, true);
      document.removeEventListener("focusin", handleDynamicInput, true);
      document.removeEventListener("compositionend", handleDynamicInput, true);
      document.removeEventListener("keydown", handleKeydown, true);

      // [PERF] Reset memoization so a later start() re-processes everything
      // fresh. Old WeakSet/WeakMap are GC'd; can't iterate them to clear.
      processed = new WeakSet();
      processedLen = new WeakMap();
      processedContainers = new WeakMap();
      rafQueued = false;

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
        el.style.removeProperty("text-align");
        // NotebookLM-specific inline styles.
        el.style.removeProperty("direction");
        el.style.removeProperty("display");
        el.style.removeProperty("width");
      });

      // 3. Revert live-input markers (prompt boxes we set dir on).
      document.querySelectorAll(".rc-input").forEach(function (el) {
        el.classList.remove("rc-input");
        el.removeAttribute("dir");
        el.style.removeProperty("text-align");
        el.style.removeProperty("direction");
        el.style.removeProperty("font-family");
        delete el.dataset.rcManualDir;
        delete el.dataset.rcAppliedDir;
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
      if (fontPref && fontPref !== "vazirmatn") {
        document.documentElement.setAttribute("data-rc-font", fontPref);
      } else {
        document.documentElement.removeAttribute("data-rc-font");
      }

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
        parts.push("'Estedad'", "'Vazirmatn'", "sans-serif");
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
      .bidi-scope .rc-done[dir="rtl"],
      .rc-done[dir="rtl"],
      .rc-input[dir="rtl"] {
        direction: rtl !important;
        text-align: right !important;
        unicode-bidi: normal !important;
      }
      .bidi-scope .rc-done[dir="ltr"],
      .rc-done[dir="ltr"],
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
      .bidi-scope ol[dir="rtl"] { list-style: decimal !important; list-style-position: outside !important; }
      .bidi-scope ul.bidi-scope-list[dir="rtl"],
      .bidi-scope ul[dir="rtl"] { list-style: disc !important; list-style-position: outside !important; }
      .bidi-scope blockquote.rc-done[dir="rtl"] {
        border-right: 3px solid rgba(148, 163, 184, 0.4) !important;
        border-left: none !important;
        padding-right: 1em !important;
        padding-left: 0 !important;
      }
      .bidi-scope table[dir="rtl"] {
        direction: rtl !important;
        margin-right: 0 !important;
        margin-left: auto !important;
      }
      .bidi-scope th.rc-done[dir="rtl"],
      .bidi-scope td.rc-done[dir="rtl"] { text-align: right !important; }
      .bidi-scope th.rc-done[dir="ltr"],
      .bidi-scope td.rc-done[dir="ltr"] { text-align: left !important; }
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
