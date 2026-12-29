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
