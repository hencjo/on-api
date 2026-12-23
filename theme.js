// Theme switch for the site: System (default), Light or Dark. The choice is kept in localStorage and applied as
// data-theme on <html> before the page paints; site.css does the rest. Inlined into every rendered page by the build.
(function () {
  var KEY = "onapi-theme", MODES = ["system", "light", "dark"];
  var root = document.documentElement;
  function stored() {
    try { var v = localStorage.getItem(KEY); return MODES.indexOf(v) > 0 ? v : "system"; } catch (e) { return "system"; }
  }
  function apply(mode) {
    if (mode === "system") root.removeAttribute("data-theme"); else root.setAttribute("data-theme", mode);
  }
  apply(stored());

  var icons = {
    system: '<rect x="2" y="3" width="12" height="8" rx="1"/><path d="M5.5 14h5M8 11v3"/>',
    light: '<circle cx="8" cy="8" r="3"/><path d="M8 1v1.5M8 13.5V15M1 8h1.5M13.5 8H15M3 3l1 1M12 12l1 1M3 13l1-1M12 4l1-1"/>',
    dark: '<path d="M13.5 9.5A5.5 5.5 0 0 1 6.5 2.5a5.5 5.5 0 1 0 7 7z"/>'
  };
  var labels = { system: "System", light: "Light", dark: "Dark" };

  function render(button, mode) {
    button.innerHTML = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" ' +
      'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + icons[mode] + "</svg>" + labels[mode];
    button.setAttribute("aria-label", "Theme: " + labels[mode] + ". Click to change.");
    button.title = "Theme: " + labels[mode];
  }

  function init() {
    var button = document.createElement("button");
    button.type = "button";
    button.className = "theme-toggle";
    render(button, stored());
    button.addEventListener("click", function () {
      var next = MODES[(MODES.indexOf(stored()) + 1) % MODES.length];
      try { if (next === "system") localStorage.removeItem(KEY); else localStorage.setItem(KEY, next); } catch (e) {}
      apply(next);
      render(button, next);
    });
    document.body.appendChild(button);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
