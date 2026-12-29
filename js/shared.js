/**
 * Shared pure utilities for index.html (app.js) and project.html (project.js).
 * Keeps duplicated i18n, DOM, tool-icon SVG, and lightbox accessibility/swipe logic in one place.
 */
(function () {
  "use strict";

  var LANGS = ["zh", "en", "ja"];

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function resolveInitialLang(searchStr) {
    var params = new URLSearchParams(searchStr != null ? searchStr : window.location.search);
    var q = params.get("lang");
    if (q && LANGS.indexOf(q) !== -1) return q;
    try {
      var saved = window.localStorage.getItem("jy_lang");
      if (saved && LANGS.indexOf(saved) !== -1) return saved;
    } catch (_) {}
    return "zh";
  }

  function syncUrlLang(lang) {
    if (!window.history || !window.history.replaceState) return;
    try {
      var url = new URL(window.location.href);
      url.searchParams.set("lang", lang);
      window.history.replaceState(null, "", url.pathname + url.search + url.hash);
    } catch (_) {}
  }

  function loc(obj, lang) {
    if (!obj) return "";
    if (typeof obj === "string") return obj;
    return obj[lang] || obj.zh || obj.en || "";
  }

  function getCategoryLabel(categories, catId, lang) {
    var found = (categories || []).find(function (c) { return c.id === catId; });
    return found ? loc(found.label, lang) : catId;
  }

  function setAria(selector, label) {
    if (!label) return;
    var el = document.querySelector(selector);
    if (el) el.setAttribute("aria-label", label);
  }

  function setMeta(selector, content) {
    if (!content) return;
    var el = document.querySelector(selector);
    if (el) el.setAttribute("content", content);
  }

  function findToolMeta(tools, codeOrName) {
    var key = String(codeOrName || "").toLowerCase();
    return (tools || []).find(function (t) {
      return t.id === key || t.code.toLowerCase() === key || t.name.toLowerCase() === key;
    }) || null;
  }

  function renderToolSvg(tool, className) {
    var cls = className || "tool-svg";
    if (tool.id === "blender") {
      return (
        '<svg class="' + cls + '" viewBox="0 0 48 48" aria-hidden="true">' +
          '<circle cx="24" cy="24" r="22" fill="#1E242B" stroke="#EA7600" stroke-width="2.2"/>' +
          '<g transform="translate(0,0.5)">' +
            '<path d="M21.5 14.5l9.5 6.8" stroke="#EA7600" stroke-width="3.2" stroke-linecap="round"/>' +
            '<path d="M13 21.5h14.5" stroke="#EA7600" stroke-width="3.2" stroke-linecap="round"/>' +
            '<path d="M15.2 31.2l8.5-7" stroke="#EA7600" stroke-width="3.2" stroke-linecap="round"/>' +
            '<circle cx="27.2" cy="25.6" r="7.2" fill="#1E242B" stroke="#EA7600" stroke-width="3"/>' +
            '<circle cx="27.2" cy="25.6" r="3.4" fill="#3589C4"/>' +
          "</g>" +
        "</svg>"
      );
    }
    return (
      '<svg class="' + cls + '" viewBox="0 0 48 48" aria-hidden="true">' +
        '<circle cx="24" cy="24" r="22" fill="' + escapeHtml(tool.bg) + '" stroke="' + escapeHtml(tool.ring) + '" stroke-width="2.2"/>' +
        '<text x="24" y="29.5" text-anchor="middle" fill="' + escapeHtml(tool.fg) + '" ' +
          'font-family="Archivo, -apple-system, sans-serif" font-size="17" font-weight="600" letter-spacing="-0.02em">' +
          escapeHtml(tool.code) +
        "</text>" +
      "</svg>"
    );
  }

  function getLightboxFocusables(lb) {
    return Array.prototype.slice.call(
      lb.querySelectorAll('button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])')
    ).filter(function (el) {
      return el.offsetParent !== null;
    });
  }

  function trapLightboxTab(lb, e) {
    var focusables = getLightboxFocusables(lb);
    if (!focusables.length) return;
    var first = focusables[0];
    var last = focusables[focusables.length - 1];
    if (e.shiftKey) {
      if (document.activeElement === first || !lb.contains(document.activeElement)) {
        e.preventDefault();
        last.focus();
      }
    } else {
      if (document.activeElement === last || !lb.contains(document.activeElement)) {
        e.preventDefault();
        first.focus();
      }
    }
  }

  function bindLightboxSwipe(lb, stepFn) {
    var touchStartX = 0;
    var touchStartY = 0;
    var touchActive = false;
    lb.addEventListener(
      "touchstart",
      function (e) {
        if (!lb.classList.contains("is-open") || e.touches.length !== 1) {
          touchActive = false;
          return;
        }
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
        touchActive = true;
      },
      { passive: true }
    );
    lb.addEventListener(
      "touchend",
      function (e) {
        if (!touchActive || !lb.classList.contains("is-open") || !e.changedTouches.length) return;
        touchActive = false;
        var dx = e.changedTouches[0].clientX - touchStartX;
        var dy = e.changedTouches[0].clientY - touchStartY;
        if (Math.abs(dx) >= 45 && Math.abs(dx) > Math.abs(dy) * 1.2) {
          stepFn(dx < 0 ? 1 : -1);
        }
      },
      { passive: true }
    );
  }

  window.PORTFOLIO_SHARED = {
    LANGS: LANGS,
    escapeHtml: escapeHtml,
    resolveInitialLang: resolveInitialLang,
    syncUrlLang: syncUrlLang,
    loc: loc,
    getCategoryLabel: getCategoryLabel,
    setAria: setAria,
    setMeta: setMeta,
    findToolMeta: findToolMeta,
    renderToolSvg: renderToolSvg,
    getLightboxFocusables: getLightboxFocusables,
    trapLightboxTab: trapLightboxTab,
    bindLightboxSwipe: bindLightboxSwipe
  };
})();
