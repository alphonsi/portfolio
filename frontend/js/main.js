/* =====================================================
   PENIRICKS SOFTWARE SOLUTIONS
   MAIN JAVASCRIPT
   File: js/main.js
===================================================== */

document.addEventListener("DOMContentLoaded", function () {
  /* =====================================
       1. INITIALIZE WEBSITE
    ===================================== */

  initializeSmoothScrolling();

  initializeBackToTop();

  initializeExternalLinks();

  initializeCurrentYear();
});

/* =====================================
   2. SMOOTH SCROLLING
===================================== */

function initializeSmoothScrolling() {
  const links = document.querySelectorAll('a[href^="#"]');

  links.forEach(function (link) {
    link.addEventListener("click", function (event) {
      const targetId = this.getAttribute("href");

      if (!targetId || targetId === "#") return;

      let target;

      try {
        target = document.querySelector(targetId);
      } catch {
        return;
      }

      if (target) {
        event.preventDefault();

        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    });
  });
}

/* =====================================
   3. BACK TO TOP
===================================== */

function initializeBackToTop() {
  const backToTop = document.querySelector("#backToTop");

  if (!backToTop) return;

  window.addEventListener("scroll", function () {
    backToTop.classList.toggle("visible", window.scrollY > 400);
  });

  backToTop.addEventListener("click", function () {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
}

/* =====================================
   4. EXTERNAL LINKS
===================================== */

function initializeExternalLinks() {
  const externalLinks = document.querySelectorAll('a[target="_blank"]');

  externalLinks.forEach(function (link) {
    link.setAttribute("rel", "noopener noreferrer");
  });
}

/* =====================================
   5. CURRENT YEAR
===================================== */

function initializeCurrentYear() {
  const yearElements = document.querySelectorAll("[data-current-year]");

  const currentYear = new Date().getFullYear();

  yearElements.forEach(function (element) {
    element.textContent = currentYear;
  });
}
