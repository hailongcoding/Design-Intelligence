/* DesignLib — small shared helpers used by index.html and components.html.
   Deliberately dependency-free, file:// safe, and free of regex literals
   (scripts/audit.ps1 check 13 lexes scripts without regex support). */
(function () {
  "use strict";

  function q(sel, root) { return (root || document).querySelector(sel); }
  function qa(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = String(text);
    return node;
  }

  var ESC_MAP = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  function esc(value) {
    return String(value === undefined || value === null ? "" : value)
      .replace(new RegExp("[&<>\"']", "g"), function (ch) { return ESC_MAP[ch]; });
  }

  /* Thousands separators without relying on locale data. */
  function fmt(n) {
    var s = String(Math.round(Number(n) || 0));
    var neg = s.charAt(0) === "-";
    if (neg) s = s.slice(1);
    var out = "";
    while (s.length > 3) {
      out = "," + s.slice(-3) + out;
      s = s.slice(0, -3);
    }
    return (neg ? "-" : "") + s + out;
  }

  function pad2(n) {
    n = Number(n) || 0;
    return n < 10 ? "0" + n : String(n);
  }

  function bytesLabel(bytes) {
    var b = Number(bytes) || 0;
    if (b >= 1048576) return (b / 1048576).toFixed(1) + " MB";
    if (b >= 1024) return Math.round(b / 1024) + " KB";
    return b + " B";
  }

  function safeUrl(url) {
    var s = String(url || "").trim();
    if (s.indexOf("https://") === 0 || s.indexOf("http://") === 0) return s;
    return "";
  }

  function clampText(value, max) {
    var s = String(value || "");
    if (s.length <= max) return s;
    return s.slice(0, Math.max(0, max - 1)).replace(/\s+\S*$/, "") + "\u2026";
  }

  /* ── Colour helpers (used by the landing recipe specimens) ─────────── */
  function hexList(text) {
    var s = String(text || "");
    var out = [];
    var i = 0;
    while (i < s.length) {
      var hash = s.indexOf("#", i);
      if (hash < 0) break;
      var h = s.slice(hash + 1, hash + 7);
      if (h.length === 6 && /^[0-9a-fA-F]{6}$/.test(h)) {
        out.push("#" + h.toLowerCase());
        i = hash + 7;
      } else {
        var h3 = s.slice(hash + 1, hash + 4);
        if (h3.length === 3 && /^[0-9a-fA-F]{3}$/.test(h3)) {
          out.push("#" + h3.charAt(0) + h3.charAt(0) + h3.charAt(1) + h3.charAt(1) + h3.charAt(2) + h3.charAt(2));
        }
        i = hash + 1;
      }
    }
    return out;
  }

  function luminance(hex) {
    var h = String(hex || "").replace("#", "");
    if (h.length === 3) h = h.charAt(0) + h.charAt(0) + h.charAt(1) + h.charAt(1) + h.charAt(2) + h.charAt(2);
    if (h.length < 6) return 0;
    var parts = [];
    for (var i = 0; i < 6; i += 2) {
      var v = parseInt(h.slice(i, i + 2), 16) / 255;
      if (!isFinite(v)) return 0;
      parts.push(v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4));
    }
    return 0.2126 * parts[0] + 0.7152 * parts[1] + 0.0722 * parts[2];
  }

  function contrast(a, b) {
    var la = luminance(a);
    var lb = luminance(b);
    var hi = Math.max(la, lb);
    var lo = Math.min(la, lb);
    return (hi + 0.05) / (lo + 0.05);
  }

  /* Pick a readable ink for a given background. */
  function inkOn(hex) {
    return contrast(hex, "#17161a") >= contrast(hex, "#ffffff") ? "#17161a" : "#ffffff";
  }

  /* ── Clipboard ─────────────────────────────────────────────────────── */
  function legacyCopy(text) {
    try {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.top = "-1000px";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      var ok = false;
      try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
      ta.remove();
      return ok;
    } catch (e2) { return false; }
  }

  function copyText(text) {
    var value = String(text === undefined || text === null ? "" : text);
    return new Promise(function (resolve) {
      var done = false;
      function finish(ok) { if (!done) { done = true; resolve(!!ok); } }
      try {
        if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
          navigator.clipboard.writeText(value).then(function () { finish(true); }, function () { finish(legacyCopy(value)); });
          setTimeout(function () { if (!done) finish(legacyCopy(value)); }, 500);
          return;
        }
      } catch (e) { /* fall through */ }
      finish(legacyCopy(value));
    });
  }

  var copyTimers = typeof WeakMap === "function" ? new WeakMap() : null;
  function flashCopy(button, ok, idleLabel, doneLabel, failLabel) {
    if (!button) return;
    if (copyTimers && copyTimers.has(button)) clearTimeout(copyTimers.get(button));
    button.textContent = ok ? (doneLabel || "Copied") : (failLabel || "Copy failed \u2014 select & Ctrl+C");
    button.classList.toggle("is-copied", !!ok);
    if (copyTimers) {
      copyTimers.set(button, setTimeout(function () {
        button.textContent = idleLabel || "Copy";
        button.classList.remove("is-copied");
      }, 1800));
    }
  }

  /* ── Theme ─────────────────────────────────────────────────────────── */
  var THEME_KEY = "di-theme";
  function storedTheme() {
    try {
      var t = localStorage.getItem(THEME_KEY);
      if (t === "dark" || t === "light") return t;
    } catch (e) { /* file:// or private mode */ }
    return "";
  }
  function currentTheme() {
    return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }
  function applyTheme(theme) {
    var next = theme === "dark" ? "dark" : "light";
    var root = document.documentElement;
    root.setAttribute("data-theme", next);
    var meta = q('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", next === "dark" ? "#101114" : "#f7f4ee");
    qa("[data-theme-toggle]").forEach(function (btn) {
      var label = next === "dark" ? "Switch to light theme" : "Switch to dark theme";
      btn.setAttribute("aria-label", label);
      btn.setAttribute("title", label);
      btn.setAttribute("aria-pressed", next === "dark" ? "true" : "false");
    });
    try {
      document.dispatchEvent(new CustomEvent("di:theme", { detail: { theme: next } }));
    } catch (e2) { /* very old browsers */ }
  }
  function setTheme(theme) {
    var next = theme === "dark" ? "dark" : "light";
    try { localStorage.setItem(THEME_KEY, next); } catch (e) { /* ignore */ }
    applyTheme(next);
  }
  function toggleTheme() {
    setTheme(currentTheme() === "dark" ? "light" : "dark");
  }
  function initTheme() {
    var initial = storedTheme() || document.documentElement.getAttribute("data-theme") || "light";
    applyTheme(initial);
    document.addEventListener("click", function (event) {
      var btn = event.target && event.target.closest ? event.target.closest("[data-theme-toggle]") : null;
      if (!btn) return;
      event.preventDefault();
      toggleTheme();
    });
  }

  /* ── Scroll lock + focus trap ──────────────────────────────────────── */
  function lockScroll(on) {
    document.documentElement.classList.toggle("no-scroll", !!on);
  }

  function focusables(root) {
    return qa('a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])', root)
      .filter(function (node) {
        return !node.hidden && node.getClientRects().length > 0 && node.getAttribute("aria-hidden") !== "true";
      });
  }

  /* Keep Tab / Shift+Tab inside `root`. Call from a keydown handler. */
  function trapFocus(root, event) {
    if (event.key !== "Tab") return;
    var items = focusables(root);
    if (!items.length) { event.preventDefault(); return; }
    var first = items[0];
    var last = items[items.length - 1];
    var active = document.activeElement;
    if (event.shiftKey) {
      if (active === first || !root.contains(active)) { event.preventDefault(); last.focus(); }
    } else if (active === last || !root.contains(active)) {
      event.preventDefault();
      first.focus();
    }
  }

  function onReady(fn) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fn, { once: true });
    else fn();
  }

  window.DesignLib = {
    q: q,
    qa: qa,
    el: el,
    esc: esc,
    fmt: fmt,
    pad2: pad2,
    bytesLabel: bytesLabel,
    safeUrl: safeUrl,
    clampText: clampText,
    hexList: hexList,
    luminance: luminance,
    contrast: contrast,
    inkOn: inkOn,
    copyText: copyText,
    flashCopy: flashCopy,
    currentTheme: currentTheme,
    setTheme: setTheme,
    toggleTheme: toggleTheme,
    initTheme: initTheme,
    applyTheme: applyTheme,
    lockScroll: lockScroll,
    focusables: focusables,
    trapFocus: trapFocus,
    onReady: onReady
  };
})();
