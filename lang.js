(function () {
  var root = document.documentElement;
  // The site moved to somaflo.github.io: links to the old address open the same page there.
  // The files stay at the old address too, installed apps read the privacy policy from it.
  if (location.hostname === "seekerlightori.github.io") {
    root.style.visibility = "hidden";
    location.replace("https://somaflo.github.io" + location.pathname.replace(/^\/somaflo-site/, "") + location.search + location.hash);
    return;
  }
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
    dress();
    document.dispatchEvent(new CustomEvent("somaflo-lang"));
  }

  // The parts of the page that differ by more than text: the pressed button and the pictures of the app.
  function dress() {
    var value = root.getAttribute("data-lang");
    document.querySelectorAll("[data-set]").forEach(function (button) {
      button.setAttribute("aria-pressed", String(button.getAttribute("data-set") === value));
    });
    document.querySelectorAll("img[data-pic]").forEach(function (img) {
      img.src = (value === "en" ? "img/en/" : "img/") + img.getAttribute("data-pic") + ".webp";
      if (img.hasAttribute("data-alt-" + value)) img.alt = img.getAttribute("data-alt-" + value);
    });
  }
  // The script stands in the head so that no text shows in the wrong language; the body comes later.
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", dress);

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
