/* Rekordz buyer documentation - theme, search and lightbox. */
(function () {
  "use strict";
  var root = document.documentElement;
  var themeBtn = document.querySelector("[data-docs-theme]");
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("rekordz-docs-theme", next); } catch (e) {}
    });
  }
  try {
    var stored = localStorage.getItem("rekordz-docs-theme");
    if (stored) root.setAttribute("data-theme", stored);
  } catch (e) {}

  var overlay = document.querySelector("[data-search-overlay]");
  var input = document.querySelector("[data-search-input]");
  var results = document.querySelector("[data-search-results]");
  var index = null;
  function openSearch() {
    if (!overlay) return;
    overlay.hidden = false;
    if (input) { input.value = ""; input.focus(); }
    if (results) results.innerHTML = '<div class="search-empty">Type to search the manual.</div>';
    if (!index) {
      fetch("search-index.json").then(function (r) { return r.json(); }).then(function (data) { index = data; }).catch(function () { index = []; });
    }
  }
  function closeSearch() { if (overlay) overlay.hidden = true; }
  document.querySelectorAll("[data-search-open]").forEach(function (btn) { btn.addEventListener("click", openSearch); });
  document.querySelectorAll("[data-search-close]").forEach(function (btn) { btn.addEventListener("click", closeSearch); });
  if (overlay) overlay.addEventListener("click", function (event) { if (event.target === overlay) closeSearch(); });
  document.addEventListener("keydown", function (event) {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") { event.preventDefault(); openSearch(); }
    if (event.key === "Escape") { closeSearch(); var lb = document.querySelector("[data-lightbox-box]"); if (lb) lb.hidden = true; }
    if (event.key === "/" && !/INPUT|TEXTAREA|SELECT/.test(event.target.tagName)) { event.preventDefault(); openSearch(); }
  });
  if (input) {
    input.addEventListener("input", function () {
      var q = input.value.trim().toLowerCase();
      if (!index) return;
      if (!q) { results.innerHTML = '<div class="search-empty">Type to search the manual.</div>'; return; }
      var hits = index.filter(function (item) { return (item.title + " " + item.description + " " + item.type).toLowerCase().indexOf(q) !== -1; }).slice(0, 12);
      results.innerHTML = hits.length ? hits.map(function (item) { return '<a class="search-result" href="' + item.url + '"><strong>' + item.title + "</strong><span>" + item.type + "</span></a>"; }).join("") : '<div class="search-empty">No matches.</div>';
    });
  }

  var box = document.querySelector("[data-lightbox-box]");
  if (box) {
    var image = box.querySelector("img");
    var caption = box.querySelector("[data-lightbox-caption]");
    document.querySelectorAll("[data-lightbox]").forEach(function (trigger) {
      trigger.addEventListener("click", function () {
        image.src = trigger.getAttribute("data-lightbox");
        image.alt = trigger.getAttribute("data-caption") || "";
        if (caption) caption.textContent = trigger.getAttribute("data-caption") || "";
        box.hidden = false;
      });
    });
    box.addEventListener("click", function (event) { if (event.target === box || event.target.closest(".lightbox-close")) box.hidden = true; });
  }
})();
