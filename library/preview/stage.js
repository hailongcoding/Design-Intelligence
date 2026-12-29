/* Preview stage controller shared by the source atlas page and its probe harness.
   One controller drives one iframe (library/preview/preview.html). It asks
   LibCompiler for the compiled module bundle, posts it to the iframe and tracks
   the lifecycle: idle -> loading -> ready | failed. */
(function () {
  "use strict";
  var controllers = [];

  function findControllerBySource(win) {
    for (var i = 0; i < controllers.length; i++) {
      var c = controllers[i];
      if (c.iframe && c.iframe.contentWindow === win) return c;
    }
    return null;
  }

  window.addEventListener("message", function (event) {
    var data = event.data;
    if (!data || data.source !== "lib-preview") return;
    var ctrl = findControllerBySource(event.source);
    if (ctrl) ctrl.handle(data);
  });

  function initialState() { return "idle"; }

  function createPreview(opts) {
    var iframe = opts.iframe;
    var entry = opts.entry;
    var state = initialState();
    var token = 0;
    var ready = false;
    var pendingRun = false;
    var timer = null;
    var firstError = "";
    var destroyed = false;
    var interactive = opts.interactive !== false;
    var timeoutMs = opts.timeoutMs || 16000;

    if (opts.src) iframe.setAttribute("src", opts.src);
    iframe.setAttribute("title", interactive ? "Live preview of " + entry.name : "Preview of " + entry.name);
    if (!interactive) {
      iframe.setAttribute("aria-hidden", "true");
      iframe.setAttribute("tabindex", "-1");
    }
    iframe.addEventListener("load", function () {
      if (destroyed) return;
      // preview.js posts lib:ready when it executes; if the load event fired
      // first, the message either queued already or will arrive right after.
    });

    var ctrl = {
      iframe: iframe,
      entry: entry,
      handle: function (data) {
        if (destroyed) return;
        if (data.type === "lib:ready") {
          ready = true;
          if (pendingRun) { pendingRun = false; dispatch(); }
          return;
        }
        if (data.token !== token) return;
        if (data.type === "lib:error") {
          if (!firstError) firstError = String(data.message || "Render error");
          if (state === "loading") finish("failed", firstError);
          return;
        }
        if (data.type === "lib:done") {
          if (state !== "loading") return;
          if (data.ok) finish("ready", data.empty ? "empty" : "");
          else finish("failed", firstError || "The component could not render.");
        }
      }
    };

    function setState(next, detail) {
      state = next;
      if (timer) { clearTimeout(timer); timer = null; }
      if (typeof opts.onState === "function") opts.onState(next, detail || "", ctrl);
    }

    function finish(next, detail) {
      if (destroyed) return;
      setState(next, detail);
    }

    function dispatch() {
      var payload = ctrl.payload;
      if (!payload || destroyed) return;
      token = ++tokenSeq;
      firstError = "";
      iframe.contentWindow.postMessage({
        source: "lib-parent",
        type: "lib:run",
        token: token,
        entryKey: payload.entryKey,
        modules: payload.modules,
        defs: payload.defs,
        css: payload.css,
        needs: payload.needs,
        stage: ctrl.stageClass || "",
        props: propsFor(entry),
        label: entry.id
      }, "*");
      if (timer) clearTimeout(timer);
      timer = setTimeout(function () {
        if (state === "loading") finish("failed", "Preview timed out before the component rendered.");
      }, timeoutMs);
    }

    ctrl.start = function () {
      if (destroyed || state === "loading" || state === "ready") return;
      ctrl.stageClass = opts.stageClass || defaultStageClass(entry);
      setState("loading", "");
      window.LibCompiler.prepare(entry.id).then(function (payload) {
        if (destroyed) return;
        ctrl.payload = payload;
        if (ready) dispatch();
        else pendingRun = true;
      }).catch(function (err) {
        finish("failed", String((err && err.message) || err || "Preview could not compile."));
      });
      // Covers a reused iframe whose lib:ready was posted before this controller existed.
      if (iframe.contentWindow) iframe.contentWindow.postMessage({ source: "lib-parent", type: "lib:ping" }, "*");
    };

    ctrl.replay = function () {
      if (destroyed) return;
      if (state === "loading") return;
      if (ready && ctrl.payload) {
        setState("loading", "");
        dispatch();
      } else {
        state = "idle";
        ctrl.start();
      }
    };

    ctrl.destroy = function () {
      destroyed = true;
      if (timer) { clearTimeout(timer); timer = null; }
      var idx = controllers.indexOf(ctrl);
      if (idx >= 0) controllers.splice(idx, 1);
      token = 0;
    };

    controllers.push(ctrl);
    return ctrl;
  }

  var tokenSeq = Math.floor(Math.random() * 100000);

  function defaultStageClass(entry) {
    if (entry.site === "react-bits") {
      var slug = entry.slug || "";
      if (slug.indexOf("Backgrounds/") === 0) return "is-fill";
    }
    return "";
  }

  // Components that need sample data to render anything meaningful.
  var PROP_OVERRIDES = {
    "react-bits/Animations/LogoLoop": function () {
      return { logos: [ { node: "React", title: "React" }, { node: "Next.js", title: "Next.js" }, { node: "TypeScript", title: "TypeScript" }, { node: "Tailwind CSS", title: "Tailwind CSS" } ] };
    },
    "react-bits/Micro/RubberSegment": function () {
      return { items: ["Day", "Week", "Month", "Year"], defaultValue: "Week" };
    },
    "react-bits/TextAnimations/CountUp": function () {
      return { to: 1200, from: 0, suffix: "+" };
    },
    "react-bits/TextAnimations/RotatingText": function () {
      return { texts: ["Design", "in motion", "shipped"], rotationInterval: 2400 };
    },
    "aceternity/typewriter-effect": function () {
      return { words: [{ text: "Design" }, { text: "in motion" }] };
    },
    "aceternity/loader": function () {
      return { text: "Loading" };
    },
    "fragments-ui/Image": function () {
      return {
        src: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 640 360'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0' stop-color='%23c7d2fe'/%3E%3Cstop offset='1' stop-color='%23fde68a'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='640' height='360' fill='url(%23g)'/%3E%3Ccircle cx='486' cy='112' r='58' fill='%23ffffff' opacity='0.72'/%3E%3Cpath d='M0 300 L170 170 L300 262 L418 190 L640 322 L640 360 L0 360 Z' fill='%231e293b' opacity='0.82'/%3E%3C/svg%3E",
        alt: "Mountain landscape at dusk",
        aspectRatio: "16:9",
        width: 320,
        radius: "control"
      };
    },
    "fragments-ui/Listbox": function () {
      return {
        "aria-label": "Sample listbox",
        defaultValue: "motion",
        __previewChildren: [
          { tag: "Item", props: { value: "tokens" }, children: "Design tokens" },
          { tag: "Item", props: { value: "motion" }, children: "Motion primitives" },
          { tag: "Item", props: { value: "charts" }, children: "Chart parts" },
          { tag: "Item", props: { value: "icons", disabled: true }, children: "Icon set (disabled)" }
        ]
      };
    },
    "fragments-ui/Icon": function () {
      return { icon: { __icon: "@phosphor-icons/react:Star" }, size: "xl", weight: "bold", tone: "accent", "aria-label": "Star icon" };
    }
  };

  function propsFor(entry) {
    var p = {};
    if (PROP_OVERRIDES[entry.id]) {
      p = PROP_OVERRIDES[entry.id]();
      if (entry.site === "react-bits" && !p.text && !p.children) { p.text = "Design in motion"; p.children = "Design in motion"; }
      return p;
    }
    if (entry.site === "react-bits") {
      var slug = entry.slug || "";
      if (slug.indexOf("Backgrounds/") === 0) return p;
      p.text = "Design in motion";
      p.children = "Design in motion";
    }
    return p;
  }

  window.LibStage = { create: createPreview, propsFor: propsFor, defaultStageClass: defaultStageClass, count: function () { return controllers.length; } };
})();
