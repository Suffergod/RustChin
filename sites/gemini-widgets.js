/* ============================================================
   RustChin: Gemini Interactive Visual & Chart Widgets
   Runs inside Gemini's sandboxed visual/chart iframes
   (blob:https://*.scf.usercontent.goog/...) when granted.
   Tied to Gemini's site toggle (gemini.google.com).
   Uses binary FontFace (ArrayBuffer) so strict widget CSPs
   never block our bundled Persian fonts.
   ============================================================ */
(function () {
  "use strict";

  // Only run inside Gemini's sandboxed visual/chart iframes (never on gemini.google.com itself)
  if (!location || !location.href || location.href.indexOf("scf.usercontent.goog") === -1) return;
  if (window.__rcGeminiWidgetInit) return;
  window.__rcGeminiWidgetInit = true;

  var FONT_SPECS = {
    vazirmatn: ["Vazirmatn", "fonts/Vazirmatn-Variable.woff2"],
    estedad: ["Estedad", "fonts/Estedad-Variable.woff2"],
    sahel: ["Sahel", "fonts/Sahel-Variable.woff2"],
    arad: ["Arad", "fonts/Arad-Variable.woff2"],
    mikhak: ["Mikhak", "fonts/Mikhak-Variable.woff2"],
    dastkhat: ["Dastkhat", "fonts/Dastkhat-Variable.woff2"],
  };
  var PERSIAN_UNICODE_RANGE =
    "U+0600-06FF, U+0750-077F, U+08A0-08FF, U+FB50-FDFF, U+FE70-FEFF, U+200C-200F";
  var loadedFonts = {};
  var uploadedFontFace = null;
  var styleEl = null;

  var CANVAS_FONT_ALIASES = [
    "Google Sans Flex",
    "Google Sans Text",
    "Google Sans",
    "Google Sans Code",
    "Google Sans Mono",
    "Roboto",
    "Arial"
  ];

  function triggerChartRedraw() {
    try {
      // Content scripts run in an Isolated World so window.Chart is in the MAIN world.
      // Inject a tiny self-removing script to redraw Chart.js / ECharts canvases in-place.
      var s = document.createElement("script");
      s.textContent =
        "(function(){try{" +
        "if(window.Chart&&window.Chart.instances){" +
        "var inst=window.Chart.instances;" +
        "var list=Array.isArray(inst)?inst:Object.values(inst);" +
        "for(var i=0;i<list.length;i++){if(list[i]&&typeof list[i].update==='function'){list[i].update('none');}}" +
        "}" +
        "}catch(e){}})();";
      (document.head || document.documentElement).appendChild(s);
      s.remove();
      window.dispatchEvent(new Event("resize"));
    } catch (e) {}
  }

  function addFontFromBase64(family, b64, range) {
    if (!b64 || typeof FontFace === "undefined" || !document.fonts) return;
    try {
      var bin = atob(b64);
      var bytes = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      var loads = [];
      var desc = { weight: "100 900", style: "normal", display: "swap" };
      if (range) desc.unicodeRange = range;
      var ff = new FontFace(family, bytes.buffer.slice(0), desc);
      document.fonts.add(ff);
      loads.push(ff.load().catch(function () {}));

      // Also register Persian-only unicodeRange aliases for the chart/canvas fonts
      // Gemini widgets draw with (Google Sans Flex, Google Sans Code, Roboto, etc.)
      // so <canvas> charts render Persian axis labels & numbers in the active font!
      var aliasRange = range || PERSIAN_UNICODE_RANGE;
      for (var a = 0; a < CANVAS_FONT_ALIASES.length; a++) {
        var aliasFF = new FontFace(CANVAS_FONT_ALIASES[a], bytes.buffer.slice(0), {
          weight: "100 900",
          style: "normal",
          display: "swap",
          unicodeRange: aliasRange
        });
        document.fonts.add(aliasFF);
        loads.push(aliasFF.load().catch(function () {}));
      }
      Promise.all(loads).then(function () {
        triggerChartRedraw();
        setTimeout(triggerChartRedraw, 250);
      });
    } catch (e) {}
  }

  function ensureFont(fontKey) {
    var key = FONT_SPECS[fontKey] ? fontKey : "estedad";
    if (loadedFonts[key]) return;
    loadedFonts[key] = true;
    if (typeof FontFace === "undefined" || !document.fonts || !chrome || !chrome.runtime) return;
    var spec = FONT_SPECS[key];
    // Fetch font bytes via background service worker so strict widget iframe
    // connect-src / font-src CSPs can never block chrome-extension:// URLs.
    chrome.runtime.sendMessage({ type: "GET_FONT_BASE64", path: spec[1] }, function (res) {
      if (chrome.runtime.lastError || !res || !res.dataBase64) return;
      addFontFromBase64(spec[0], res.dataBase64, PERSIAN_UNICODE_RANGE);
    });
  }

  function syncUploadedFont(fileObj, scope) {
    if (uploadedFontFace && document.fonts && document.fonts.delete) {
      try { document.fonts.delete(uploadedFontFace); } catch (e) {}
      uploadedFontFace = null;
    }
    if (!fileObj || !fileObj.dataBase64 || typeof FontFace === "undefined" || !document.fonts) return;
    addFontFromBase64("RustChinCustomUploaded", fileObj.dataBase64, scope === "all" ? null : PERSIAN_UNICODE_RANGE);
  }

  function buildFontStack(state, hasUploaded) {
    var pref = (state && state.font) || "estedad";
    var fallback = "'Google Sans Flex', 'Google Sans Text', 'Google Sans', system-ui, sans-serif";
    if (pref === "custom") {
      var parts = [];
      if (hasUploaded) parts.push("'RustChinCustomUploaded'");
      if (state && state.customFont) parts.push("'" + String(state.customFont).trim().replace(/['";\\]/g, "") + "'");
      parts.push("'Estedad'", "'Vazirmatn'", fallback);
      return parts.join(", ");
    }
    var spec = FONT_SPECS[pref] || FONT_SPECS.estedad;
    return "'" + spec[0] + "', " + fallback;
  }

  function apply(state, customFontFile) {
    var enabled = !state || (state.masterEnabled !== false && (!state.sites || state.sites["gemini.google.com"] !== false));
    if (!enabled) {
      if (styleEl) { styleEl.remove(); styleEl = null; }
      return;
    }

    var pref = (state && state.font) || "estedad";
    if (pref === "custom" && customFontFile) {
      syncUploadedFont(customFontFile, state && state.customFontScope);
    } else {
      ensureFont(pref);
    }

    var stack = buildFontStack(state, !!(customFontFile && customFontFile.dataBase64));
    if (!styleEl) {
      styleEl = document.createElement("style");
      styleEl.id = "rustchin-gemini-widget-style";
      (document.head || document.documentElement).appendChild(styleEl);
    }
    styleEl.textContent =
      ":root { --rc-widget-font: " + stack + "; }\n" +
      "body, h1, h2, h3, h4, h5, h6, p, span, div, button, label, th, td, li, text, tspan {\n" +
      "  font-family: var(--rc-widget-font) !important;\n" +
      "}\n" +
      "pre, code, kbd, samp {\n" +
      "  font-family: 'Google Sans Code', 'Google Sans Mono', monospace !important;\n" +
      "}\n" +
      ".material-icons, .material-symbols-outlined, .google-symbols {\n" +
      "  font-family: 'Google Symbols', 'Material Symbols Outlined', 'Material Icons' !important;\n" +
      "}\n";
  }

  function boot() {
    if (!chrome || !chrome.storage || !chrome.storage.local) return;
    chrome.storage.local.get(["state", "customFontFile"], function (data) {
      apply(data.state || null, data.customFontFile || null);
    });
  }

  if (chrome && chrome.runtime && chrome.runtime.onMessage) {
    chrome.runtime.onMessage.addListener(function (msg) {
      if (msg && msg.type === "STATE_CHANGED") {
        chrome.storage.local.get(["customFontFile"], function (data) {
          apply(msg.state, data.customFontFile || null);
        });
      }
    });
  }

  boot();
})();
