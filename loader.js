/* Loads content.js then main.js, always fresh.
   GitHub Pages sends "Cache-Control: max-age=600" and the header can't be changed,
   so after an edit browsers could show the old content for up to 10 minutes.
   This file never changes; it requests the two scripts with a unique ?v= tag
   so the browser fetches the current version on every visit (~40 KB).
   Same-origin URLs only, so the strict CSP (script-src 'self') still applies. */
(function () {
  "use strict";
  var v = Date.now().toString(36);
  ["content.js", "main.js"].forEach(function (src) {
    var s = document.createElement("script");
    s.src = src + "?v=" + v;
    s.async = false;                      // keep order: content.js before main.js
    document.body.appendChild(s);
  });
})();
