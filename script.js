/* WEB DESIGN BASICS → PRO — scroll behaviour */
(function () {
  "use strict";

  /* --- reveal on scroll, staggered within each slide --- */
  document.querySelectorAll(".slide").forEach(function (slide) {
    slide.querySelectorAll(".rv").forEach(function (el, i) {
      el.style.transitionDelay = Math.min(i * 90, 540) + "ms";
    });
  });
  var ioFired = false;
  var revealAll = function () {
    document.documentElement.classList.add("no-anim");
    document.querySelectorAll(".rv").forEach(function (el) {
      el.classList.add("in");
    });
  };
  if (!("IntersectionObserver" in window)) {
    // no IO support: never hide anything
  } else {
    document.documentElement.classList.add("js-reveal");
    var io = new IntersectionObserver(
      function (entries) {
        ioFired = true;
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    document.querySelectorAll(".rv").forEach(function (el) {
      io.observe(el);
    });
    // safety net: if IO never fires (hidden/throttled iframe, print), show everything
    setTimeout(function () {
      if (!ioFired) revealAll();
    }, 1000);
    window.addEventListener("beforeprint", revealAll);
  }

  /* --- top progress bar --- */
  var fill = document.querySelector(".progress-fill");
  function onScroll() {
    var h = document.documentElement;
    var max = h.scrollHeight - h.clientHeight;
    fill.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + "%";
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* --- dot nav active state --- */
  var links = Array.prototype.slice.call(document.querySelectorAll(".dotnav a"));
  var targets = links
    .map(function (a) {
      return document.querySelector(a.getAttribute("href"));
    })
    .filter(Boolean);
  var navIO = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var id = "#" + e.target.id;
        links.forEach(function (a) {
          a.classList.toggle("active", a.getAttribute("href") === id);
        });
      });
    },
    { rootMargin: "-45% 0px -45% 0px" }
  );
  targets.forEach(function (t) {
    navIO.observe(t);
  });
})();
