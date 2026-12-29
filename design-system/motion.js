/**
 * Design Intelligence — dependency-free motion helpers.
 * Progressive enhancement only: content is visible without JS unless you opt into `.reveal`.
 *
 *   <html class="js"> ... <script src="design-system/motion.js" defer></script>
 *   window.DesignMotion.init();
 *
 * Everything honors prefers-reduced-motion and cleans up its observers.
 */
(function (global) {
  "use strict";

  var reduceQuery = global.matchMedia
    ? global.matchMedia("(prefers-reduced-motion: reduce)")
    : { matches: false, addEventListener: null };

  function prefersReducedMotion() {
    return !!reduceQuery.matches;
  }

  function onMotionChange(callback) {
    if (!reduceQuery.addEventListener) return function () {};
    var handler = function (event) { callback(event.matches); };
    reduceQuery.addEventListener("change", handler);
    return function () { reduceQuery.removeEventListener("change", handler); };
  }

  /**
   * Reveal elements as they enter the viewport, once.
   * Markup: <div class="reveal" data-reveal="up|fade|left|right|scale" style="--reveal-delay: 80ms">
   * Stagger: add data-stagger to a parent; direct children get incremental --reveal-delay.
   */
  function initReveal(options) {
    options = options || {};
    var selector = options.selector || ".reveal";
    var elements = Array.prototype.slice.call(document.querySelectorAll(selector));
    if (!elements.length) return { destroy: function () {} };

    // Stagger children: only those explicitly marked or inside [data-stagger].
    Array.prototype.forEach.call(document.querySelectorAll("[data-stagger]"), function (group) {
      var step = parseInt(group.getAttribute("data-stagger"), 10) || 70;
      var max = parseInt(group.getAttribute("data-stagger-max"), 10) || 8;
      Array.prototype.forEach.call(group.children, function (child, index) {
        if (child.classList.contains("reveal") && !child.style.getPropertyValue("--reveal-delay")) {
          child.style.setProperty("--reveal-delay", Math.min(index, max) * step + "ms");
        }
      });
    });

    if (prefersReducedMotion() || !("IntersectionObserver" in global)) {
      elements.forEach(function (el) { el.classList.add("is-revealed"); });
      return { destroy: function () {} };
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-revealed");
        observer.unobserve(entry.target);
      });
    }, {
      role: "img",
      rootMargin: options.rootMargin || "0px 0px -8% 0px",
      threshold: options.threshold == null ? 0.12 : options.threshold
    });

    elements.forEach(function (el) { observer.observe(el); });
    return { destroy: function () { observer.disconnect(); } };
  }

  /**
   * Sticky header state: adds .is-scrolled after a small scroll threshold.
   */
  function initHeader(selector) {
    var headers = Array.prototype.slice.call(document.querySelectorAll(selector || ".site-header"));
    if (!headers.length) return { destroy: function () {} };
    var ticking = false;

    function update() {
      var scrolled = (global.scrollY || global.pageYOffset || 0) > 8;
      headers.forEach(function (header) {
        header.classList.toggle("is-scrolled", scrolled);
        header.setAttribute("data-scrolled", scrolled ? "true" : "false");
      });
      ticking = false;
    }

    function onScroll() {
      if (!ticking) {
        ticking = true;
        global.requestAnimationFrame(update);
      }
    }

    update();
    global.addEventListener("scroll", onScroll, { passive: true });
    return { destroy: function () { global.removeEventListener("scroll", onScroll); } };
  }

  /**
   * Pointer-tracked glow for `.card--interactive[data-glow]`.
   */
  function initPointerGlow(selector) {
    if (prefersReducedMotion() || !global.matchMedia || !global.matchMedia("(hover: hover)").matches) {
      return { destroy: function () {} };
    }
    var cards = Array.prototype.slice.call(document.querySelectorAll(selector || "[data-glow]"));
    var cleanups = cards.map(function (card) {
      function move(event) {
        var rect = card.getBoundingClientRect();
        card.style.setProperty("--glow-x", (event.clientX - rect.left) + "px");
        card.style.setProperty("--glow-y", (event.clientY - rect.top) + "px");
      }
      card.addEventListener("pointermove", move);
      return function () { card.removeEventListener("pointermove", move); };
    });
    return { destroy: function () { cleanups.forEach(function (fn) { fn(); }); } };
  }

  /**
   * Animate an integer [data-count-to] when it scrolls into view. Accessible text
   * remains the final value for assistive tech via aria-label on the author side.
   */
  function initCountUp(selector) {
    var nodes = Array.prototype.slice.call(document.querySelectorAll(selector || "[data-count-to]"));
    if (!nodes.length) return { destroy: function () {} };

    function run(node) {
      var target = parseFloat(node.getAttribute("data-count-to"));
      var decimals = parseInt(node.getAttribute("data-decimals") || "0", 10);
      var prefix = node.getAttribute("data-prefix") || "";
      var suffix = node.getAttribute("data-suffix") || "";
      if (isNaN(target)) return;
      if (prefersReducedMotion()) {
        node.textContent = prefix + target.toFixed(decimals) + suffix;
        return;
      }
      var duration = parseInt(node.getAttribute("data-duration") || "900", 10);
      var start = null;
      function tick(now) {
        if (start === null) start = now;
        var progress = Math.min((now - start) / duration, 1);
        var eased = 1 - Math.pow(1 - progress, 4);
        var value = target * eased;
        node.textContent = prefix + (decimals ? value.toFixed(decimals) : Math.round(value).toLocaleString("en-US")) + suffix;
        if (progress < 1) global.requestAnimationFrame(tick);
      }
      global.requestAnimationFrame(tick);
    }

    if (!("IntersectionObserver" in global) || prefersReducedMotion()) {
      nodes.forEach(run);
      return { destroy: function () {} };
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        run(entry.target);
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.5 });
    nodes.forEach(function (node) { observer.observe(node); });
    return { destroy: function () { observer.disconnect(); } };
  }

  /**
   * Bridge to Lenis. Lenis stays an optional dependency: call this after loading it.
   *   const lenis = new Lenis({ autoRaf: false });
   *   DesignMotion.initLenis(lenis);       // drives rAF and exposes --scroll-progress
   * The instance is returned for scrollTo()/lock()/stop() control.
   */
  function initLenis(lenis) {
    if (!lenis || prefersReducedMotion()) return lenis;
    var rafId;
    var stopped = false;
    document.documentElement.classList.add("has-lenis");

    function raf(time) {
      lenis.raf(time);
      var progress = typeof lenis.progress === "number" ? lenis.progress : 0;
      document.documentElement.style.setProperty("--scroll-progress", progress.toFixed(4));
      if (!stopped) rafId = global.requestAnimationFrame(raf);
    }
    rafId = global.requestAnimationFrame(raf);

    var unlisten = onMotionChange(function (reduced) {
      if (reduced) {
        stopped = true;
        global.cancelAnimationFrame(rafId);
        document.documentElement.classList.remove("has-lenis");
      }
    });

    return {
      instance: lenis,
      destroy: function () {
        stopped = true;
        global.cancelAnimationFrame(rafId);
        unlisten();
        document.documentElement.classList.remove("has-lenis");
      }
    };
  }

  /**
   * Optional helper: scroll progress 0..1 for CSS-driven scenes when no library is used.
   */
  function initScrollProgress(target) {
    if (prefersReducedMotion()) return { destroy: function () {} };
    var el = target || document.documentElement;
    var ticking = false;
    function update() {
      var doc = document.documentElement;
      var max = doc.scrollHeight - global.innerHeight;
      var progress = max > 0 ? Math.min(Math.max(global.scrollY / max, 0), 1) : 0;
      el.style.setProperty("--page-progress", progress.toFixed(4));
      ticking = false;
    }
    function onScroll() {
      if (!ticking) { ticking = true; global.requestAnimationFrame(update); }
    }
    update();
    global.addEventListener("scroll", onScroll, { passive: true });
    global.addEventListener("resize", onScroll, { passive: true });
    return { destroy: function () { global.removeEventListener("scroll", onScroll); global.removeEventListener("resize", onScroll); } };
  }

  /**
   * Convenience bootstrap. Returns a handle with .destroy().
   */
  function init(options) {
    options = options || {};
    var revealHandle = initReveal(options.reveal);
    var headerHandle = initHeader(options.header);
    var glowHandle = initPointerGlow(options.glow);
    var countHandle = initCountUp(options.count);
    var progressHandle = initScrollProgress();
    return {
      destroy: function () {
        revealHandle.destroy(); headerHandle.destroy(); glowHandle.destroy();
        countHandle.destroy(); progressHandle.destroy();
      }
    };
  }

  global.DesignMotion = {
    init: init,
    initReveal: initReveal,
    initHeader: initHeader,
    initPointerGlow: initPointerGlow,
    initCountUp: initCountUp,
    initLenis: initLenis,
    initScrollProgress: initScrollProgress,
    prefersReducedMotion: prefersReducedMotion,
    onMotionChange: onMotionChange
  };
})(window);
