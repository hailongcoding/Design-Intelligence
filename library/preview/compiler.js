/* Parent-side compiler for the live preview iframes.
   Loads source shards (classic scripts, file:// safe), resolves local imports across the
   component + its registry-dependency closure, compiles TSX/JSX with Babel standalone to
   CommonJS and hands the bundle to library/preview/preview.html via postMessage. */
(function () {
  "use strict";
  var FILES = (window.__LIB_FILES__ = window.__LIB_FILES__ || {});
  var loading = {};
  var catalog = null;
  var byId = {};
  var compiled = {};

  var EXTERNALS = {};
  ["react", "react-dom", "react-dom/client", "react/jsx-runtime", "react/jsx-dev-runtime",
   "motion/react", "motion/react-client", "framer-motion", "motion", "lucide-react",
   "clsx", "tailwind-merge", "class-variance-authority", "@radix-ui/react-slot", "react-use-measure",
   "simplex-noise", "sonner", "gsap", "gsap/ScrollTrigger", "gsap/Flip", "gsap/Observer", "gsap/Draggable", "gsap/SplitText", "gsap/ScrambleTextPlugin", "gsap/CustomEase",
   "@gsap/react", "d3-shape", "d3-scale", "d3-array", "d3-geo", "next/link", "next/image", "next-themes", "next/navigation",
   "@/lib/utils", "~/lib/utils", "@/lib/cn", "~/lib/cn", "@/utils/cn",
   "@hugeicons/react", "@hugeicons/core-free-icons", "@tabler/icons-react", "@phosphor-icons/react"
  ].forEach(function (s) { EXTERNALS[s] = true; });
  function isExternal(spec) { return !!EXTERNALS[spec] || spec.indexOf("react-icons/") === 0; }

  var RE_BACKSLASH = new RegExp("\\\\", "g");
  var RE_DOTSLASH = new RegExp("^\\./");
  var RE_LEADSLASH = new RegExp("^/+");
  function norm(p) { return String(p).replace(RE_BACKSLASH, "/").replace(RE_DOTSLASH, "").replace(RE_LEADSLASH, ""); }
  var EXTS = ["", ".tsx", ".ts", ".jsx", ".js", ".mjs", ".json", "/index.tsx", "/index.ts", "/index.jsx", "/index.js", "/index.scss", "/index.css"];

  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      var s = document.createElement("script");
      s.src = src;
      s.onload = function () { s.remove(); resolve(); };
      s.onerror = function () { s.remove(); reject(new Error("Failed to load " + src)); };
      document.head.appendChild(s);
    });
  }
  function ensureShard(shard) {
    if (!shard || loading[shard]) return loading[shard] || Promise.resolve();
    loading[shard] = loadScript(shardBase + "files-" + shard + ".js");
    return loading[shard];
  }
  var shardBase = "library/data/";
  function setCatalog(cat, opts) {
    catalog = cat;
    if (opts && opts.shardBase) shardBase = opts.shardBase;
    byId = {};
    (cat.entries || []).forEach(function (e) { byId[e.id] = e; });
  }

  var RE_FROM = new RegExp("(?:^|\\n)\\s*(import|export)\\s+([\\s\\S]*?)\\s+from\\s*[\"']([^\"']+)[\"']", "g");
  var RE_TYPE = new RegExp("^import\\s+type\\b");
  var RE_BARE = new RegExp("(?:^|\\n)\\s*import\\s*[\"']([^\"']+)[\"']", "g");
  var RE_REQ = new RegExp("\\b(?:require|import)\\s*\\(\\s*[\"']([^\"']+)[\"']\\s*\\)", "g");
  var RE_TSX = new RegExp("\\.(tsx?|jsx?)$");
  var RE_TSX_MJS = new RegExp("\\.(tsx?|jsx?|mjs|json)$");
  var RE_CSS = new RegExp("\\.css$");
  var RE_STYLE = new RegExp("\\.(css|scss|sass|less)$");

  function parseImports(code) {
    var out = []; var m;
    RE_FROM.lastIndex = 0;
    while ((m = RE_FROM.exec(code))) {
      if (RE_TYPE.test(m[0].trim())) continue;
      out.push(m[3]);
    }
    RE_BARE.lastIndex = 0;
    while ((m = RE_BARE.exec(code))) out.push(m[1]);
    RE_REQ.lastIndex = 0;
    while ((m = RE_REQ.exec(code))) out.push(m[1]);
    return out;
  }

  function buildVfs(entry, filesByEntry) {
    var vfs = {}; var order = [];
    var list = [entry].concat((entry.pd || []).map(function (id) { return byId[id]; }).filter(Boolean));
    list.forEach(function (ent) {
      var map = filesByEntry[ent.id]; if (!map) return;
      ent.files.forEach(function (f) {
        if (f.bin) return;
        var key = norm(f.o || f.n);
        if (vfs[key] || !Object.prototype.hasOwnProperty.call(map, f.n)) return;
        vfs[key] = { entry: ent, name: f.n, original: key };
        order.push(key);
      });
    });
    return vfs;
  }
  function dirname(p) { var i = p.lastIndexOf("/"); return i < 0 ? "" : p.slice(0, i); }
  function basename(p) { var i = p.lastIndexOf("/"); return i < 0 ? p : p.slice(i + 1); }
  function normalizeJoin(dir, rel) {
    var parts = (dir ? dir + "/" + rel : rel).split("/"); var out = [];
    parts.forEach(function (seg) {
      if (!seg || seg === ".") return;
      if (seg === "..") out.pop(); else out.push(seg);
    });
    return out.join("/");
  }
  function resolveSpec(spec, fromKey, vfs) {
    var base = null, i, k;
    if (spec.charAt(0) === ".") {
      base = normalizeJoin(dirname(fromKey), spec);
      for (i = 0; i < EXTS.length; i++) if (vfs[base + EXTS[i]]) return base + EXTS[i];
      return null;
    }
    if (spec.indexOf("@/") === 0 || spec.indexOf("~/") === 0) {
      var rest = norm(spec.slice(2));
      var cands = [rest, "src/" + rest, "registry/default/" + rest, "components/" + rest, "registry/" + rest, "registry/default/src/" + rest];
      for (i = 0; i < cands.length; i++) for (k = 0; k < EXTS.length; k++) if (vfs[cands[i] + EXTS[k]]) return cands[i] + EXTS[k];
      var wantBase = basename(rest).replace(RE_TSX, "");
      var hits = [];
      for (i = 0; i < orderKeys(vfs).length; i++) {
        var key = orderKeys(vfs)[i];
        if (basename(key).replace(RE_TSX_MJS, "") === wantBase) hits.push(key);
      }
      if (hits.length) {
        var seg = rest.split("/")[1];
        return hits.filter(function (h) { return seg && h.indexOf("/" + seg + "/") >= 0; })[0] || hits[0];
      }
      return null;
    }
    return null;
  }
  var keysCache = typeof WeakMap === "function" ? new WeakMap() : null;
  function orderKeys(obj) {
    if (keysCache && keysCache.has(obj)) return keysCache.get(obj);
    var ks = Object.keys(obj); if (keysCache) keysCache.set(obj, ks); return ks;
  }

  function transform(code, filename) {
    var out = Babel.transform(code, {
      filename: filename,
      presets: [["typescript", { isTSX: true, allExtensions: true }], ["react", { runtime: "classic" }]],
      plugins: ["transform-modules-commonjs"],
      sourceType: "module",
      comments: true,
      compact: false
    });
    return out.code;
  }

  function prepare(entryId) {
    if (compiled[entryId]) return Promise.resolve(compiled[entryId]);
    var entry = byId[entryId];
    if (!entry) return Promise.reject(new Error("Unknown entry " + entryId));
    if (entry.pm !== "live") return Promise.reject(new Error(entry.pr || "No live preview for this entry"));
    var depEntries = (entry.pd || []).map(function (id) { return byId[id]; }).filter(Boolean);
    var shards = {};
    shards[entry.shard] = true;
    depEntries.forEach(function (d) { shards[d.shard] = true; });
    return Promise.all(Object.keys(shards).map(ensureShard)).then(function () {
      var filesByEntry = {};
      [entry].concat(depEntries).forEach(function (ent) { filesByEntry[ent.id] = FILES[ent.id] || {}; });
      var vfs = buildVfs(entry, filesByEntry);
      var pickFile = entry.files.filter(function (f) { return f.n === entry.pf; })[0];
      var entryKey = pickFile ? norm(pickFile.o || pickFile.n) : norm(entry.pf);
      if (!vfs[entryKey]) throw new Error("Preview entry file is missing from the embedded shard: " + entry.pf);
      var modules = {}; var defs = {}; var cssTexts = [];
      var seen = {}; var queue = [entryKey];
      var cssSeen = {};
      function addCss(key) {
        if (cssSeen[key]) return; cssSeen[key] = true;
        var rec = vfs[key]; if (!rec) return;
        var txt = (filesByEntry[rec.entry.id] || {})[rec.name];
        if (typeof txt === "string") cssTexts.push(txt);
      }
      (entry.pc || []).forEach(function (name) {
        // css given by flattened file name on the primary entry
        var f = entry.files.filter(function (x) { return x.n === name || x.n === name.split("/").pop(); })[0];
        if (f && filesByEntry[entry.id] && typeof filesByEntry[entry.id][f.n] === "string" && !cssSeen["name:" + f.n]) { cssSeen["name:" + f.n] = true; cssTexts.push(filesByEntry[entry.id][f.n]); }
      });
      while (queue.length) {
        var key = queue.shift();
        if (seen[key]) continue; seen[key] = true;
        var rec = vfs[key]; var srcMap = filesByEntry[rec.entry.id] || {};
        var code = srcMap[rec.name];
        if (typeof code !== "string") continue;
        var map = {};
        var isCss = RE_CSS.test(key);
        if (isCss) { addCss(key); }
        else {
          try { modules[key] = transform(code, rec.name); }
          catch (e) { throw new Error("Compile error in " + rec.name + ": " + (e && e.message ? e.message : e)); }
          var specs = parseImports(code);
          specs.forEach(function (spec) {
            if (RE_STYLE.test(spec)) {
              var r = resolveSpec(spec, key, vfs);
              var modKey;
              if (r && RE_CSS.test(r.key)) { addCss(r.key); modKey = "css:" + r.key; }
              else if (r) { modKey = "css:" + r.key; }
              else { modKey = "css:unresolved:" + spec; }
              map[spec] = modKey;
              if (!modules[modKey]) { modules[modKey] = "module.exports = {};"; defs[modKey] = { map: {} }; }
              return;
            }
            var target = resolveSpec(spec, key, vfs);
            if (target) { map[spec] = target; queue.push(target); return; }
            if (isExternal(spec)) { map[spec] = "ext:" + spec; return; }
            map[spec] = "ext:" + spec;
          });
        }
        defs[key] = { map: map };
      }
      var payload = { entryKey: entryKey, modules: modules, defs: defs, css: cssTexts, needs: entry.pn || [] };
      compiled[entryId] = payload;
      return payload;
    });
  }

  window.LibCompiler = { setCatalog: setCatalog, prepare: prepare, ensureShard: ensureShard };
})();
