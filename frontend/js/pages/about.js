/* =====================================================
   PENIRICKS SOFTWARE SOLUTIONS
   ABOUT PAGE JAVASCRIPT
   File: js/pages/about.js
===================================================== */

document.addEventListener("DOMContentLoaded", function () {
  /* =========================
       1. ABOUT PAGE DETECTION
    ========================= */

  const aboutPage = document.querySelector(".about-page");

  if (!aboutPage) return;

  /* =========================
       2. ABOUT PAGE ELEMENTS
    ========================= */

  const aboutSections = aboutPage.querySelectorAll(".about-section");

  /* =========================
       3. SECTION REVEAL
    ========================= */

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.15,
      },
    );

    aboutSections.forEach((section) => {
      observer.observe(section);
    });
  } else {
    aboutSections.forEach((section) => {
      section.classList.add("is-visible");
    });
  }
});
