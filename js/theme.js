/* ==========================================================================
   Light / dark theme
   Loaded in <head>, before the stylesheet, so the right theme is already set
   on the first paint (no flash of the wrong colours).

   - First visit: follows the device setting (prefers-color-scheme).
   - After the visitor presses the toggle: remembers that choice on every page.
   Colours for both themes are tokens at the top of css/style.css.
   ========================================================================== */
(function () {
  "use strict";

  var KEY = "theme";
  var BROWSER_BAR = { dark: "#0B0A12", light: "#F7F5FC" };
  var root = document.documentElement;
  var deviceLight = window.matchMedia("(prefers-color-scheme: light)");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var choice = null; // kept in memory too, in case storage is blocked

  function saved() {
    try {
      var t = localStorage.getItem(KEY);
      if (t === "light" || t === "dark") return t;
    } catch (e) { /* storage blocked: fall through */ }
    return choice;
  }

  function preferred() {
    return saved() || (deviceLight.matches ? "light" : "dark");
  }

  function apply(theme) {
    root.setAttribute("data-theme", theme);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", BROWSER_BAR[theme]);
    var button = document.querySelector("[data-theme-toggle]");
    if (button) {
      var label = "Switch to " + (theme === "dark" ? "light" : "dark") + " theme";
      button.setAttribute("aria-label", label);
      button.setAttribute("title", label);
    }
  }

  apply(preferred());

  document.addEventListener("DOMContentLoaded", function () {
    apply(preferred()); // the button exists now, so label it
    var button = document.querySelector("[data-theme-toggle]");
    if (!button) return;
    button.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      choice = next;
      try { localStorage.setItem(KEY, next); } catch (e) { /* not remembered */ }
      // Short cross-fade where the browser supports it
      if (document.startViewTransition && !reduceMotion.matches) {
        document.startViewTransition(function () { apply(next); });
      } else {
        apply(next);
      }
    });
  });

  // Keep following the device until the visitor picks a theme
  deviceLight.addEventListener("change", function () { apply(preferred()); });
  // Pages restored with the Back button, and other open tabs, stay in step
  window.addEventListener("pageshow", function () { apply(preferred()); });
  window.addEventListener("storage", function (e) { if (e.key === KEY) apply(preferred()); });
})();
