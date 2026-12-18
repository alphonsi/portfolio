/* =====================================================
   PENIRICKS SOFTWARE SOLUTIONS
   FOOTER COMPONENT JAVASCRIPT
   File: js/components/footer.js
===================================================== */

document.addEventListener("DOMContentLoaded", function () {
  /* =====================================
       1. DYNAMIC COPYRIGHT YEAR
    ===================================== */

  const yearElements = document.querySelectorAll(".current-year");

  const currentYear = new Date().getFullYear();

  yearElements.forEach(function (element) {
    element.textContent = currentYear;
  });

  /* =====================================
       2. BACK TO TOP FUNCTIONALITY
    ===================================== */

  const backToTopButton = document.querySelector("#backToTop");

  if (backToTopButton) {
    // Show or hide button when scrolling

    function handleBackToTopVisibility() {
      if (window.scrollY > 300) {
        backToTopButton.classList.add("show");
      } else {
        backToTopButton.classList.remove("show");
      }
    }

    window.addEventListener("scroll", handleBackToTopVisibility, {
      passive: true,
    });

    handleBackToTopVisibility();

    // Scroll to page top

    backToTopButton.addEventListener("click", function (event) {
      event.preventDefault();

      window.scrollTo({
        top: 0,

        behavior: "smooth",
      });
    });
  }
});
