(function () {
  "use strict";

  var SITE = window.SITE_DATA;
  var PROJECTS = window.PROJECTS_DATA || [];
  var CATEGORIES = window.PROJECT_CATEGORIES || [];
  var TRANSLATIONS = window.TRANSLATIONS_DATA || [];
  var LANGS = ["zh", "en", "ja"];

  var state = {
    lang: resolveInitialLang(),
    projectCat: "all",
    filmYear: "all"
  };

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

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

  function updateDocumentMeta(t) {
    document.documentElement.lang = state.lang === "zh" ? "zh-Hant" : state.lang;
    document.title = t.pageTitle;
    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", t.metaDesc);
  }

  function renderNavAndHero(t) {
    // Nav links (desktop + mobile)
    ["scope", "works", "translation", "about", "contact"].forEach(function (key) {
      document.querySelectorAll('[data-nav="' + key + '"]').forEach(function (el) {
        el.textContent = t.nav[key];
      });
    });

    // Language buttons
    document.querySelectorAll(".lang-switch button").forEach(function (btn) {
      var isCurrent = btn.getAttribute("data-lang") === state.lang;
      btn.setAttribute("aria-pressed", isCurrent ? "true" : "false");
    });

    // Hero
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
    if (vtext) vtext.innerHTML = "<i></i>" + escapeHtml(t.hero.vtext);
  }

  function renderScope(t) {
    document.getElementById("scope-h").textContent = t.scope.title;
    document.getElementById("scope-en").textContent = t.scope.en;
    document.getElementById("scope-jp").textContent = t.scope.jp;
    document.getElementById("scope-intro").textContent = t.scope.intro;
    document.getElementById("scope-grid").innerHTML = t.scope.items
      .map(function (item) {
        return (
          '<article class="scope-item">' +
            '<span class="no">' + escapeHtml(item.no) + "</span>" +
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

    var list = state.projectCat === "all"
      ? PROJECTS
      : PROJECTS.filter(function (p) { return p.category === state.projectCat; });

    var grid = document.getElementById("projects-grid");
    grid.innerHTML = list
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
          "</a>"
        );
      })
      .join("");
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

    var html = "";
    years.forEach(function (year) {
      if (state.filmYear !== "all" && String(year) !== state.filmYear) return;
      var group = TRANSLATIONS.filter(function (f) { return f.year === year; });
      html += '<div class="year-group"><h3>' + year + '</h3><ul class="film-rows">';
      group.forEach(function (f) {
        var mainTitle = loc(f.title);
        var secondaryTitle = state.lang === "ja" ? f.title.en : f.title.ja;
        var kindText = kindLabels[f.kind] || "";
        var caseLink = f.projectId
          ? '<a class="film-case-link" href="project.html?id=' + encodeURIComponent(f.projectId) + "&lang=" + encodeURIComponent(state.lang) + '">' +
              escapeHtml(t.works.viewCase) + " →</a>"
          : "";
        html +=
          '<li class="film-row">' +
            '<div class="film-title-wrap">' +
              '<span class="film-title">' + (state.lang === "zh" ? "《" + escapeHtml(mainTitle) + "》" : escapeHtml(mainTitle)) + "</span>" +
              (secondaryTitle ? '<span class="film-sub-title">' + escapeHtml(secondaryTitle) + "</span>" : "") +
            "</div>" +
            '<div class="film-meta">' +
              caseLink +
              (kindText ? '<span class="film-badge">' + escapeHtml(kindText) + "</span>" : "") +
            "</div>" +
          "</li>";
      });
      html += "</ul></div>";
    });
    document.getElementById("film-list").innerHTML = html;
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
          '<span class="tool-pill">' +
            '<span class="code">' + escapeHtml(tool.code) + "</span>" +
            "<span>" + escapeHtml(tool.name) + "</span>" +
          "</span>"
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
    }, 180);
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
    initReveal();
    initScrollChrome();
    initCopyEmail();
  });
})();
