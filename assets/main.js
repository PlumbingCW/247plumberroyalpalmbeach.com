(function () {
  "use strict";
  var root = document.documentElement;
  var burger = document.getElementById("burger");
  var drawer = document.getElementById("mob-drawer");
  var overlay = document.getElementById("mob-overlay");
  var closeBtn = document.getElementById("mob-close");
  var BP = 900;
  function setOpen(open) {
    if (!drawer) return;
    root.classList.toggle("nav-open", open);
    root.style.overflow = open ? "hidden" : "";
    if (burger) burger.setAttribute("aria-expanded", open ? "true" : "false");
    drawer.setAttribute("aria-hidden", open ? "false" : "true");
    if (open && closeBtn) closeBtn.focus();
    if (!open && burger && document.activeElement && drawer.contains(document.activeElement)) burger.focus();
  }
  if (burger) burger.addEventListener("click", function () { setOpen(true); });
  if (closeBtn) closeBtn.addEventListener("click", function () { setOpen(false); });
  if (overlay) overlay.addEventListener("click", function () { setOpen(false); });
  if (drawer) {
    drawer.addEventListener("click", function (e) {
      var a = e.target.closest ? e.target.closest("a") : null;
      if (a) setOpen(false);
    });
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && root.classList.contains("nav-open")) setOpen(false);
  });
  window.addEventListener("resize", function () {
    if (window.innerWidth > BP && root.classList.contains("nav-open")) setOpen(false);
  });
})();
