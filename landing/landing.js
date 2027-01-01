/* landing.js — interactions for the Design Intelligence field manual (index.html).
   Classic script, file:// safe, no regex literals (scripts/audit.ps1 check 13
   lexes scripts without regex support). Every feature is wrapped in safe() so a
   single failure never takes down the rest of the page; failed feature names are
   recorded in <html data-landing-error="..."> and window.__diLandingReady marks
   the end of init. Content is fully visible before this file runs. */
(function () {
  "use strict";

  var doc = document;
  var root = doc.documentElement;
  var L = window.DesignLib || null;
  var failures = [];

  function q(sel, scope) { return (scope || doc).querySelector(sel); }
  function qa(sel, scope) { return Array.prototype.slice.call((scope || doc).querySelectorAll(sel)); }

  function el(tag, cls, text) {
    var node = doc.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined && text !== null) node.textContent = String(text);
    return node;
  }

  function pad2(n) {
    n = Number(n) || 0;
    return n < 10 ? "0" + n : String(n);
  }

  function esc(value) {
    if (L && typeof L.esc === "function") return L.esc(value);
    return String(value === undefined || value === null ? "" : value)
      .split("&").join("&amp;")
      .split("<").join("&lt;")
      .split(">").join("&gt;")
      .split('"').join("&quot;")
      .split("'").join("&#39;");
  }

  function safe(name, fn) {
    try { fn(); }
    catch (err) {
      failures.push(name);
      if (window.console && typeof window.console.warn === "function") {
        window.console.warn("landing: " + name + " failed", err);
      }
    }
  }

  var reduceQuery = null;
  try { reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)"); } catch (e) { reduceQuery = null; }
  function prefersReduced() { return !!(reduceQuery && reduceQuery.matches); }

  function copyText(text) {
    if (L && typeof L.copyText === "function") return L.copyText(text);
    return new Promise(function (resolve) {
      var ok = false;
      try {
        var ta = doc.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.top = "-1000px";
        ta.style.opacity = "0";
        doc.body.appendChild(ta);
        ta.select();
        ok = doc.execCommand("copy");
        ta.remove();
      } catch (e) { ok = false; }
      resolve(!!ok);
    });
  }

  /* ---------------------------------------------------------------------
     1. Top bar — stuck shadow + scroll spy on the section nav
     --------------------------------------------------------------------- */
  function initHeader() {
    var header = q("#site-top");
    if (!header) return;
    var links = qa(".topnav a[href]");
    var sections = [];
    links.forEach(function (a) {
      var href = a.getAttribute("href") || "";
      if (href.charAt(0) !== "#") return;
      var sec = q(href);
      if (sec) sections.push({ id: href.slice(1), el: sec, link: a });
    });
    var ticking = false;

    function update() {
      ticking = false;
      var y = window.pageYOffset || root.scrollTop || 0;
      header.classList.toggle("is-stuck", y > 6);
      var probe = y + 150;
      var activeId = "";
      sections.forEach(function (s) { if (s.el.offsetTop <= probe) activeId = s.id; });
      if ((window.innerHeight + y) >= (root.scrollHeight - 4) && sections.length) {
        activeId = sections[sections.length - 1].id;
      }
      sections.forEach(function (s) {
        var on = s.id === activeId;
        s.link.classList.toggle("is-current", on);
        if (on) s.link.setAttribute("aria-current", "location");
        else s.link.removeAttribute("aria-current");
      });
    }

    function onScroll() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
  }

  /* ---------------------------------------------------------------------
     2. Reveal on scroll — strictly opt-in so missing JS never hides content
     --------------------------------------------------------------------- */
  function initReveal() {
    if (prefersReduced() || !("IntersectionObserver" in window)) return;
    var items = qa(".reveal");
    if (!items.length) return;

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        observer.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -7% 0px", threshold: 0.06 });

    /* Ledger rows and audit checks tick in one after another (see --row). */
    qa(".ledger").forEach(function (list) {
      qa(".ledger__row", list).forEach(function (row, i) { row.style.setProperty("--row", String(i)); });
    });
    qa(".audit .checks").forEach(function (list) {
      qa("li", list).forEach(function (row, i) { row.style.setProperty("--row", String(i)); });
    });

    root.classList.add("reveal-ready");
    items.forEach(function (item) { observer.observe(item); });

    /* Safety net: if anything is still hidden after load (odd renderers,
       print, anchor jumps), show it rather than leaving a blank section. */
    window.setTimeout(function () {
      items.forEach(function (item) {
        if (item.classList.contains("is-in")) return;
        var rect = item.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) item.classList.add("is-in");
      });
    }, 2600);
  }

  /* ---------------------------------------------------------------------
     3. Zoom-fit tall static previews inside fixed-height stages
     --------------------------------------------------------------------- */
  /* Scale a static specimen down until it fits its fixed stage box. Width is
     frozen at the natural content width first (when content is wider than the
     box) so zooming never reflows text, then height/width are re-measured and
     zoom is stepped down until both fit. */
  function fitStage(stage, fitSelector, minZoom) {
    var fit = q(fitSelector, stage);
    if (!fit) return;
    fit.style.zoom = "";
    fit.style.width = "";
    var cs = window.getComputedStyle(stage);
    var padTop = parseFloat(cs.paddingTop) || 0;
    var padBottom = parseFloat(cs.paddingBottom) || 0;
    var padLeft = parseFloat(cs.paddingLeft) || 0;
    var padRight = parseFloat(cs.paddingRight) || 0;
    var availH = stage.clientHeight - padTop - padBottom - 4;
    var availW = stage.clientWidth - padLeft - padRight;
    if (availH <= 0 || availW <= 0) return;
    var first = fit.getBoundingClientRect();
    var natW = Math.max(first.width, fit.scrollWidth);
    if (natW > availW + 0.5) fit.style.width = Math.ceil(natW) + "px";
    var z = 1;
    for (var pass = 0; pass < 6; pass++) {
      var box = fit.getBoundingClientRect();
      if (box.height <= 0) break;
      var kH = box.height > availH + 0.5 ? availH / box.height : 1;
      var kW = box.width > availW + 0.5 ? availW / box.width : 1;
      var k = Math.min(kH, kW);
      if (k >= 0.995) break;
      z = Math.floor(z * k * 100) / 100;
      if (z < minZoom) { z = minZoom; fit.style.zoom = String(z); break; }
      fit.style.zoom = String(z);
    }
    if (z === 1) fit.style.zoom = "";
  }

  function fitAll(scope) {
    var area = scope || doc;
    qa(".pat__stage", area).forEach(function (stage) { fitStage(stage, ".pat__fit", 0.45); });
    qa(".fcard__stage--local", area).forEach(function (stage) { fitStage(stage, ".fcard__fit", 0.4); });
  }

  /* ---------------------------------------------------------------------
     4. Atlas — 44 style recipes as a roving-tabindex tablist + detail sheet
     --------------------------------------------------------------------- */
  function recipeHtml(r, total) {
    var colors = Array.isArray(r.colors) ? r.colors : [];
    var out = '<article class="recipe" data-recipe="' + esc(r.num) + '">';
    out += '<header class="recipe__head">';
    out += '<span class="recipe__num" aria-hidden="true">' + esc(r.num) + '</span>';
    out += '<div class="recipe__intro">';
    out += '<p class="recipe__kicker mono">Style recipe \u00b7 ' + esc(r.num) + ' of ' + total + '</p>';
    out += '<h3 class="recipe__name">' + esc(r.name) + '</h3>';
    out += '<p class="recipe__thesis">' + esc(r.thesis) + '</p>';
    out += '</div></header>';
    if (colors.length) {
      out += '<ul class="recipe__swatches" aria-label="Palette named in this recipe">';
      colors.forEach(function (c) {
        out += '<li><span class="recipe__swatch" style="--sw:' + esc(c) + '"></span>';
        out += '<span class="recipe__hex mono">' + esc(c) + '</span></li>';
      });
      out += '</ul>';
    }
    out += '<dl class="recipe__fields">';
    out += '<div class="recipe__field"><dt class="mono">Palette</dt><dd>' + esc(r.palette) + '</dd></div>';
    out += '<div class="recipe__field"><dt class="mono">Layout signature</dt><dd>' + esc(r.layout) + '</dd></div>';
    out += '<div class="recipe__field"><dt class="mono">Start from</dt><dd>' + esc(r.start) + '</dd></div>';
    out += '<div class="recipe__field"><dt class="mono">Avoid</dt><dd>' + esc(r.avoid) + '</dd></div>';
    out += '</dl>';
    out += '<footer class="recipe__foot mono"><span>Source \u00b7 research/refero/style-atlas.md</span>';
    out += '<a href="research/refero/style-atlas.md">Open the atlas <span aria-hidden="true">\u2197</span></a></footer>';
    out += '</article>';
    return out;
  }

  function initAtlas() {
    var recipes = window.DESIGN_ATLAS_RECIPES;
    var host = q("#atlas-names");
    var detail = q("#atlas-detail");
    if (!Array.isArray(recipes) || !recipes.length || !host || !detail) return;

    var total = recipes.length;
    var list = el("div", "atlas__tabs");
    list.setAttribute("role", "tablist");
    list.setAttribute("aria-label", "Style recipes");
    var buttons = [];
    var selected = -1;

    function select(index, moveFocus) {
      var i = ((index % total) + total) % total;
      selected = i;
      var r = recipes[i];
      buttons.forEach(function (b, k) {
        var on = k === i;
        b.setAttribute("aria-selected", on ? "true" : "false");
        b.tabIndex = on ? 0 : -1;
      });
      detail.setAttribute("aria-labelledby", "atlas-tab-" + r.num);
      detail.innerHTML = recipeHtml(r, total);
      if (moveFocus) {
        try { buttons[i].focus(); } catch (e) { /* ignore */ }
        try { buttons[i].scrollIntoView({ block: "nearest" }); } catch (e2) { /* ignore */ }
      }
    }

    recipes.forEach(function (r, i) {
      var btn = el("button", "atlas__tab");
      btn.type = "button";
      btn.id = "atlas-tab-" + r.num;
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", i === 0 ? "true" : "false");
      btn.setAttribute("aria-controls", "atlas-detail");
      btn.tabIndex = i === 0 ? 0 : -1;
      btn.appendChild(el("span", "mono", r.num));
      btn.appendChild(el("span", "atlas__tab-name", r.name));
      btn.addEventListener("click", function () { select(i, false); });
      buttons.push(btn);
      list.appendChild(btn);
    });

    list.addEventListener("keydown", function (event) {
      var key = event.key;
      var idx;
      if (key === "ArrowDown" || key === "ArrowRight") idx = selected + 1;
      else if (key === "ArrowUp" || key === "ArrowLeft") idx = selected - 1;
      else if (key === "Home") idx = 0;
      else if (key === "End") idx = total - 1;
      else return;
      event.preventDefault();
      select(idx, true);
    });

    host.innerHTML = "";
    host.appendChild(list);

    detail.setAttribute("role", "tabpanel");
    if (recipes[0]) {
      detail.setAttribute("aria-labelledby", "atlas-tab-" + recipes[0].num);
      selected = 0;
    }
  }

  /* ---------------------------------------------------------------------
     5. Pattern shelf — family filter chips over window.DESIGN_LOCAL_PATTERNS
     --------------------------------------------------------------------- */
  var ARROW_SVG = '<svg class="i-arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

  function initPatterns() {
    var data = window.DESIGN_LOCAL_PATTERNS;
    var grid = q("#pat-grid");
    var filter = q("#pat-filter");
    var status = q("#pat-status");
    if (!data || !Array.isArray(data.patterns) || !data.patterns.length || !grid || !filter || !status) return;

    var patterns = data.patterns;
    var total = patterns.length;
    var families = [];
    var byKey = {};
    patterns.forEach(function (p) {
      var key = String(p.familyLabel || p.family || "Other");
      if (!byKey[key]) {
        byKey[key] = { key: key, label: key, count: 0, items: [] };
        families.push(byKey[key]);
      }
      byKey[key].count += 1;
      byKey[key].items.push(p);
    });

    function cardHtml(p, i) {
      var states = p.states && p.states.length ? p.states.length : 0;
      return '<article class="pat is-enter" data-pattern="' + esc(p.id) + '" style="--i:' + (i % 10) + '">' +
        '<div class="pat__stage" aria-hidden="true" inert><div class="pat__fit">' + String(p.preview || "") + '</div></div>' +
        '<div class="pat__body">' +
          '<p class="pat__meta mono"><span>' + pad2(p.number) + '</span><span>' + esc(p.familyLabel) + '</span><span>' + states + ' states</span></p>' +
          '<a class="pat__hit" href="components.html#pattern-' + esc(p.id) + '">' +
            '<h3 class="pat__name">' + esc(p.name) + '</h3>' +
            '<p class="pat__desc">' + esc(p.desc) + '</p>' +
          '</a>' +
          '<span class="pat__arrow" aria-hidden="true">' + ARROW_SVG + '</span>' +
        '</div>' +
      '</article>';
    }

    /* Default view = the eight static specimens already in the markup: one per
       family. "All 52" and each family chip re-render the grid from data. */
    var FEATURED = ["toggle-chips", "search-input", "stat-figure", "glow-card", "browser-frame", "pricing-card", "agent-run-steps", "field-plate"];
    var featured = [];
    FEATURED.forEach(function (id) {
      for (var i = 0; i < patterns.length; i++) {
        if (patterns[i].id === id) { featured.push(patterns[i]); return; }
      }
    });
    if (featured.length < 8) featured = patterns.slice(0, 8);

    var chips = [];
    var current = "__featured";

    function show(key) {
      current = key;
      chips.forEach(function (b) {
        b.setAttribute("aria-pressed", b.getAttribute("data-family") === key ? "true" : "false");
      });
      var list;
      var note;
      if (key === "__featured") {
        list = featured;
        note = "one specimen from each family";
      } else if (key === "__all") {
        list = patterns;
        note = "all " + families.length + " families";
      } else {
        list = byKey[key] ? byKey[key].items : patterns;
        note = key + " family";
      }
      var html = "";
      for (var i = 0; i < list.length; i++) html += cardHtml(list[i], i);
      grid.innerHTML = html;
      status.textContent = "Showing " + list.length + " of " + total + " patterns \u2014 " + note;
      safe("fit-grid", function () { fitAll(grid); });
    }

    function chip(label, count, key, cls) {
      var b = el("button", "fchip" + (cls ? " " + cls : ""));
      b.type = "button";
      b.setAttribute("data-family", key);
      b.setAttribute("aria-pressed", key === current ? "true" : "false");
      b.innerHTML = esc(label) + ' <b>' + count + '</b>';
      b.addEventListener("click", function () { show(key); });
      chips.push(b);
      return b;
    }

    filter.innerHTML = "";
    filter.appendChild(chip("Highlights", featured.length, "__featured", "fchip--lead"));
    filter.appendChild(chip("All patterns", total, "__all", "fchip--lead"));
    var rule = el("span", "fchip__rule");
    rule.setAttribute("aria-hidden", "true");
    filter.appendChild(rule);
    families.forEach(function (f) { filter.appendChild(chip(f.label, f.count, f.key)); });

    show("__featured");
  }

  /* ---------------------------------------------------------------------
     6. Copy buttons — audit command + kick-off brief, with live status
     --------------------------------------------------------------------- */
  var COPIED_LABEL = {
    "#audit-cmd": "Audit command copied \u2014 paste it in PowerShell.",
    "#brief-text": "Brief copied \u2014 paste it into your agent."
  };

  function attachCopy(btn) {
    var sel = btn.getAttribute("data-copy");
    if (!sel) return;
    var label = q("span", btn);
    var idle = btn.getAttribute("data-copy-label") || (label ? label.textContent : "Copy");
    if (label) label.textContent = idle;
    var scope = btn.closest(".audit, .brief") || doc;
    var statusEl = q("[data-copy-status]", scope);
    var labelTimer = 0;
    var statusTimer = 0;

    btn.addEventListener("click", function () {
      var target = q(sel);
      var text = target ? String(target.textContent || "").trim() : "";
      if (!text) return;
      copyText(text).then(function (ok) {
        window.clearTimeout(labelTimer);
        if (label) label.textContent = ok ? "Copied" : "Copy failed";
        btn.classList.toggle("is-copied", !!ok);
        if (statusEl) {
          window.clearTimeout(statusTimer);
          statusEl.textContent = ok
            ? (COPIED_LABEL[sel] || "Copied to clipboard.")
            : "Clipboard blocked \u2014 select the text and press Ctrl+C.";
          statusTimer = window.setTimeout(function () { statusEl.textContent = ""; }, 4200);
        }
        labelTimer = window.setTimeout(function () {
          if (label) label.textContent = idle;
          btn.classList.remove("is-copied");
        }, 2000);
      });
    });
  }

  function initCopy() { qa("[data-copy]").forEach(attachCopy); }

  /* ---------------------------------------------------------------------
     7. Mobile drawer — modal navigation with focus trap + Escape
     --------------------------------------------------------------------- */
  function initDrawer() {
    var drawer = q("#drawer");
    var toggle = q("#menu-toggle");
    var closeBtn = q("#drawer-close");
    var panel = q("#drawer-panel");
    if (!drawer || !toggle || !panel) return;

    var outside = qa("#site-top, #main, .foot");
    var lastFocus = null;
    var isOpen = false;

    function items() {
      if (L && typeof L.focusables === "function") return L.focusables(panel);
      return qa('a[href], button:not([disabled])', panel);
    }

    function open() {
      if (isOpen) return;
      isOpen = true;
      lastFocus = doc.activeElement;
      drawer.hidden = false;
      root.classList.add("no-scroll");
      toggle.setAttribute("aria-expanded", "true");
      outside.forEach(function (node) { node.setAttribute("inert", ""); });
      if (closeBtn) closeBtn.focus();
      else panel.focus();
    }

    function close(restore) {
      if (!isOpen) return;
      isOpen = false;
      drawer.hidden = true;
      root.classList.remove("no-scroll");
      toggle.setAttribute("aria-expanded", "false");
      outside.forEach(function (node) { node.removeAttribute("inert"); });
      if (restore !== false) {
        if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
        else toggle.focus();
      }
    }

    toggle.addEventListener("click", function () {
      if (isOpen) close();
      else open();
    });
    if (closeBtn) closeBtn.addEventListener("click", function () { close(); });
    qa("[data-drawer-close]", drawer).forEach(function (node) {
      node.addEventListener("click", function () { close(); });
    });
    drawer.addEventListener("click", function (event) {
      var link = event.target && event.target.closest ? event.target.closest("a[href]") : null;
      if (link && isOpen) close(false);
    });

    doc.addEventListener("keydown", function (event) {
      if (!isOpen) return;
      if (event.key === "Escape" || event.key === "Esc") {
        event.preventDefault();
        close();
        return;
      }
      if (event.key === "Tab") {
        var list = items();
        if (!list.length) { event.preventDefault(); return; }
        var first = list[0];
        var last = list[list.length - 1];
        var active = doc.activeElement;
        if (event.shiftKey) {
          if (active === first || !panel.contains(active)) { event.preventDefault(); last.focus(); }
        } else if (active === last || !panel.contains(active)) {
          event.preventDefault();
          first.focus();
        }
      }
    });

    try {
      var wide = window.matchMedia("(min-width: 1061px)");
      var onChange = function (event) { if (event.matches) close(false); };
      if (typeof wide.addEventListener === "function") wide.addEventListener("change", onChange);
      else if (typeof wide.addListener === "function") wide.addListener(onChange);
    } catch (e) { /* ignore */ }
  }

  /* ---------------------------------------------------------------------
     8. Read-progress hairline (created here so it is never JS-only content)
     --------------------------------------------------------------------- */
  function initProgress() {
    if (prefersReduced()) return;
    var bar = el("div", "readbar");
    bar.setAttribute("aria-hidden", "true");
    doc.body.appendChild(bar);
    var ticking = false;
    function update() {
      ticking = false;
      var y = window.pageYOffset || root.scrollTop || 0;
      var max = Math.max(1, (root.scrollHeight || doc.body.scrollHeight) - window.innerHeight);
      var p = Math.max(0, Math.min(1, y / max));
      bar.style.setProperty("--read", p.toFixed(4));
      bar.classList.toggle("is-on", y > 12 && p < 0.995);
    }
    function onScroll() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
  }

  /* ---------------------------------------------------------------------
     9. Raw → rendered intro
     The <head> gate adds html.intro-on before first paint on every desktop
     page load (no stored flag: each visit gets the scene). landing.js then
     runs a short scene: two decorative actor cursors (they never replace the
     real pointer) redesign the unstyled hero in three beats — type, layout,
     details — while a HUD (selection box, prompt bubble, status chip)
     narrates. Nothing here is reachable without JS, and the finished page is
     the static document: after finishIntro() strips the intro classes, every
     rule in the intro layer stops matching.

     Guard rails: skipped for reduced motion, small windows and deep links
     (any hash); Skip button, Esc and a click on the scene finish instantly;
     resizing below the threshold aborts; a master failsafe ends the scene
     even if a step throws.
     --------------------------------------------------------------------- */
  var INTRO_MIN_W = 1100;
  var INTRO_MIN_H = 540;
  var INTRO_ABORT_W = 1040;
  var INTRO_ABORT_H = 500;
  var INTRO_FAILSAFE = 9000;
  var INTRO_CLASSES = ["intro-on", "intro-type", "intro-layout", "intro-detail"];
  var introState = null;

  function introRoomEnough() {
    return window.innerWidth >= INTRO_MIN_W && window.innerHeight >= INTRO_MIN_H;
  }

  function rectOf(node) {
    if (!node) return null;
    var r = node.getBoundingClientRect();
    return { x: r.left, y: r.top, w: r.width, h: r.height, right: r.right, bottom: r.bottom };
  }

  function stripIntro() {
    root.classList.remove(INTRO_CLASSES[0], INTRO_CLASSES[1], INTRO_CLASSES[2], INTRO_CLASSES[3], "intro-fit", "intro-measuring");
    try { root.style.removeProperty("--intro-z"); } catch (e1) { /* ignore */ }
    window.__diIntroArmed = false;
  }

  /* Fit the whole hero on screen while the scene plays. Tall windows keep the
     natural scale; short desktop windows (height under roughly 820px) get a
     --intro-z scale measured from the final layout so every beat stays visible.
     Runs synchronously before paint: the measuring classes never show. */
  function fitIntroStage() {
    var grid = q(".hero__grid");
    if (!grid) return 1;
    root.classList.add("intro-fit", "intro-measuring", "intro-type", "intro-layout", "intro-detail");
    try { root.style.setProperty("--intro-z", "1"); } catch (e1) { /* ignore */ }
    var g = grid.getBoundingClientRect();
    /* Keep 66px clear at the bottom so the Skip pill and status chip sit in
       clean space under the fitted hero instead of on top of it. */
    var avail = window.innerHeight - g.top - 66;
    var z = 1;
    if (g.height > 0 && avail < g.height) z = Math.max(0.5, avail / g.height);
    root.classList.remove("intro-measuring", "intro-type", "intro-layout", "intro-detail");
    if (z >= 0.995) {
      root.classList.remove("intro-fit");
      try { root.style.removeProperty("--intro-z"); } catch (e2) { /* ignore */ }
      return 1;
    }
    try { root.style.setProperty("--intro-z", z.toFixed(4)); } catch (e3) { /* ignore */ }
    return z;
  }

  function finishIntro(state, fade) {
    if (!state || state.done) return;
    state.done = true;
    state.timers.forEach(function (id) { window.clearTimeout(id); });
    state.timers.length = 0;
    if (state.safety) window.clearTimeout(state.safety);
    if (state.typer) window.clearInterval(state.typer);
    state.typer = 0;
    if (state.onKey) doc.removeEventListener("keydown", state.onKey, true);
    if (state.onResize) window.removeEventListener("resize", state.onResize);
    state.outside.forEach(function (node) { node.removeAttribute("inert"); });
    var fitActive = root.classList.contains("intro-fit");
    var heroGrid = q(".hero__grid");
    var beforeGrid = fitActive ? rectOf(heroGrid) : null;
    stripIntro();
    /* A shortened scene zooms back up to the page's real scale instead of
       snapping: FLIP the hero grid from its fitted rect to its final one. */
    if (fitActive && fade && beforeGrid && heroGrid && beforeGrid.w > 0 && typeof HTMLElement.prototype.animate === "function") {
      var afterGrid = rectOf(heroGrid);
      if (afterGrid && afterGrid.w > 0) {
        var gsx = beforeGrid.w / afterGrid.w;
        var gtx = beforeGrid.x - afterGrid.x;
        var gty = beforeGrid.y - afterGrid.y;
        try {
          heroGrid.animate(
            [
              { transformOrigin: "top left", transform: "translate(" + gtx.toFixed(1) + "px," + gty.toFixed(1) + "px) scale(" + gsx.toFixed(4) + ")" },
              { transformOrigin: "top left", transform: "none" }
            ],
            { duration: 520, easing: "cubic-bezier(0.16, 1, 0.3, 1)" }
          );
        } catch (e4) { /* the finished layout is already in place */ }
      }
    }
    /* Sections and footer were out of flow during the scene: re-run the
       scroll-driven features (scroll spy, progress hairline) on the final page. */
    try { window.dispatchEvent(new Event("scroll")); } catch (e3) { /* ignore */ }
    var hud = state.hud;
    if (hud) {
      hud.style.pointerEvents = "none";
      if (hud.parentNode) {
        if (fade) {
          /* When the hero zooms back up from a fitted scene, the overlays would
             sit at the old scale while the page moves: fade them out quickly. */
          var hudOut = fitActive ? 150 : 360;
          if (fitActive) {
            try { hud.style.transition = "opacity 0.15s linear"; } catch (e4) { /* CSS rule still applies */ }
          }
          hud.classList.add("is-out");
          window.setTimeout(function () { if (hud.parentNode) hud.parentNode.removeChild(hud); }, hudOut + 40);
        } else {
          hud.parentNode.removeChild(hud);
        }
      }
    }
    if (introState === state) introState = null;
    if (state.onDone) state.onDone();
  }

  function runIntro(onDone) {
    if (introState || prefersReduced() || !introRoomEnough()) return;
    var state = { done: false, timers: [], safety: 0, typer: 0, hud: null, outside: [], onDone: onDone || null, onKey: null, onResize: null };
    introState = state;

    var outside = qa("#site-top, #main, .foot, .skip-link");
    state.outside = outside;
    try { window.scrollTo(0, 0); } catch (e) { /* ignore */ }
    outside.forEach(function (node) { node.setAttribute("inert", ""); });
    stripIntro();
    root.classList.add("intro-on");
    fitIntroStage();

    var vw = window.innerWidth;
    var vh = window.innerHeight;

    /* ---- HUD ---- */
    var hud = el("div", "intro-hud");
    hud.setAttribute("data-intro-hud", "");

    var selectEl = el("div", "intro-select");
    selectEl.setAttribute("aria-hidden", "true");
    for (var si = 0; si < 4; si += 1) selectEl.appendChild(el("i"));
    var selectLabel = el("b");
    selectEl.appendChild(selectLabel);
    hud.appendChild(selectEl);

    var bubble = el("div", "intro-bubble");
    bubble.setAttribute("aria-hidden", "true");
    var bubbleWho = el("span", "intro-bubble__who");
    var bubbleLine = el("span", "intro-bubble__line");
    var bubbleText = el("span", "intro-bubble__text");
    var bubbleCaret = el("span", "intro-bubble__caret");
    bubbleLine.appendChild(bubbleText);
    bubbleLine.appendChild(bubbleCaret);
    bubble.appendChild(bubbleWho);
    bubble.appendChild(bubbleLine);
    hud.appendChild(bubble);

    var chipEl = el("div", "intro-chip");
    chipEl.setAttribute("aria-hidden", "true");
    chipEl.appendChild(el("span", "intro-chip__dot"));
    var chipText = el("span", "intro-chip__text", "Raw HTML \u00b7 0 / 3");
    chipEl.appendChild(chipText);
    hud.appendChild(chipEl);

    var skipBtn = el("button", "intro-skip");
    skipBtn.type = "button";
    skipBtn.appendChild(doc.createTextNode("Skip intro"));
    skipBtn.appendChild(el("span", "intro-skip__key", "Esc"));
    hud.appendChild(skipBtn);

    var GLYPH = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5.4 3.2 19 11.9l-6.4 1.3-2.9 6z"/></svg>';
    function actor(kind, label, x, y) {
      var node = el("div", "intro-cursor intro-cursor--" + kind);
      node.setAttribute("aria-hidden", "true");
      var glyph = el("span", "intro-cursor__glyph");
      glyph.innerHTML = GLYPH;
      node.appendChild(glyph);
      node.appendChild(el("span", "intro-cursor__tag", label));
      node.style.transform = "translate3d(" + Math.round(x) + "px," + Math.round(y) + "px,0)";
      hud.appendChild(node);
      return { node: node, x: x, y: y };
    }
    var dirActor = actor("designer", "Designer", vw * 0.3, vh + 46);
    var agentActor = actor("agent", "Agent", vw * 0.62, vh + 64);

    doc.body.appendChild(hud);
    state.hud = hud;
    void hud.offsetWidth;

    /* ---- Small helpers that only touch the HUD ---- */
    function at(ms, fn) {
      var id = window.setTimeout(function () {
        if (state.done) return;
        try { fn(); }
        catch (err) {
          if (window.console && typeof window.console.warn === "function") window.console.warn("intro step failed", err);
          finishIntro(state, true);
        }
      }, ms);
      state.timers.push(id);
    }

    function cursorTo(a, x, y, ms, ease) {
      var cx = Math.max(-40, Math.min(window.innerWidth + 40, x));
      var cy = Math.max(-40, Math.min(window.innerHeight + 40, y));
      a.x = cx;
      a.y = cy;
      a.node.style.transition = "transform " + ms + "ms " + (ease || "cubic-bezier(0.22, 0.9, 0.24, 1)") + ", opacity 240ms cubic-bezier(0.2, 0.8, 0.2, 1)";
      a.node.style.transform = "translate3d(" + Math.round(cx) + "px," + Math.round(cy) + "px,0)";
    }

    function press(a, on) { a.node.classList.toggle("is-press", !!on); }

    function selectOn(node, label, side) {
      var r = rectOf(node);
      if (!r) return;
      selectEl.style.left = Math.round(r.x - 6) + "px";
      selectEl.style.top = Math.round(r.y - 6) + "px";
      selectEl.style.width = Math.round(r.w + 12) + "px";
      selectEl.style.height = Math.round(r.h + 12) + "px";
      selectLabel.textContent = label + " \u00b7 " + Math.round(r.w) + " \u00d7 " + Math.round(r.h);
      selectEl.classList.toggle("is-left", side === "left");
      /* Near the bottom edge (or the Skip pill) the size label flips above. */
      selectEl.classList.toggle("is-above", r.bottom > window.innerHeight - 88);
      selectEl.classList.add("is-on");
    }
    function selectOff() { selectEl.classList.remove("is-on"); }

    function placeBubble(x, y, onLeft) {
      var w = bubble.offsetWidth || 280;
      var h = bubble.offsetHeight || 62;
      var left = onLeft ? x - w - 20 : x + 24;
      var top = y - h - 2;
      if (left < 12) left = 12;
      if (left + w > window.innerWidth - 12) left = window.innerWidth - w - 12;
      if (top < 12) top = y + 28;
      if (top + h > window.innerHeight - 72) top = window.innerHeight - h - 72;
      bubble.classList.toggle("is-left", !!onLeft);
      bubble.style.left = Math.round(left) + "px";
      bubble.style.top = Math.round(top) + "px";
    }

    function say(who, text, step) {
      if (state.typer) window.clearInterval(state.typer);
      bubbleWho.textContent = who;
      bubbleText.textContent = "";
      bubble.classList.add("is-on");
      var i = 0;
      state.typer = window.setInterval(function () {
        if (state.done) return;
        i += 1;
        bubbleText.textContent = text.slice(0, i);
        if (i >= text.length) {
          window.clearInterval(state.typer);
          state.typer = 0;
        }
      }, step || 20);
    }
    function hush() {
      if (state.typer) { window.clearInterval(state.typer); state.typer = 0; }
      bubble.classList.remove("is-on");
    }

    /* ---- Controls: skip, click anywhere on the scene, Esc, resize ---- */
    state.onKey = function (event) {
      if (state.done) return;
      if (event.key === "Escape" || event.key === "Esc") {
        event.preventDefault();
        finishIntro(state, true);
      } else if (event.key === "Tab") {
        event.preventDefault();
        try { skipBtn.focus({ preventScroll: true }); } catch (e2) { skipBtn.focus(); }
      }
    };
    state.onResize = function () {
      if (state.done) return;
      if (window.innerWidth < INTRO_ABORT_W || window.innerHeight < INTRO_ABORT_H) finishIntro(state, false);
    };
    doc.addEventListener("keydown", state.onKey, true);
    window.addEventListener("resize", state.onResize);
    hud.addEventListener("click", function () { finishIntro(state, true); });
    skipBtn.focus({ preventScroll: true });
    state.safety = window.setTimeout(function () { finishIntro(state, true); }, INTRO_FAILSAFE);

    /* ---- Timeline (ms from the raw frame) ---- */
    var EASE_SOFT = "cubic-bezier(0.22, 0.9, 0.24, 1)";
    var EASE_DRAG = "cubic-bezier(0.16, 1, 0.3, 1)";

    at(70, function () {
      dirActor.node.classList.add("is-on");
      cursorTo(dirActor, vw * 0.3, vh * 0.44, 720, EASE_SOFT);
    });
    at(150, function () {
      agentActor.node.classList.add("is-on");
      cursorTo(agentActor, vw * 0.56, vh * 0.36, 780, EASE_SOFT);
    });

    /* Beat 1 — the agent selects the headline and sets the type. */
    at(830, function () {
      var m = rectOf(q(".hero__serif")) || rectOf(q("#hero-title"));
      if (m) cursorTo(agentActor, m.right - 30, m.y + m.h * 0.62, 480, EASE_SOFT);
    });
    at(1310, function () {
      press(agentActor, true);
      selectOn(q(".hero__serif"), "Headline", "left");
      placeBubble(agentActor.x, agentActor.y, false);
      say("Agent", "Set the type \u2014 bold sans, serif accent.", 20);
      at(170, function () { press(agentActor, false); });
    });
    at(1560, function () {
      root.classList.add("intro-type");
      chipText.textContent = "Pass 1 / 3 \u00b7 Type set";
      selectOn(q(".hero__serif"), "Headline", "left");
      at(80, function () {
        var serif = q(".hero__serif");
        var h = rectOf(serif);
        if (!h) return;
        selectOn(serif, "Headline", "left");
        cursorTo(agentActor, h.right - 44, h.y + h.h * 0.5, 460, EASE_SOFT);
        placeBubble(h.right + 6, h.y + h.h * 0.3, false);
      });
    });
    at(2080, function () { hush(); });
    at(2260, function () { selectOff(); });

    /* Beat 2 — the designer drags the proof sheet into the second column. */
    at(2240, function () {
      var s = rectOf(q(".sheet"));
      if (s) cursorTo(dirActor, s.x + 78, s.y + 36, 560, EASE_SOFT);
      chipText.textContent = "Pass 2 / 3 \u00b7 Layout set";
      at(150, function () {
        placeBubble(dirActor.x, dirActor.y, false);
        say("Designer", "Two columns \u2014 proof beside the pitch.", 20);
      });
    });
    at(2900, function () {
      var sheet = q(".sheet");
      var copy = q(".hero__copy");
      var beforeS = rectOf(sheet);
      var beforeC = rectOf(copy);
      press(dirActor, true);
      root.classList.add("intro-layout");
      var afterS = rectOf(sheet);
      var afterC = rectOf(copy);
      var canAnimate = typeof HTMLElement.prototype.animate === "function";
      /* The fitted hero is a scaled ancestor: viewport deltas become local
         translate values by dividing by its scale. */
      var fitZ = parseFloat(root.style.getPropertyValue("--intro-z")) || 1;
      if (canAnimate && sheet && beforeS && afterS) {
        sheet.animate(
          [{ transform: "translate(" + ((beforeS.x - afterS.x) / fitZ) + "px," + ((beforeS.y - afterS.y) / fitZ) + "px)" }, { transform: "none" }],
          { duration: 640, easing: EASE_DRAG }
        );
        cursorTo(dirActor, afterS.x + 78, afterS.y + 36, 640, EASE_DRAG);
        if (copy && beforeC && afterC) {
          var cdx = beforeC.x - afterC.x;
          var cdy = beforeC.y - afterC.y;
          if (Math.abs(cdx) + Math.abs(cdy) > 2) {
            copy.animate([{ transform: "translate(" + (cdx / fitZ) + "px," + (cdy / fitZ) + "px)" }, { transform: "none" }], { duration: 640, easing: EASE_DRAG });
          }
        }
      } else if (afterS) {
        cursorTo(dirActor, afterS.x + 78, afterS.y + 36, 640, EASE_DRAG);
      }
      at(680, function () { press(dirActor, false); });
    });
    at(2920, function () {
      cursorTo(agentActor, vw * 0.7, vh * 0.72, 760, EASE_SOFT);
    });
    at(3440, function () { hush(); });

    /* Beat 3 — the agent stamps the proof and inks the details. */
    at(3540, function () {
      var st = rectOf(q(".sheet__stamp"));
      if (st) cursorTo(agentActor, st.x + st.w * 0.46, st.y + st.h * 0.6, 460, EASE_SOFT);
      chipText.textContent = "Pass 3 / 3 \u00b7 Details set";
      at(130, function () {
        placeBubble(agentActor.x, agentActor.y, true);
        say("Agent", "Stamp it and ink the strip.", 19);
      });
    });
    at(4180, function () {
      press(agentActor, true);
      root.classList.add("intro-detail");
      selectOn(q(".sheet__foot .pal"), "Palette");
      at(160, function () { press(agentActor, false); });
      at(330, function () { selectOn(q(".sheet__stamp"), "Stamp"); });
      at(900, function () { selectOff(); });
    });
    at(4420, function () { hush(); });
    at(4600, function () {
      chipText.textContent = "Ready \u00b7 3 / 3";
      cursorTo(dirActor, dirActor.x + 64, dirActor.y + 84, 320, EASE_SOFT);
      cursorTo(agentActor, agentActor.x + 44, agentActor.y - 40, 320, EASE_SOFT);
    });
    at(4880, function () {
      dirActor.node.classList.remove("is-on");
      agentActor.node.classList.remove("is-on");
    });
    at(4980, function () { finishIntro(state, true); });
  }

  function initIntro() {
    window.__diIntroBooted = true;
    if (window.__diIntroTimer) {
      window.clearTimeout(window.__diIntroTimer);
      window.__diIntroTimer = 0;
    }
    var replayBtn = q("[data-intro-replay]");

    function syncReplay() {
      if (!replayBtn) return;
      var ok = introRoomEnough() && !prefersReduced() && !root.classList.contains("intro-on") && !introState;
      replayBtn.hidden = !ok;
    }

    if (replayBtn) {
      replayBtn.addEventListener("click", function () {
        if (introState || prefersReduced() || !introRoomEnough()) return;
        runIntro(syncReplay);
      });
    }
    window.addEventListener("resize", syncReplay);
    syncReplay();

    if (!root.classList.contains("intro-on")) return;
    if (prefersReduced() || !introRoomEnough()) {
      stripIntro();
      syncReplay();
      return;
    }
    runIntro(syncReplay);
  }

  /* ---------------------------------------------------------------------
     Boot
     --------------------------------------------------------------------- */
  function init() {
    safe("theme", function () { if (L && typeof L.initTheme === "function") L.initTheme(); });
    safe("header", initHeader);
    safe("reveal", initReveal);
    safe("atlas", initAtlas);
    safe("patterns", initPatterns);
    safe("copy", initCopy);
    safe("drawer", initDrawer);
    safe("intro", initIntro);
    safe("progress", initProgress);
    safe("fit", function () { fitAll(doc); });

    var fitTimer = 0;
    window.addEventListener("resize", function () {
      window.clearTimeout(fitTimer);
      fitTimer = window.setTimeout(function () { safe("fit-resize", function () { fitAll(doc); }); }, 140);
    });
    window.addEventListener("load", function () { safe("fit-load", function () { fitAll(doc); }); });
    try {
      if (doc.fonts && doc.fonts.ready && typeof doc.fonts.ready.then === "function") {
        doc.fonts.ready.then(function () { safe("fit-fonts", function () { fitAll(doc); }); });
      }
    } catch (e) { /* ignore */ }

    if (failures.length) root.setAttribute("data-landing-error", failures.join(" "));
    else root.removeAttribute("data-landing-error");
    window.__diLandingReady = true;
  }

  if (L && typeof L.onReady === "function") L.onReady(init);
  else if (doc.readyState === "loading") doc.addEventListener("DOMContentLoaded", init, { once: true });
  else init();
})();
