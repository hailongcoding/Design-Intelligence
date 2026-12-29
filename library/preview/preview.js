/* Live preview iframe runtime.
   Runs extracted React/TSX components compiled by the parent page (library/preview/compiler.js).
   Classic script only: works from file:// with no server and no ES modules. */
(function () {
  "use strict";
  var VENDOR = "../vendor/";
  var stage = document.getElementById("stage");
  var root = null;
  var currentToken = 0;
  var loadedBundles = { utils: true, react: true };
  var bundlePromises = {};
  var externalsCache = {};

  function post(msg) {
    msg.source = "lib-preview";
    try { parent.postMessage(msg, "*"); } catch (e) {}
  }

  // ---------------------------------------------------------------- vendor bundles (lazy)
  var BUNDLES = {
    motion: ["motion-react.js"],
    lucide: ["lucide.js"],
    d3: ["d3.js"],
    sonner: ["sonner.js"],
    gsap: ["gsap.min.js", "ScrollTrigger.min.js", "Flip.min.js", "Observer.min.js", "Draggable.min.js", "SplitText.min.js", "ScrambleTextPlugin.min.js"]
  };
  function loadBundle(name) {
    if (loadedBundles[name]) return Promise.resolve();
    if (bundlePromises[name]) return bundlePromises[name];
    var files = BUNDLES[name] || [];
    bundlePromises[name] = files.reduce(function (chain, file) {
      return chain.then(function () {
        return new Promise(function (resolve, reject) {
          var s = document.createElement("script");
          s.src = VENDOR + file;
          s.onload = function () { resolve(); };
          s.onerror = function () { reject(new Error("Could not load vendor bundle " + file)); };
          document.head.appendChild(s);
        });
      });
    }, Promise.resolve()).then(function () {
      loadedBundles[name] = true;
      if (name === "gsap" && window.gsap) {
        try {
          var plugs = [window.ScrollTrigger, window.Flip, window.Observer, window.Draggable, window.SplitText, window.ScrambleTextPlugin, window.CustomEase].filter(Boolean);
          if (plugs.length) window.gsap.registerPlugin.apply(window.gsap, plugs);
        } catch (e) {}
      }
    });
    return bundlePromises[name];
  }

  // ---------------------------------------------------------------- generic icon placeholder
  function IconPlaceholder(props) {
    var p = props || {};
    var size = p.size || 16;
    return React.createElement("svg", {
      width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor",
      strokeWidth: p.strokeWidth || 1.6, strokeLinecap: "round", strokeLinejoin: "round",
      className: p.className, style: p.style, "aria-hidden": "true"
    }, React.createElement("rect", { x: 4, y: 4, width: 16, height: 16, rx: 4 }), React.createElement("circle", { cx: 12, cy: 12, r: 2.2 }));
  }
  function iconProxy(label) {
    var cache = {};
    var target = function () {};
    return new Proxy(target, {
      get: function (t, prop) {
        if (prop === "__esModule") return true;
        if (prop === "then" || prop === "default" || prop === "$$typeof") return undefined;
        if (typeof prop === "symbol") return undefined;
        if (prop === "HugeiconsIcon" || prop === "default") return IconPlaceholder;
        if (!cache[prop]) {
          var name = String(prop);
          var Cmp = function (p) { return React.createElement(IconPlaceholder, Object.assign({}, p, { "data-icon": label + ":" + name })); };
          Cmp.displayName = label + "." + name;
          cache[prop] = Cmp;
        }
        return cache[prop];
      }
    });
  }

  // Hugeicons' free icon set exports icon data (arrays of [tag, attrs] path pairs), not components.
  function iconDataProxy(label) {
    var data = [["path", { key: "d1", d: "M5 5h14v14H5z", fill: "none", stroke: "currentColor", strokeWidth: 1.6 }], ["circle", { key: "c1", cx: 12, cy: 12, r: 2.4, fill: "currentColor" }]];
    var target = [];
    return new Proxy(target, {
      get: function (t, prop) {
        if (prop === "__esModule") return true;
        if (prop === "then" || prop === "default" || prop === "$$typeof") return undefined;
        if (typeof prop === "symbol") return undefined;
        if (prop === "length" || prop === "map" || prop === "reduce") return t[prop].bind ? t[prop].bind(t) : t[prop];
        if (prop === "0" || prop === "1") return data[prop];
        return data;
      }
    });
  }

  // motion/react-client also exports DOM primitives as named exports (div, span, ...).
  function motionClientNamespace() {
    var base = window.MotionReact || {};
    var cache = {};
    var ns = Object.create(null);
    Object.keys(base).forEach(function (k) { ns[k] = base[k]; });
    ns.__esModule = true;
    return new Proxy(ns, {
      get: function (t, prop) {
        if (prop in t) return t[prop];
        if (typeof prop === "string" && base.motion) {
          if (!cache[prop]) cache[prop] = base.motion[prop];
          return cache[prop];
        }
        return undefined;
      }
    });
  }

  // ---------------------------------------------------------------- external module table
  function esm(ns) { return ns && ns.__esModule ? ns : Object.assign({ __esModule: true }, ns); }
  function getExternal(spec) {
    if (externalsCache[spec]) return externalsCache[spec];
    var m = null;
    switch (spec) {
      case "react": m = React; break;
      case "react-dom": case "react-dom/client": m = ReactDOM; break;
      case "motion/react": case "framer-motion": case "motion":
        m = esm(window.MotionReact || {}); break;
      case "motion/react-client": m = motionClientNamespace(); break;
      case "lucide-react": m = esm(window.LucideReact || {}); break;
      case "clsx": m = LibUtils.clsx; break;
      case "tailwind-merge": m = esm({ twMerge: LibUtils.twMerge, clsx: LibUtils.clsx, default: LibUtils.twMerge }); break;
      case "class-variance-authority": m = esm({ cva: LibUtils.cva, cx: LibUtils.clsx }); break;
      case "@radix-ui/react-slot": m = esm({ Slot: LibUtils.RadixSlot && LibUtils.RadixSlot.Slot }); break;
      case "react-use-measure": m = esm({ default: LibUtils.useMeasure, useMeasure: LibUtils.useMeasure }); break;
      case "simplex-noise": m = esm(LibUtils.simplex || {}); break;
      case "sonner": m = esm(window.Sonner || {}); break;
      case "gsap": m = esm({ gsap: window.gsap, default: window.gsap, TweenMax: window.gsap, TimelineMax: window.gsap && window.gsap.timeline ? window.gsap.timeline : undefined, Power1: window.gsap && window.gsap.Power1, Power2: window.gsap && window.gsap.Power2, Power3: window.gsap && window.gsap.Power3 }); break;
      case "gsap/ScrollTrigger": m = esm({ ScrollTrigger: window.ScrollTrigger, default: window.ScrollTrigger }); break;
      case "gsap/Flip": m = esm({ Flip: window.Flip, default: window.Flip }); break;
      case "gsap/Observer": m = esm({ Observer: window.Observer, default: window.Observer }); break;
      case "gsap/Draggable": m = esm({ Draggable: window.Draggable, default: window.Draggable }); break;
      case "gsap/SplitText": m = esm({ SplitText: window.SplitText, default: window.SplitText }); break;
      case "gsap/ScrambleTextPlugin": m = esm({ ScrambleTextPlugin: window.ScrambleTextPlugin, default: window.ScrambleTextPlugin }); break;
      case "gsap/CustomEase": m = esm({ CustomEase: window.CustomEase, default: window.CustomEase }); break;
      case "next/navigation": m = esm({ useRouter: function () { return { push: function () {}, replace: function () {}, prefetch: function () {}, back: function () {}, forward: function () {}, refresh: function () {} }; }, usePathname: function () { return "/"; }, useSearchParams: function () { return new URLSearchParams(); }, useParams: function () { return {}; }, redirect: function () {}, notFound: function () {} }); break;
      case "@gsap/react":
        m = esm({ useGSAP: function (fn, cfg) {
          var deps = (cfg && cfg.dependencies) || (cfg && cfg.revertOnUpdate !== false ? [cfg] : []);
          React.useLayoutEffect(function () {
            var ctx = window.gsap && window.gsap.context ? window.gsap.context(fn) : null;
            if (!ctx && fn) fn();
            return function () { if (ctx && ctx.revert) ctx.revert(); };
          }, deps || []);
        } }); break;
      case "d3-shape": m = esm(D3.shape); break;
      case "d3-scale": m = esm(D3.scale); break;
      case "d3-array": m = esm(D3.array); break;
      case "d3-geo": m = esm(D3.geo); break;
      case "next/link": m = esm({ default: function Link(props) { var rest = Object.assign({}, props); delete rest.href; delete rest.prefetch; delete rest.replace; delete rest.scroll; return React.createElement("a", Object.assign({ href: typeof props.href === "string" ? props.href : "#" }, rest)); } }); break;
      case "next/image": m = esm({ default: function Image(props) { var rest = Object.assign({}, props); delete rest.fill; delete rest.priority; delete rest.unoptimized; delete rest.quality; if (rest.fill) rest.style = Object.assign({ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }, rest.style); return React.createElement("img", rest); } }); break;
      case "next-themes": m = esm({ useTheme: function () { return { theme: "light", resolvedTheme: "light", systemTheme: "light", setTheme: function () {} }; } }); break;
      case "@/lib/utils": case "~/lib/utils": case "@/lib/cn": case "~/lib/cn": case "@/utils/cn":
        m = esm({ cn: function () { return LibUtils.twMerge(LibUtils.clsx.apply(null, arguments)); } }); break;
      case "@hugeicons/react": m = iconProxy("hugeicons"); break;
      case "@hugeicons/core-free-icons": m = iconDataProxy("hugeicons-icons"); break;
      case "@tabler/icons-react": m = iconProxy("tabler"); break;
      case "@phosphor-icons/react": m = iconProxy("phosphor"); break;
      default:
        if (spec.indexOf("react-icons/") === 0) m = iconProxy(spec);
    }
    if (m) externalsCache[spec] = m;
    return m;
  }

  // ---------------------------------------------------------------- error boundary
  function makeBoundary(onError) {
    function Boundary(props) { React.Component.call(this, props); this.state = { failed: false }; }
    Boundary.prototype = Object.create(React.Component.prototype);
    Boundary.prototype.constructor = Boundary;
    Boundary.getDerivedStateFromError = function () { return { failed: true }; };
    Boundary.prototype.componentDidCatch = function (err, info) { onError(err, info); };
    Boundary.prototype.render = function () { return this.state.failed ? null : this.props.children; };
    return Boundary;
  }

  function showMessage(title, detail) {
    stage.innerHTML = "";
    var box = document.createElement("div");
    box.className = "lp-msg";
    var strong = document.createElement("strong");
    strong.textContent = title;
    box.appendChild(strong);
    box.appendChild(document.createTextNode(detail || ""));
    stage.appendChild(box);
  }

  function cleanup() {
    var styles = document.querySelectorAll("style[data-lib-css]");
    for (var i = 0; i < styles.length; i++) styles[i].remove();
    if (root) { try { root.unmount(); } catch (e) {} root = null; }
    stage.innerHTML = "";
    stage.className = "";
    // Remove any stray state (e.g. body styles set by a third-party effect)
    document.body.style.cssText = "";
  }

  window.addEventListener("error", function (ev) {
    if (ev && ev.message && currentToken) post({ type: "lib:error", token: currentToken, message: String(ev.message) });
  });
  window.addEventListener("unhandledrejection", function (ev) {
    if (currentToken) post({ type: "lib:error", token: currentToken, message: "Unhandled promise rejection: " + String((ev.reason && ev.reason.message) || ev.reason) });
  });

  var runtimeErrors = [];
  function noteError(err) {
    var message = (err && (err.message || String(err))) || "Render error";
    runtimeErrors.push(message);
    post({ type: "lib:error", token: currentToken, message: message });
  }

  function run(payload) {
    var token = payload.token;
    currentToken = token;
    runtimeErrors = [];
    cleanup();
    currentToken = token;
    var needs = payload.needs || [];
    var chain = Promise.resolve();
    for (var i = 0; i < needs.length; i++) (function (name) { chain = chain.then(function () { return loadBundle(name); }); })(needs[i]);
    chain.then(function () {
      if (token !== currentToken) return;
      // CSS
      (payload.css || []).forEach(function (css) {
        var style = document.createElement("style");
        style.setAttribute("data-lib-css", "1");
        style.textContent = css;
        document.head.appendChild(style);
      });
      var modules = payload.modules || {};
      var defs = payload.defs || {};
      var cache = {};
      function requireLocal(key) {
        if (cache[key]) return cache[key].exports;
        var def = defs[key];
        if (!def) throw new Error("Module not found in preview bundle: " + key);
        var module = { exports: {} };
        cache[key] = module;
        var req = function (spec) {
          if (def.map && Object.prototype.hasOwnProperty.call(def.map, spec)) {
            var target = def.map[spec];
            if (target.indexOf("ext:") === 0) return requireExternal(target.slice(4));
            return requireLocal(target);
          }
          return requireExternal(spec);
        };
        try {
          var fn = new Function("require", "module", "exports", modules[key] + "\n//# sourceURL=lib-preview/" + key);
          fn(req, module, module.exports);
        } catch (e) { noteError(e); throw e; }
        return module.exports;
      }
      function requireExternal(spec) {
        if (spec.indexOf("ext:") === 0) return requireExternal(spec.slice(4));
        var m = getExternal(spec);
        if (!m) throw new Error("Missing preview dependency: " + spec);
        return m;
      }
      var entryExports;
      try { entryExports = requireLocal(payload.entryKey); }
      catch (e) { if (!runtimeErrors.length) noteError(e); showMessage("Preview could not load", String(e.message || e).slice(0, 140)); post({ type: "lib:done", token: token, ok: false }); return; }
      if (token !== currentToken) return;
      var Comp = null;
      var ex = entryExports || {};
      var isCompType = function (v) { return typeof v === "function" || (v && typeof v === "object" && (v.$$typeof || typeof v.render === "function")); };
      if (ex.default && isCompType(ex.default)) Comp = ex.default;
      if (!Comp) {
        var keys = Object.keys(ex).filter(function (k) { return k !== "__esModule"; });
        for (var k = 0; k < keys.length; k++) { var val = ex[keys[k]]; if (isCompType(val) && /^[A-Z]/.test(keys[k])) { Comp = val; break; } }
      }
      if (!Comp) { showMessage("Nothing to render", "The entry module has no default or capitalized component export."); post({ type: "lib:done", token: token, ok: false }); return; }
      stage.className = payload.stage || "";
      var Boundary = makeBoundary(noteError);
      function resolveProp(value) {
        if (value && typeof value === "object" && !Array.isArray(value) && typeof value.__icon === "string") {
          var parts = value.__icon.split(":");
          var lib = getExternal(parts[0]);
          if (!lib) throw new Error("Missing icon dependency: " + parts[0]);
          var glyph = lib[parts[1] || "Star"];
          if (typeof glyph !== "function" && !(glyph && glyph.$$typeof)) throw new Error("Icon not found: " + value.__icon);
          return glyph;
        }
        return value;
      }
      function materializeProps(raw) {
        var out = {};
        var source = raw || {};
        Object.keys(source).forEach(function (key) { out[key] = resolveProp(source[key]); });
        return out;
      }
      function buildChildren(specs) {
        if (!Array.isArray(specs)) return [];
        return specs.map(function (node, index) {
          if (node === null || node === undefined || node === false) return null;
          if (typeof node === "string" || typeof node === "number") return node;
          var type = node.tag || "div";
          if (typeof type === "string" && Comp && isCompType(Comp[type])) type = Comp[type];
          var childProps = materializeProps(node.props);
          if (!childProps.key) childProps.key = String(node.key || node.tag || "child") + "-" + index;
          var kids = Array.isArray(node.children) ? buildChildren(node.children) : node.children;
          if (kids === undefined || kids === null) return React.createElement(type, childProps);
          if (Array.isArray(kids)) return React.createElement.apply(React, [type, childProps].concat(kids));
          return React.createElement(type, childProps, kids);
        });
      }
      try {
        root = ReactDOM.createRoot(stage);
        var props = materializeProps(payload.props || {});
        var sampleChildren = props.__previewChildren;
        delete props.__previewChildren;
        var rendered = Array.isArray(sampleChildren) ? buildChildren(sampleChildren) : [];
        root.render(React.createElement(Boundary, null, React.createElement.apply(React, [Comp, props].concat(rendered))));
      } catch (e) { noteError(e); showMessage("Preview could not render", String(e.message || e).slice(0, 140)); post({ type: "lib:done", token: token, ok: false }); return; }
      var firstCheck = setTimeout(function () {
        if (token !== currentToken || runtimeErrors.length) return;
        var hasContent = stage.children.length > 0;
        post({ type: "lib:done", token: token, ok: true, empty: !hasContent, entry: payload.label || "" });
      }, 900);
      void firstCheck;
    }).catch(function (e) {
      if (token !== currentToken) return;
      showMessage("Preview could not start", String((e && e.message) || e).slice(0, 140));
      post({ type: "lib:done", token: token, ok: false });
    });
  }

  window.addEventListener("message", function (ev) {
    var data = ev.data;
    if (!data || data.source !== "lib-parent") return;
    if (data.type === "lib:ping") { post({ type: "lib:ready" }); return; }
    if (data.type === "lib:run") run(data);
    else if (data.type === "lib:clear") { currentToken = 0; cleanup(); showMessage("Live preview", "waiting for component source..."); }
  });

  post({ type: "lib:ready" });
})();
