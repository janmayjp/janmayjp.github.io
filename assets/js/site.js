// Light/dark theme and email assembly. No dependencies.
(function () {
  var root = document.documentElement;

  function label(btn) {
    var next = root.dataset.theme === "dark" ? "light" : "dark";
    btn.setAttribute("aria-label", "Switch to " + next + " theme");
    btn.setAttribute("title", "Switch to " + next + " theme");
  }

  document.addEventListener("DOMContentLoaded", function () {
    var btn = document.querySelector("[data-theme-toggle]");
    if (btn) {
      label(btn);
      btn.addEventListener("click", function () {
        var next = root.dataset.theme === "dark" ? "light" : "dark";
        root.dataset.theme = next;
        localStorage.setItem("theme", next);
        label(btn);
      });
    }

    document.querySelectorAll(".js-mail").forEach(function (a) {
      var addr = a.dataset.u + "@" + a.dataset.d;
      a.href = "mailto:" + addr;
      a.setAttribute("title", addr);
    });
  });
})();
