(function () {
  "use strict";

  var SITE = window.SITE_DATA;
  var PROJECTS = window.PROJECTS_DATA || [];
  var CATEGORIES = window.PROJECT_CATEGORIES || [];
  var SHARED = window.PORTFOLIO_SHARED;

  var params = new URLSearchParams(window.location.search);
  var projectId = params.get("id");

  var state = {
    lang: SHARED.resolveInitialLang(window.location.search),
    project: null,
    lightboxItems: [],
    lightboxIndex: 0
  };

  var escapeHtml = SHARED.escapeHtml;
  var setAria = SHARED.setAria;
  var setMeta = SHARED.setMeta;

  function loc(obj) {
    return SHARED.loc(obj, state.lang);
  }

  function getCategoryLabel(catId) {
    return SHARED.getCategoryLabel(CATEGORIES, catId, state.lang);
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

  function renderProject() {
    var t = SITE.copy[state.lang] || SITE.copy.zh;
    var a = t.a11y || {};
    document.documentElement.lang = state.lang === "zh" ? "zh-Hant" : state.lang;

    var skipLink = document.getElementById("skip-link");
    if (skipLink && a.skipToContent) skipLink.textContent = a.skipToContent;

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

    var toolsHtml = (p.tools || [])
      .map(function (toolKey) {
        var meta = SHARED.findToolMeta(SITE.tools, toolKey);
        if (!meta) return "";
        return (
          '<span class="tool-mini-pill">' +
            SHARED.renderToolSvg(meta, "tool-mini-icon") +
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

    var entries = p.gallery && p.gallery.length > 0 ? p.gallery : [{ src: p.cover, caption: p.subtitle }];
    state.lightboxItems = [];

    function renderFigure(item, rowAspect) {
      var idx = state.lightboxItems.length;
      var capRaw = loc(item.caption);
      state.lightboxItems.push({ src: item.src, caption: capRaw });
      var cap = escapeHtml(capRaw);
      var no = String(idx + 1).padStart(2, "0");
      var aspect = item.aspect || rowAspect || "";
      var aspectCls = aspect ? " aspect-" + escapeHtml(aspect) : "";
      var badgeText = item.badge ? loc(item.badge) : "";
      var badgeHtml = badgeText ? '<span class="plate-badge">' + escapeHtml(badgeText) + "</span>" : "";
      return (
        '<figure class="plate-figure">' +
          '<div class="plate-box' + aspectCls + '" role="button" tabindex="0" data-index="' + idx + '" aria-label="' + cap + '">' +
            '<img src="' + escapeHtml(item.src) + '" alt="' + cap + '" loading="lazy" decoding="async">' +
          "</div>" +
          "<figcaption>" +
            '<span class="plate-caption-text">' + badgeHtml + cap + "</span>" +
            '<span class="plate-index">PLATE ' + no + "</span>" +
          "</figcaption>" +
        "</figure>"
      );
    }

    var plateList = document.getElementById("plate-list");
    plateList.innerHTML = entries
      .map(function (entry) {
        if (entry.type === "group") {
          var gNo = entry.no ? '<span class="plate-group-no">' + escapeHtml(entry.no) + "</span>" : "";
          var gTitle = '<h3 class="plate-group-title">' + escapeHtml(loc(entry.title)) + "</h3>";
          var gNote = entry.note ? '<p class="plate-group-note">' + escapeHtml(loc(entry.note)) + "</p>" : "";
          return '<div class="plate-group-head">' + gNo + gTitle + gNote + "</div>";
        }
        if ((entry.layout === "pair" || entry.layout === "triptych") && Array.isArray(entry.items)) {
          var sqCls = entry.aspect === "square" ? " is-square-grid" : "";
          return (
            '<div class="plate-row plate-row-' + escapeHtml(entry.layout) + sqCls + '">' +
              entry.items.map(function (sub) { return renderFigure(sub, entry.aspect); }).join("") +
            "</div>"
          );
        }
        return renderFigure(entry, "");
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

  /* Lightbox with keyboard focus trap, touch swipe & focus restore */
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
    SHARED.bindLightboxSwipe(lb, stepLightbox);
    document.addEventListener("keydown", function (e) {
      if (!lb.classList.contains("is-open")) return;
      if (e.key === "Escape") {
        closeLightbox();
      } else if (e.key === "ArrowLeft") {
        stepLightbox(-1);
      } else if (e.key === "ArrowRight") {
        stepLightbox(1);
      } else if (e.key === "Tab") {
        SHARED.trapLightboxTab(lb, e);
      }
    });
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
        SHARED.syncUrlLang(next);
        renderProject();
      });
    });
  });
})();
