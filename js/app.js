(function () {
  "use strict";

  var SITE = window.SITE_DATA;
  var PROJECTS = window.PROJECTS_DATA || [];
  var CATEGORIES = window.PROJECT_CATEGORIES || [];
  var TRANSLATIONS = window.TRANSLATIONS_DATA || [];
  var LANGS = ["zh", "en", "ja"];
  var PROJECTS_PER_PAGE = 6;

  var state = {
    lang: resolveInitialLang(),
    projectCat: resolveInitialProjectCat(),
    projectPage: resolveInitialProjectPage(),
    filmYear: "all",
    posterItems: [],
    posterIndex: 0
  };

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* Minimalist, domain-accurate bare line icons for 01 Scope of Work */
  var SCOPE_ICONS = {
    typography:
      '<svg viewBox="0 0 24 24" aria-hidden="true">' +
        '<path d="M12 19l7-7 2 2-7 7-3 .5.5-3z"/>' +
        '<path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/>' +
        '<path d="M2 2l7.586 7.586"/>' +
        '<circle cx="11" cy="11" r="2"/>' +
      "</svg>",
    popup:
      '<svg viewBox="0 0 24 24" aria-hidden="true">' +
        '<path d="M3 9l1.5-5h15L21 9"/>' +
        '<path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0"/>' +
        '<path d="M4.5 11.5V20h15v-8.5"/>' +
        '<path d="M9.5 20v-5.5h5V20"/>' +
      "</svg>",
    packaging:
      '<svg viewBox="0 0 24 24" aria-hidden="true">' +
        '<path d="M12 2.8L20.5 7.5v9L12 21.2 3.5 16.5v-9L12 2.8z"/>' +
        '<path d="M12 12.2l8.5-4.7"/>' +
        '<path d="M12 12.2v9"/>' +
        '<path d="M12 12.2L3.5 7.5"/>' +
        '<path d="M7.8 5.1l8.5 4.7"/>' +
      "</svg>",
    print:
      '<svg viewBox="0 0 24 24" aria-hidden="true">' +
        '<path d="M14 2.5H6a1.5 1.5 0 0 0-1.5 1.5v16A1.5 1.5 0 0 0 6 21.5h12a1.5 1.5 0 0 0 1.5-1.5V8L14 2.5z"/>' +
        '<path d="M14 2.5V8h5.5"/>' +
        '<path d="M9 14.5l2 2 4.2-4.2"/>' +
      "</svg>"
  };

  /* Guaranteed-centered vertical Mincho chōonpu SVG inside flex-column .v-label */
  var VERTICAL_CHOON_SVG =
    '<svg class="v-choon-svg" viewBox="0 0 12 16" aria-hidden="true">' +
      '<path d="M5.45 1.6C5.45 1.1 6.55 1.1 6.55 1.6C6.45 5.4 6.45 10.6 6.55 14.4C6.55 14.9 5.45 14.9 5.45 14.4C5.55 10.6 5.55 5.4 5.45 1.6Z" fill="currentColor"/>' +
    "</svg>";

  function resolveInitialLang() {
    var params = new URLSearchParams(window.location.search);
    var q = params.get("lang");
    if (q && LANGS.indexOf(q) !== -1) return q;
    try {
      var saved = window.localStorage.getItem("jy_lang");
      if (saved && LANGS.indexOf(saved) !== -1) return saved;
    } catch (_) {}
    return "zh";
  }

  function resolveInitialProjectCat() {
    var validCats = CATEGORIES.map(function (c) { return c.id; });
    var params = new URLSearchParams(window.location.search);
    var q = params.get("cat");
    if (q && validCats.indexOf(q) !== -1) return q;
    try {
      var saved = window.sessionStorage.getItem("jy_works_cat");
      if (saved && validCats.indexOf(saved) !== -1) return saved;
    } catch (_) {}
    return "all";
  }

  function resolveInitialProjectPage() {
    var params = new URLSearchParams(window.location.search);
    var q = Number(params.get("page"));
    if (q && q >= 1 && Math.floor(q) === q) return q;
    try {
      var saved = Number(window.sessionStorage.getItem("jy_works_page"));
      if (saved && saved >= 1 && Math.floor(saved) === saved) return saved;
    } catch (_) {}
    return 1;
  }

  function saveWorksState() {
    try {
      window.sessionStorage.setItem("jy_works_cat", state.projectCat);
      window.sessionStorage.setItem("jy_works_page", String(state.projectPage));
    } catch (_) {}
  }

  function syncUrlLang(lang) {
    if (!window.history || !window.history.replaceState) return;
    try {
      var url = new URL(window.location.href);
      url.searchParams.set("lang", lang);
      window.history.replaceState(null, "", url.pathname + url.search + url.hash);
    } catch (_) {}
  }

  function loadHoverPreview(imgEl, src) {
    if (!imgEl || !src) return;
    if (imgEl.dataset.loadedSrc === src && imgEl.complete && imgEl.naturalWidth > 0) {
      imgEl.classList.remove("is-loading");
      return;
    }
    imgEl.dataset.targetSrc = src;
    imgEl.classList.add("is-loading");
    var reveal = function () {
      if (imgEl.dataset.targetSrc !== src) return;
      imgEl.dataset.loadedSrc = src;
      imgEl.classList.remove("is-loading");
    };
    imgEl.onload = reveal;
    imgEl.onerror = function () {
      if (imgEl.dataset.targetSrc === src) {
        imgEl.classList.remove("is-loading");
      }
    };
    imgEl.src = src;
    if (imgEl.complete && imgEl.naturalWidth > 0) {
      reveal();
    }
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

  /* Render each Japanese character as a centered block item so EVERY char & ー align on the exact center axis */
  function formatVerticalJp(text) {
    return Array.from(String(text || ""))
      .map(function (ch) {
        if (ch === "ー") return VERTICAL_CHOON_SVG;
        return '<span class="v-char">' + escapeHtml(ch) + "</span>";
      })
      .join("");
  }

  function findToolMeta(codeOrName) {
    var key = String(codeOrName || "").toLowerCase();
    return (SITE.tools || []).find(function (t) {
      return t.id === key || t.code.toLowerCase() === key || t.name.toLowerCase() === key;
    }) || null;
  }

  /* Circular Adobe & Blender SVG badges (used in both Works list and Software section) */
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

  function renderMiniToolIcons(toolKeys) {
    return (toolKeys || [])
      .map(function (key) {
        var meta = findToolMeta(key);
        if (!meta) return "";
        return '<span title="' + escapeHtml(meta.name) + '">' + renderToolSvg(meta, "tool-mini-icon") + "</span>";
      })
      .join("");
  }

  /* Shared smooth viewport-clamped floating preview positioning */
  function positionFloatingCard(el, cardW, cardH, clientX, clientY) {
    if (!el) return;
    var pad = 20;
    var x = clientX + 26;
    if (x + cardW + pad > window.innerWidth) {
      x = clientX - cardW - 26;
    }
    var y = clientY - cardH * 0.5;
    if (y < pad) y = pad;
    if (y + cardH + pad > window.innerHeight) {
      y = window.innerHeight - cardH - pad;
    }
    el.style.transform = "translate3d(" + Math.round(x) + "px," + Math.round(y) + "px,0) scale(1)";
  }

  function formatCopy(str) {
    return String(str == null ? "" : str)
      .replace(/\{count\}/g, String(TRANSLATIONS.length))
      .replace(/\{year\}/g, String(new Date().getFullYear()));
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

  function updateDocumentMeta(t) {
    document.documentElement.lang = state.lang === "zh" ? "zh-Hant" : state.lang;
    document.title = t.pageTitle;
    setMeta('meta[name="description"]', t.metaDesc);
    setMeta('meta[property="og:title"]', t.pageTitle);
    setMeta('meta[property="og:description"]', t.metaDesc);
    setMeta('meta[name="twitter:title"]', t.pageTitle);
    setMeta('meta[name="twitter:description"]', t.metaDesc);
  }

  function updateAriaLabels(t) {
    var a = t.a11y || {};
    setAria("#brand-link", a.brandHome);
    setAria("#nav-main", a.mainNav);
    setAria("#nav-mobile", a.mobileNav);
    setAria("#lang-switch", a.langSwitch);
    setAria("#work-filters", a.workFilters);
    setAria("#work-pagination", a.workPagination);
    setAria("#film-filters", a.filmFilters);
    setAria("#to-top", a.toTop);
    setAria("#poster-lightbox", a.posterLightbox);
    setAria("#plb-close", a.close);
    setAria("#plb-prev", a.prev);
    setAria("#plb-next", a.next);
  }

  function renderNavAndHero(t) {
    updateAriaLabels(t);

    ["scope", "works", "translation", "about", "contact"].forEach(function (key) {
      document.querySelectorAll('[data-nav="' + key + '"]').forEach(function (el) {
        el.textContent = t.nav[key];
      });
    });

    document.querySelectorAll(".lang-switch button").forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-lang") === state.lang ? "true" : "false");
    });

    document.getElementById("hero-kicker").textContent = t.hero.kicker;
    document.getElementById("hero-line-1").textContent = t.hero.titleLine1;
    document.getElementById("hero-line-2").textContent = t.hero.titleLine2;
    document.getElementById("hero-role").textContent = t.hero.role;
    document.getElementById("hero-lede").textContent = t.hero.lede;
    document.getElementById("hero-tags").innerHTML = t.hero.tags
      .map(function (tag) { return "<li>" + tag + "</li>"; })
      .join("");
    document.getElementById("hero-cta-primary").textContent = t.hero.ctaPrimary;
    document.getElementById("hero-cta-secondary").textContent = t.hero.ctaSecondary;
    document.getElementById("hero-cap-left").textContent = t.hero.captionLeft;
    document.getElementById("hero-cap-right").textContent = t.hero.captionRight;

    var vtext = document.getElementById("hero-vtext");
    if (vtext) {
      vtext.innerHTML = '<i class="v-dot"></i><span class="v-label">' + formatVerticalJp(t.hero.vtext) + "</span>";
    }
  }

  /* 01 Scope of Work — Larger left-aligned icon + title & copy (no A/B/C/D) */
  function renderScope(t) {
    document.getElementById("scope-h").textContent = t.scope.title;
    document.getElementById("scope-en").textContent = t.scope.en;
    document.getElementById("scope-jp").textContent = t.scope.jp;
    document.getElementById("scope-intro").textContent = t.scope.intro;
    document.getElementById("scope-grid").innerHTML = t.scope.items
      .map(function (item) {
        var iconSvg = SCOPE_ICONS[item.icon] || "";
        return (
          '<article class="scope-item">' +
            '<span class="scope-icon">' + iconSvg + "</span>" +
            '<div class="scope-body">' +
              "<h3>" + escapeHtml(item.title) + "</h3>" +
              "<p>" + escapeHtml(item.desc) + "</p>" +
            "</div>" +
          "</article>"
        );
      })
      .join("");
  }

  function renderProjectFilters(t) {
    var wrap = document.getElementById("work-filters");
    wrap.innerHTML = CATEGORIES.map(function (cat) {
      var count = cat.id === "all"
        ? PROJECTS.length
        : PROJECTS.filter(function (p) { return p.category === cat.id; }).length;
      var active = state.projectCat === cat.id;
      return (
        '<button type="button" data-cat="' + escapeHtml(cat.id) + '" aria-pressed="' + (active ? "true" : "false") + '">' +
          escapeHtml(loc(cat.label)) +
          ' <span class="count">' + count + "</span>" +
        "</button>"
      );
    }).join("");

    wrap.querySelectorAll("button").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var nextCat = btn.getAttribute("data-cat");
        if (nextCat === state.projectCat) return;
        state.projectCat = nextCat;
        state.projectPage = 1;
        saveWorksState();
        wrap.querySelectorAll("button").forEach(function (b) {
          b.setAttribute("aria-pressed", b === btn ? "true" : "false");
        });
        switchGridWithFade("projects-grid", function () {
          renderProjects(SITE.copy[state.lang]);
        });
      });
    });
  }

  /* 02 Selected Works — Editorial Index List with Circular Software Icons & Hover Floating Preview */
  function renderProjects(t) {
    document.getElementById("works-h").textContent = t.works.title;
    document.getElementById("works-en").textContent = t.works.en;
    document.getElementById("works-jp").textContent = t.works.jp;
    document.getElementById("works-intro").textContent = t.works.intro;
    document.getElementById("works-note").innerHTML = t.works.note;

    var filtered = state.projectCat === "all"
      ? PROJECTS
      : PROJECTS.filter(function (p) { return p.category === state.projectCat; });

    var totalPages = Math.max(1, Math.ceil(filtered.length / PROJECTS_PER_PAGE));
    if (state.projectPage > totalPages) state.projectPage = totalPages;
    if (state.projectPage < 1) state.projectPage = 1;
    saveWorksState();

    var start = (state.projectPage - 1) * PROJECTS_PER_PAGE;
    var pageItems = filtered.slice(start, start + PROJECTS_PER_PAGE);

    var listEl = document.getElementById("projects-grid");
    listEl.innerHTML = pageItems
      .map(function (p) {
        var title = escapeHtml(loc(p.title));
        var sub = escapeHtml(loc(p.subtitle));
        var catLabel = escapeHtml(getCategoryLabel(p.category));
        var href = "project.html?id=" + encodeURIComponent(p.id) + "&lang=" + encodeURIComponent(state.lang);
        var toolsHtml = renderMiniToolIcons(p.tools);
        return (
          '<a class="work-row" href="' + href + '" data-preview="' + escapeHtml(p.cover) + '">' +
            '<span class="work-year">' + escapeHtml(p.year) + "</span>" +
            '<div class="work-main-wrap">' +
              '<span class="work-mobile-thumb">' +
                '<img src="' + escapeHtml(p.cover) + '" alt="" loading="lazy" decoding="async">' +
              "</span>" +
              '<div class="work-main">' +
                '<span class="work-cat-inline">' + catLabel + "</span>" +
                "<h3>" + title + "</h3>" +
                '<p class="work-sub">' + sub + "</p>" +
              "</div>" +
            "</div>" +
            '<div class="work-right">' +
              '<div class="project-tools">' + toolsHtml + "</div>" +
              '<span class="work-cta">' + escapeHtml(t.works.viewCase) + " →</span>" +
            "</div>" +
          "</a>"
        );
      })
      .join("");

    /* Bind hover floating preview card for Selected Works */
    var workHoverCard = document.getElementById("work-hover-card");
    var workHoverImg = document.getElementById("work-hover-img");

    listEl.querySelectorAll(".work-row").forEach(function (row) {
      var previewSrc = row.getAttribute("data-preview");
      row.addEventListener("mouseenter", function (e) {
        if (!workHoverCard || !workHoverImg || !previewSrc) return;
        loadHoverPreview(workHoverImg, previewSrc);
        positionFloatingCard(workHoverCard, 272, 170, e.clientX, e.clientY);
        workHoverCard.classList.add("is-visible");
      });
      row.addEventListener("mousemove", function (e) {
        if (!workHoverCard || !workHoverCard.classList.contains("is-visible")) return;
        positionFloatingCard(workHoverCard, 272, 170, e.clientX, e.clientY);
      });
      row.addEventListener("mouseleave", function () {
        if (!workHoverCard) return;
        workHoverCard.classList.remove("is-visible");
      });
    });

    renderProjectPagination(t, totalPages);
  }

  function renderProjectPagination(t, totalPages) {
    var bar = document.getElementById("work-pagination");
    if (!bar) return;
    if (totalPages <= 1) {
      bar.hidden = true;
      bar.innerHTML = "";
      return;
    }
    bar.hidden = false;

    var html =
      '<button type="button" class="page-btn" data-page="' + (state.projectPage - 1) + '"' +
      (state.projectPage <= 1 ? " disabled" : "") + ">" + escapeHtml(t.works.prevPage) + "</button>";

    for (var i = 1; i <= totalPages; i++) {
      var label = String(i).padStart(2, "0");
      html +=
        '<button type="button" class="page-btn" data-page="' + i + '"' +
        (i === state.projectPage ? ' aria-current="page"' : "") + ">" + label + "</button>";
    }

    html +=
      '<button type="button" class="page-btn" data-page="' + (state.projectPage + 1) + '"' +
      (state.projectPage >= totalPages ? " disabled" : "") + ">" + escapeHtml(t.works.nextPage) + "</button>";

    html +=
      '<span class="page-status">' +
        String(state.projectPage).padStart(2, "0") + " / " + String(totalPages).padStart(2, "0") +
      "</span>";

    bar.innerHTML = html;

    bar.querySelectorAll("button[data-page]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var targetPage = Number(btn.getAttribute("data-page"));
        if (!targetPage || targetPage === state.projectPage || targetPage < 1 || targetPage > totalPages) return;
        state.projectPage = targetPage;
        saveWorksState();
        switchGridWithFade("projects-grid", function () {
          renderProjects(SITE.copy[state.lang]);
        });
      });
    });
  }

  function renderTranslationSection(t) {
    document.getElementById("trans-h").textContent = t.translation.title;
    document.getElementById("trans-en").textContent = t.translation.en;
    document.getElementById("trans-jp").textContent = t.translation.jp;
    document.getElementById("trans-intro").textContent = formatCopy(t.translation.intro);
    document.getElementById("trans-role-line").textContent = t.translation.roleLine;

    document.getElementById("trans-stats").innerHTML = t.translation.stats
      .map(function (s) {
        return (
          '<div class="stat">' +
            '<div class="num">' + escapeHtml(formatCopy(s.num)) + (s.em ? "<em>" + escapeHtml(s.em) + "</em>" : "") + "</div>" +
            '<div class="lbl">' + escapeHtml(s.label) + "</div>" +
          "</div>"
        );
      })
      .join("");

    document.getElementById("trans-highlights").innerHTML = t.translation.highlights
      .map(function (hl) {
        return (
          '<article class="hl-card">' +
            '<span class="yr">' + escapeHtml(hl.year) + "</span>" +
            "<h3>" + escapeHtml(hl.title) + "</h3>" +
            "<p>" + escapeHtml(hl.desc) + "</p>" +
          "</article>"
        );
      })
      .join("");

    renderFilmFilters(t);
    renderFilms(t);
  }

  function renderFilmFilters(t) {
    var years = Array.from(new Set(TRANSLATIONS.map(function (f) { return f.year; }))).sort(function (a, b) {
      return b - a;
    });
    var wrap = document.getElementById("film-filters");
    var items = [{ value: "all", label: t.translation.allYears, count: TRANSLATIONS.length }].concat(
      years.map(function (y) {
        return {
          value: String(y),
          label: String(y),
          count: TRANSLATIONS.filter(function (f) { return f.year === y; }).length
        };
      })
    );

    wrap.innerHTML = items
      .map(function (item) {
        var active = state.filmYear === item.value;
        return (
          '<button type="button" data-year="' + escapeHtml(item.value) + '" aria-pressed="' + (active ? "true" : "false") + '">' +
            escapeHtml(item.label) +
            ' <span class="count">' + item.count + "</span>" +
          "</button>"
        );
      })
      .join("");

    wrap.querySelectorAll("button").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var nextYear = btn.getAttribute("data-year");
        if (nextYear === state.filmYear) return;
        state.filmYear = nextYear;
        wrap.querySelectorAll("button").forEach(function (b) {
          b.setAttribute("aria-pressed", b === btn ? "true" : "false");
        });
        switchGridWithFade("film-list", function () {
          renderFilms(SITE.copy[state.lang]);
        });
      });
    });
  }

  function renderFilms(t) {
    var years = Array.from(new Set(TRANSLATIONS.map(function (f) { return f.year; }))).sort(function (a, b) {
      return b - a;
    });
    var kindLabels = {
      anime: t.translation.animeTag,
      toku: t.translation.tokuTag,
      doc: t.translation.docTag
    };
    var posterCue = t.translation.posterCue || "KEY ART";

    state.posterItems = [];
    var html = "";
    years.forEach(function (year) {
      if (state.filmYear !== "all" && String(year) !== state.filmYear) return;
      var group = TRANSLATIONS.filter(function (f) { return f.year === year; });
      html += '<div class="year-group"><h3>' + year + '</h3><ul class="film-rows">';
      group.forEach(function (f) {
        var mainTitle = loc(f.title);
        var secondaryTitle = state.lang === "ja" ? f.title.en : f.title.ja;
        var displayTitle = state.lang === "zh" ? "《" + mainTitle + "》" : mainTitle;
        var kindText = kindLabels[f.kind] || "";
        var posterSrc = "assets/keyart/" + f.slug + ".jpg";
        var posterIdx = state.posterItems.length;
        state.posterItems.push({
          src: posterSrc,
          caption: displayTitle + " (" + f.year + ")"
        });
        html +=
          '<li class="film-row" role="button" tabindex="0" data-poster-idx="' + posterIdx + '" data-poster="' + escapeHtml(posterSrc) + '">' +
            '<div class="film-title-wrap">' +
              '<span class="film-title">' + escapeHtml(displayTitle) + "</span>" +
              (secondaryTitle ? '<span class="film-sub-title">' + escapeHtml(secondaryTitle) + "</span>" : "") +
            "</div>" +
            '<div class="film-meta">' +
              '<span class="film-poster-cue">' + escapeHtml(posterCue) + " ↗</span>" +
              (kindText ? '<span class="film-badge">' + escapeHtml(kindText) + "</span>" : "") +
            "</div>" +
          "</li>";
      });
      html += "</ul></div>";
    });

    var listEl = document.getElementById("film-list");
    listEl.innerHTML = html;

    var hoverCard = document.getElementById("poster-hover-card");
    var hoverImg = document.getElementById("poster-hover-img");

    listEl.querySelectorAll(".film-row").forEach(function (row) {
      var idx = Number(row.getAttribute("data-poster-idx")) || 0;
      var src = row.getAttribute("data-poster");

      row.addEventListener("mouseenter", function (e) {
        if (!hoverCard || !hoverImg || !src) return;
        loadHoverPreview(hoverImg, src);
        positionFloatingCard(hoverCard, 176, 264, e.clientX, e.clientY);
        hoverCard.classList.add("is-visible");
      });

      row.addEventListener("mousemove", function (e) {
        if (!hoverCard || !hoverCard.classList.contains("is-visible")) return;
        positionFloatingCard(hoverCard, 176, 264, e.clientX, e.clientY);
      });

      row.addEventListener("mouseleave", function () {
        if (!hoverCard) return;
        hoverCard.classList.remove("is-visible");
      });

      row.addEventListener("click", function () {
        if (hoverCard) hoverCard.classList.remove("is-visible");
        openPosterLightbox(idx);
      });

      row.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openPosterLightbox(idx);
        }
      });
    });
  }

  /* Poster Lightbox (click/tap any film row) with keyboard focus trap & restore */
  var lastPosterFocusedEl = null;

  function getPosterLightboxFocusables(lb) {
    return Array.prototype.slice.call(
      lb.querySelectorAll('button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])')
    ).filter(function (el) {
      return el.offsetParent !== null;
    });
  }

  function openPosterLightbox(idx) {
    if (!state.posterItems.length) return;
    lastPosterFocusedEl = document.activeElement;
    state.posterIndex = (idx + state.posterItems.length) % state.posterItems.length;
    updatePosterLightbox();
    var lb = document.getElementById("poster-lightbox");
    if (!lb) return;
    lb.classList.add("is-open");
    lb.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    var closeBtn = document.getElementById("plb-close");
    if (closeBtn) closeBtn.focus();
  }

  function closePosterLightbox() {
    var lb = document.getElementById("poster-lightbox");
    if (!lb) return;
    lb.classList.remove("is-open");
    lb.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastPosterFocusedEl && typeof lastPosterFocusedEl.focus === "function") {
      lastPosterFocusedEl.focus();
    }
    lastPosterFocusedEl = null;
  }

  function updatePosterLightbox() {
    var item = state.posterItems[state.posterIndex];
    if (!item) return;
    document.getElementById("plb-img").src = item.src;
    document.getElementById("plb-img").alt = item.caption;
    document.getElementById("plb-caption").textContent = item.caption;
    document.getElementById("plb-counter").textContent =
      (state.posterIndex + 1) + " / " + state.posterItems.length;
  }

  function stepPosterLightbox(delta) {
    if (state.posterItems.length <= 1) return;
    state.posterIndex = (state.posterIndex + delta + state.posterItems.length) % state.posterItems.length;
    updatePosterLightbox();
  }

  function initPosterLightboxEvents() {
    var lb = document.getElementById("poster-lightbox");
    if (!lb) return;
    document.getElementById("plb-close").addEventListener("click", closePosterLightbox);
    document.getElementById("plb-prev").addEventListener("click", function () { stepPosterLightbox(-1); });
    document.getElementById("plb-next").addEventListener("click", function () { stepPosterLightbox(1); });
    lb.addEventListener("click", function (e) {
      if (e.target === lb) closePosterLightbox();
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
          stepPosterLightbox(dx < 0 ? 1 : -1);
        }
      },
      { passive: true }
    );
    document.addEventListener("keydown", function (e) {
      if (!lb.classList.contains("is-open")) return;
      if (e.key === "Escape") {
        closePosterLightbox();
      } else if (e.key === "ArrowLeft") {
        stepPosterLightbox(-1);
      } else if (e.key === "ArrowRight") {
        stepPosterLightbox(1);
      } else if (e.key === "Tab") {
        var focusables = getPosterLightboxFocusables(lb);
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

  function renderAboutAndContact(t) {
    document.getElementById("about-h").textContent = t.about.title;
    document.getElementById("about-en").textContent = t.about.en;
    document.getElementById("about-jp").textContent = t.about.jp;
    document.getElementById("about-bio").innerHTML = t.about.paragraphs
      .map(function (p) { return "<p>" + formatCopy(p) + "</p>"; })
      .join("");
    document.getElementById("about-facts").innerHTML = t.about.facts
      .map(function (f) {
        return "<li><span>" + escapeHtml(f.k) + "</span><span>" + escapeHtml(formatCopy(f.v)) + "</span></li>";
      })
      .join("");

    function renderTimelineItems(items) {
      return (items || [])
        .map(function (item) {
          return (
            "<li>" +
              '<div class="tl-period">' + escapeHtml(item.period) + "</div>" +
              "<div>" +
                '<h4 class="tl-role">' + escapeHtml(item.role) + "</h4>" +
                '<div class="tl-org">' + escapeHtml(item.org) + "</div>" +
                '<p class="tl-summary">' + escapeHtml(item.summary) + "</p>" +
              "</div>" +
            "</li>"
          );
        })
        .join("");
    }

    document.getElementById("career-h").textContent = t.about.careerHeading;
    document.getElementById("career-en").textContent = t.about.careerEn;
    document.getElementById("career-list").innerHTML = renderTimelineItems(t.about.career);

    var flHeading = document.getElementById("freelance-h");
    var flEn = document.getElementById("freelance-en");
    var flList = document.getElementById("freelance-list");
    if (flHeading) flHeading.textContent = t.about.freelanceHeading;
    if (flEn) flEn.textContent = t.about.freelanceEn;
    if (flList) flList.innerHTML = renderTimelineItems(t.about.freelance);

    document.getElementById("tools-h").textContent = t.about.toolsHeading;
    document.getElementById("tools-en").textContent = t.about.toolsEn;
    document.getElementById("tools-grid").innerHTML = (SITE.tools || [])
      .map(function (tool) {
        return (
          '<div class="tool-item" title="' + escapeHtml(tool.name) + '">' +
            renderToolSvg(tool, "tool-svg") +
            '<span class="tool-name">' + escapeHtml(tool.name) + "</span>" +
          "</div>"
        );
      })
      .join("");

    // Contact
    document.getElementById("contact-en").textContent = t.contact.en;
    document.getElementById("contact-jp").textContent = t.contact.jp;
    document.getElementById("contact-h").textContent = t.contact.title;
    document.getElementById("contact-intro").textContent = t.contact.intro;
    var mailLink = document.getElementById("contact-mail");
    mailLink.textContent = SITE.email;
    mailLink.href = "mailto:" + SITE.email;
    document.getElementById("copy-mail").textContent = t.contact.copyBtn;

    // Footer
    document.getElementById("foot-left").textContent = formatCopy(t.footer.left);
    document.getElementById("foot-right").textContent = t.footer.right;
    var footDisclaimer = document.getElementById("foot-disclaimer");
    if (footDisclaimer && t.footer.disclaimer) {
      footDisclaimer.textContent = t.footer.disclaimer;
    }
  }

  function switchGridWithFade(elId, renderFn) {
    var el = document.getElementById(elId);
    if (!el || reduceMotion.matches) {
      renderFn();
      return;
    }
    el.classList.add("is-switching");
    window.setTimeout(function () {
      renderFn();
      el.classList.remove("is-switching");
    }, 170);
  }

  function renderAll() {
    var t = SITE.copy[state.lang] || SITE.copy.zh;
    updateDocumentMeta(t);
    renderNavAndHero(t);
    renderScope(t);
    renderProjectFilters(t);
    renderProjects(t);
    renderTranslationSection(t);
    renderAboutAndContact(t);
  }

  function initLanguageSwitcher() {
    document.querySelectorAll(".lang-switch button").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var next = btn.getAttribute("data-lang");
        if (!next || next === state.lang) return;
        state.lang = next;
        try {
          window.localStorage.setItem("jy_lang", next);
        } catch (_) {}
        syncUrlLang(next);
        renderAll();
      });
    });
  }

  function initReveal() {
    var targets = document.querySelectorAll(".sec-head, .sec-intro, .section-note, .stats-strip, .about-grid, .sub-head, .mail-row");
    targets.forEach(function (el) { el.classList.add("reveal"); });
    if (reduceMotion.matches || !("IntersectionObserver" in window)) {
      targets.forEach(function (el) { el.classList.add("is-in"); });
      return;
    }
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px 4% 0px" }
    );
    targets.forEach(function (el) { io.observe(el); });
  }

  function initScrollChrome() {
    var headerEl = document.querySelector("header.site-header");
    var progressEl = document.getElementById("scroll-progress");
    var toTopEl = document.getElementById("to-top");
    var vtextEl = document.getElementById("hero-vtext");
    var hoverCard = document.getElementById("poster-hover-card");
    var workHoverCard = document.getElementById("work-hover-card");
    var sectionIds = ["scope", "works", "translation", "about", "contact"];
    var ticking = false;

    function updateActiveNav(scrollY) {
      var activeId = "";
      var offset = 140;
      for (var i = 0; i < sectionIds.length; i++) {
        var el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop - offset <= scrollY) {
          activeId = sectionIds[i];
        }
      }
      document.querySelectorAll("[data-nav]").forEach(function (link) {
        link.classList.toggle("is-active", link.getAttribute("data-nav") === activeId);
      });
    }

    function update() {
      ticking = false;
      var y = window.scrollY || window.pageYOffset || 0;
      var maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (progressEl && maxScroll > 0) {
        progressEl.style.width = Math.min(100, Math.max(0, (y / maxScroll) * 100)).toFixed(2) + "%";
      }
      if (headerEl) headerEl.classList.toggle("scrolled", y > 8);
      if (toTopEl) toTopEl.classList.toggle("is-show", y > window.innerHeight * 0.7);
      if (hoverCard && hoverCard.classList.contains("is-visible")) {
        hoverCard.classList.remove("is-visible");
      }
      if (workHoverCard && workHoverCard.classList.contains("is-visible")) {
        workHoverCard.classList.remove("is-visible");
      }
      updateActiveNav(y);
      if (vtextEl) {
        if (reduceMotion.matches || window.innerWidth <= 880) {
          vtextEl.style.transform = "";
        } else {
          vtextEl.style.transform = "translate3d(0," + Math.min(y * 0.045, 26).toFixed(1) + "px,0)";
        }
      }
    }

    function request() {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    }

    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request, { passive: true });
    update();

    if (toTopEl) {
      toTopEl.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: reduceMotion.matches ? "auto" : "smooth" });
      });
    }
  }

  function copyViaFallback(text) {
    try {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      ta.style.pointerEvents = "none";
      document.body.appendChild(ta);
      ta.select();
      var ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return Boolean(ok);
    } catch (_) {
      return false;
    }
  }

  function initCopyEmail() {
    var btn = document.getElementById("copy-mail");
    if (!btn) return;
    btn.addEventListener("click", function () {
      var t = SITE.copy[state.lang] || SITE.copy.zh;
      function showCopied() {
        btn.textContent = t.contact.copiedBtn;
        window.setTimeout(function () {
          var currentT = SITE.copy[state.lang] || SITE.copy.zh;
          btn.textContent = currentT.contact.copyBtn;
        }, 2000);
      }
      function tryFallback() {
        if (copyViaFallback(SITE.email)) {
          showCopied();
        }
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(SITE.email).then(showCopied, tryFallback);
      } else {
        tryFallback();
      }
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    renderAll();
    initLanguageSwitcher();
    initPosterLightboxEvents();
    initReveal();
    initScrollChrome();
    initCopyEmail();
  });
})();
