/* Knotwise nav restore 2026-12-25: icon rail on wide screens,
   icon menu panel on mobile. Icons on every link. */
(function () {
  "use strict";
  var ICONS = {
    "#try": "M4 5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2zM8 8h8M8 12h5",
    "#why": "M3 12s3.5-6 9-6 9 6 9 6-3.5 6-9 6-9-6-9-6zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
    "#lessons": "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",
    "#build": "M12 3l8 4.5v9L12 21l-8-4.5v-9zM12 12l8-4.5M12 12v9M12 12L4 7.5",
    "#proof": "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9 12l2 2 4-4",
    "#depth": "M4 20V10M10 20V4M16 20v-8M22 20H2",
    "#curriculum": "M6 3h9l5 5v13H6zM14 3v6h6M9 13h6M9 17h6"
  };
  function icon(href) {
    var d = ICONS[href] || ICONS["#proof"];
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + d + '"/></svg>';
  }
  function run() {
    var header = document.querySelector("header.topbar");
    var menu = document.getElementById("menu");
    if (!header || !menu || header.querySelector(".rail-links")) return;
    var links = Array.prototype.slice.call(menu.querySelectorAll('a[href^="#"]'));
    links.forEach(function (a) {
      var href = a.getAttribute("href");
      var label = (a.textContent || "").replace(/\s+/g, " ").replace(/→/g, "").trim();
      a.innerHTML = '<span class="nav-ico">' + icon(href) + '</span>' +
        '<span class="nav-label"></span><span class="nav-arrow" aria-hidden="true">&rarr;</span>';
      a.querySelector(".nav-label").textContent = label;
      a.setAttribute("aria-label", label);
    });
    var rail = document.createElement("nav");
    rail.className = "rail-links";
    rail.setAttribute("aria-label", "Site");
    links.forEach(function (a) {
      var href = a.getAttribute("href");
      var label = a.getAttribute("aria-label");
      var r = document.createElement("a");
      r.href = href;
      r.title = label;
      r.setAttribute("aria-label", label);
      r.innerHTML = icon(href);
      rail.appendChild(r);
    });
    var themeBtn = document.getElementById("themeBtn");
    header.insertBefore(rail, themeBtn || null);
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (en) {
          if (!en.isIntersecting) return;
          rail.querySelectorAll("a").forEach(function (x) {
            x.classList.toggle("active", x.getAttribute("href") === "#" + en.target.id);
          });
        });
      }, { rootMargin: "-30% 0px -60% 0px" });
      links.forEach(function (a) {
        var el = document.getElementById(a.getAttribute("href").slice(1));
        if (el) io.observe(el);
      });
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run);
  else run();
})();
