/* =====================================================
   PENIRICKS SOFTWARE SOLUTIONS
   SERVICES PAGE JAVASCRIPT
   File: js/pages/services.js
===================================================== */

document.addEventListener("DOMContentLoaded", function () {
  /* =========================
       1. PAGE DETECTION
    ========================= */

  const servicesPage = document.querySelector(".services-page");

  if (!servicesPage) return;

  /* =========================
       2. ELEMENT SELECTORS
    ========================= */

  const serviceCards = servicesPage.querySelectorAll(".service-card");

  const filterButtons = servicesPage.querySelectorAll("[data-filter]");

  const searchInput = servicesPage.querySelector("#serviceSearch");

  const emptyMessage = servicesPage.querySelector(".no-services");

  /* =========================
       3. SERVICE FILTERING
    ========================= */

  let activeFilter = "all";

  function filterServices() {
    const searchTerm = searchInput
      ? searchInput.value.toLowerCase().trim()
      : "";

    let visibleCount = 0;

    serviceCards.forEach((card) => {
      const category = card.dataset.category || "all";

      const searchableText = card.textContent.toLowerCase();

      const matchesCategory =
        activeFilter === "all" || category === activeFilter;

      const matchesSearch = searchableText.includes(searchTerm);

      const visible = matchesCategory && matchesSearch;

      card.hidden = !visible;

      if (visible) visibleCount++;
    });

    if (emptyMessage) {
      emptyMessage.hidden = visibleCount > 0;
    }
  }

  /* =========================
       4. CATEGORY FILTERS
    ========================= */

  filterButtons.forEach((button) => {
    button.addEventListener("click", function () {
      activeFilter = this.dataset.filter;

      filterButtons.forEach((btn) => {
        btn.classList.remove("active");

        btn.setAttribute("aria-pressed", "false");
      });

      this.classList.add("active");

      this.setAttribute("aria-pressed", "true");

      filterServices();
    });
  });

  /* =========================
       5. SERVICE SEARCH
    ========================= */

  if (searchInput) {
    searchInput.addEventListener("input", filterServices);
  }

  /* =========================
       6. SERVICE INQUIRIES
    ========================= */

  const inquiryButtons = servicesPage.querySelectorAll(
    "[data-service-inquiry]",
  );

  inquiryButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const serviceName = this.dataset.serviceInquiry;

      const contactSection = document.querySelector("#contact");

      const messageField = document.querySelector("#message");

      if (messageField) {
        messageField.value = `Hello Peniricks Software Solutions, I would like to inquire about ${serviceName}.`;
      }

      if (contactSection) {
        contactSection.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    });
  });

  /* =========================
       7. INITIALIZATION
    ========================= */

  filterServices();
});
