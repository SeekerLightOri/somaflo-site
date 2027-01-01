(function () {
  var root = document.documentElement;
  var saved = null;
  try { saved = localStorage.getItem("somaflo-lang"); } catch (e) { /* storage blocked */ }
  // A broken stored value hid both language blocks (audit 27.11, part 2, L-6).
  if (saved !== "ru" && saved !== "en") saved = null;
  var nav = (navigator.language || "").toLowerCase();
  var hash = (location.hash || "").replace("#", "");
  var lang = (hash === "ru" || hash === "en") ? hash : saved || (/^(ru|uk|be|kk)/.test(nav) ? "ru" : "en");
  apply(lang);

  function apply(value) {
    root.setAttribute("data-lang", value);
    root.setAttribute("lang", value);
    var title = root.getAttribute("data-title-" + value);
    if (title) document.title = title;
    document.querySelectorAll("[data-set]").forEach(function (button) {
      button.setAttribute("aria-pressed", String(button.getAttribute("data-set") === value));
    });
    document.dispatchEvent(new CustomEvent("somaflo-lang"));
  }

  document.addEventListener("click", function (event) {
    var button = event.target.closest("[data-set]");
    if (!button) return;
    var value = button.getAttribute("data-set");
    if ((value !== "ru" && value !== "en") || value === root.getAttribute("data-lang")) return;
    var calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (document.startViewTransition && !calm) document.startViewTransition(function () { apply(value); });
    else apply(value);
    try { localStorage.setItem("somaflo-lang", value); } catch (e) { /* storage blocked */ }
  });
})();
