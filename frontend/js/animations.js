/* =====================================================
   PERSONAL PORTFOLIO WEBSITE
   ANIMATIONS JAVASCRIPT
   File: js/animations.js
===================================================== */

document.addEventListener("DOMContentLoaded", function () {
  initializeScrollAnimations();
});

/* =========================
   1. SCROLL REVEAL ANIMATIONS
========================= */

function initializeScrollAnimations() {
  const animatedElements = document.querySelectorAll(".reveal");

  if (!animatedElements.length) return;

  // Respect user accessibility preferences
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    animatedElements.forEach(function (element) {
      element.classList.add("visible");
    });

    return;
  }

  // Check browser support
  if (!("IntersectionObserver" in window)) {
    animatedElements.forEach(function (element) {
      element.classList.add("visible");
    });

    return;
  }

  const observer = new IntersectionObserver(
    function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");

          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15,
      rootMargin: "0px 0px -40px 0px",
    },
  );

  animatedElements.forEach(function (element) {
    observer.observe(element);
  });
}
