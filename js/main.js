/* ==========================================================================
   Miah Mae Loquias portfolio: interactions
   Plain JavaScript, no libraries. Content lives in data/projects.js.
   ========================================================================== */
(function () {
  "use strict";

  var DISCIPLINES = window.DISCIPLINES || [];
  var PROJECTS = window.PROJECTS || [];
  var STAGES = window.STAGES || [];
  var CERTIFICATES = window.CERTIFICATES || [];
  var TOOLS = window.TOOLS || [];
  var HOME_FEATURED = window.HOME_FEATURED || [];

  var reduceMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  var finePointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
  function reduceMotion() { return reduceMotionQuery.matches; }

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function icon(name, extra) {
    return '<svg class="icon' + (extra ? " " + extra : "") + '" aria-hidden="true" focusable="false"><use href="#i-' + name + '"/></svg>';
  }
  // "Capstone" for the capstone, the award's name for an award-winning project.
  // The hidden comma keeps screen readers from running the badge into the text after it.
  function projectBadge(p) {
    var sep = '<span class="sr-only">, </span>';
    if (p.featured) return '<span class="badge">' + icon("cap", "icon--sm") + ' Capstone' + sep + '</span>';
    if (p.award) return '<span class="badge">' + icon("award", "icon--sm") + ' ' + esc(p.award) + sep + '</span>';
    return "";
  }
  function disciplineById(id) {
    for (var i = 0; i < DISCIPLINES.length; i++) if (DISCIPLINES[i].id === id) return DISCIPLINES[i];
    return null;
  }
  function projectById(id) {
    for (var i = 0; i < PROJECTS.length; i++) if (PROJECTS[i].id === id) return PROJECTS[i];
    return null;
  }
  function certById(id) {
    for (var i = 0; i < CERTIFICATES.length; i++) if (CERTIFICATES[i].id === id) return CERTIFICATES[i];
    return null;
  }
  function projectsFor(discId) {
    return PROJECTS.filter(function (p) { return discId === "all" || p.disciplines.indexOf(discId) !== -1; });
  }
  // Each discipline has its own page, named after its id: web.html, app.html
  function pageFor(discId) { return discId + ".html"; }

  // Set on the discipline pages (<body data-discipline="app">), empty on the home page
  var PAGE_ID = document.body.getAttribute("data-discipline");
  var pageProjects = PAGE_ID ? projectsFor(PAGE_ID) : PROJECTS;
  // Every other page names itself: <body data-page="home|work|projects|journey|contact|certificates">
  var PAGE = document.body.getAttribute("data-page");

  // The site used to be one long page. Old shared links such as index.html#projects
  // or index.html#case-litera now open the page that holds that content.
  if (PAGE === "home") {
    var moved = { "#work": "work.html", "#projects": "projects.html", "#journey": "journey.html", "#contact": "contact.html" };
    if (moved[location.hash]) { location.replace(moved[location.hash]); return; }
    // The home page previews a few projects (HOME_FEATURED); "Next" in a case study cycles through them
    var featured = HOME_FEATURED.map(projectById).filter(Boolean);
    pageProjects = featured.length ? featured : PROJECTS.slice(0, 3);
    // A case study that isn't one of those opens on the Projects page
    var caseId = (/^#case-(.+)$/.exec(location.hash) || [])[1];
    if (caseId && pageProjects.indexOf(projectById(caseId)) === -1) { location.replace("projects.html" + location.hash); return; }
  }

  // Every door: one per discipline, then certificates when there are any
  function doorList() {
    var list = DISCIPLINES.map(function (d) {
      return { id: d.id, label: d.label, icon: d.icon, href: pageFor(d.id), count: projectsFor(d.id).length + " projects" };
    });
    if (CERTIFICATES.length) list.push({ id: "certificates", label: "Certificates", icon: "award", href: "certificates.html", count: CERTIFICATES.length + " certificates" });
    return list;
  }
  function otherDoorsMarkup(currentId) {
    return doorList().filter(function (x) { return x.id !== currentId; }).map(function (x) {
      return '<li><a class="other-door glass" href="' + esc(x.href) + '">' +
        icon(x.icon) +
        '<span class="other-door__text"><span class="other-door__title">' + esc(x.label) + '</span>' +
        '<span class="other-door__count">' + esc(x.count) + '</span></span>' +
        icon("arrow-right") +
        '</a></li>';
    }).join("");
  }

  /* ----------------------------------------------------------------------
     1. Live clock (Asia/Manila)
     ---------------------------------------------------------------------- */
  function initClock() {
    var targets = $$("[data-clock]");
    if (!targets.length) return;
    var fmt;
    try {
      fmt = new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Manila", hour: "numeric", minute: "2-digit", hour12: true });
    } catch (e) { fmt = null; }
    var last = "";
    function tick() {
      var now = new Date();
      var text;
      if (fmt) {
        text = fmt.format(now);
      } else {
        // Fallback: UTC+8 by hand
        var d = new Date(now.getTime() + (now.getTimezoneOffset() + 480) * 60000);
        var h = d.getHours(), m = d.getMinutes();
        text = ((h % 12) || 12) + ":" + (m < 10 ? "0" : "") + m + (h < 12 ? " AM" : " PM");
      }
      if (text !== last) {
        last = text;
        targets.forEach(function (t) { t.textContent = text; });
      }
    }
    tick();
    setInterval(tick, 1000);
    var year = $("[data-year]");
    if (year) year.textContent = String(new Date().getFullYear());
  }

  /* ----------------------------------------------------------------------
     2. Header: scrolled state, mobile menu, scroll spy
     ---------------------------------------------------------------------- */
  function initNav() {
    var header = $(".site-header");
    var toggle = $(".nav__toggle");
    var links = $("#nav-links");

    function onScroll() { header.classList.toggle("is-scrolled", window.scrollY > 12); }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    function setMenu(open) {
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      toggle.querySelector("use").setAttribute("href", open ? "#i-close" : "#i-menu");
      header.classList.toggle("menu-open", open);
    }
    toggle.addEventListener("click", function () {
      setMenu(toggle.getAttribute("aria-expanded") !== "true");
    });
    links.addEventListener("click", function (e) {
      if (e.target.closest("a")) setMenu(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && header.classList.contains("menu-open")) {
        setMenu(false);
        toggle.focus();
      }
    });
    // a tap anywhere outside the open menu closes it
    document.addEventListener("click", function (e) {
      if (header.classList.contains("menu-open") && !header.contains(e.target)) setMenu(false);
    });
    // 60em = 960px at the default text size (same breakpoint as the CSS)
    window.matchMedia("(min-width: 60em)").addEventListener("change", function (mq) {
      if (mq.matches) setMenu(false);
    });
    // Each nav link is its own page, so the current one is marked in the HTML
    // (class="is-active" aria-current="page"); nothing to track while scrolling.
  }

  /* ----------------------------------------------------------------------
     3. Hero role cycler (type and delete)
     ---------------------------------------------------------------------- */
  function initRoles() {
    var el = $("[data-role]");
    if (!el) return;
    var tag = el.parentElement;
    var roles = ["Agentic Developer", "UI/UX Designer", "Frontend Developer", "Web Developer", "App Developer"];
    var i = 0, timer = null, running = true;
    // "I am an Agentic / App Developer", "I am a UI/UX / Web Developer"
    var article = $("[data-role-article]");
    function setArticle(word) { if (article) article.textContent = /^[AEIO]/.test(word) ? "an" : "a"; }

    function schedule(fn, ms) { clearTimeout(timer); timer = setTimeout(fn, ms); }

    function typeIn(word, n) {
      if (!running) return;
      el.textContent = word.slice(0, n);
      if (n < word.length) schedule(function () { typeIn(word, n + 1); }, 70);
      else { tag.classList.add("is-done"); schedule(eraseOut, 2000); }
    }
    function eraseOut() {
      if (!running) return;
      tag.classList.remove("is-done");
      var txt = el.textContent;
      if (txt.length > 0) {
        el.textContent = txt.slice(0, -1);
        schedule(eraseOut, 35);
      } else {
        i = (i + 1) % roles.length;
        tag.setAttribute("data-index", String(i));
        setArticle(roles[i]);
        schedule(function () { typeIn(roles[i], 1); }, 220);
      }
    }
    function swapStatic() {
      if (!running) return;
      i = (i + 1) % roles.length;
      el.textContent = roles[i];
      setArticle(roles[i]);
      tag.setAttribute("data-index", String(i));
      schedule(swapStatic, 3000);
    }
    function start() {
      running = true;
      if (reduceMotion()) { el.textContent = roles[i]; tag.classList.add("is-done"); schedule(swapStatic, 3000); }
      else schedule(eraseOut, 2000);
    }
    function stop() { running = false; clearTimeout(timer); }

    document.addEventListener("visibilitychange", function () {
      if (document.hidden) stop(); else start();
    });
    reduceMotionQuery.addEventListener("change", function () { stop(); el.textContent = roles[i]; start(); });
    tag.setAttribute("data-index", "0");
    start();
  }

  /* ----------------------------------------------------------------------
     4. Doors, filters, project cards and discipline pages
     ---------------------------------------------------------------------- */
  var currentFilter = "all";
  var doorPanel, doorsWrap, filtersWrap, projectsWrap, filterStatus;
  var activeDoor = null;
  var lastPointer = "mouse";
  var wasOpenOnPress = false;

  function renderDoors() {
    doorsWrap = $("[data-doors]");
    doorPanel = $("[data-door-panel]");
    if (!doorsWrap) return;

    doorsWrap.innerHTML = doorList().map(function (d, idx) {
      return (
        '<a class="door reveal" href="' + esc(d.href) + '" data-door="' + esc(d.id) + '" style="--i:' + idx + '"' +
        ' aria-describedby="door-hint">' +
          '<span class="door__frame">' +
            '<span class="door__inside" aria-hidden="true">' +
              '<span class="door__light"></span>' +
              icon(d.icon, "door__icon") +
              '<span class="door__count">' + esc(d.count) + '</span>' +
            '</span>' +
            '<span class="door__leaf" aria-hidden="true">' +
              '<span class="door__panel door__panel--top"></span>' +
              '<span class="door__panel door__panel--bottom"></span>' +
              '<span class="door__knob"></span>' +
            '</span>' +
          '</span>' +
          '<span class="door__label"><span class="door__num" aria-hidden="true">0' + (idx + 1) + '</span>' + esc(d.label) + '</span>' +
        '</a>'
      );
    }).join("") + '<p id="door-hint" class="sr-only">Opens the page behind this door.</p>';

    var doors = $$(".door", doorsWrap);
    var hoverTimer = 0;

    doors.forEach(function (door, idx) {
      var id = door.getAttribute("data-door");
      door.addEventListener("pointerdown", function (e) {
        lastPointer = e.pointerType || "mouse";
        wasOpenOnPress = activeDoor === id;
      });
      // A short pause, so sweeping the mouse along the row does not flap every door
      door.addEventListener("mouseenter", function () {
        if (!finePointerQuery.matches) return;
        clearTimeout(hoverTimer);
        hoverTimer = setTimeout(function () { setActiveDoor(id); }, 90);
      });
      door.addEventListener("mouseleave", function () { clearTimeout(hoverTimer); });
      door.addEventListener("focus", function () { clearTimeout(hoverTimer); setActiveDoor(id); });
      door.addEventListener("click", function (e) {
        // On touch, the first tap opens the door and shows what is inside;
        // tapping the open door again (or the panel button) goes to its page.
        // Otherwise the link is followed as normal.
        // (Only where a panel shows what is inside: the home page doors go straight in.)
        if (lastPointer === "touch" && !wasOpenOnPress && doorPanel) {
          e.preventDefault();
          setActiveDoor(id);
        }
        lastPointer = "mouse";
      });
      door.addEventListener("keydown", function (e) {
        var next = null;
        if (e.key === "ArrowRight" || e.key === "ArrowDown") next = doors[(idx + 1) % doors.length];
        if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = doors[(idx - 1 + doors.length) % doors.length];
        if (e.key === "Home") next = doors[0];
        if (e.key === "End") next = doors[doors.length - 1];
        if (next) { e.preventDefault(); next.focus(); }
      });
    });

    doorsWrap.addEventListener("mouseleave", function () {
      if (finePointerQuery.matches && !doorsWrap.contains(document.activeElement)) closeDoors();
    });
    doorsWrap.addEventListener("focusout", function (e) {
      if (!doorsWrap.contains(e.relatedTarget) && !(doorPanel && doorPanel.contains(e.relatedTarget))) closeDoors();
    });

    renderPanel(null);
  }

  function closeDoors() {
    activeDoor = null;
    $$(".door", doorsWrap).forEach(function (d) { d.classList.remove("is-open"); });
    doorsWrap.classList.remove("has-open");
  }

  function setActiveDoor(id) {
    if (activeDoor === id) return;
    activeDoor = id;
    $$(".door", doorsWrap).forEach(function (d) {
      d.classList.toggle("is-open", d.getAttribute("data-door") === id);
    });
    doorsWrap.classList.add("has-open");
    renderPanel(id);
  }

  // Every view is rendered once; switching doors only changes which one is shown
  function renderPanel(id) {
    if (!doorPanel) return;
    if (!$(".door-panel__view", doorPanel)) {
      var views = [{ id: "", html: panelView(null) }].concat(DISCIPLINES.map(function (d) { return { id: d.id, html: panelView(d) }; }));
      if (CERTIFICATES.length) views.push({ id: "certificates", html: certificatesPanelView() });
      doorPanel.innerHTML = views.map(function (v) {
        return '<div class="door-panel__view" data-view="' + esc(v.id) + '">' + v.html + '</div>';
      }).join("");
    }
    $$(".door-panel__view", doorPanel).forEach(function (v) {
      v.classList.toggle("is-active", v.getAttribute("data-view") === (id || ""));
    });
    if (id) doorPanel.setAttribute("data-active", id);
    else doorPanel.removeAttribute("data-active");
  }

  function panelView(d) {
    if (!d) {
      return (
        '<p class="door-panel__kicker">' + icon("sparkle", "icon--sm") + ' Pick a door</p>' +
        '<h3 class="door-panel__title">Three doors, one studio.</h3>' +
        '<p class="door-panel__text">My web and app work is behind the first two. The certificates I\'ve earned are behind the third.</p>' +
        '<ul class="door-panel__mini">' + doorList().map(function (x) {
          return '<li>' + icon(x.icon, "icon--sm") + esc(x.label) + '</li>';
        }).join("") + '</ul>'
      );
    }
    var list = projectsFor(d.id);
    return (
      '<p class="door-panel__kicker">' + icon(d.icon, "icon--sm") + ' Behind this door</p>' +
      '<h3 class="door-panel__title">' + esc(d.label) + '</h3>' +
      '<p class="door-panel__text">' + esc(d.tagline) + '</p>' +
      '<ul class="door-panel__list">' + d.does.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join("") + '</ul>' +
      '<p class="door-panel__projects"><span>Projects:</span> ' + list.map(function (p) { return esc(p.short); }).join(", ") + '</p>' +
      '<a class="btn btn--primary btn--sm" href="' + esc(pageFor(d.id)) + '">See ' + list.length + ' ' + esc(d.short) + ' projects ' + icon("arrow-right") + '</a>'
    );
  }

  function certificatesPanelView() {
    return (
      '<p class="door-panel__kicker">' + icon("award", "icon--sm") + ' Behind this door</p>' +
      '<h3 class="door-panel__title">Certificates</h3>' +
      '<p class="door-panel__text">Awards, a bootcamp and the talks I\'ve joined along the way.</p>' +
      '<ul class="door-panel__list">' + CERTIFICATES.map(function (c) { return '<li>' + esc(c.short) + '</li>'; }).join("") + '</ul>' +
      '<a class="btn btn--primary btn--sm" href="certificates.html">See ' + CERTIFICATES.length + ' certificates ' + icon("arrow-right") + '</a>'
    );
  }

  function renderFilters() {
    filtersWrap = $("[data-filters]");
    filterStatus = $("[data-filter-status]");
    if (!filtersWrap) return;
    var opts = [{ id: "all", short: "All" }].concat(DISCIPLINES);
    filtersWrap.innerHTML = opts.map(function (o) {
      return '<button class="chip" type="button" data-filter="' + esc(o.id) + '" aria-pressed="' + (o.id === "all") + '">' +
        esc(o.short) + ' <span class="chip__count">' + projectsFor(o.id).length + '</span></button>';
    }).join("");
    filtersWrap.addEventListener("click", function (e) {
      var b = e.target.closest("[data-filter]");
      if (b) setFilter(b.getAttribute("data-filter"), true);
    });
  }

  function setFilter(id, announce) {
    currentFilter = id;
    $$("[data-filter]", filtersWrap).forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-filter") === id));
    });
    var shown = 0;
    $$(".project", projectsWrap).forEach(function (card) {
      var discs = card.getAttribute("data-disciplines").split(" ");
      var match = id === "all" || discs.indexOf(id) !== -1;
      if (match) {
        shown++;
        card.hidden = false;
        card.classList.remove("is-filtered-in");
        // restart the entrance animation
        void card.offsetWidth;
        card.classList.add("is-filtered-in");
        card.classList.add("is-visible");
      } else {
        card.hidden = true;
      }
    });
    if (announce && filterStatus) {
      var d = disciplineById(id);
      filterStatus.textContent = id === "all"
        ? "Showing all " + shown + " projects."
        : "Showing " + shown + " " + d.label + " projects.";
    }
  }

  function kapeneroScreen(big) {
    return (
      '<div class="kape' + (big ? " kape--big" : "") + '" role="img" aria-label="Styled preview of the Kapenero Coffee Shop website: espresso-brown header, a bahay kubo roof and the line Coffee with a view">' +
        '<div class="kape__nav"><span class="kape__logo">Kapenero</span><span class="kape__links"><i></i><i></i><i></i><i></i></span></div>' +
        '<div class="kape__hero">' +
          '<div class="kape__copy"><span class="kape__eyebrow">San Jose, Antique</span><span class="kape__h">Coffee with<br>a view.</span><span class="kape__btn">View menu</span></div>' +
          '<div class="kape__art"><span class="kape__sun"></span><span class="kape__hill kape__hill--1"></span><span class="kape__hill kape__hill--2"></span><span class="kape__roof"></span><span class="kape__hut"></span></div>' +
        '</div>' +
        '<div class="kape__cards"><i></i><i></i><i></i></div>' +
      '</div>'
    );
  }

  function deviceMarkup(p, opts) {
    opts = opts || {};
    var lazy = opts.eager ? "" : ' loading="lazy"';
    var cover = p.images.filter(function (im) { return im.src === p.cover; })[0] || p.images[0];
    var screen;
    if (p.placeholder === "kapenero") {
      screen = kapeneroScreen(false);
    } else {
      screen = '<img src="' + esc(p.cover) + '" width="' + cover.w + '" height="' + cover.h + '" alt="' + esc(cover.alt) + '"' + lazy + ' decoding="async">';
    }
    if (p.device === "phone") {
      return '<div class="device device--phone"><div class="device__screen"><span class="device__notch" aria-hidden="true"></span>' + screen + '</div></div>';
    }
    if (p.device === "icon") {
      return '<div class="device device--icon">' + screen + '</div>';
    }
    if (p.device === "tablet") {
      return '<div class="device device--tablet"><div class="device__screen">' + screen + '</div></div>';
    }
    // Laptop: a drawn browser bar, then the page at its full width. The screen takes
    // its height from the screenshot (after coverCrop), so nothing is cut off.
    var crop = p.coverCrop || {};
    var top = +crop.top || 0;
    var keep = 1 - top - (+crop.bottom || 0);
    var ratio = p.placeholder === "kapenero" ? "16 / 10" : cover.w + " / " + Math.round(cover.h * keep);
    var shot = '<span class="device__shot" style="aspect-ratio:' + ratio + ';--crop-top:' + top + ';--crop-keep:' + keep + '">' + screen + '</span>';
    var bar = '<span class="device__bar" aria-hidden="true"><i></i><i></i><i></i><b></b></span>';
    return '<div class="device device--laptop"><div class="device__lid"><span class="device__cam" aria-hidden="true"></span><div class="device__screen">' + bar + shot + '</div></div><div class="device__base" aria-hidden="true"></div></div>';
  }

  function renderProjects() {
    projectsWrap = $("[data-projects]");
    if (!projectsWrap) return;
    projectsWrap.innerHTML = pageProjects.map(function (p, idx) {
      var discLabels = p.disciplines.map(function (id) {
        var d = disciplineById(id);
        return d ? '<li class="disc disc--' + esc(id) + '">' + esc(d.short) + '</li>' : "";
      }).join("");
      return (
        '<article class="project glass reveal' + (p.featured ? " project--featured" : "") + (idx % 2 ? " project--flip" : "") + '"' +
        ' id="project-' + esc(p.id) + '" data-disciplines="' + esc(p.disciplines.join(" ")) + '" aria-labelledby="ptitle-' + esc(p.id) + '">' +
          '<div class="project__stage project__stage--' + esc(p.device) + '">' +
            '<span class="project__index" aria-hidden="true">' + (idx < 9 ? "0" : "") + (idx + 1) + '</span>' +
            deviceMarkup(p, { eager: idx === 0 }) +
          '</div>' +
          '<div class="project__info">' +
            '<p class="project__context">' + projectBadge(p) + esc(p.context) + '</p>' +
            '<h3 class="project__title" id="ptitle-' + esc(p.id) + '">' + esc(p.title) + '</h3>' +
            '<p class="project__summary">' + esc(p.summary) + '</p>' +
            '<p class="project__role"><span>My role</span>' + esc(p.role) + '</p>' +
            '<ul class="project__discs" aria-label="Disciplines">' + discLabels + '</ul>' +
            '<ul class="tags" aria-label="Tech and topics">' + p.tags.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join("") + '</ul>' +
            '<button class="btn btn--ghost project__cta" type="button" data-open="' + esc(p.id) + '">View case study<span class="sr-only">: ' + esc(p.short) + '</span> ' + icon("arrow-right") + '</button>' +
          '</div>' +
        '</article>'
      );
    }).join("");

    projectsWrap.addEventListener("click", function (e) {
      var b = e.target.closest("[data-open]");
      if (b) openModal(b.getAttribute("data-open"), b);
    });

    // Spotlight that follows the cursor on glass cards (mouse only)
    projectsWrap.addEventListener("pointermove", function (e) {
      if (e.pointerType !== "mouse" || reduceMotion()) return;
      var card = e.target.closest(".project");
      if (!card) return;
      var r = card.getBoundingClientRect();
      card.style.setProperty("--mx", ((e.clientX - r.left) / r.width * 100).toFixed(1) + "%");
      card.style.setProperty("--my", ((e.clientY - r.top) / r.height * 100).toFixed(1) + "%");
    });
  }

  // Heading, skill list and "other doors" links on web.html and app.html
  function renderDisciplinePage() {
    var d = PAGE_ID ? disciplineById(PAGE_ID) : null;
    if (!d) return;
    var words = d.label.split(" ");
    var last = words.pop();
    $("[data-page-title]").innerHTML = esc(words.join(" ")) + ' <span class="grad-text">' + esc(last) + '</span>';
    $("[data-page-tagline]").textContent = d.tagline;
    $("[data-page-does]").innerHTML = d.does.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join("");
    $("[data-page-count]").textContent = pageProjects.length + " " + d.short + " projects.";
    $("[data-other-doors]").innerHTML = otherDoorsMarkup(d.id);
  }

  // certificates.html: highlights, the card grid and the other doors
  function renderCertificatesPage() {
    var grid = $("[data-certs]");
    if (PAGE !== "certificates" || !grid) return;
    $("[data-cert-highlights]").innerHTML = CERTIFICATES.map(function (c) { return '<li>' + esc(c.short) + '</li>'; }).join("");
    $("[data-cert-count]").textContent = CERTIFICATES.length + " certificates.";
    grid.innerHTML = CERTIFICATES.map(function (c, idx) {
      var im = c.images[0];
      return (
        '<li><button class="cert-card glass" type="button" data-open-cert="' + esc(c.id) + '">' +
          '<span class="cert-card__media"><img src="' + esc(im.thumb || im.src) + '" width="' + im.w + '" height="' + im.h + '" alt=""' + (idx > 1 ? ' loading="lazy"' : "") + ' decoding="async"></span>' +
          '<span class="cert-card__body">' +
            '<span class="cert-card__kind">' + icon(c.kind === "Award" ? "award" : "sparkle", "icon--sm") + esc(c.kind) + '</span>' +
            '<span class="cert-card__title">' + esc(c.title) + '</span>' +
            (c.note ? '<span class="cert-card__note">' + esc(c.note) + '</span>' : "") +
            '<span class="cert-card__meta">' + esc(c.event) + '<br>' + esc(c.issuer) + '</span>' +
            '<span class="cert-card__date">' + esc(c.date) + '</span>' +
          '</span>' +
          '<span class="sr-only">View certificate</span>' +
        '</button></li>'
      );
    }).join("");
    grid.addEventListener("click", function (e) {
      var b = e.target.closest("[data-open-cert]");
      if (b) openCertificate(b.getAttribute("data-open-cert"), b);
    });
    $("[data-other-doors]").innerHTML = otherDoorsMarkup("certificates");
  }

  /* Tools strip under the hero. The list is drawn twice so the scroll loops
     seamlessly; screen readers only get the first copy. */
  function renderTools() {
    var track = $("[data-tools]");
    if (!track || !TOOLS.length) return;
    function tile(t) {
      if (t.logo) return '<span class="tool__tile tool__tile--logo' + (t.full ? ' tool__tile--full' : '') + '" aria-hidden="true"><img src="assets/img/tools/' + esc(t.logo) + '" alt="" width="22" height="22" decoding="async"></span>';
      return '<span class="tool__tile" aria-hidden="true" style="background:' + esc(t.bg) + ';color:' + esc(t.fg) + '">' + esc(t.abbr) + '</span>';
    }
    function tool(t, extra) {
      return '<li class="tool' + (extra ? ' tool--fill" aria-hidden="true"' : '"') + '>' + tile(t) + esc(t.name) + '</li>';
    }
    var items = TOOLS.map(function (t) { return tool(t); }).join("");
    var extraSet = TOOLS.map(function (t) { return tool(t, true); }).join("");
    track.innerHTML = '<ul class="tools__list">' + items + '</ul><ul class="tools__list tools__list--copy" aria-hidden="true">' + items + '</ul>';
    var lists = $$(".tools__list", track);
    var viewport = track.parentElement;
    var lastWidth = 0;
    // The strip loops by sliding exactly one list's width, so each list has to be at
    // least as wide as the strip. On wide screens the tools repeat until it is;
    // before, a 1920px screen showed a gap at the end of every loop.
    function fill() {
      var w = viewport.clientWidth;
      if (!w || w === lastWidth) return;
      lastWidth = w;
      lists.forEach(function (l) { l.innerHTML = items; });
      var copies = Math.max(1, Math.ceil(w / lists[0].getBoundingClientRect().width));
      var html = items + new Array(copies).join(extraSet);
      lists.forEach(function (l) { l.innerHTML = html; });
      // the same gentle speed (about 28px a second) however long the list is
      track.style.animationDuration = Math.round(lists[0].getBoundingClientRect().width / 28) + "s";
    }
    fill();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { lastWidth = 0; fill(); });
    var resizeTimer;
    window.addEventListener("resize", function () { clearTimeout(resizeTimer); resizeTimer = setTimeout(fill, 150); });
    var section = track.closest(".tools");
    var btn = $("[data-tools-pause]");
    if (btn) btn.addEventListener("click", function () {
      var paused = btn.getAttribute("aria-pressed") !== "true";
      btn.setAttribute("aria-pressed", String(paused));
      section.classList.toggle("is-paused", paused);
    });
  }

  /* Home page previews: a few featured projects and the journey in brief.
     Each section links to its full page. */
  function renderFeatured() {
    var wrap = $("[data-featured]");
    $$("[data-project-total]").forEach(function (el) { el.textContent = PROJECTS.length; });
    if (!wrap) return;
    wrap.innerHTML = pageProjects.map(function (p) {
      return (
        '<article class="feature glass reveal" aria-labelledby="ftitle-' + esc(p.id) + '">' +
          '<div class="project__stage project__stage--' + esc(p.device) + ' feature__stage">' + deviceMarkup(p) + '</div>' +
          '<div class="feature__body">' +
            '<p class="project__context">' + projectBadge(p) + esc(p.context) + '</p>' +
            '<h3 class="feature__title" id="ftitle-' + esc(p.id) + '">' + esc(p.title) + '</h3>' +
            '<p class="feature__summary">' + esc(p.summary) + '</p>' +
            '<button class="btn btn--ghost btn--sm feature__cta" type="button" data-open="' + esc(p.id) + '">View case study<span class="sr-only">: ' + esc(p.short) + '</span> ' + icon("arrow-right") + '</button>' +
          '</div>' +
        '</article>'
      );
    }).join("");
    wrap.addEventListener("click", function (e) {
      var b = e.target.closest("[data-open]");
      if (b) openModal(b.getAttribute("data-open"), b);
    });
  }

  function renderJourneyBrief() {
    var wrap = $("[data-journey-brief]");
    if (!wrap) return;
    var sorted = PROJECTS.slice().sort(function (a, b) { return (a.journeyOrder || 99) - (b.journeyOrder || 99); });
    wrap.innerHTML = STAGES.map(function (s, sIdx) {
      var items = sorted.filter(function (p) { return p.stage === s.id; });
      if (!items.length) return "";
      return (
        '<li class="journey-brief__stage glass reveal">' +
          '<span class="journey-brief__num" aria-hidden="true">' + (sIdx + 1) + '</span>' +
          '<h3 class="journey-brief__label">' + esc(s.label) + '</h3>' +
          '<p class="journey-brief__note">' + esc(s.note) + '</p>' +
          '<ul class="tags" aria-label="Projects">' + items.map(function (p) { return '<li>' + esc(p.short) + '</li>'; }).join("") + '</ul>' +
        '</li>'
      );
    }).join("");
  }

  /* ----------------------------------------------------------------------
     5. Journey timeline
     ---------------------------------------------------------------------- */
  function renderTimeline() {
    var wrap = $("[data-timeline]");
    if (!wrap) return;
    var sorted = PROJECTS.slice().sort(function (a, b) { return (a.journeyOrder || 99) - (b.journeyOrder || 99); });
    wrap.innerHTML = STAGES.map(function (s, sIdx) {
      var items = sorted.filter(function (p) { return p.stage === s.id; });
      if (!items.length) return "";
      return (
        '<li class="timeline__stage reveal">' +
          '<div class="timeline__marker" aria-hidden="true"><span>' + (sIdx + 1) + '</span></div>' +
          '<div class="timeline__content">' +
            '<h3 class="timeline__label">' + esc(s.label) + '</h3>' +
            '<p class="timeline__note">' + esc(s.note) + '</p>' +
            '<ol class="timeline__items">' + items.map(function (p) {
              var img = p.images[0];
              var thumb = p.placeholder === "kapenero"
                ? '<span class="tl-thumb tl-thumb--kape" aria-hidden="true">K</span>'
                : '<img class="tl-thumb" src="' + esc(img.src) + '" width="' + img.w + '" height="' + img.h + '" alt="" loading="lazy" decoding="async">';
              return (
                '<li><button class="tl-item glass" type="button" data-open="' + esc(p.id) + '">' +
                  thumb +
                  '<span class="tl-item__text"><span class="tl-item__title">' + esc(p.short) + (p.year ? ' <span class="tl-item__year">' + esc(p.year) + '</span>' : "") + '</span>' +
                  '<span class="tl-item__ctx">' + esc(p.journeyLabel || p.context) + '</span></span>' +
                  icon("arrow-up-right", "tl-item__arrow") +
                  '<span class="sr-only">Open case study</span>' +
                '</button></li>'
              );
            }).join("") + '</ol>' +
          '</div>' +
        '</li>'
      );
    }).join("");

    wrap.addEventListener("click", function (e) {
      var b = e.target.closest("[data-open]");
      if (b) openModal(b.getAttribute("data-open"), b);
    });
  }

  /* ----------------------------------------------------------------------
     6. Case-study modal: gallery, focus trap, Esc to close
     ---------------------------------------------------------------------- */
  var modal, modalBody, lastTrigger = null, galleryIndex = 0, galleryProject = null, closeTimer = null;
  var FOCUSABLE = 'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])';

  function initModal() {
    modal = $("[data-modal]");
    modalBody = $("[data-modal-body]");
    if (!modal) return;

    modal.addEventListener("click", function (e) {
      if (e.target.closest("[data-modal-close]")) closeModal();
      var t = e.target.closest("[data-thumb]");
      if (t) showImage(parseInt(t.getAttribute("data-thumb"), 10));
      if (e.target.closest("[data-gal-prev]")) showImage(galleryIndex - 1);
      if (e.target.closest("[data-gal-next]")) showImage(galleryIndex + 1);
      // The doors live on the Work page
      if (e.target.closest("[data-back-doors]")) { location.href = "work.html"; return; }
      var nxt = e.target.closest("[data-next-project]");
      if (nxt) openModal(nxt.getAttribute("data-next-project"), lastTrigger, true);
      var nxtCert = e.target.closest("[data-next-cert]");
      if (nxtCert) openCertificate(nxtCert.getAttribute("data-next-cert"), lastTrigger, true);
    });

    // On the document: clicking plain text moves focus out of the dialog
    document.addEventListener("keydown", function (e) {
      if (modal.hidden) return;
      if (e.key === "Escape") { e.preventDefault(); closeModal(); return; }
      if (e.key === "Tab") trapFocus(e);
      var inGallery = e.target.closest && e.target.closest("[data-gallery]");
      if (inGallery && galleryProject && galleryProject.images.length > 1) {
        if (e.key === "ArrowRight") { e.preventDefault(); showImage(galleryIndex + 1, true); }
        if (e.key === "ArrowLeft") { e.preventDefault(); showImage(galleryIndex - 1, true); }
      }
    });

    // Open from URL hash, e.g. index.html#case-litera
    window.addEventListener("hashchange", openFromHash);
    openFromHash();
  }

  function openFromHash() {
    if (!modal.hidden) return;
    var m = /^#case-(.+)$/.exec(location.hash);
    if (m && projectById(m[1])) openModal(m[1], null);
    var c = /^#cert-(.+)$/.exec(location.hash);
    if (c && certById(c[1])) openCertificate(c[1], null);
  }

  function trapFocus(e) {
    var items = $$(FOCUSABLE, modal).filter(function (el) { return el.offsetParent !== null || el === document.activeElement; });
    if (!items.length) return;
    var first = items[0], last = items[items.length - 1];
    if (e.shiftKey && (document.activeElement === first || !modal.contains(document.activeElement))) {
      e.preventDefault(); last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault(); first.focus();
    }
  }

  function setInert(on) {
    [$(".site-header"), $("#main"), $(".footer"), $(".skip-link"), $(".to-top")].forEach(function (el) {
      if (!el) return;
      if (on) { el.setAttribute("inert", ""); el.setAttribute("aria-hidden", "true"); }
      else { el.removeAttribute("inert"); el.removeAttribute("aria-hidden"); }
    });
  }

  function buildModal(p) {
    var hasGallery = p.images && p.images.length;
    var discs = p.disciplines.map(function (id) {
      var d = disciplineById(id);
      return d ? '<li class="disc disc--' + esc(id) + '">' + esc(d.label) + '</li>' : "";
    }).join("");
    var idx = pageProjects.indexOf(p);
    var next = pageProjects[(idx + 1) % pageProjects.length];

    var gallery;
    if (hasGallery) {
      gallery = galleryMarkup(p.images);
    } else if (p.placeholder === "kapenero") {
      gallery = '<div class="gallery"><div class="gallery__frame gallery__frame--kape">' + kapeneroScreen(true) + '</div>' +
        '<p class="gallery__note">Screenshots coming soon. This is a styled preview in the site\'s coffee palette.</p></div>';
    } else {
      gallery = "";
    }
    return caseMarkup(p, discs, next, gallery);
  }

  // Main image, arrows and thumbnails; used by case studies and certificates
  function galleryMarkup(images) {
    var first = images[0], many = images.length > 1;
    return (
      '<div class="gallery" data-gallery>' +
        '<figure class="gallery__main">' +
          '<div class="gallery__frame">' +
            '<img data-gal-img src="' + esc(first.src) + '" width="' + first.w + '" height="' + first.h + '" alt="' + esc(first.alt) + '" decoding="async">' +
          '</div>' +
          (many
            ? '<button class="gallery__nav gallery__nav--prev icon-btn" type="button" data-gal-prev aria-label="Previous image">' + icon("arrow-left") + '</button>' +
              '<button class="gallery__nav gallery__nav--next icon-btn" type="button" data-gal-next aria-label="Next image">' + icon("arrow-right") + '</button>'
            : "") +
          '<figcaption class="gallery__caption"><span data-gal-count>1 / ' + images.length + '</span> <span data-gal-cap>' + esc(first.alt) + '</span></figcaption>' +
        '</figure>' +
        (many
          ? '<div class="gallery__thumbs" role="group" aria-label="Choose an image">' + images.map(function (im, i) {
              return '<button class="gallery__thumb" type="button" data-thumb="' + i + '" aria-label="Image ' + (i + 1) + ' of ' + images.length + '" aria-pressed="' + (i === 0) + '">' +
                '<img src="' + esc(im.thumb || im.src) + '" width="' + im.w + '" height="' + im.h + '" alt="" loading="lazy" decoding="async"></button>';
            }).join("") + '</div>'
          : "") +
      '</div>'
    );
  }

  function caseMarkup(p, discs, next, gallery) {
    var links = (p.links || []).map(function (l) {
      return '<a class="btn btn--ghost btn--sm" href="' + esc(l.href) + '" target="_blank" rel="noopener noreferrer">' + esc(l.label) + ' ' + icon("arrow-up-right") + '<span class="sr-only"> (opens in a new tab)</span></a>';
    }).join("");

    return (
      '<header class="case__head">' +
        '<p class="case__context">' + projectBadge(p) + esc(p.context) + '</p>' +
        '<h2 class="case__title" id="case-title" tabindex="-1">' + esc(p.title) + '</h2>' +
        '<p class="case__summary">' + esc(p.summary) + '</p>' +
        '<ul class="project__discs" aria-label="Disciplines">' + discs + '</ul>' +
      '</header>' +
      gallery +
      '<div class="case__grid">' +
        '<section class="case__block"><h3>' + icon("sparkle", "icon--sm") + ' The problem</h3><p>' + esc(p.problem) + '</p></section>' +
        '<section class="case__block"><h3>' + icon("sparkle", "icon--sm") + ' The solution</h3><p>' + esc(p.solution) + '</p></section>' +
        '<section class="case__block case__block--wide"><h3>' + icon("sparkle", "icon--sm") + ' Key features</h3><ul class="case__features">' +
          p.features.map(function (f) { return '<li>' + esc(f) + '</li>'; }).join("") + '</ul></section>' +
        '<section class="case__block"><h3>' + icon("sparkle", "icon--sm") + ' My role</h3><p>' + esc(p.role) + '</p>' +
          '<ul class="tags">' + p.tags.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join("") + '</ul></section>' +
      '</div>' +
      '<footer class="case__foot">' +
        '<button class="btn btn--primary" type="button" data-back-doors>' + icon("arrow-left") + ' Back to the doors</button>' +
        links +
        '<button class="btn btn--ghost" type="button" data-next-project="' + esc(next.id) + '">Next: ' + esc(next.short) + ' ' + icon("arrow-right") + '</button>' +
      '</footer>'
    );
  }

  function buildCertModal(c) {
    var idx = CERTIFICATES.indexOf(c);
    var next = CERTIFICATES[(idx + 1) % CERTIFICATES.length];
    return (
      '<header class="case__head">' +
        '<p class="case__context"><span class="badge">' + icon(c.kind === "Award" ? "award" : "sparkle", "icon--sm") + ' ' + esc(c.kind) + '</span>' + esc(c.issuer) + '</p>' +
        '<h2 class="case__title" id="case-title" tabindex="-1">' + esc(c.title) + '</h2>' +
        '<p class="case__summary">' + esc(c.event) + ' &middot; ' + esc(c.date) + '</p>' +
        (c.note ? '<p class="case__summary">' + esc(c.note) + '</p>' : "") +
      '</header>' +
      galleryMarkup(c.images) +
      (CERTIFICATES.length > 1
        ? '<footer class="case__foot"><button class="btn btn--ghost" type="button" data-next-cert="' + esc(next.id) + '">Next: ' + esc(next.short) + ' ' + icon("arrow-right") + '</button></footer>'
        : "")
    );
  }

  function showImage(i, focusThumb) {
    var p = galleryProject;
    if (!p || !p.images.length) return;
    var n = p.images.length;
    galleryIndex = (i + n) % n;
    var im = p.images[galleryIndex];
    var img = $("[data-gal-img]", modal);
    var frame = img.parentElement;
    frame.classList.remove("is-swapping");
    void frame.offsetWidth;
    frame.classList.add("is-swapping");
    img.src = im.src;
    img.width = im.w;
    img.height = im.h;
    img.alt = im.alt;
    $("[data-gal-count]", modal).textContent = (galleryIndex + 1) + " / " + n;
    $("[data-gal-cap]", modal).textContent = im.alt;
    var thumbHasFocus = document.activeElement && document.activeElement.hasAttribute("data-thumb");
    $$("[data-thumb]", modal).forEach(function (t, k) {
      t.setAttribute("aria-pressed", String(k === galleryIndex));
      if (k === galleryIndex && focusThumb && thumbHasFocus) t.focus();
    });
  }

  function openModal(id, trigger, replacing) {
    var p = projectById(id);
    if (!p || !modal) return;
    showInModal(p, buildModal(p), "case-" + p.id, "Close case study", trigger, replacing);
  }

  function openCertificate(id, trigger, replacing) {
    var c = certById(id);
    if (!c || !modal) return;
    showInModal(c, buildCertModal(c), "cert-" + c.id, "Close certificate", trigger, replacing);
  }

  function showInModal(item, html, hash, closeLabel, trigger, replacing) {
    clearTimeout(closeTimer);
    if (!replacing) lastTrigger = trigger || document.activeElement;
    galleryProject = item;
    galleryIndex = 0;
    modalBody.innerHTML = html;
    $(".modal__close", modal).setAttribute("aria-label", closeLabel);
    modalBody.scrollTop = 0;
    $(".modal__dialog", modal).scrollTop = 0;

    if (modal.hidden) {
      modal.hidden = false;
      document.documentElement.classList.add("modal-open");
      setInert(true);
      void modal.offsetWidth;
      modal.classList.add("is-open");
    }
    if (history.replaceState) history.replaceState(null, "", "#" + hash);
    var title = $("#case-title", modal);
    if (title) title.focus({ preventScroll: true });
  }

  function closeModal(skipFocus) {
    if (!modal || modal.hidden) return;
    modal.classList.remove("is-open");
    document.documentElement.classList.remove("modal-open");
    setInert(false);
    if (history.replaceState) history.replaceState(null, "", location.pathname + location.search);
    var done = function () { modal.hidden = true; modalBody.innerHTML = ""; galleryProject = null; };
    if (reduceMotion()) done(); else closeTimer = setTimeout(done, 260);
    if (!skipFocus && lastTrigger && document.contains(lastTrigger)) lastTrigger.focus({ preventScroll: true });
    lastTrigger = null;
  }

  /* ----------------------------------------------------------------------
     Back to top: appears once you have scrolled most of a screen
     ---------------------------------------------------------------------- */
  function initToTop() {
    var btn = $("[data-to-top]");
    if (!btn) return;
    function update() { btn.classList.toggle("is-visible", window.scrollY > window.innerHeight * 0.75); }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    btn.addEventListener("click", function () {
      // Move keyboard focus to the top as well, not only the view
      var brand = $(".brand");
      if (brand) brand.focus({ preventScroll: true });
      window.scrollTo({ top: 0, behavior: reduceMotion() ? "auto" : "smooth" });
    });
  }

  /* ----------------------------------------------------------------------
     7. Scroll reveal
     ---------------------------------------------------------------------- */
  function initReveal() {
    var els = $$(".reveal");
    if (reduceMotion() || !("IntersectionObserver" in window)) {
      els.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    els.forEach(function (el) { io.observe(el); });
    reduceMotionQuery.addEventListener("change", function () {
      if (reduceMotion()) els.forEach(function (el) { el.classList.add("is-visible"); });
    });
  }

  /* ----------------------------------------------------------------------
     8. Visits and stars (the bar at the bottom of every page)
     The totals come from api/stats.js. Each browser adds one visit a day and
     can give one star. The bar stays hidden until the totals arrive, so it
     never shows on a copy opened from disk or before a database is connected.
     ---------------------------------------------------------------------- */
  function initStats() {
    var bar = $("[data-stats]");
    if (!bar || !window.fetch) return;
    var API = "/api/stats";
    var saved = {
      get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
      set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
    };
    var today = new Date().toLocaleDateString("en-CA"); // YYYY-MM-DD in the visitor's own time zone
    var starred = saved.get("portfolio-starred") === "1";
    var stars = 0, busy = false;

    bar.innerHTML =
      '<p class="site-stats__visits">' +
        '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>' +
        '<span><strong data-stat-visits>0</strong> <span data-stat-visits-word>visits</span></span>' +
      '</p>' +
      '<button class="site-stats__star" type="button" data-star>' +
        '<svg class="icon site-stats__star-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l2.8 5.7 6.3.9-4.6 4.4 1.1 6.2L12 17l-5.6 3 1.1-6.2-4.6-4.4 6.3-.9z"/></svg>' +
        '<span data-star-label>Star this portfolio</span>' +
        '<span class="site-stats__count" data-stat-stars>0</span>' +
      '</button>' +
      '<p class="sr-only" role="status" data-star-status></p>';
    var btn = $("[data-star]", bar);
    var status = $("[data-star-status]", bar);

    function num(n) { return Number(n).toLocaleString("en-US"); }
    function paintStars() {
      var label = starred ? "Starred" : "Star this portfolio";
      $("[data-stat-stars]", bar).textContent = num(stars);
      $("[data-star-label]", bar).textContent = label;
      // what screen readers say, e.g. "Star this portfolio, 56 stars"
      btn.setAttribute("aria-label", label + ", " + num(stars) + (stars === 1 ? " star" : " stars"));
      btn.classList.toggle("is-starred", starred);
      if (starred) btn.setAttribute("aria-disabled", "true"); else btn.removeAttribute("aria-disabled");
    }
    function show(d) {
      $("[data-stat-visits]", bar).textContent = num(d.visits);
      $("[data-stat-visits-word]", bar).textContent = d.visits === 1 ? "visit" : "visits";
      stars = d.stars;
      paintStars();
      bar.hidden = false;
    }
    function call(action) {
      var opts = action
        ? { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: action }) }
        : { cache: "no-store" };
      return fetch(API, opts).then(function (r) {
        if (!r.ok) throw new Error("stats " + r.status);
        return r.json();
      }).then(function (d) {
        // {"ready": false} means no database is connected yet
        if (typeof d.visits !== "number" || typeof d.stars !== "number") throw new Error("stats not ready");
        return d;
      });
    }

    var firstVisitToday = saved.get("portfolio-visit-day") !== today;
    call(firstVisitToday ? "visit" : null).then(function (d) {
      if (firstVisitToday) saved.set("portfolio-visit-day", today);
      show(d);
    }).catch(function () { /* no totals: the bar stays hidden */ });

    btn.addEventListener("click", function () {
      if (starred || busy) return;
      busy = true;
      starred = true;
      stars += 1;
      paintStars();
      btn.classList.remove("is-popping");
      void btn.offsetWidth; // restart the pop animation
      btn.classList.add("is-popping");
      call("star").then(function (d) {
        saved.set("portfolio-starred", "1");
        show(d);
        status.textContent = "Thanks for the star! This portfolio now has " + num(stars) + (stars === 1 ? " star." : " stars.");
      }).catch(function () {
        starred = false;
        stars -= 1;
        paintStars();
        status.textContent = "Your star couldn't be saved. Please try again.";
      }).then(function () { busy = false; });
    });
  }

  /* ----------------------------------------------------------------------
     Boot
     ---------------------------------------------------------------------- */
  initClock();
  initNav();
  initRoles();
  renderDoors();
  renderFilters();
  renderDisciplinePage();
  renderCertificatesPage();
  renderTools();
  renderProjects();
  renderFeatured();
  renderJourneyBrief();
  renderTimeline();
  initModal();
  initToTop();
  initReveal();
  initStats();
})();
