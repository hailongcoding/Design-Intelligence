/* --------------------------------------------------------------------------
   Design Intelligence - Library engine
   --------------------------------------------------------------------------
   One classic script (file:// safe) drives every view inside the main column:

     Explore      all 1,245 entries in one grid
     Collection   one collection with family tabs (React Bits style)
     Detail       one component: Preview | Code, docs, previous / next

   The left rail is a real tree: Explore all -> collection -> family -> item.
   Clicking a collection or family navigates; its chevron expands or collapses
   the branch; item leaves open the in-main detail view.

   Routes are plain hashes so Back / Forward, reload and deep links work:
     #explore  (#catalogue and empty hash are aliases)
     #collection/<site>[/<family-slug>]   (#how is an alias for #collection/di)
     #pattern-<pattern-id>
     #source/<site>/<slug>

   This file is lexed by scripts/audit.ps1 check 13, whose delimiter scanner
   does not understand regex literals: build every pattern with new RegExp.
   -------------------------------------------------------------------------- */
(function () {
  "use strict";

  var root = document.documentElement;
  var catalog = window.DESIGN_SOURCE_CATALOG || { meta: {}, sites: [], entries: [] };
  var rawEntries = catalog.entries || [];
  var catalogSites = catalog.sites || [];
  var localData = window.DESIGN_LOCAL_PATTERNS || { meta: {}, patterns: [] };
  var localPatterns = localData.patterns || [];
  var totals = (catalog.meta && catalog.meta.totals) || {};

  var PAGE_SIZE = 24;
  var MAX_ACTIVE = 2;
  var MOBILE_QUERY = "(max-width: 1000px)";

  /* ------------------------------------------------------------ helpers */

  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }
  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined && text !== null) node.textContent = String(text);
    return node;
  }
  function setText(id, value) {
    var node = document.getElementById(id);
    if (node) node.textContent = value === undefined || value === null ? "" : String(value);
  }
  function pad2(n) { return n < 10 ? "0" + n : String(n); }
  function formatNumber(n) {
    var s = String(Math.round(Number(n) || 0));
    var neg = s.charAt(0) === "-";
    if (neg) s = s.slice(1);
    var out = "";
    while (s.length > 3) { out = "," + s.slice(-3) + out; s = s.slice(0, -3); }
    return (neg ? "-" : "") + s + out;
  }
  function formatBytes(bytes) {
    if (!bytes && bytes !== 0) return "";
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1048576) return (bytes / 1024).toFixed(bytes < 10240 ? 1 : 0) + " KB";
    return (bytes / 1048576).toFixed(1) + " MB";
  }
  function debounce(fn, ms) {
    var timer = null;
    return function () {
      var args = arguments;
      var self = this;
      if (timer) clearTimeout(timer);
      timer = setTimeout(function () { timer = null; fn.apply(self, args); }, ms);
    };
  }
  function slugify(text) {
    return String(text || "").toLowerCase()
      .replace(new RegExp("[^a-z0-9]+", "g"), "-")
      .replace(new RegExp("^-+|-+$", "g"), "");
  }
  function decodePart(text) {
    try { return decodeURIComponent(text); } catch (error) { return text; }
  }
  function escapeHtml(text) {
    return String(text === undefined || text === null ? "" : text)
      .replace(new RegExp("&", "g"), "&amp;")
      .replace(new RegExp("<", "g"), "&lt;")
      .replace(new RegExp(">", "g"), "&gt;")
      .replace(new RegExp("\"", "g"), "&quot;")
      .replace(new RegExp("'", "g"), "&#39;");
  }
  function truncate(text, max) {
    var s = String(text || "");
    if (s.length <= max) return s;
    return s.slice(0, Math.max(0, max - 1)) + "\u2026";
  }
  function safeExternal(url) {
    var s = String(url || "").trim();
    if (s.indexOf("https://") === 0 || s.indexOf("http://") === 0) return s;
    return "";
  }

  /* ----------------------------------------------------------- taxonomy */

  var DI_META = {
    id: "di",
    label: "Design Intelligence",
    url: "",
    repo: "",
    license: "",
    licenseFile: "",
    note: "The repository's own pattern library: 52 working specimens in 8 families, built from four stylesheets and plain HTML. Each opens a live, interactive specimen, its markup recipe, the states it covers and its accessibility contract. This is the repo's own work and the only code here presented as such."
  };

  var siteLabel = { di: DI_META.label };
  var siteById = { di: DI_META };
  catalogSites.forEach(function (site) {
    siteLabel[site.id] = site.label || site.id;
    siteById[site.id] = site;
  });

  /* ------------------------------------------------ unified item index */

  var items = [];
  var byUid = {};
  var byLocalId = {};
  var siteCounts = {};
  var kindCounts = {};
  var familiesBySite = {};

  function pushFamily(siteId, label, item) {
    if (!label) return "";
    var slug = slugify(label) || "general";
    var list = familiesBySite[siteId] || (familiesBySite[siteId] = []);
    var fam = null;
    for (var i = 0; i < list.length; i++) { if (list[i].slug === slug) { fam = list[i]; break; } }
    if (!fam) { fam = { slug: slug, label: label, count: 0, items: [] }; list.push(fam); }
    fam.count++;
    fam.items.push(item);
    return slug;
  }

  localPatterns.forEach(function (p, index) {
    var item = {
      uid: "pattern:" + p.id,
      type: "local",
      id: p.id,
      site: "di",
      slug: p.id,
      name: p.name,
      kind: "pattern",
      categoryId: "in-house",
      originalCategory: p.familyLabel || "",
      description: p.desc || "",
      pm: "local",
      number: p.number || "",
      family: p.family || "",
      familyLabel: p.familyLabel || "",
      tags: p.tags || [],
      states: p.states || [],
      when: p.when || "",
      a11y: p.a11y || "",
      provenance: p.source || "",
      related: p.related || [],
      code: p.code || "",
      preview: p.preview || "",
      order: index,
      familySlug: ""
    };
    item.familySlug = pushFamily("di", item.originalCategory, item);
    items.push(item);
    byUid[item.uid] = item;
    byLocalId[item.id] = item;
  });

  rawEntries.forEach(function (e, index) {
    var item = {};
    for (var key in e) {
      if (Object.prototype.hasOwnProperty.call(e, key)) item[key] = e[key];
    }
    item.uid = "source:" + e.id;
    item.type = "source";
    item.raw = e;
    item.originalCategory = e.category || "";
    item.order = localPatterns.length + index;
    item.familySlug = pushFamily(e.site, item.originalCategory, item);
    items.push(item);
    byUid[item.uid] = item;
  });

  items.forEach(function (item) {
    siteCounts[item.site] = (siteCounts[item.site] || 0) + 1;
    var k = item.kind || "component";
    kindCounts[k] = (kindCounts[k] || 0) + 1;
  });

  var collections = [{ id: "di", label: DI_META.label, count: siteCounts.di || 0, index: 1 }];
  catalogSites.forEach(function (s) {
    if (!(siteCounts[s.id] > 0)) return;
    collections.push({ id: s.id, label: s.label || s.id, count: siteCounts[s.id], index: collections.length + 1 });
  });
  var collectionBySite = {};
  collections.forEach(function (c) { collectionBySite[c.id] = c; });

  var KIND_LABEL = {
    component: "Component", block: "Block", hook: "Hook", lib: "Library", shader: "Shader",
    wrapper: "Wrapper", module: "Module", effect: "Effect", plugin: "Plugin", pattern: "In-house pattern"
  };
  function kindLabel(kind) {
    return KIND_LABEL[kind] || (kind ? kind.charAt(0).toUpperCase() + kind.slice(1) : "Other");
  }

  function familyFor(siteId, slug) {
    var list = familiesBySite[siteId] || [];
    for (var i = 0; i < list.length; i++) { if (list[i].slug === slug) return list[i]; }
    return null;
  }
  function hasSubtabs(siteId) {
    return (familiesBySite[siteId] || []).length > 1;
  }
  /* Canonical family context for a component: multi-family collections only. */
  function familySlugFor(item) {
    if (!item.familySlug) return "";
    if (!hasSubtabs(item.site)) return "";
    return familyFor(item.site, item.familySlug) ? item.familySlug : "";
  }
  function collectionHash(siteId, subtab) {
    var h = "#collection/" + encodeURIComponent(siteId);
    if (subtab && subtab !== "all") h += "/" + encodeURIComponent(subtab);
    return h;
  }
  function itemHash(item) {
    if (item.type === "local") return "#pattern-" + item.id;
    return "#source/" + item.id.split("/").map(encodeURIComponent).join("/");
  }

  /* -------------------------------------------------------------- state */

  var state = {
    view: "explore",     // explore | collection | detail
    site: "all",         // "all" or collection id (also detail context)
    subtab: "all",       // family slug or "all"
    kind: "all",
    live: false,
    sort: "curated",     // curated | name | live
    shown: PAGE_SIZE,
    q: "",
    filtered: [],
    currentUid: null
  };

  var grid = null;
  var emptyState = null;
  var moreWrap = null;
  var moreNote = null;
  var countEl = null;
  var chipsEl = null;
  var liveRegion = null;
  var searchInput = null;
  var searchClear = null;
  var liveInput = null;
  var kindSelect = null;
  var sortSelect = null;
  var resetBtn = null;
  var treeEl = null;
  var treeExplore = null;
  var leafLinks = {};
  var treeItemsLoaded = {};
  var expandedSites = {};
  var expandedFamilies = {};
  var lastHashHandled = null;
  var lastHandledInitialized = false;
  var currentLeaf = null;

  /* -------------------------------------------------------------- theme */

  function initTheme() {
    var toggles = $$("[data-theme-toggle]");
    if (!toggles.length) return;
    function sync() {
      var dark = root.getAttribute("data-theme") === "dark";
      var label = dark ? "Switch to light theme" : "Switch to dark theme";
      toggles.forEach(function (btn) {
        btn.setAttribute("aria-pressed", dark ? "true" : "false");
        btn.setAttribute("aria-label", label);
        btn.setAttribute("title", label);
      });
      var meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute("content", dark ? "#101114" : "#f7f4ee");
    }
    toggles.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var dark = root.getAttribute("data-theme") === "dark";
        root.setAttribute("data-theme", dark ? "light" : "dark");
        try { localStorage.setItem("di-theme", dark ? "light" : "dark"); } catch (error) { /* file:// */ }
        sync();
      });
    });
    sync();
  }

  /* ---------------------------------------------------------- clipboard */

  function legacyCopy(text) {
    var area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.top = "-1000px";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (error) { ok = false; }
    area.remove();
    return ok;
  }
  function copyText(text) {
    var value = String(text === undefined || text === null ? "" : text);
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(value).then(function () { return true; }, function () { return legacyCopy(value); });
    }
    return Promise.resolve(legacyCopy(value));
  }

  /* -------------------------------------------------------- code colours */

  var HL_RE = new RegExp(
    "(\\/\\/[^\\n]*|\\/\\*[\\s\\S]*?\\*\\/|<!--[\\s\\S]*?-->)|" +
    "(\"(?:[^\"\\\\\\n]|\\\\.)*\"|'(?:[^'\\\\\\n]|\\\\.)*'|`(?:[^`\\\\]|\\\\.)*`)|" +
    "\\b(import|export|from|const|let|var|function|return|if|else|for|while|new|class|extends|default|async|await|typeof|instanceof|interface|type|enum|as|implements|true|false|null|undefined|this|void|yield|switch|case|break|continue|throw|try|catch|finally|delete|in|of|static|readonly|public|private|protected|declare|namespace)\\b|" +
    "\\b(\\d[\\w.]*)\\b|" +
    "\\b([A-Z][A-Za-z0-9_]*)\\b", "g");

  function highlight(code) {
    var out = "";
    var last = 0;
    var m;
    HL_RE.lastIndex = 0;
    while ((m = HL_RE.exec(code))) {
      if (!m[0].length) { HL_RE.lastIndex++; continue; }
      out += escapeHtml(code.slice(last, m.index));
      var cls = m[1] ? "tk-c" : m[2] ? "tk-s" : m[3] ? "tk-k" : m[4] ? "tk-n" : "tk-t";
      out += '<span class="' + cls + '">' + escapeHtml(m[0]) + "</span>";
      last = m.index + m[0].length;
    }
    out += escapeHtml(code.slice(last));
    return out;
  }

  /* --------------------------------------------------------- tree: build */

  var CHEVRON = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>';

  function buildTree() {
    if (!treeEl) return;
    treeEl.innerHTML = "";
    leafLinks = {};
    treeItemsLoaded = {};

    collections.forEach(function (col) {
      var li = el("li", "tree__site");
      li.setAttribute("data-site", col.id);
      li.setAttribute("data-label", col.label);

      var row = el("div", "tree__row tree__row--site");
      var toggle = el("button", "tree__toggle");
      toggle.type = "button";
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-controls", "tree-children-" + col.id);
      toggle.setAttribute("aria-label", "Show families in " + col.label);
      toggle.innerHTML = CHEVRON;

      var link = document.createElement("a");
      link.className = "tree__link tree__link--site";
      link.href = collectionHash(col.id, "all");
      link.setAttribute("data-site-link", col.id);
      var name = el("span", "tree__label", col.label);
      var count = el("span", "tree__count mono", formatNumber(col.count));
      link.appendChild(name);
      link.appendChild(count);
      link.setAttribute("title", col.label + " - " + formatNumber(col.count) + " entries");

      row.appendChild(toggle);
      row.appendChild(link);
      li.appendChild(row);

      var kids = el("ul", "tree__children tree__children--families");
      kids.id = "tree-children-" + col.id;
      kids.hidden = true;

      (familiesBySite[col.id] || []).forEach(function (fam) {
        var fli = el("li", "tree__family");
        fli.setAttribute("data-site", col.id);
        fli.setAttribute("data-family", fam.slug);

        var frow = el("div", "tree__row tree__row--family");
        var ftog = el("button", "tree__toggle tree__toggle--sm");
        ftog.type = "button";
        ftog.setAttribute("aria-expanded", "false");
        ftog.setAttribute("aria-controls", "tree-items-" + col.id + "-" + fam.slug);
        ftog.setAttribute("aria-label", "Show " + fam.label + " items in " + col.label);
        ftog.innerHTML = CHEVRON;

        var flink = document.createElement("a");
        flink.className = "tree__link tree__link--family";
        flink.href = collectionHash(col.id, hasSubtabs(col.id) ? fam.slug : "all");
        flink.setAttribute("data-family-link", col.id + "/" + fam.slug);
        flink.appendChild(el("span", "tree__label", fam.label));
        flink.appendChild(el("span", "tree__count mono", formatNumber(fam.count)));
        flink.setAttribute("title", fam.label + " - " + formatNumber(fam.count) + " entries");

        frow.appendChild(ftog);
        frow.appendChild(flink);
        fli.appendChild(frow);

        var fitems = el("ul", "tree__children tree__children--items");
        fitems.id = "tree-items-" + col.id + "-" + fam.slug;
        fitems.hidden = true;
        fli.appendChild(fitems);

        kids.appendChild(fli);
      });

      li.appendChild(kids);
      treeEl.appendChild(li);
    });
  }

  function siteNode(siteId) {
    if (!treeEl) return null;
    return treeEl.querySelector('.tree__site[data-site="' + siteId + '"]');
  }
  function familyNode(siteId, slug) {
    if (!treeEl) return null;
    return treeEl.querySelector('.tree__family[data-site="' + siteId + '"][data-family="' + slug + '"]');
  }

  function setSiteOpen(siteId, open) {
    expandedSites[siteId] = !!open;
    var li = siteNode(siteId);
    var kids = document.getElementById("tree-children-" + siteId);
    if (!li || !kids) return;
    kids.hidden = !open;
    li.classList.toggle("is-open", !!open);
    var toggle = li.querySelector(".tree__toggle");
    if (toggle) {
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", (open ? "Hide families in " : "Show families in ") + (li.getAttribute("data-label") || siteId));
    }
  }

  function loadFamilyItems(siteId, slug, listEl) {
    var key = siteId + "/" + slug;
    if (treeItemsLoaded[key]) return;
    treeItemsLoaded[key] = true;
    var fam = familyFor(siteId, slug);
    if (!fam || !listEl) return;
    var frag = document.createDocumentFragment();
    fam.items.forEach(function (item) {
      var li = el("li", "tree__item");
      var a = document.createElement("a");
      a.className = "tree__item-link";
      a.href = itemHash(item);
      a.setAttribute("data-uid", item.uid);
      a.setAttribute("title", item.name);
      a.appendChild(el("span", "tree__item-name", item.name));
      li.appendChild(a);
      leafLinks[item.uid] = a;
      frag.appendChild(li);
    });
    listEl.appendChild(frag);
  }

  function setFamilyOpen(siteId, slug, open) {
    var key = siteId + "/" + slug;
    expandedFamilies[key] = !!open;
    var li = familyNode(siteId, slug);
    var kids = document.getElementById("tree-items-" + siteId + "-" + slug);
    if (!li || !kids) return;
    if (open) {
      setSiteOpen(siteId, true, true);
      loadFamilyItems(siteId, slug, kids);
    }
    kids.hidden = !open;
    li.classList.toggle("is-open", !!open);
    var toggle = li.querySelector(".tree__toggle");
    if (toggle) {
      var fam = familyFor(siteId, slug);
      var label = (fam && fam.label) || slug;
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", (open ? "Hide " : "Show ") + label + " items");
    }
  }

  function onTreeClick(event) {
    var t = event.target;
    if (!t || !t.closest) return;
    var toggle = t.closest(".tree__toggle");
    if (toggle) {
      event.preventDefault();
      var fli = toggle.closest(".tree__family");
      var sli = toggle.closest(".tree__site");
      if (!sli) return;
      var siteId = sli.getAttribute("data-site");
      if (fli) {
        var slug = fli.getAttribute("data-family");
        setFamilyOpen(siteId, slug, !expandedFamilies[siteId + "/" + slug]);
      } else {
        setSiteOpen(siteId, !expandedSites[siteId]);
      }
      return;
    }
    var link = t.closest("a");
    if (!link) return;
    var famAttr = link.getAttribute("data-family-link");
    if (famAttr) {
      var at = famAttr.indexOf("/");
      var site = famAttr.slice(0, at);
      var famSlug = famAttr.slice(at + 1);
      setSiteOpen(site, true, true);
      setFamilyOpen(site, famSlug, true);
      return;
    }
    var siteAttr = link.getAttribute("data-site-link");
    if (siteAttr) setSiteOpen(siteAttr, true, true);
  }

  function scrollActiveTreeIntoView() {
    if (!treeEl) return;
    if (window.innerWidth <= 1000) return;
    var target = currentLeaf || treeEl.querySelector('.tree__link[aria-current="page"]');
    if (!target || !target.scrollIntoView) return;
    try { target.scrollIntoView({ block: "nearest", inline: "nearest" }); } catch (error) { /* older engines */ }
  }

  function syncTree() {
    if (treeEl) {
      $$("[aria-current]", treeEl).forEach(function (n) { n.removeAttribute("aria-current"); });
      $$(".tree__item.is-current", treeEl).forEach(function (n) { n.classList.remove("is-current"); });
      $$(".tree__row.is-ancestor", treeEl).forEach(function (n) { n.classList.remove("is-ancestor"); });
    }
    currentLeaf = null;
    if (treeExplore) {
      if (state.view === "explore") treeExplore.setAttribute("aria-current", "page");
    }
    if (state.view === "explore") return;

    if (state.view === "collection") {
      var colLink = treeEl ? treeEl.querySelector('.tree__link--site[data-site-link="' + state.site + '"]') : null;
      if (colLink) colLink.setAttribute("aria-current", state.subtab === "all" ? "page" : "true");
      setSiteOpen(state.site, true, true);
      if (state.subtab !== "all") {
        setFamilyOpen(state.site, state.subtab, true);
        var famLink = treeEl ? treeEl.querySelector('.tree__link--family[data-family-link="' + state.site + "/" + state.subtab + '"]') : null;
        if (famLink) famLink.setAttribute("aria-current", "page");
      }
      scrollActiveTreeIntoView();
      return;
    }

    var item = byUid[state.currentUid];
    if (!item) return;
    setSiteOpen(item.site, true, true);
    if (item.familySlug) setFamilyOpen(item.site, item.familySlug, true);
    var leaf = leafLinks[item.uid];
    if (leaf) {
      leaf.setAttribute("aria-current", "page");
      currentLeaf = leaf;
      if (leaf.parentNode) leaf.parentNode.classList.add("is-current");
    }
    scrollActiveTreeIntoView();
  }

  /* -------------------------------------------------- search and filters */

  function haystackFor(item) {
    var parts;
    if (item.type === "local") {
      parts = [
        item.name, item.id, item.number, "design intelligence in-house pattern",
        "Design Intelligence", item.familyLabel, item.family,
        item.description, item.when, item.a11y, item.provenance,
        (item.tags || []).join(" "), (item.states || []).join(" "), (item.related || []).join(" ")
      ];
    } else {
      parts = [
        item.name, item.slug, item.id, "source extracted",
        siteLabel[item.site] || item.site, item.originalCategory || "",
        item.kind || "", item.description || "", item.registryType || "",
        (item.deps || []).join(" "),
        (item.files || []).map(function (f) { return f.n; }).join(" ")
      ];
    }
    return parts.join(" ").toLowerCase();
  }

  function computeFiltered() {
    var q = state.q.trim().toLowerCase();
    var tokens = q ? q.split(new RegExp("\\s+")) : [];
    var out = [];
    for (var i = 0; i < items.length; i++) {
      var item = items[i];
      if (state.site !== "all" && item.site !== state.site) continue;
      if (state.subtab !== "all" && familySlugFor(item) !== state.subtab) continue;
      if (state.kind !== "all" && (item.kind || "component") !== state.kind) continue;
      if (state.live && !(item.pm === "live" || item.pm === "local")) continue;
      if (tokens.length) {
        var hay = item._hay || (item._hay = haystackFor(item));
        var ok = true;
        for (var t = 0; t < tokens.length; t++) { if (hay.indexOf(tokens[t]) < 0) { ok = false; break; } }
        if (!ok) continue;
      }
      out.push(item);
    }
    if (state.sort === "name") {
      out.sort(function (a, b) { return a.name.localeCompare(b.name, "en", { sensitivity: "base" }) || a.order - b.order; });
    } else if (state.sort === "live") {
      var rank = { local: 0, live: 0, cover: 1, none: 2 };
      out.sort(function (a, b) { return rank[a.pm] - rank[b.pm] || a.order - b.order; });
    } else {
      out.sort(function (a, b) { return a.order - b.order; });
    }
    return out;
  }

  function searchChrome() {
    if (searchClear) searchClear.hidden = !(searchInput && searchInput.value.length);
  }
  function clearSearchOnly() {
    state.q = "";
    if (searchInput) searchInput.value = "";
    searchChrome();
  }
  function clearFacets() {
    state.q = "";
    state.kind = "all";
    state.live = false;
    if (searchInput) searchInput.value = "";
    if (liveInput) liveInput.checked = false;
    if (kindSelect) kindSelect.value = "all";
    searchChrome();
  }
  function syncControls() {
    if (searchInput && searchInput.value !== state.q) searchInput.value = state.q;
    if (liveInput) liveInput.checked = !!state.live;
    if (kindSelect) kindSelect.value = state.kind;
    if (sortSelect) sortSelect.value = state.sort;
    searchChrome();
    if (resetBtn) {
      var dirty = !!(state.q || state.live || state.kind !== "all" || state.sort !== "curated");
      resetBtn.disabled = !dirty;
    }
  }

  function forceRoute(hash) {
    if (location.hash === hash) {
      lastHashHandled = null;
      lastHandledInitialized = false;
      routeFromLocation(false);
    } else {
      location.hash = hash;
    }
  }

  function applyFilters(resetShown) {
    if (state.view === "detail") return;
    state.filtered = computeFiltered();
    if (resetShown !== false) state.shown = PAGE_SIZE;
    renderGrid(true);
    renderChips();
    syncControls();
  }

  function afterFacetChange() {
    if (state.view === "detail") {
      var target = state.site === "all" ? "#explore" : collectionHash(state.site, state.subtab);
      state.currentUid = null;
      forceRoute(target);
      return;
    }
    applyFilters(true);
  }

  function setSearch(value) {
    state.q = value || "";
    if (searchInput && searchInput.value !== state.q) searchInput.value = state.q;
    searchChrome();
    if (state.view !== "explore") {
      state.site = "all";
      state.subtab = "all";
      state.currentUid = null;
      forceRoute("#explore");
    } else {
      applyFilters(true);
    }
  }

  function clearFilters() {
    clearFacets();
    state.sort = "curated";
    syncControls();
    if (state.view === "detail") {
      var target = state.site === "all" ? "#explore" : collectionHash(state.site, state.subtab);
      state.currentUid = null;
      forceRoute(target);
      return;
    }
    applyFilters(true);
  }

  /* ---------------------------------------------------------- chips bar */

  function makeChip(label, onRemove, prefix) {
    var chip = el("span", "filter-chip");
    if (prefix) chip.appendChild(el("span", "filter-chip__key mono", prefix));
    chip.appendChild(el("span", "filter-chip__val", label));
    var btn = el("button", "filter-chip__x");
    btn.type = "button";
    btn.setAttribute("aria-label", "Remove filter: " + (prefix ? prefix + " " : "") + label);
    btn.innerHTML = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
    btn.addEventListener("click", onRemove);
    chip.appendChild(btn);
    return chip;
  }

  function renderChips() {
    if (!chipsEl) return;
    chipsEl.innerHTML = "";
    if (state.q.trim()) {
      chipsEl.appendChild(makeChip("\u201C" + truncate(state.q.trim(), 28) + "\u201D", function () { setSearch(""); if (searchInput) searchInput.focus(); }, "Search"));
    }
    if (state.live) {
      chipsEl.appendChild(makeChip("Live previews only", function () { state.live = false; afterFacetChange(); }, "Only"));
    }
    if (state.kind !== "all") {
      chipsEl.appendChild(makeChip(kindLabel(state.kind), function () { state.kind = "all"; afterFacetChange(); }, "Kind"));
    }
  }

  /* -------------------------------------------------------- listing head */

  function buildAdoptBlock() {
    var wrap = el("div", "lib-adopt");
    var bar = el("div", "lib-adopt__bar");
    bar.appendChild(el("span", "lib-adopt__label mono", "Adopt the foundation"));
    var btn = el("button", "btn btn--secondary btn--sm", "Copy the 4 links");
    btn.type = "button";
    btn.setAttribute("data-copy-adopt", "");
    bar.appendChild(btn);
    wrap.appendChild(bar);
    var lines = [
      '<link rel="stylesheet" href="design-system/tokens.css">',
      '<link rel="stylesheet" href="design-system/base.css">',
      '<link rel="stylesheet" href="design-system/components.css">',
      '<link rel="stylesheet" href="design-system/patterns.css">'
    ];
    var pre = el("pre", "lib-adopt__code");
    pre.textContent = lines.join("\n");
    wrap.appendChild(pre);
    var fb = el("p", "lib-adopt__feedback");
    fb.setAttribute("data-adopt-feedback", "");
    fb.textContent = "Four stylesheet links, no build step. Paste them before the closing head tag.";
    wrap.appendChild(fb);
    return wrap;
  }

  function statCell(label, value, id) {
    var div = el("div", "colfact");
    div.appendChild(el("dt", null, label));
    var dd = el("dd", null, value);
    if (id) dd.id = id;
    div.appendChild(dd);
    return div;
  }

  function populateColHead(siteId) {
    var head = document.getElementById("col-head");
    if (!head) return;
    head.innerHTML = "";
    var isLocal = siteId === "di";
    var site = siteById[siteId] || { label: siteId };
    var col = collectionBySite[siteId] || { index: 1, count: 0 };
    var list = [];
    for (var i = 0; i < items.length; i++) { if (items[i].site === siteId) list.push(items[i]); }

    var wrap = el("div", "colhead__inner");
    var main = el("div", "colhead__main");

    var eyebrow = el("p", "eyebrow");
    eyebrow.appendChild(document.createTextNode("Collection " + pad2(col.index) + " / " + pad2(collections.length)));
    var sep = el("span", "eyebrow__dot", "\u00B7");
    sep.setAttribute("aria-hidden", "true");
    eyebrow.appendChild(sep);
    eyebrow.appendChild(document.createTextNode(site.label || siteId));
    main.appendChild(eyebrow);

    var title = el("h1", "colhead__title");
    title.id = "col-title";
    title.appendChild(document.createTextNode(site.label || siteId));
    if (isLocal) {
      title.appendChild(document.createTextNode(" "));
      title.appendChild(el("span", "italic-accent colhead__accent", "specimens"));
    }
    main.appendChild(title);

    main.appendChild(el("p", "colhead__note", site.note || ""));

    var facts = el("dl", "colfacts");
    if (isLocal) {
      facts.appendChild(statCell("Patterns", "52"));
      facts.appendChild(statCell("Live previews", "52"));
      facts.appendChild(statCell("Families", String((familiesBySite.di || []).length)));
      facts.appendChild(statCell("States", String((localData.meta && localData.meta.states) || 260)));
      facts.appendChild(statCell("Traits", String((localData.meta && localData.meta.tags) || 59)));
    } else {
      var liveCount = 0, coverCount = 0, noneCount = 0, fileCount = 0, bytes = 0;
      list.forEach(function (it) {
        if (it.pm === "live") liveCount++;
        else if (it.pm === "cover") coverCount++;
        else noneCount++;
        fileCount += (it.files || []).length;
        (it.files || []).forEach(function (f) { bytes += f.b || 0; });
      });
      facts.appendChild(statCell("Entries", formatNumber(list.length)));
      facts.appendChild(statCell("Live previews", formatNumber(liveCount)));
      facts.appendChild(statCell("Cover images", formatNumber(coverCount)));
      facts.appendChild(statCell("Source-only", formatNumber(noneCount)));
      facts.appendChild(statCell("Files", formatNumber(fileCount)));
      facts.appendChild(statCell("Size", formatBytes(bytes)));
    }
    main.appendChild(facts);

    var links = el("div", "colhead__links");
    function addLink(href, text, external) {
      var a = document.createElement("a");
      a.href = href;
      a.textContent = text;
      if (external) { a.target = "_blank"; a.rel = "noopener noreferrer"; }
      links.appendChild(a);
    }
    if (isLocal) {
      addLink("design-system/README.md", "Design system notes");
      addLink("design-system/specimen.html", "Open the specimen bench");
      addLink("library/sources/README.md", "Licenses & provenance");
    } else {
      var url = safeExternal(site.url);
      if (url) addLink(url, "Upstream site \u2197", true);
      var repo = safeExternal(site.repo);
      if (repo) addLink(repo, "Repository \u2197", true);
      if (site.licenseFile) addLink(site.licenseFile, "Saved license text", false);
      addLink("library/sources/README.md", "Licenses & provenance");
    }
    main.appendChild(links);

    if (!isLocal && site.license) {
      var lic = el("p", "colhead__license");
      lic.appendChild(el("span", "mono colhead__license-key", "License"));
      lic.appendChild(el("span", "colhead__license-text", site.license));
      main.appendChild(lic);
    }
    if (isLocal) main.appendChild(buildAdoptBlock());

    wrap.appendChild(main);
    head.appendChild(wrap);
  }

  function renderTabs(siteId) {
    var wrap = document.getElementById("col-tabs");
    if (!wrap) return;
    wrap.innerHTML = "";
    if (!hasSubtabs(siteId)) { wrap.hidden = true; return; }
    wrap.hidden = false;
    var nav = el("nav", "col-tabs");
    nav.setAttribute("aria-label", (siteLabel[siteId] || siteId) + " families");
    function addTab(slug, label, count) {
      var a = document.createElement("a");
      a.className = "col-tab";
      a.href = collectionHash(siteId, slug);
      if (state.subtab === slug) a.setAttribute("aria-current", "page");
      a.appendChild(el("span", "col-tab__label", label));
      a.appendChild(el("span", "col-tab__count mono", formatNumber(count)));
      nav.appendChild(a);
    }
    addTab("all", "All", siteCounts[siteId] || 0);
    (familiesBySite[siteId] || []).forEach(function (fam) { addTab(fam.slug, fam.label, fam.count); });
    wrap.appendChild(nav);
  }

  /* ------------------------------------------------------------- cards */

  function badgeFor(item) {
    if (item.type === "local") return el("span", "sa-badge sa-badge--local", "In-house \u00B7 live");
    if (item.pm === "live") return el("span", "sa-badge sa-badge--live", "Live preview");
    if (item.pm === "cover") return el("span", "sa-badge sa-badge--cover", "Cover image");
    if ((item.kind || "") === "shader") return el("span", "sa-badge sa-badge--source", "WebGPU source");
    return el("span", "sa-badge sa-badge--source", "Source only");
  }
  function fileExt(name) {
    var base = String(name || "").split("/").pop();
    var dot = base.lastIndexOf(".");
    return dot > 0 ? base.slice(dot + 1) : "file";
  }
  function firstCodeFile(entry) {
    var files = entry.files || [];
    for (var i = 0; i < files.length; i++) { if (!files[i].bin) return files[i]; }
    return files[0] || null;
  }
  function sourceOnlySub(item) {
    if (item.pm === "none" && item.pr && item.pr.indexOf("unresolved") === 0) return "Needs packages outside the preview runtime. Full source is included.";
    if (item.pr && item.pr.indexOf("runtime:") === 0) return "Live preview unavailable: " + item.pr.slice(8).trim() + ". Source included.";
    if (item.pr === "cover") return "Cover image from the upstream repository.";
    return "Extracted source included; no live preview for this collection yet.";
  }
  function makePlate(item, label, sub) {
    var plate = el("div", "sa-plate");
    var file = firstCodeFile(item);
    plate.appendChild(el("span", "sa-plate__ext mono", "." + fileExt(file ? file.n : "txt").toUpperCase()));
    var lines = el("div", "sa-plate__lines");
    lines.setAttribute("aria-hidden", "true");
    for (var i = 0; i < 4; i++) lines.appendChild(document.createElement("span"));
    plate.appendChild(lines);
    var caption = el("p", "sa-plate__label");
    caption.appendChild(el("strong", null, label));
    caption.appendChild(document.createElement("br"));
    caption.appendChild(document.createTextNode(sub));
    plate.appendChild(caption);
    return plate;
  }
  function footHint(item) {
    if (item.type === "local") return "Specimen + code";
    if (item.pm === "live") return "Live + code";
    if (item.pm === "cover") return "Cover + code";
    return "Source + docs";
  }

  var cardRefs = {};
  var cardSeq = 0;

  function renderCard(item) {
    var card = el("article", "sa-card sa-card--" + item.type + " sa-card--pm-" + item.pm);
    card.setAttribute("data-id", item.uid);
    card.setAttribute("data-type", item.type);
    card.setAttribute("data-site", item.site);
    card.setAttribute("data-preview", item.pm);

    var stage = el("div", "sa-stage");
    var badges = el("div", "sa-badges");
    badges.appendChild(badgeFor(item));
    stage.appendChild(badges);

    var ref = {
      uid: item.uid, el: card, mount: null, overlay: null, ctrl: null,
      overlayTitle: null, overlayText: null, retryBtn: null
    };

    if (item.type === "local") {
      var mountL = el("div", "sa-stage__mount sa-stage__mount--local");
      mountL.setAttribute("aria-hidden", "true");
      mountL.setAttribute("inert", "");
      var shell = el("div", "sa-local-preview");
      shell.innerHTML = item.preview;
      $$("a[href], button, input, select, textarea", shell).forEach(function (node) {
        node.setAttribute("tabindex", "-1");
      });
      mountL.appendChild(shell);
      stage.appendChild(mountL);
      ref.mount = mountL;
    } else if (item.pm === "live") {
      var mount = el("div", "sa-stage__mount");
      stage.appendChild(mount);
      var overlay = el("div", "sa-stage__status");
      var spinner = el("div", "sa-spinner");
      spinner.setAttribute("aria-hidden", "true");
      overlay.appendChild(spinner);
      var title = el("span", "sa-stage__status-title", "Queued");
      var text = el("p", "sa-stage__status-text", "Live preview compiles in your browser when this card scrolls into view.");
      overlay.appendChild(title);
      overlay.appendChild(text);
      stage.appendChild(overlay);
      ref.mount = mount; ref.overlay = overlay; ref.overlayTitle = title; ref.overlayText = text;
    } else if (item.pm === "cover" && item.cover) {
      var mountC = el("div", "sa-stage__mount sa-stage__mount--cover");
      var img = document.createElement("img");
      img.className = "sa-stage__cover";
      img.loading = "lazy";
      img.decoding = "async";
      img.alt = item.name + " cover image";
      img.src = "library/sources/" + item.site + "/" + item.slug + "/" + item.cover;
      mountC.appendChild(img);
      stage.appendChild(mountC);
      ref.mount = mountC;
    } else {
      var mountP = el("div", "sa-stage__mount sa-stage__mount--plate");
      mountP.appendChild(makePlate(item, "Source included", sourceOnlySub(item)));
      stage.appendChild(mountP);
      ref.mount = mountP;
    }
    card.appendChild(stage);

    var hit = document.createElement("a");
    hit.className = "sa-card__hit";
    hit.href = itemHash(item);
    hit.setAttribute("aria-label", (item.type === "local" ? "Open in-house pattern: " : "Open component: ") + item.name + ", " + (siteLabel[item.site] || item.site));

    var body = el("div", "sa-card__body");
    var meta = el("div", "sa-card__meta");
    meta.appendChild(el("span", "sa-card__site", siteLabel[item.site] || item.site));
    meta.appendChild(el("span", "sa-card__cat", item.originalCategory || "Other"));
    body.appendChild(meta);

    var heading = el("h3", "sa-card__title");
    heading.appendChild(el("span", null, item.name));
    body.appendChild(heading);

    if (item.description) {
      body.appendChild(el("p", "sa-card__desc", item.description));
    } else {
      var fc = (item.files || []).length;
      body.appendChild(el("p", "sa-card__desc sa-card__desc--none", "No registry description. " + fc + " extracted file" + (fc === 1 ? "" : "s") + " from " + (siteLabel[item.site] || item.site) + "."));
    }

    if (item.type === "local") {
      var tags = item.tags || [];
      if (tags.length) {
        var tagList = el("ul", "sa-chips");
        tagList.setAttribute("aria-label", "Pattern traits");
        tags.slice(0, 3).forEach(function (t) { tagList.appendChild(el("li", "sa-chip", t)); });
        if (tags.length > 3) tagList.appendChild(el("li", "sa-chip sa-chip--more", "+" + (tags.length - 3)));
        body.appendChild(tagList);
      }
      var localRow = el("p", "sa-card__files");
      localRow.appendChild(document.createTextNode("pattern " + item.number + " \u00B7 "));
      localRow.appendChild(el("code", null, (item.states || []).length + " state" + ((item.states || []).length === 1 ? "" : "s")));
      localRow.appendChild(document.createTextNode(" \u00B7 " + (item.familyLabel || "In-house")));
      body.appendChild(localRow);
    } else {
      var deps = item.deps || [];
      if (deps.length) {
        var chips = el("ul", "sa-chips");
        chips.setAttribute("aria-label", "Dependencies");
        deps.slice(0, 3).forEach(function (d) { chips.appendChild(el("li", "sa-chip", d)); });
        if (deps.length > 3) chips.appendChild(el("li", "sa-chip sa-chip--more", "+" + (deps.length - 3)));
        body.appendChild(chips);
      }
      var filesRow = el("p", "sa-card__files");
      filesRow.appendChild(el("code", null, item.kind || "component"));
      filesRow.appendChild(document.createTextNode(" \u00b7 " + (item.files || []).length + " file" + ((item.files || []).length === 1 ? "" : "s") + " \u00b7 entry "));
      filesRow.appendChild(el("code", null, item.entry || (firstCodeFile(item) || { n: "\u2014" }).n));
      body.appendChild(filesRow);
    }
    hit.appendChild(body);

    var foot = el("div", "sa-card__foot");
    var open = el("span", "sa-card__open");
    open.appendChild(document.createTextNode(item.type === "local" ? "Open pattern" : "Open component"));
    var arrow = el("span", "sa-card__arrow", "\u2192");
    arrow.setAttribute("aria-hidden", "true");
    open.appendChild(arrow);
    foot.appendChild(open);
    foot.appendChild(el("span", "sa-card__hint", footHint(item)));
    hit.appendChild(foot);
    card.appendChild(hit);

    cardRefs[item.uid] = ref;
    return card;
  }

  /* Local specimens are rendered at full size; if one is taller than the
     card stage, zoom it down just enough to fit instead of cropping it. */
  function fitLocalCards(scope) {
    if (!scope) return;
    $$(".sa-card--local", scope).forEach(function (card) {
      var wrap = $(".sa-local-preview", card);
      var pv = wrap ? $(".lib-preview", wrap) : null;
      if (!wrap || !pv) return;
      if (pv.style.zoom) pv.style.zoom = "";
      var cs = window.getComputedStyle(wrap);
      var avail = wrap.clientHeight - (parseFloat(cs.paddingTop) || 0) - (parseFloat(cs.paddingBottom) || 0) - 4;
      var h = pv.getBoundingClientRect().height;
      if (avail > 0 && h > avail + 0.5) {
        var k = Math.max(0.5, Math.floor((avail / h) * 100) / 100);
        pv.style.zoom = String(k);
      }
    });
  }

  function renderGrid(reset) {
    if (!grid) return;
    if (reset) {
      destroyPreviews();
      cardRefs = {};
      grid.innerHTML = "";
    }
    var list = state.filtered;
    var start = reset ? 0 : grid.children.length;
    var end = Math.min(list.length, state.shown);
    var frag = document.createDocumentFragment();
    for (var i = start; i < end; i++) {
      var item = list[i];
      var card = renderCard(item);
      frag.appendChild(card);
      var ref = cardRefs[item.uid];
      if (ref && ref.overlay && item.pm === "live" && gridObserver) gridObserver.observe(card);
    }
    grid.appendChild(frag);
    fitLocalCards(grid);
    grid.setAttribute("aria-busy", "false");
    state.shown = end;

    var total = list.length;
    if (countEl) {
      if (total === 0) countEl.textContent = "No entries match these filters.";
      else {
        countEl.innerHTML = "Showing <strong>" + Math.min(end, total) + "</strong> of <strong>" + formatNumber(total) + "</strong> " + (total === 1 ? "entry" : "entries");
      }
    }
    if (emptyState) emptyState.hidden = total !== 0;
    if (moreWrap) {
      var remaining = total - end;
      moreWrap.hidden = remaining <= 0;
      var step = Math.min(PAGE_SIZE, remaining);
      var moreBtn = document.getElementById("sa-more");
      if (moreBtn) moreBtn.textContent = "Show " + step + " more " + (step === 1 ? "entry" : "entries");
      if (moreNote && remaining > 0) {
        moreNote.textContent = formatNumber(remaining) + " more " + (remaining === 1 ? "entry" : "entries") + " not shown yet";
      }
    }
  }

  /* ------------------------------------------------------ lazy previews */

  var previewQueue = [];
  var previewStates = {};
  var activePreviews = 0;
  var gridObserver = null;
  window.__LIB_FAILED_PREVIEWS__ = window.__LIB_FAILED_PREVIEWS__ || {};

  function setOverlay(ref, kind, title, text) {
    if (!ref || !ref.overlay) return;
    ref.overlay.hidden = false;
    if (ref.overlayTitle) ref.overlayTitle.textContent = title;
    if (ref.overlayText) ref.overlayText.textContent = text;
    if (kind === "failed") {
      ref.overlay.setAttribute("data-failed", "1");
      if (!ref.retryBtn) {
        var btn = el("button", "btn btn--secondary btn--sm sa-stage__btn", "Try again");
        btn.type = "button";
        btn.addEventListener("click", function (event) {
          event.preventDefault();
          event.stopPropagation();
          retryPreview(ref.uid);
        });
        ref.overlay.appendChild(btn);
        ref.retryBtn = btn;
      }
      if (ref.el) ref.el.setAttribute("data-preview-state", "failed");
    } else {
      ref.overlay.removeAttribute("data-failed");
      if (ref.retryBtn) { ref.retryBtn.remove(); ref.retryBtn = null; }
    }
  }

  function enqueuePreview(uid) {
    var status = previewStates[uid];
    if (status === "queued" || status === "loading" || status === "ready" || status === "failed") return;
    var ref = cardRefs[uid];
    if (!ref || !ref.mount) return;
    previewStates[uid] = "queued";
    ref.el.setAttribute("data-preview-state", "queued");
    setOverlay(ref, "queued", "Queued", "Live preview compiles in your browser when a slot frees up.");
    previewQueue.push(uid);
    pumpPreviews();
  }

  function pumpPreviews() {
    while (activePreviews < MAX_ACTIVE && previewQueue.length) {
      var uid = previewQueue.shift();
      startPreview(uid);
    }
  }

  function failPreview(uid, ref, detail) {
    previewStates[uid] = "failed";
    window.__LIB_FAILED_PREVIEWS__[uid] = detail || "failed";
    if (ref) {
      ref.el.setAttribute("data-preview-state", "failed");
      if (ref.mount) ref.mount.innerHTML = "";
      ref.ctrl = null;
      setOverlay(ref, "failed", "Live preview unavailable", "Source is included - open this component to read every file, or try again.");
    }
  }

  function startPreview(uid) {
    var item = byUid[uid];
    var ref = cardRefs[uid];
    if (!item || !item.raw || !ref || !ref.mount || !document.contains(ref.el)) {
      previewStates[uid] = "idle";
      pumpPreviews();
      return;
    }
    if (!window.LibStage || typeof window.LibStage.create !== "function") {
      failPreview(uid, ref, "LibStage missing");
      pumpPreviews();
      return;
    }
    if (ref.ctrl) { try { ref.ctrl.destroy(); } catch (error) { /* ignore */ } ref.ctrl = null; }
    ref.mount.innerHTML = "";
    var iframe = document.createElement("iframe");
    iframe.className = "sa-frame";
    ref.mount.appendChild(iframe);
    previewStates[uid] = "loading";
    ref.el.setAttribute("data-preview-state", "loading");
    activePreviews++;
    var settled = false;
    setOverlay(ref, "loading", "Compiling source", "Compiling the extracted component in your browser\u2026");
    var ctrl = null;
    try {
      ctrl = window.LibStage.create({
        iframe: iframe,
        entry: item.raw,
        src: "library/preview/preview.html",
        interactive: false,
        timeoutMs: 18000,
        onState: function (next, detail) {
          if (settled) return;
          if (next === "ready") {
            settled = true;
            activePreviews = Math.max(0, activePreviews - 1);
            previewStates[uid] = "ready";
            if (ref.overlay) ref.overlay.hidden = true;
            ref.el.setAttribute("data-preview-state", "ready");
            pumpPreviews();
          } else if (next === "failed") {
            settled = true;
            activePreviews = Math.max(0, activePreviews - 1);
            failPreview(uid, ref, detail);
            if (ctrl) { try { ctrl.destroy(); } catch (error) { /* ignore */ } }
            pumpPreviews();
          }
        }
      });
    } catch (error) {
      activePreviews = Math.max(0, activePreviews - 1);
      failPreview(uid, ref, String((error && error.message) || error));
      pumpPreviews();
      return;
    }
    ref.ctrl = ctrl;
    if (ctrl && typeof ctrl.start === "function") ctrl.start();
  }

  function retryPreview(uid) {
    var ref = cardRefs[uid];
    if (!ref) return;
    if (ref.ctrl) { try { ref.ctrl.destroy(); } catch (error) { /* ignore */ } ref.ctrl = null; }
    previewStates[uid] = "idle";
    delete window.__LIB_FAILED_PREVIEWS__[uid];
    ref.el.setAttribute("data-preview-state", "retrying");
    enqueuePreview(uid);
  }

  function destroyPreviews() {
    Object.keys(cardRefs).forEach(function (uid) {
      var ref = cardRefs[uid];
      if (ref && ref.ctrl) { try { ref.ctrl.destroy(); } catch (error) { /* ignore */ } ref.ctrl = null; }
    });
    previewQueue = [];
    previewStates = {};
    activePreviews = 0;
  }

  function initObserver() {
    if (typeof IntersectionObserver !== "function") {
      gridObserver = {
        observe: function (card) {
          var uid = card.getAttribute("data-id");
          var item = byUid[uid];
          var n = Object.keys(previewStates).length;
          if (n < 4 && item && item.pm === "live") enqueuePreview(uid);
        },
        disconnect: function () {}
      };
      return;
    }
    gridObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var card = entry.target;
        gridObserver.unobserve(card);
        var uid = card.getAttribute("data-id");
        var item = byUid[uid];
        if (item && item.pm === "live" && document.contains(card)) enqueuePreview(uid);
      });
    }, { rootMargin: "360px 0px", threshold: 0.01 });
  }

  /* -------------------------------------------------------- listing view */

  function renderListing() {
    var listing = document.getElementById("view-listing");
    var detail = document.getElementById("view-detail");
    if (listing) listing.hidden = false;
    if (detail) detail.hidden = true;
    destroyDetailPreview();

    var exploreHead = document.getElementById("explore-head");
    var colHead = document.getElementById("col-head");
    var colTabs = document.getElementById("col-tabs");
    var isExplore = state.view === "explore";
    if (exploreHead) exploreHead.hidden = !isExplore;
    if (colHead) colHead.hidden = isExplore;
    if (colTabs) colTabs.hidden = isExplore;

    if (isExplore) {
      document.title = "Library \u2014 Design Intelligence";
    } else {
      populateColHead(state.site);
      renderTabs(state.site);
      var fam = state.subtab !== "all" ? familyFor(state.site, state.subtab) : null;
      document.title = (siteLabel[state.site] || state.site) + (fam ? " \u2014 " + fam.label : "") + " \u00B7 Library \u2014 Design Intelligence";
    }

    state.filtered = computeFiltered();
    state.shown = PAGE_SIZE;
    renderGrid(true);
    renderChips();
    syncControls();
    syncTree();
  }

  /* ------------------------------------------------------------ detail */

  var detailCtrl = null;
  var currentFile = null;
  var currentCodeText = "";
  var currentCodeName = "Source";
  var currentCopyLabel = "Copy file";
  var fileSeq = 0;

  function crumbLink(text, href) {
    var a = document.createElement("a");
    a.href = href;
    a.textContent = text;
    return a;
  }
  function docLink(href, text) {
    var a = document.createElement("a");
    a.href = href;
    a.textContent = text;
    return a;
  }
  function linkOut(href, text) {
    var a = document.createElement("a");
    a.href = href;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.textContent = text;
    return a;
  }
  function shortUrl(url) {
    var text = String(url || "");
    var scheme = text.indexOf("://");
    if (scheme >= 0) text = text.slice(scheme + 3);
    return truncate(text, 46) + " \u2197";
  }
  function kwRow(dl, label, valueNode) {
    var row = el("div", "sa-kv__row");
    row.appendChild(el("dt", null, label));
    var dd = document.createElement("dd");
    if (typeof valueNode === "string") dd.textContent = valueNode;
    else if (valueNode) dd.appendChild(valueNode);
    row.appendChild(dd);
    dl.appendChild(row);
  }

  function backHref() {
    if (state.site === "all") return "#explore";
    return collectionHash(state.site, state.subtab);
  }
  function backLabel() {
    if (state.site === "all") return "Explore all components";
    var label = siteLabel[state.site] || state.site;
    if (state.subtab !== "all") {
      var fam = familyFor(state.site, state.subtab);
      if (fam) return label + " \u00B7 " + fam.label;
    }
    return label;
  }

  function fileRole(entry, file) {
    if (entry.pf && file.n === entry.pf) return "preview";
    if (file.r === "entry" || (entry.entry && file.n === entry.entry)) return "entry";
    if (file.r === "demo" || file.r === "usage") return file.r;
    return "";
  }
  function sortedFiles(entry) {
    var order = { preview: 0, entry: 0, demo: 1, usage: 2 };
    return (entry.files || []).map(function (f, i) { return { f: f, i: i, r: fileRole(entry, f) }; }).sort(function (a, b) {
      var ra = order[a.r]; var rb = order[b.r];
      if (ra === undefined) ra = 3;
      if (rb === undefined) rb = 3;
      return ra - rb || a.i - b.i;
    });
  }

  function setDetailStatus(text, failed) {
    var overlay = document.getElementById("detail-status");
    if (!overlay) return;
    overlay.hidden = false;
    if (failed) overlay.setAttribute("data-failed", "1");
    else overlay.removeAttribute("data-failed");
    setText("detail-status-text", text || "");
  }

  function destroyDetailPreview() {
    if (detailCtrl) { try { detailCtrl.destroy(); } catch (error) { /* ignore */ } detailCtrl = null; }
    var stage = document.getElementById("detail-stage");
    if (stage) stage.innerHTML = "";
    var overlay = document.getElementById("detail-status");
    if (overlay) { overlay.hidden = true; overlay.removeAttribute("data-failed"); }
    var replay = document.getElementById("detail-replay");
    if (replay) replay.hidden = true;
  }

  function showDetailMessage(title, text, failed) {
    setDetailStatus(title + " \u2014 " + text, failed);
  }

  function setupDetailPreview(item) {
    var stage = document.getElementById("detail-stage");
    var note = document.getElementById("detail-preview-note");
    var replay = document.getElementById("detail-replay");
    if (!stage) return;
    destroyDetailPreview();
    stage.innerHTML = "";
    stage.classList.toggle("is-local", item.type === "local");
    stage.classList.toggle("is-live", item.type === "source" && item.pm === "live");
    if (replay) replay.hidden = true;

    if (item.type === "local") {
      stage.innerHTML = item.preview;
      var previewRoot = stage.querySelector(".lib-preview");
      if (previewRoot) {
        previewRoot.removeAttribute("aria-hidden");
        previewRoot.removeAttribute("inert");
        $$("a[href], button, input, select, textarea", previewRoot).forEach(function (node) {
          if (node.getAttribute("tabindex") === "-1") node.removeAttribute("tabindex");
        });
      }
      if (note) {
        note.textContent = "In-house specimen rendered with this repository's tokens and CSS. Hover, focus and keyboard-test it right here.";
        note.hidden = false;
      }
      return;
    }

    var entry = item.raw;
    if (item.pm === "live") {
      if (note) {
        note.textContent = "Extracted source compiled and rendered locally in an isolated frame. Click or Tab inside the preview to interact.";
        note.hidden = false;
      }
      if (!window.LibStage || typeof window.LibStage.create !== "function") {
        showDetailMessage("Live preview unavailable", "The preview runtime did not load. Every source file is available under Code.", true);
        return;
      }
      var iframe = document.createElement("iframe");
      iframe.className = "sa-frame";
      iframe.setAttribute("title", item.name + " live preview");
      stage.appendChild(iframe);
      var settled = false;
      setDetailStatus("Compiling source in your browser\u2026", false);
      var ctrl = window.LibStage.create({
        iframe: iframe,
        entry: entry,
        src: "library/preview/preview.html",
        interactive: true,
        timeoutMs: 18000,
        onState: function (next, detail) {
          var overlay = document.getElementById("detail-status");
          if (next === "ready") {
            settled = true;
            if (overlay) { overlay.hidden = true; overlay.removeAttribute("data-failed"); }
            if (replay) replay.hidden = false;
          } else if (next === "failed" && !settled) {
            settled = true;
            showDetailMessage("Live preview unavailable", (detail ? truncate(detail, 200) + " " : "") + "Read the Code tab instead, or press Replay.", true);
            if (replay) replay.hidden = false;
            window.__LIB_FAILED_PREVIEWS__["detail:" + item.uid] = detail || "failed";
          }
        }
      });
      detailCtrl = ctrl;
      if (replay) replay.hidden = false;
      if (ctrl && typeof ctrl.start === "function") ctrl.start();
      return;
    }

    if (item.pm === "cover" && item.cover) {
      if (note) {
        note.textContent = "No live preview is run for this entry. Cover image from the upstream repository; every source file is included under Code.";
        note.hidden = false;
      }
      var img = document.createElement("img");
      img.className = "sa-stage__cover";
      img.alt = item.name + " cover image";
      img.src = "library/sources/" + item.site + "/" + item.slug + "/" + item.cover;
      stage.appendChild(img);
      return;
    }

    if (note) note.hidden = true;
    stage.appendChild(makePlate(item, "Source included", sourceOnlySub(item)));
  }

  /* ------------------------------------------------------- detail docs */

  function docSection(title, kicker) {
    var sec = el("section", "doc-sec");
    var head = el("div", "doc-sec__head");
    if (kicker) head.appendChild(el("span", "doc-sec__kicker mono", kicker));
    head.appendChild(el("h2", "doc-sec__title", title));
    sec.appendChild(head);
    return sec;
  }

  function populateDetailDocs(item) {
    var host = document.getElementById("detail-docs");
    if (!host) return;
    host.innerHTML = "";
    var isLocal = item.type === "local";
    var site = siteById[item.site] || { label: item.site };
    var gridWrap = el("div", "doc-grid");

    if (isLocal) {
      var usage = docSection("How to use it", "Usage");
      var whenBlock = el("div", "doc-block");
      whenBlock.appendChild(el("h3", "doc-block__label", "When"));
      whenBlock.appendChild(el("p", "doc-block__text", item.when || "No guidance recorded."));
      usage.appendChild(whenBlock);
      var a11yBlock = el("div", "doc-block");
      a11yBlock.appendChild(el("h3", "doc-block__label", "Accessibility"));
      a11yBlock.appendChild(el("p", "doc-block__text", item.a11y || "No accessibility notes recorded."));
      usage.appendChild(a11yBlock);
      var statesBlock = el("div", "doc-block");
      statesBlock.appendChild(el("h3", "doc-block__label", "States covered"));
      var stateList = el("ul", "sa-chips");
      (item.states || []).forEach(function (s) { stateList.appendChild(el("li", "sa-chip", s)); });
      if (!item.states || !item.states.length) stateList.appendChild(el("li", "sa-chip sa-chip--none", "No states listed"));
      statesBlock.appendChild(stateList);
      usage.appendChild(statesBlock);
      gridWrap.appendChild(usage);
    } else {
      var runtime = docSection("Runtime & preview", "Runtime");
      var rtText;
      if (item.pm === "live") {
        var nf = (item.files || []).length;
        rtText = "Live preview: the " + nf + " source file" + (nf === 1 ? "" : "s") + " are compiled in your browser with Babel standalone and rendered inside an isolated frame with pinned React 18 and vendor bundles. Nothing is sent to a server; the preview needs JavaScript.";
      } else if (item.pm === "cover") {
        rtText = "Preview: not run for this entry. " + sourceOnlySub(item) + " Full source is under Code.";
      } else {
        rtText = "Preview: source-only. " + sourceOnlySub(item) + " Full source is under Code.";
      }
      runtime.appendChild(el("p", "doc-block__text", rtText));
      if (item.description) runtime.appendChild(el("p", "doc-block__text doc-block__text--quiet", item.description));
      gridWrap.appendChild(runtime);
    }

    var specs = docSection("Specs & provenance", "Details");
    var dl = el("dl", "sa-kv");
    if (isLocal) {
      kwRow(dl, "Collection", docLink("#collection/di", site.label || "Design Intelligence"));
      kwRow(dl, "Family", (item.familyLabel || "In-house") + (item.family ? " (" + item.family + ")" : ""));
      kwRow(dl, "Number", "#" + item.number + " of 52");
      kwRow(dl, "Traits", (item.tags || []).join(", ") || "\u2014");
      kwRow(dl, "Markup", (item.code || "").split("\n").length + " lines of HTML");
      kwRow(dl, "Built from", item.provenance || "design-system");
      kwRow(dl, "License", "In-house repo pattern");
    } else {
      var siteNode;
      var siteUrl = safeExternal(site.url);
      siteNode = siteUrl ? linkOut(siteUrl, (site.label || item.site) + " \u2197") : document.createTextNode(site.label || item.site);
      kwRow(dl, "Collection", siteNode);
      kwRow(dl, "Family", item.originalCategory || "General");
      if (site.repo) kwRow(dl, "Repository", linkOut(safeExternal(site.repo), truncate(String(site.repo).replace("https://", "").replace("www.", ""), 46) + " \u2197"));
      if (item.source) kwRow(dl, "Source page", linkOut(safeExternal(item.source), shortUrl(item.source)));
      kwRow(dl, "Registry entry", el("code", null, item.entry || "\u2014"));
      kwRow(dl, "License", site.license || item.license || "See upstream repository");
      if (site.licenseFile) kwRow(dl, "License file", docLink(site.licenseFile, "Read the saved license text"));
      var totalBytes = (item.files || []).reduce(function (a, f) { return a + (f.b || 0); }, 0);
      var fileCount = (item.files || []).length;
      kwRow(dl, "Files", fileCount + " file" + (fileCount === 1 ? "" : "s") + ", " + formatBytes(totalBytes));
    }
    specs.appendChild(dl);
    gridWrap.appendChild(specs);

    if (isLocal) {
      var related = docSection("Related patterns", "Nearby");
      var relWrap = el("div", "sa-related-list");
      var found = 0;
      (item.related || []).forEach(function (rid) {
        var target = byLocalId[rid];
        if (!target) return;
        found++;
        var a = document.createElement("a");
        a.className = "sa-related";
        a.href = itemHash(target);
        a.appendChild(el("span", "sa-related__num mono", "#" + target.number));
        a.appendChild(el("span", "sa-related__name", target.name));
        relWrap.appendChild(a);
      });
      if (!found) relWrap.appendChild(el("p", "doc-block__text", "No related patterns listed."));
      related.appendChild(relWrap);
      gridWrap.appendChild(related);

      var adopt = docSection("Adopt the foundation", "Adopt");
      adopt.appendChild(buildAdoptBlock());
      gridWrap.appendChild(adopt);
    } else {
      var depsSec = docSection("Dependencies", "Dependencies");
      var depList = el("ul", "sa-chips");
      var deps = item.deps || [];
      if (!deps.length) depList.appendChild(el("li", "sa-chip sa-chip--none", "No package dependencies declared"));
      else deps.forEach(function (d) { depList.appendChild(el("li", "sa-chip", d)); });
      (item.registryDeps || []).forEach(function (d) { depList.appendChild(el("li", "sa-chip", "registry: " + d)); });
      depsSec.appendChild(depList);
      gridWrap.appendChild(depsSec);
    }

    host.appendChild(gridWrap);
  }

  /* ------------------------------------------ detail files and source */

  function populateDetailFiles(item) {
    var bar = document.getElementById("detail-files");
    if (!bar) return;
    bar.innerHTML = "";
    if (item.type === "local") { bar.hidden = true; return; }
    bar.hidden = false;
    sortedFiles(item.raw).forEach(function (entry) {
      var btn = el("button", "detail-file");
      btn.type = "button";
      btn.setAttribute("data-file", entry.f.n);
      btn.setAttribute("aria-current", "false");
      btn.setAttribute("title", entry.f.n + (entry.f.o ? " \u00B7 " + entry.f.o : ""));
      btn.appendChild(el("span", "detail-file__name", entry.f.n));
      if (entry.r) btn.appendChild(el("span", "detail-file__role mono", entry.r));
      btn.addEventListener("click", function () { selectFile(entry.f.n, false); });
      bar.appendChild(btn);
    });
  }

  function paintCode(text, resetScroll) {
    var codeEl = document.getElementById("detail-code");
    var pre = document.getElementById("detail-code-pre");
    var binary = document.getElementById("detail-binary");
    var scroll = document.getElementById("detail-code-scroll");
    if (pre) pre.hidden = false;
    if (binary) binary.hidden = true;
    if (codeEl) codeEl.innerHTML = highlight(text);
    if (scroll) {
      scroll.hidden = false;
      if (resetScroll) scroll.scrollTop = 0;
      scroll.scrollLeft = 0;
    }
  }

  function showLocalCode(item) {
    fileSeq++;
    currentFile = "__markup__";
    currentCodeName = "pattern.html";
    currentCopyLabel = "Copy markup";
    currentCodeText = item.code || "";
    var copyBtn = document.getElementById("detail-copy");
    if (copyBtn) {
      copyBtn.disabled = false;
      copyBtn.removeAttribute("data-copied");
      copyBtn.textContent = "Copy markup";
    }
    var lines = currentCodeText.split("\n").length;
    setText("detail-filemeta", "pattern.html \u00B7 the exact HTML the specimen renders \u00B7 " + lines + " lines");
    paintCode(currentCodeText, true);
  }

  function selectFile(name, moveFocus) {
    var item = byUid[state.currentUid];
    if (!item || !item.raw) return;
    var entry = item.raw;
    var file = null;
    for (var i = 0; i < (entry.files || []).length; i++) { if (entry.files[i].n === name) { file = entry.files[i]; break; } }
    if (!file) return;
    currentFile = name;
    currentCodeName = name;
    currentCopyLabel = "Copy file";
    currentCodeText = "";
    $$("#detail-files .detail-file").forEach(function (btn) {
      var on = btn.getAttribute("data-file") === name;
      btn.setAttribute("aria-current", on ? "true" : "false");
      if (moveFocus && on) btn.focus();
    });
    var copyBtn = document.getElementById("detail-copy");
    if (copyBtn) {
      copyBtn.disabled = !!file.bin;
      copyBtn.removeAttribute("data-copied");
      copyBtn.textContent = "Copy file";
    }
    var seq = ++fileSeq;
    var binary = document.getElementById("detail-binary");
    var pre = document.getElementById("detail-code-pre");
    var codeEl = document.getElementById("detail-code");
    var meta = "";
    if (file.o) meta += "original: " + file.o + " \u00B7 ";
    meta += formatBytes(file.b);

    if (file.bin) {
      if (pre) pre.hidden = true;
      if (binary) {
        binary.hidden = false;
        binary.innerHTML = "";
        var img = document.createElement("img");
        img.alt = entry.name + " \u2014 " + name;
        img.src = "library/sources/" + entry.site + "/" + entry.slug + "/" + name;
        binary.appendChild(img);
        binary.appendChild(el("p", "dp-binary__note mono", "Binary asset \u00B7 " + formatBytes(file.b) + " \u00B7 original path " + (file.o || name)));
      }
      setText("detail-filemeta", meta + " \u00B7 binary asset");
      return;
    }
    if (binary) binary.hidden = true;
    if (pre) pre.hidden = false;
    if (codeEl) codeEl.textContent = "Loading " + name + "\u2026";
    setText("detail-filemeta", meta + " \u00B7 loading\u2026");

    if (!window.LibCompiler || typeof window.LibCompiler.ensureShard !== "function") {
      if (codeEl) codeEl.textContent = "The code loader did not load. This file is stored in library/sources/" + entry.site + "/" + entry.slug + "/" + name + ".";
      return;
    }
    var ready = window.__LIB_FILES__ && window.__LIB_FILES__[entry.id] && Object.prototype.hasOwnProperty.call(window.__LIB_FILES__[entry.id], name);
    var ensure = ready ? Promise.resolve() : window.LibCompiler.ensureShard(entry.shard);
    ensure.then(function () {
      if (seq !== fileSeq) return;
      var map = window.__LIB_FILES__[entry.id] || {};
      var text = map[name];
      if (typeof text !== "string") {
        if (codeEl) codeEl.textContent = "This file is stored in library/sources/" + entry.site + "/" + entry.slug + "/" + name + " but was not embedded for the code viewer.";
        setText("detail-filemeta", meta);
        return;
      }
      if (seq !== fileSeq) return;
      currentCodeText = text;
      paintCode(text, true);
      setText("detail-filemeta", meta + " \u00B7 " + text.split("\n").length + " lines");
      if (copyBtn) {
        copyBtn.disabled = false;
        copyBtn.textContent = "Copy file";
      }
    }).catch(function (error) {
      if (seq !== fileSeq) return;
      if (codeEl) codeEl.textContent = "Could not load this file: " + String((error && error.message) || error);
      setText("detail-filemeta", meta);
    });
  }

  /* -------------------------------------------------------- detail tabs */

  function setDetailTab(name, focusTab) {
    var preview = name !== "code";
    var tabP = document.getElementById("detail-tab-preview");
    var tabC = document.getElementById("detail-tab-code");
    var paneP = document.getElementById("detail-pane-preview");
    var paneC = document.getElementById("detail-pane-code");
    if (!tabP || !tabC || !paneP || !paneC) return;
    tabP.setAttribute("aria-selected", preview ? "true" : "false");
    tabC.setAttribute("aria-selected", preview ? "false" : "true");
    tabP.tabIndex = preview ? 0 : -1;
    tabC.tabIndex = preview ? -1 : 0;
    paneP.hidden = !preview;
    paneC.hidden = preview;
    if (focusTab) (preview ? tabP : tabC).focus();
  }

  function initDetailTabs() {
    var tabs = [$("#detail-tab-preview"), $("#detail-tab-code")].filter(Boolean);
    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        setDetailTab(tab.id === "detail-tab-code" ? "code" : "preview", false);
      });
      tab.addEventListener("keydown", function (event) {
        var key = event.key;
        if (key !== "ArrowRight" && key !== "ArrowLeft" && key !== "Home" && key !== "End") return;
        event.preventDefault();
        var idx = tabs.indexOf(tab);
        var nextIdx = key === "Home" ? 0 : key === "End" ? tabs.length - 1 : (idx + (key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
        var nextTab = tabs[nextIdx];
        setDetailTab(nextTab.id === "detail-tab-code" ? "code" : "preview", true);
      });
    });

    var replay = document.getElementById("detail-replay");
    if (replay) replay.addEventListener("click", function () {
      var item = byUid[state.currentUid];
      if (item && item.type === "source" && item.pm === "live") setupDetailPreview(item);
    });

    var copyBtn = document.getElementById("detail-copy");
    if (copyBtn) copyBtn.addEventListener("click", function () {
      if (!currentUid() || !currentFile) return;
      var text = currentCodeText;
      if (typeof text !== "string" || !text.length) return;
      var name = currentCodeName;
      var label = currentCopyLabel;
      var status = document.getElementById("detail-copy-status");
      copyText(text).then(function (result) {
        if (!currentUid()) return;
        var ok = result !== false;
        copyBtn.setAttribute("data-copied", ok ? "true" : "false");
        copyBtn.textContent = ok ? "Copied" : "Copy failed";
        if (status) status.textContent = ok ? "Copied " + name : "Copy failed - select the code and press Ctrl+C";
        if (liveRegion && ok) liveRegion.textContent = "Copied " + name + " to the clipboard.";
        setTimeout(function () {
          copyBtn.removeAttribute("data-copied");
          copyBtn.textContent = label;
          if (status) status.textContent = "";
        }, 1900);
      });
    });

    var stage = document.getElementById("detail-stage");
    if (stage) {
      /* Local specimens contain placeholder anchors and one demo form; keep
         them interactive without letting them change the Library route. */
      stage.addEventListener("click", function (event) {
        var a = event.target && event.target.closest ? event.target.closest("a") : null;
        if (a && a.getAttribute("href") === "#") event.preventDefault();
      });
      stage.addEventListener("submit", function (event) { event.preventDefault(); });
    }
  }

  function currentUid() { return state.view === "detail" ? state.currentUid : null; }

  function stepDetail(delta) {
    var idx = -1;
    for (var i = 0; i < state.filtered.length; i++) { if (state.filtered[i].uid === state.currentUid) { idx = i; break; } }
    if (idx < 0) return;
    var target = state.filtered[idx + delta];
    if (target) navigate(itemHash(target));
  }

  function setStep(link, labelEl, target) {
    if (!link) return;
    if (target) {
      link.href = itemHash(target);
      link.removeAttribute("aria-disabled");
      link.classList.remove("is-disabled");
      link.removeAttribute("tabindex");
      if (labelEl) labelEl.textContent = target.name;
    } else {
      link.removeAttribute("href");
      link.setAttribute("aria-disabled", "true");
      link.classList.add("is-disabled");
      link.setAttribute("tabindex", "-1");
      if (labelEl) labelEl.textContent = "\u2014";
    }
  }

  function renderDetail(item, opts) {
    opts = opts || {};
    fileSeq++;
    var listing = document.getElementById("view-listing");
    var detail = document.getElementById("view-detail");
    if (listing) listing.hidden = true;
    if (detail) detail.hidden = false;
    document.title = item.name + " \u00B7 Library \u2014 Design Intelligence";

    var isLocal = item.type === "local";
    var site = siteById[item.site] || { label: item.site };

    var crumbs = document.getElementById("detail-crumb");
    if (crumbs) {
      crumbs.innerHTML = "";
      function crumb(node) { var li = document.createElement("li"); li.appendChild(node); crumbs.appendChild(li); }
      crumb(crumbLink("Field manual", "index.html"));
      crumb(crumbLink("Library", "#explore"));
      crumb(crumbLink(site.label || item.site, collectionHash(item.site, "all")));
      var famSlug = familySlugFor(item);
      if (famSlug) {
        var fam = familyFor(item.site, famSlug);
        if (fam) crumb(crumbLink(fam.label, collectionHash(item.site, fam.slug)));
      }
      var here = el("span", "detail-crumb__here", item.name);
      here.setAttribute("aria-current", "page");
      crumb(here);
    }

    var eyebrow;
    if (isLocal) eyebrow = siteLabel.di + " \u00B7 pattern " + item.number + " \u00B7 " + (item.familyLabel || "In-house");
    else eyebrow = (siteLabel[item.site] || item.site) + " \u00B7 " + (item.kind || "component") + " \u00B7 " + (item.originalCategory || "Other");
    setText("detail-eyebrow", eyebrow);
    var titleEl = document.getElementById("detail-title");
    if (titleEl) titleEl.textContent = item.name;

    var descText;
    if (item.description) descText = item.description;
    else if (isLocal) descText = "In-house pattern specimen.";
    else {
      var fc = (item.files || []).length;
      descText = "No registry description. " + fc + " extracted file" + (fc === 1 ? "" : "s") + " from " + (site.label || item.site) + (item.entry ? ", registry entry " + item.entry + "." : ".");
    }
    setText("detail-desc", descText);

    var side = document.getElementById("detail-side");
    if (side) {
      side.innerHTML = "";
      var sideBadges = el("div", "detail-side__badges");
      sideBadges.appendChild(badgeFor(item));
      side.appendChild(sideBadges);
      var srcUrl = !isLocal ? safeExternal(item.source) : "";
      if (srcUrl) {
        var ext = linkOut(srcUrl, "Upstream page \u2197");
        ext.className = "detail-ext";
        side.appendChild(ext);
      } else if (isLocal) {
        side.appendChild(el("span", "detail-side__note mono", "Pattern " + item.number + " / 52"));
      }
    }

    setText("detail-panel-hint",
      isLocal ? "In-house specimen \u00B7 live" :
      item.pm === "live" ? "Live preview \u00B7 compiles in your browser" :
      item.pm === "cover" ? "Cover image \u00B7 source under Code" :
      "Source only \u00B7 source under Code");

    setDetailTab("preview", false);
    setupDetailPreview(item);
    populateDetailDocs(item);
    populateDetailFiles(item);

    currentFile = null;
    currentCodeText = "";
    currentCopyLabel = isLocal ? "Copy markup" : "Copy file";
    var copyBtn = document.getElementById("detail-copy");
    if (copyBtn) { copyBtn.disabled = false; copyBtn.removeAttribute("data-copied"); copyBtn.textContent = currentCopyLabel; }
    setText("detail-copy-status", "");
    var copyStatus = document.getElementById("detail-copy-status");
    if (copyStatus) copyStatus.textContent = "";
    if (isLocal) {
      showLocalCode(item);
    } else {
      var entry = item.raw;
      var initial = entry.pf || entry.entry || null;
      var hasInitial = initial && (entry.files || []).some(function (f) { return f.n === initial; });
      if (!hasInitial) { var first = firstCodeFile(entry); initial = first ? first.n : null; }
      if (initial) selectFile(initial, false);
    }

    var idx = -1;
    for (var i = 0; i < state.filtered.length; i++) { if (state.filtered[i].uid === item.uid) { idx = i; break; } }
    setText("detail-pos", idx >= 0 ? formatNumber(idx + 1) + " / " + formatNumber(state.filtered.length) : "");
    setStep(document.getElementById("detail-prev"), document.getElementById("detail-prev-label"), idx > 0 ? state.filtered[idx - 1] : null);
    setStep(document.getElementById("detail-next"), document.getElementById("detail-next-label"), idx >= 0 && idx < state.filtered.length - 1 ? state.filtered[idx + 1] : null);
    var back = document.getElementById("detail-back");
    if (back) back.href = backHref();
    setText("detail-back-label", backLabel());

    resetAdoptFeedback();

    if (opts.focusTitle && titleEl) {
      try { titleEl.focus({ preventScroll: true }); } catch (error) { titleEl.focus(); }
    }
  }

  /* ------------------------------------------------------------ routing */

  function navigate(hash) {
    if (location.hash === hash) {
      lastHashHandled = null;
      lastHandledInitialized = false;
      routeFromLocation(false);
    } else {
      location.hash = hash;
    }
  }

  function parseRoute(hash) {
    if (!hash || hash === "#" || hash === "#explore" || hash === "#catalogue") {
      return { view: "explore" };
    }
    if (hash === "#how") {
      return { view: "collection", site: "di", subtab: "all", alias: true };
    }
    if (hash.indexOf("#collection/") === 0) {
      var rest = hash.slice("#collection/".length);
      var slash = rest.indexOf("/");
      var siteRaw = slash >= 0 ? rest.slice(0, slash) : rest;
      var subRaw = slash >= 0 ? rest.slice(slash + 1) : "";
      var site = decodePart(siteRaw);
      if (!site || site === "all" || !siteById[site] || !(siteCounts[site] > 0)) return null;
      var subtab = subRaw ? decodePart(subRaw) : "all";
      if (subtab !== "all" && (!hasSubtabs(site) || !familyFor(site, subtab))) subtab = "all";
      return { view: "collection", site: site, subtab: subtab };
    }
    if (hash.indexOf("#pattern-") === 0) {
      var pid = decodePart(hash.slice("#pattern-".length));
      var uid = "pattern:" + pid;
      if (byUid[uid]) return { view: "detail", uid: uid };
      return null;
    }
    if (hash.indexOf("#source/") === 0) {
      var raw = hash.slice("#source/".length);
      var decoded = raw.split("/").map(decodePart).join("/");
      var suid = "source:" + decoded;
      if (byUid[suid]) return { view: "detail", uid: suid };
      return null;
    }
    return null;
  }

  function applyRoute(route) {
    var prevView = state.view;
    var prevSite = state.site;

    if (route.view === "explore") {
      state.view = "explore";
      state.site = "all";
      state.subtab = "all";
      state.currentUid = null;
      renderListing();
      if (prevView !== "explore" || prevSite !== "all") window.scrollTo(0, 0);
      return;
    }

    if (route.view === "collection") {
      if (state.view !== "collection" || state.site !== route.site) clearSearchOnly();
      state.view = "collection";
      state.site = route.site;
      state.subtab = route.subtab;
      state.currentUid = null;
      renderListing();
      if (prevView !== "collection" || prevSite !== route.site) window.scrollTo(0, 0);
      return;
    }

    var item = byUid[route.uid];
    if (!item) {
      state.view = "explore";
      state.site = "all";
      state.subtab = "all";
      state.currentUid = null;
      renderListing();
      return;
    }
    var inContext = false;
    for (var i = 0; i < state.filtered.length; i++) {
      if (state.filtered[i].uid === route.uid) { inContext = true; break; }
    }
    if (!inContext) {
      clearFacets();
      state.site = item.site;
      state.subtab = familySlugFor(item) || "all";
    }
    state.view = "detail";
    state.currentUid = route.uid;
    state.filtered = computeFiltered();
    renderDetail(item, { focusTitle: prevView !== "detail" });
    syncTree();
    syncControls();
    window.scrollTo(0, 0);
  }

  function routeFromLocation(initial) {
    var hash = location.hash || "";
    if (!initial && lastHandledInitialized && hash === lastHashHandled) return;
    var route = parseRoute(hash);
    if (!route) {
      if (!initial) return;
      route = { view: "explore" };
    }
    lastHashHandled = hash;
    lastHandledInitialized = true;
    if (route.alias) {
      var canonical = collectionHash(route.site, route.subtab);
      try { history.replaceState(null, "", location.pathname + location.search + canonical); } catch (error) { /* file:// quirks */ }
      lastHashHandled = canonical;
    }
    applyRoute(route);
  }

  /* ------------------------------------------------------ adopt snippet */

  function resetAdoptFeedback() {
    $$("[data-adopt-feedback]").forEach(function (p) {
      var def = p.getAttribute("data-default");
      if (def !== null) p.textContent = def;
    });
  }

  function initAdoptCopy() {
    $$("[data-adopt-feedback]").forEach(function (p) {
      if (p.getAttribute("data-default") === null) p.setAttribute("data-default", p.textContent);
    });
    document.addEventListener("click", function (event) {
      var btn = event.target && event.target.closest ? event.target.closest("[data-copy-adopt]") : null;
      if (!btn) return;
      var wrap = btn.closest ? btn.closest(".lib-adopt") : null;
      if (!wrap) return;
      var code = wrap.querySelector(".lib-adopt__code");
      var text = code ? code.textContent : "";
      if (!text) return;
      var original = btn.getAttribute("data-label") || btn.textContent;
      btn.setAttribute("data-label", original);
      var fb = wrap.querySelector("[data-adopt-feedback]");
      copyText(text).then(function (result) {
        var failed = result === false;
        btn.textContent = failed ? "Copy failed" : "Copied 4 links";
        if (!failed) btn.setAttribute("data-copied", "true");
        if (fb) fb.textContent = failed ? "Copy failed. Select the snippet and copy it manually." : "Copied. Paste it before the closing head tag.";
        if (liveRegion && !failed) liveRegion.textContent = "Copied the four stylesheet links.";
        setTimeout(function () {
          btn.textContent = original;
          btn.removeAttribute("data-copied");
          if (fb) fb.textContent = fb.getAttribute("data-default") || "";
        }, 1900);
      });
    });
  }

  /* -------------------------------------------------------- mobile rail */

  function initDrawer() {
    var openBtn = document.getElementById("lib-menu");
    var filterBtn = document.getElementById("lib-filter-open");
    var closeBtn = document.getElementById("lib-side-close");
    var backdrop = document.getElementById("lib-backdrop");
    var side = document.getElementById("lib-side");
    var main = document.getElementById("lib-main");
    if (!openBtn || !side) return;
    var mq = window.matchMedia ? window.matchMedia(MOBILE_QUERY) : null;
    var lastTrigger = openBtn;

    function isMobile() { return mq ? mq.matches : window.innerWidth <= 1000; }
    function isOpen() { return root.classList.contains("lib-drawer-open"); }
    function syncInert() {
      if (!isMobile()) {
        side.inert = false;
        if (main) main.inert = false;
        return;
      }
      var open = isOpen();
      side.inert = !open;
      if (main) main.inert = open;
    }
    function setExpanded(on) {
      openBtn.setAttribute("aria-expanded", on ? "true" : "false");
      if (filterBtn) filterBtn.setAttribute("aria-expanded", on ? "true" : "false");
    }
    function open(trigger) {
      lastTrigger = trigger || openBtn;
      root.classList.add("lib-drawer-open");
      setExpanded(true);
      if (backdrop) backdrop.hidden = false;
      syncInert();
      side.scrollTop = 0;
      /* Move focus on the next task, once the refreshed subtree is no
         longer inert and the drawer is on screen. */
      setTimeout(function () {
        if (isOpen() && closeBtn) closeBtn.focus({ preventScroll: true });
      }, 40);
    }
    function close(restoreFocus) {
      root.classList.remove("lib-drawer-open");
      setExpanded(false);
      if (backdrop) backdrop.hidden = true;
      syncInert();
      if (restoreFocus !== false && lastTrigger && lastTrigger.focus) lastTrigger.focus();
    }

    openBtn.addEventListener("click", function () { if (isOpen()) close(true); else open(openBtn); });
    if (filterBtn) filterBtn.addEventListener("click", function () { if (isOpen()) close(true); else open(filterBtn); });
    if (closeBtn) closeBtn.addEventListener("click", function () { close(true); });
    if (backdrop) backdrop.addEventListener("click", function () { close(true); });
    side.addEventListener("click", function (event) {
      var link = event.target && event.target.closest ? event.target.closest("a[href^='#']") : null;
      if (link && isMobile() && isOpen()) close(false);
    });
    document.addEventListener("keydown", function (event) {
      if (!isOpen()) return;
      if (event.key === "Escape") { close(true); return; }
      if (event.key === "Tab") {
        var items = $$('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])', side)
          .filter(function (node) { return !node.hidden && node.getClientRects().length > 0; });
        if (!items.length) return;
        var first = items[0];
        var last = items[items.length - 1];
        var active = document.activeElement;
        if (event.shiftKey) {
          if (active === first || !side.contains(active)) { event.preventDefault(); last.focus(); }
        } else if (active === last || !side.contains(active)) {
          event.preventDefault();
          first.focus();
        }
      }
    });
    function onMediaChange() {
      if (!isMobile()) {
        root.classList.remove("lib-drawer-open");
        setExpanded(false);
        if (backdrop) backdrop.hidden = true;
      }
      syncInert();
    }
    if (mq) {
      if (mq.addEventListener) mq.addEventListener("change", onMediaChange);
      else if (mq.addListener) mq.addListener(onMediaChange);
    }
    syncInert();
  }

  /* --------------------------------------------------------------- init */

  function buildKindSelect() {
    if (!kindSelect) return;
    var kinds = Object.keys(kindCounts).sort(function (a, b) { return kindCounts[b] - kindCounts[a] || a.localeCompare(b); });
    kinds.forEach(function (k) {
      var opt = document.createElement("option");
      opt.value = k;
      opt.textContent = kindLabel(k) + " (" + formatNumber(kindCounts[k]) + ")";
      kindSelect.appendChild(opt);
    });
  }

  function init() {
    grid = document.getElementById("sa-grid");
    emptyState = document.getElementById("sa-empty");
    moreWrap = document.getElementById("sa-more-wrap");
    moreNote = document.getElementById("sa-more-note");
    countEl = document.getElementById("sa-count");
    chipsEl = document.getElementById("sa-chips");
    liveRegion = document.getElementById("detail-announce");
    searchInput = document.getElementById("lib-search");
    searchClear = document.getElementById("lib-search-clear");
    liveInput = document.getElementById("lib-live");
    kindSelect = document.getElementById("lib-kind");
    sortSelect = document.getElementById("lib-sort");
    resetBtn = document.getElementById("lib-reset");
    treeEl = document.getElementById("lib-tree");
    treeExplore = document.getElementById("tree-explore");

    initTheme();
    if (window.LibCompiler && typeof window.LibCompiler.setCatalog === "function") window.LibCompiler.setCatalog(catalog);

    buildKindSelect();
    buildTree();
    if (treeEl) treeEl.addEventListener("click", onTreeClick);
    initObserver();
    initDetailTabs();
    initAdoptCopy();
    initDrawer();

    if (treeExplore) treeExplore.addEventListener("click", function (event) {
      if (state.view === "explore") {
        event.preventDefault();
        clearSearchOnly();
        state.site = "all";
        state.subtab = "all";
        state.filtered = computeFiltered();
        state.shown = PAGE_SIZE;
        renderListing();
        window.scrollTo(0, 0);
      }
    });

    if (searchInput) {
      var onSearch = debounce(function () { setSearch(searchInput.value); }, 110);
      searchInput.addEventListener("input", function () { searchChrome(); onSearch(); });
      searchInput.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && searchInput.value) {
          event.stopPropagation();
          setSearch("");
        }
      });
    }
    if (searchClear) searchClear.addEventListener("click", function () {
      setSearch("");
      if (searchInput) searchInput.focus();
    });
    if (liveInput) liveInput.addEventListener("change", function () {
      state.live = !!liveInput.checked;
      afterFacetChange();
    });
    if (kindSelect) kindSelect.addEventListener("change", function () {
      state.kind = kindSelect.value || "all";
      afterFacetChange();
    });
    if (sortSelect) sortSelect.addEventListener("change", function () {
      state.sort = sortSelect.value || "curated";
      if (state.view !== "detail") applyFilters(false);
      syncControls();
    });
    if (resetBtn) resetBtn.addEventListener("click", clearFilters);
    var emptyClear = document.getElementById("sa-empty-reset");
    if (emptyClear) emptyClear.addEventListener("click", clearFilters);
    var moreBtn = document.getElementById("sa-more");
    if (moreBtn) moreBtn.addEventListener("click", function () {
      state.shown = Math.min(state.filtered.length, state.shown + PAGE_SIZE);
      renderGrid(false);
    });

    var prev = document.getElementById("detail-prev");
    var next = document.getElementById("detail-next");
    if (prev) prev.addEventListener("click", function (event) {
      event.preventDefault();
      if (prev.getAttribute("aria-disabled") === "true") return;
      stepDetail(-1);
    });
    if (next) next.addEventListener("click", function (event) {
      event.preventDefault();
      if (next.getAttribute("aria-disabled") === "true") return;
      stepDetail(1);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key !== "/" || event.ctrlKey || event.metaKey || event.altKey) return;
      var active = document.activeElement;
      var tag = active && active.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (active && active.isContentEditable) return;
      if (isDrawerOpen()) return;
      if (searchInput) {
        event.preventDefault();
        if (isMobileView() && !isDrawerOpen()) {
          var menu = document.getElementById("lib-menu");
          if (menu) menu.click();
        }
        searchInput.focus();
        searchInput.select();
      }
    });

    syncControls();
    window.addEventListener("resize", debounce(function () { if (grid) fitLocalCards(grid); }, 140));
    window.addEventListener("hashchange", function () { routeFromLocation(false); });
    window.addEventListener("popstate", function () { routeFromLocation(false); });
    routeFromLocation(true);
    window.__LIB_READY__ = true;
  }

  function isDrawerOpen() { return root.classList.contains("lib-drawer-open"); }
  function isMobileView() { return window.innerWidth <= 1000; }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
