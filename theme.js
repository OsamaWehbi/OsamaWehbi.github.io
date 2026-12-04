/* Runs in <head> before paint (external file so CSP can forbid inline scripts).
   1. Apply saved / system colour theme without a flash.
   2. Anti-clickjacking: GitHub Pages can't send X-Frame-Options or
      CSP frame-ancestors, so refuse to render inside a foreign frame. */
(function () {
  "use strict";
  var d = document.documentElement, t = null;
  try { t = localStorage.getItem("theme"); } catch (e) { /* storage blocked */ }
  if (t !== "dark" && t !== "light") {
    t = window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  d.setAttribute("data-theme", t);

  if (window.self !== window.top) {
    var local = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
    if (!local) {
      d.classList.add("framed");                  // CSS hides the page
      try { window.top.location = window.self.location.href; } catch (e) { /* cross-origin: stay hidden */ }
    }
  }
})();
