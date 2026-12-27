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
    projectCat: "all",
    projectPage: 1,
    filmYear: "all",
    posterItems: [],
    posterIndex: 0
  };

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* Minimalist geometric line icons for 01 Scope of Work */
  var SCOPE_ICONS = {
    typography:
      '<svg viewBox="0 0 24 24" aria-hidden="true">' +
        '<path d="M4 7V5h16v2"/>' +
        '<path d="M12 5v14"/>' +
        '<path d="M8.5 19h7"/>' +
        '<rect x="2.5" y="3.5" width="3" height="3" rx="0.5"/>' +
        '<rect x="18.5" y="3.5" width="3" height="3" rx="0.5"/>' +
      "</svg>",
    popup:
      '<svg viewBox="0 0 24 24" aria-hidden="true">' +
        '<rect x="3" y="4" width="18" height="16" rx="1.5"/>' +
        '<path d="M3 10h9v10"/>' +
        '<path d="M12 4v3"/>' +
        '<path d="M16 14h2.5"/>' +
        '<path d="M6.5 15h2"/>' +
      "</svg>",
    packaging:
      '<svg viewBox="0 0 24 24" aria-hidden="true">' +
        '<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z"/>' +
        '<path d="M12 12l8-4.5"/>' +
        '<path d="M12 12v9"/>' +
        '<path d="M12 12L4 7.5"/>' +
      "</svg>",
    print:
      '<svg viewBox="0 0 24 24" aria-hidden="true">' +
        '<path d="M4 8V4h4M20 8V4h-4M4 16v4h4M20 16v4h-4"/>' +
        '<path d="M9 12.5l2.2 2.2L15.5 10"/>' +
      "</svg>"
  };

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

  /* Format vertical Japanese string so long-vowel ー ALWAYS renders vertically (immune to webfont vert stripping) */
  var VERTICAL_CHOON_SVG =
    '<svg class="v-choon-svg" viewBox="0 0 12 18" aria-hidden="true">' +
      '<path d="M5.4 2.2C5.4 1.6 6.6 1.6 6.6 2.2C6.45 6.4 6.45 11.6 6.6 15.8C6.6 16.4 5.4 16.4 5.4 15.8C5.55 11.6 5.55 6.4 5.4 2.2Z" fill="currentColor"/>' +
    "</svg>";

  function formatVerticalJp(text) {
    return escapeHtml(text).replace(/ー/g, VERTICAL_CHOON_SVG);
  }

  /* Circular Adobe & Blender SVG badges inspired by Johnson's CV */
  function renderToolSvg(tool) {
    if (tool.id === "blender") {
      return (
        '<svg class="tool-svg" viewBox="0 0 48 48" aria-hidden="true">' +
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
      '<svg class="tool-svg" viewBox="0 0 48 48" aria-hidden="true">' +
        '<circle cx="24" cy="24" r="22" fill="' + escapeHtml(tool.bg) + '" stroke="' + escapeHtml(tool.ring) + '" stroke-width="2.2"/>' +
        '<text x="24" y="29.5" text-anchor="middle" fill="' + escapeHtml(tool.fg) + '" ' +
          'font-family="Archivo, -apple-system, sans-serif" font-size="17" font-weight="600" letter-spacing="-0.02em">' +
          escapeHtml(tool.code) +
        "</text>" +
      "</svg>"
    );
  }

  function updateDocumentMeta(t) {
    document.documentElement.lang = state.lang === "zh" ? "zh-Hant" : state.lang;
    document.title = t.pageTitle;
    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", t.metaDesc);
  }

  function renderNavAndHero(t) {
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
      vtext.innerHTML = '<i class="v-dot"></i>' + formatVerticalJp(t.hero.vtext);
    }
  }

  function renderScope(t) {
    document.getElementById("scope-h").textContent = t.scope.title;
    document.getElementById("scope-en").textContent = t.scope.en;
    document.getElementById("scope-jp").textContent = t.scope.jp;
    document.getElementById("scope-intro").textContent = t.scope.intro;
    document.getElementById("scope-grid").innerHTML = t.scope.items
      .map(function (item) {
        var iconSvg = SCOPE_ICONS[item.icon] || "";
        var toneClass = item.tone === "amber" ? " is-amber" : "";
        return (
          '<article class="scope-item' + toneClass + '">' +
            '<div class="scope-top">' +
              '<span class="scope-icon">' + iconSvg + "</span>" +
              '<span class="no">' + escapeHtml(item.no) + "</span>" +
            "</div>" +
            "<h3>" + escapeHtml(item.title) + "</h3>" +
            "<p>" + escapeHtml(item.desc) + "</p>" +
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
          '<span class="count">' + count + "</span>" +
        "</button>"
      );
    }).join("");

    wrap.querySelectorAll("button").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var nextCat = btn.getAttribute("data-cat");
        if (nextCat === state.projectCat) return;
        state.projectCat = nextCat;
        state.projectPage = 1;
        wrap.querySelectorAll("button").forEach(function (b) {
          b.setAttribute("aria-pressed", b === btn ? "true" : "false");
        });
        switchGridWithFade("projects-grid", function () {
          renderProjects(SITE.copy[state.lang]);
        });
      });
    });
  }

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

    var start = (state.projectPage - 1) * PROJECTS_PER_PAGE;
    var pageItems = filtered.slice(start, start + PROJECTS_PER_PAGE);

    var grid = document.getElementById("projects-grid");
    grid.innerHTML = pageItems
      .map(function (p) {
        var title = escapeHtml(loc(p.title));
        var sub = escapeHtml(loc(p.subtitle));
        var catLabel = escapeHtml(getCategoryLabel(p.category));
        var href = "project.html?id=" + encodeURIComponent(p.id) + "&lang=" + encodeURIComponent(state.lang);
        var toolsHtml = (p.tools || [])
          .map(function (tool) { return '<span class="tool-chip">' + escapeHtml(tool) + "</span>"; })
          .join("");
        return (
          '<a class="project-card" href="' + href + '">' +
            '<span class="project-plate">' +
              '<img src="' + escapeHtml(p.cover) + '" alt="' + title + '" loading="lazy" decoding="async">' +
            "</span>" +
            '<div class="project-body">' +
              '<div class="project-meta">' +
                '<span class="project-cat">' + catLabel + "</span>" +
                '<span class="project-year">' + escapeHtml(p.year) + " · " + (p.gallery ? p.gallery.length : 1) + escapeHtml(t.works.imagesUnit) + "</span>" +
              "</div>" +
              "<h3>" + title + "</h3>" +
              '<p class="project-sub">' + sub + "</p>" +
              '<div class="project-foot">' +
                '<div class="project-tools">' + toolsHtml + "</div>" +
                '<span class="project-cta">' + escapeHtml(t.works.viewCase) + " →</span>" +
              "</div>" +
            "</div>" +
          "</a>"
        );
      })
      .join("");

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
        switchGridWithFade("projects-grid", function () {
          renderProjects(SITE.copy[state.lang]);
          var sec = document.getElementById("works");
          if (sec) sec.scrollIntoView({ behavior: reduceMotion.matches ? "auto" : "smooth", block: "start" });
        });
      });
    });
  }

  function renderTranslationSection(t) {
    document.getElementById("trans-h").textContent = t.translation.title;
    document.getElementById("trans-en").textContent = t.translation.en;
    document.getElementById("trans-jp").textContent = t.translation.jp;
    document.getElementById("trans-intro").textContent = t.translation.intro;
    document.getElementById("trans-role-line").textContent = t.translation.roleLine;

    document.getElementById("trans-stats").innerHTML = t.translation.stats
      .map(function (s) {
        return (
          '<div class="stat">' +
            '<div class="num">' + escapeHtml(s.num) + (s.em ? "<em>" + escapeHtml(s.em) + "</em>" : "") + "</div>" +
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
            '<span class="count">' + item.count + "</span>" +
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
        var badgeClass = f.kind === "toku" ? "film-badge is-toku" : "film-badge";
        var posterSrc = "assets/keyart/" + f.slug + ".jpg";
        var posterIdx = state.posterItems.length;
        state.posterItems.push({
          src: posterSrc,
          caption: displayTitle + " (" + f.year + ")"
        });
        var caseLink = f.projectId
          ? '<a class="film-case-link" href="project.html?id=' + encodeURIComponent(f.projectId) + "&lang=" + encodeURIComponent(state.lang) + '">' +
              escapeHtml(t.works.viewCase) + " →</a>"
          : "";
        html +=
          '<li class="film-row">' +
            '<button type="button" class="film-thumb-btn" data-poster-idx="' + posterIdx + '" aria-label="' + escapeHtml(displayTitle) + '">' +
              '<img src="' + escapeHtml(posterSrc) + '" alt="' + escapeHtml(displayTitle) + '" loading="lazy" decoding="async" ' +
                'onerror="this.parentNode.innerHTML=\'<span class=film-thumb-fallback>KEY</span>\'">' +
            "</button>" +
            '<div class="film-content">' +
              '<span class="film-title">' + escapeHtml(displayTitle) + "</span>" +
              (secondaryTitle ? '<span class="film-sub-title">' + escapeHtml(secondaryTitle) + "</span>" : "") +
              '<div class="film-meta">' +
                (kindText ? '<span class="' + badgeClass + '">' + escapeHtml(kindText) + "</span>" : "") +
                caseLink +
              "</div>" +
            "</div>" +
          "</li>";
      });
      html += "</ul></div>";
    });

    var listEl = document.getElementById("film-list");
    listEl.innerHTML = html;

    listEl.querySelectorAll(".film-thumb-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        openPosterLightbox(Number(btn.getAttribute("data-poster-idx")) || 0);
      });
    });
  }

  /* Poster Lightbox for Translation Thumbnails */
  function openPosterLightbox(idx) {
    if (!state.posterItems.length) return;
    state.posterIndex = (idx + state.posterItems.length) % state.posterItems.length;
    updatePosterLightbox();
    var lb = document.getElementById("poster-lightbox");
    if (!lb) return;
    lb.classList.add("is-open");
    lb.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closePosterLightbox() {
    var lb = document.getElementById("poster-lightbox");
    if (!lb) return;
    lb.classList.remove("is-open");
    lb.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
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
    document.addEventListener("keydown", function (e) {
      if (!lb.classList.contains("is-open")) return;
      if (e.key === "Escape") closePosterLightbox();
      else if (e.key === "ArrowLeft") stepPosterLightbox(-1);
      else if (e.key === "ArrowRight") stepPosterLightbox(1);
    });
  }

  function renderAboutAndContact(t) {
    document.getElementById("about-h").textContent = t.about.title;
    document.getElementById("about-en").textContent = t.about.en;
    document.getElementById("about-jp").textContent = t.about.jp;
    document.getElementById("about-bio").innerHTML = t.about.paragraphs
      .map(function (p) { return "<p>" + p + "</p>"; })
      .join("");
    document.getElementById("about-facts").innerHTML = t.about.facts
      .map(function (f) {
        return "<li><span>" + escapeHtml(f.k) + "</span><span>" + escapeHtml(f.v) + "</span></li>";
      })
      .join("");

    document.getElementById("career-h").textContent = t.about.careerHeading;
    document.getElementById("career-en").textContent = t.about.careerEn;
    document.getElementById("career-list").innerHTML = t.about.career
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

    document.getElementById("tools-h").textContent = t.about.toolsHeading;
    document.getElementById("tools-en").textContent = t.about.toolsEn;
    document.getElementById("tools-grid").innerHTML = (SITE.tools || [])
      .map(function (tool) {
        return (
          '<div class="tool-card" title="' + escapeHtml(tool.name) + '">' +
            renderToolSvg(tool) +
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
    document.getElementById("foot-left").textContent = t.footer.left;
    document.getElementById("foot-right").textContent = t.footer.right;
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
    var ticking = false;

    function update() {
      ticking = false;
      var y = window.scrollY || window.pageYOffset || 0;
      var maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (progressEl && maxScroll > 0) {
        progressEl.style.width = Math.min(100, Math.max(0, (y / maxScroll) * 100)).toFixed(2) + "%";
      }
      if (headerEl) headerEl.classList.toggle("scrolled", y > 8);
      if (toTopEl) toTopEl.classList.toggle("is-show", y > window.innerHeight * 0.7);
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

  function initCopyEmail() {
    var btn = document.getElementById("copy-mail");
    if (!btn) return;
    btn.addEventListener("click", function () {
      var t = SITE.copy[state.lang] || SITE.copy.zh;
      function done() {
        btn.textContent = t.contact.copiedBtn;
        window.setTimeout(function () {
          var currentT = SITE.copy[state.lang] || SITE.copy.zh;
          btn.textContent = currentT.contact.copyBtn;
        }, 2000);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(SITE.email).then(done, done);
      } else {
        done();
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
