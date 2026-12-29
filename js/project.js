(function () {
  "use strict";

  var SITE = window.SITE_DATA;
  var PROJECTS = window.PROJECTS_DATA || [];
  var CATEGORIES = window.PROJECT_CATEGORIES || [];
  var LANGS = ["zh", "en", "ja"];

  var params = new URLSearchParams(window.location.search);
  var projectId = params.get("id");

  var state = {
    lang: resolveInitialLang(),
    project: null,
    lightboxItems: [],
    lightboxIndex: 0
  };

  function resolveInitialLang() {
    var q = params.get("lang");
    if (q && LANGS.indexOf(q) !== -1) return q;
    try {
      var saved = window.localStorage.getItem("jy_lang");
      if (saved && LANGS.indexOf(saved) !== -1) return saved;
    } catch (_) {}
    return "zh";
  }

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function loc(obj) {
    if (!obj) return "";
    if (typeof obj === "string") return obj;
    return obj[state.lang] || obj.zh || obj.en || "";
  }

  function getCategoryLabel(catId) {
    var found = CATEGORIES.find(function (c) { return c.id === catId; });
    return found ? loc(found.label) : catId;
  }

  function findProject() {
    if (projectId) {
      var match = PROJECTS.find(function (p) { return p.id === projectId; });
      if (match) return match;
    }
    return projectId ? null : PROJECTS[0] || null;
  }

  var lastFocusedEl = null;
  var SITE_ORIGIN = "https://johnson0661-lang.github.io/johnsonyau_design/";

  function formatYear(str) {
    return String(str == null ? "" : str).replace(/\{year\}/g, String(new Date().getFullYear()));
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

  function renderProject() {
    var t = SITE.copy[state.lang] || SITE.copy.zh;
    var a = t.a11y || {};
    document.documentElement.lang = state.lang === "zh" ? "zh-Hant" : state.lang;

    // Localized aria-labels
    setAria("#brand-link", a.brandHome);
    setAria("#lang-switch", a.langSwitch);
    setAria("#detail-nav-sec", a.projectNav);
    setAria("#lightbox", a.imageLightbox);
    setAria("#lb-close", a.close);
    setAria("#lb-prev", a.prev);
    setAria("#lb-next", a.next);

    // Language switcher state
    document.querySelectorAll(".lang-switch button").forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-lang") === state.lang ? "true" : "false");
    });

    // Back link & brand home link preserve active language
    var backLink = document.getElementById("back-link");
    backLink.href = "index.html?lang=" + encodeURIComponent(state.lang) + "#works";
    document.getElementById("back-text").textContent = t.detail.back;
    var brandLink = document.getElementById("brand-link");
    if (brandLink) {
      brandLink.href = "index.html?lang=" + encodeURIComponent(state.lang);
    }

    // Footer
    document.getElementById("foot-left").textContent = formatYear(t.footer.left);
    document.getElementById("foot-right").textContent = t.footer.right;
    var footDisclaimer = document.getElementById("foot-disclaimer");
    if (footDisclaimer && t.footer.disclaimer) {
      footDisclaimer.textContent = t.footer.disclaimer;
    }

    var mainEl = document.getElementById("project-main");
    var notFoundEl = document.getElementById("project-404");

    if (!state.project) {
      mainEl.hidden = true;
      notFoundEl.hidden = false;
      document.title = t.detail.notFoundTitle + " — Johnson Yau";
      document.getElementById("nf-title").textContent = t.detail.notFoundTitle;
      document.getElementById("nf-desc").textContent = t.detail.notFoundDesc;
      var nfBtn = document.getElementById("nf-home");
      nfBtn.textContent = t.detail.backHome;
      nfBtn.href = "index.html?lang=" + encodeURIComponent(state.lang);
      return;
    }

    mainEl.hidden = false;
    notFoundEl.hidden = true;

    var p = state.project;
    var title = loc(p.title);
    var subtitle = loc(p.subtitle);
    var category = getCategoryLabel(p.category);
    var fullTitle = title + " — Johnson Yau";
    var pageDesc = subtitle || loc(p.overview);
    var canonicalUrl = SITE_ORIGIN + "project.html?id=" + encodeURIComponent(p.id);
    var absoluteCover = SITE_ORIGIN + p.cover.replace(/^\/+/, "");

    document.title = fullTitle;
    setMeta('meta[name="description"]', pageDesc);
    setMeta('meta[property="og:title"]', fullTitle);
    setMeta('meta[property="og:description"]', pageDesc);
    setMeta('meta[property="og:url"]', canonicalUrl);
    setMeta('meta[property="og:image"]', absoluteCover);
    setMeta('meta[name="twitter:title"]', fullTitle);
    setMeta('meta[name="twitter:description"]', pageDesc);
    setMeta('meta[name="twitter:image"]', absoluteCover);
    var canonicalEl = document.querySelector('link[rel="canonical"]');
    if (canonicalEl) canonicalEl.setAttribute("href", canonicalUrl);

    document.getElementById("detail-cat").textContent = category;
    document.getElementById("detail-year").textContent = p.year;
    document.getElementById("detail-title").textContent = title;
    document.getElementById("detail-subtitle").textContent = subtitle;

    var coverImg = document.getElementById("detail-cover-img");
    coverImg.src = p.cover;
    coverImg.alt = title;
    setAria("#detail-cover-box", a.zoomCover ? title + " — " + a.zoomCover : title);

    document.getElementById("ov-heading").textContent = t.detail.overview;
    document.getElementById("ov-en").textContent = t.detail.overviewEn;
    document.getElementById("detail-overview-text").textContent = loc(p.overview);

    function findToolMeta(codeOrName) {
      var key = String(codeOrName || "").toLowerCase();
      return (SITE.tools || []).find(function (item) {
        return item.id === key || item.code.toLowerCase() === key || item.name.toLowerCase() === key;
      }) || null;
    }

    function renderMiniToolSvg(tool) {
      if (tool.id === "blender") {
        return (
          '<svg class="tool-mini-icon" viewBox="0 0 48 48" aria-hidden="true">' +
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
        '<svg class="tool-mini-icon" viewBox="0 0 48 48" aria-hidden="true">' +
          '<circle cx="24" cy="24" r="22" fill="' + escapeHtml(tool.bg) + '" stroke="' + escapeHtml(tool.ring) + '" stroke-width="2.2"/>' +
          '<text x="24" y="29.5" text-anchor="middle" fill="' + escapeHtml(tool.fg) + '" ' +
            'font-family="Archivo, -apple-system, sans-serif" font-size="17" font-weight="600" letter-spacing="-0.02em">' +
            escapeHtml(tool.code) +
          "</text>" +
        "</svg>"
      );
    }

    var toolsHtml = (p.tools || [])
      .map(function (toolKey) {
        var meta = findToolMeta(toolKey);
        if (!meta) return "";
        return (
          '<span class="tool-mini-pill">' +
            renderMiniToolSvg(meta) +
            "<span>" + escapeHtml(meta.name) + "</span>" +
          "</span>"
        );
      })
      .join("");

    document.getElementById("detail-specs").innerHTML =
      '<li><span class="spec-k">' + escapeHtml(t.detail.clientLabel) + '</span><span class="spec-v">' + escapeHtml(category) + "</span></li>" +
      '<li><span class="spec-k">' + escapeHtml(t.detail.yearLabel) + '</span><span class="spec-v">' + escapeHtml(p.year) + "</span></li>" +
      '<li><span class="spec-k">' + escapeHtml(t.detail.scopeLabel) + '</span><span class="spec-v">' + escapeHtml(loc(p.scope)) + "</span></li>" +
      '<li><span class="spec-k">' + escapeHtml(t.detail.toolsLabel) + '</span><div class="project-tools">' + toolsHtml + "</div></li>";

    // Gallery plates
    document.getElementById("gal-heading").textContent = t.detail.gallery;
    document.getElementById("gal-en").textContent = t.detail.galleryEn;
    document.getElementById("zoom-hint").textContent = t.detail.zoomHint;

    var plates = p.gallery && p.gallery.length > 0 ? p.gallery : [{ src: p.cover, caption: p.subtitle }];
    state.lightboxItems = plates.map(function (item) {
      return { src: item.src, caption: loc(item.caption) };
    });

    var plateList = document.getElementById("plate-list");
    plateList.innerHTML = plates
      .map(function (item, idx) {
        var cap = escapeHtml(loc(item.caption));
        var no = String(idx + 1).padStart(2, "0");
        return (
          '<figure class="plate-figure">' +
            '<div class="plate-box" role="button" tabindex="0" data-index="' + idx + '" aria-label="' + cap + '">' +
              '<img src="' + escapeHtml(item.src) + '" alt="' + cap + '" loading="lazy" decoding="async">' +
            "</div>" +
            "<figcaption>" +
              "<span>" + cap + "</span>" +
              '<span class="plate-index">PLATE ' + no + "</span>" +
            "</figcaption>" +
          "</figure>"
        );
      })
      .join("");

    plateList.querySelectorAll(".plate-box").forEach(function (box) {
      function trigger() {
        openLightbox(Number(box.getAttribute("data-index")) || 0);
      }
      box.addEventListener("click", trigger);
      box.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          trigger();
        }
      });
    });

    // Cover click / keyboard opens lightbox at matching plate or index 0
    var coverBox = document.getElementById("detail-cover-box");
    function openCoverLightbox() {
      var coverIdx = state.lightboxItems.findIndex(function (i) { return i.src === p.cover; });
      openLightbox(coverIdx >= 0 ? coverIdx : 0);
    }
    coverBox.onclick = openCoverLightbox;
    coverBox.onkeydown = function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openCoverLightbox();
      }
    };

    // Prev / Next project navigation
    var curIdx = PROJECTS.findIndex(function (item) { return item.id === p.id; });
    var prevP = PROJECTS[(curIdx - 1 + PROJECTS.length) % PROJECTS.length];
    var nextP = PROJECTS[(curIdx + 1) % PROJECTS.length];

    var prevCard = document.getElementById("nav-prev");
    var nextCard = document.getElementById("nav-next");
    prevCard.href = "project.html?id=" + encodeURIComponent(prevP.id) + "&lang=" + encodeURIComponent(state.lang);
    nextCard.href = "project.html?id=" + encodeURIComponent(nextP.id) + "&lang=" + encodeURIComponent(state.lang);
    document.getElementById("nav-prev-dir").textContent = "← " + t.detail.prev;
    document.getElementById("nav-prev-name").textContent = loc(prevP.title);
    document.getElementById("nav-next-dir").textContent = t.detail.next + " →";
    document.getElementById("nav-next-name").textContent = loc(nextP.title);
  }

  /* Lightbox with keyboard focus trap & focus restore */
  function getLightboxFocusables(lb) {
    return Array.prototype.slice.call(
      lb.querySelectorAll('button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])')
    ).filter(function (el) {
      return el.offsetParent !== null;
    });
  }

  function openLightbox(index) {
    if (!state.lightboxItems.length) return;
    lastFocusedEl = document.activeElement;
    state.lightboxIndex = (index + state.lightboxItems.length) % state.lightboxItems.length;
    updateLightbox();
    var lb = document.getElementById("lightbox");
    lb.classList.add("is-open");
    lb.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    var closeBtn = document.getElementById("lb-close");
    if (closeBtn) closeBtn.focus();
  }

  function closeLightbox() {
    var lb = document.getElementById("lightbox");
    lb.classList.remove("is-open");
    lb.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
    lastFocusedEl = null;
  }

  function updateLightbox() {
    var item = state.lightboxItems[state.lightboxIndex];
    if (!item) return;
    document.getElementById("lb-img").src = item.src;
    document.getElementById("lb-img").alt = item.caption;
    document.getElementById("lb-caption").textContent = item.caption;
    document.getElementById("lb-counter").textContent =
      (state.lightboxIndex + 1) + " / " + state.lightboxItems.length;
  }

  function stepLightbox(delta) {
    if (state.lightboxItems.length <= 1) return;
    state.lightboxIndex = (state.lightboxIndex + delta + state.lightboxItems.length) % state.lightboxItems.length;
    updateLightbox();
  }

  function initLightboxEvents() {
    var lb = document.getElementById("lightbox");
    document.getElementById("lb-close").addEventListener("click", closeLightbox);
    document.getElementById("lb-prev").addEventListener("click", function () { stepLightbox(-1); });
    document.getElementById("lb-next").addEventListener("click", function () { stepLightbox(1); });
    lb.addEventListener("click", function (e) {
      if (e.target === lb) closeLightbox();
    });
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
          stepLightbox(dx < 0 ? 1 : -1);
        }
      },
      { passive: true }
    );
    document.addEventListener("keydown", function (e) {
      if (!lb.classList.contains("is-open")) return;
      if (e.key === "Escape") {
        closeLightbox();
      } else if (e.key === "ArrowLeft") {
        stepLightbox(-1);
      } else if (e.key === "ArrowRight") {
        stepLightbox(1);
      } else if (e.key === "Tab") {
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
    });
  }

  function syncUrlLang(lang) {
    if (!window.history || !window.history.replaceState) return;
    try {
      var url = new URL(window.location.href);
      url.searchParams.set("lang", lang);
      window.history.replaceState(null, "", url.pathname + url.search + url.hash);
    } catch (_) {}
  }

  function initScrollProgress() {
    var progressEl = document.getElementById("scroll-progress");
    var headerEl = document.querySelector("header.site-header");
    window.addEventListener(
      "scroll",
      function () {
        var y = window.scrollY || 0;
        var max = document.documentElement.scrollHeight - window.innerHeight;
        if (progressEl && max > 0) {
          progressEl.style.width = Math.min(100, Math.max(0, (y / max) * 100)).toFixed(2) + "%";
        }
        if (headerEl) headerEl.classList.toggle("scrolled", y > 8);
      },
      { passive: true }
    );
  }

  document.addEventListener("DOMContentLoaded", function () {
    state.project = findProject();
    renderProject();
    initLightboxEvents();
    initScrollProgress();

    document.querySelectorAll(".lang-switch button").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var next = btn.getAttribute("data-lang");
        if (!next || next === state.lang) return;
        state.lang = next;
        try {
          window.localStorage.setItem("jy_lang", next);
        } catch (_) {}
        syncUrlLang(next);
        renderProject();
      });
    });
  });
})();
