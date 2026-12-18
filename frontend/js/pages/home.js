/* =====================================================
   PENIRICKS SOFTWARE SOLUTIONS
   HOMEPAGE JAVASCRIPT
   File: js/pages/home.js
===================================================== */

document.addEventListener("DOMContentLoaded", function () {
  initializeHomePage();
});

/* =====================================
   1. HOMEPAGE INITIALIZATION
===================================== */

function initializeHomePage() {
  // Ensure this script only runs on the homepage
  const homeSection = document.querySelector(".hero-section");

  if (!homeSection) return;

  initializeProjectLinks();
}

/* =====================================
   2. PROJECT CARD INTERACTIONS
===================================== */

function initializeProjectLinks() {
  const projectCards = document.querySelectorAll(".project-card");

  if (!projectCards.length) return;

  projectCards.forEach(function (card) {
    const projectLink = card.querySelector(".project-link");

    if (!projectLink) return;

    card.addEventListener("click", function (event) {
      // Preserve normal behavior for links and buttons
      if (event.target.closest("a, button")) return;

      projectLink.click();
    });

    card.style.cursor = "pointer";
  });
}
