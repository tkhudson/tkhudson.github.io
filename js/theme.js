(function () {
  var root = document.documentElement;
  var stored = null;
  try {
    stored = localStorage.getItem("theme");
  } catch (e) {}
  var param = new URLSearchParams(location.search).get("theme");
  var initial = param === "light" || param === "dark" ? param : stored;

  function current() {
    var forced = root.getAttribute("data-theme");
    if (forced === "light" || forced === "dark") return forced;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function apply(theme) {
    if (theme === "light" || theme === "dark") {
      root.setAttribute("data-theme", theme);
    } else {
      root.removeAttribute("data-theme");
    }
    var btn = document.getElementById("theme-toggle");
    if (btn) {
      var now = current();
      btn.setAttribute("aria-pressed", now === "dark" ? "true" : "false");
      btn.setAttribute("aria-label", now === "dark" ? "Switch to light mode" : "Switch to dark mode");
      btn.textContent = now === "dark" ? "Light" : "Dark";
    }
  }

  apply(initial);

  document.addEventListener("DOMContentLoaded", function () {
    apply(root.getAttribute("data-theme") || initial);
    var btn = document.getElementById("theme-toggle");
    if (!btn) return;
    btn.addEventListener("click", function () {
      var next = current() === "dark" ? "light" : "dark";
      try {
        localStorage.setItem("theme", next);
      } catch (e) {}
      apply(next);
    });
  });
})();
