/* =====================================================
   PENIRICKS SOFTWARE SOLUTIONS
   PRODUCTS PAGE JAVASCRIPT
   File: js/pages/products.js
===================================================== */

document.addEventListener("DOMContentLoaded", function () {
  "use strict";

  /* =====================================
       1. PAGE DETECTION
  ===================================== */

  const productsPage = document.querySelector(".products-page");

  if (!productsPage) return;

  /* =====================================
       2. ELEMENT SELECTORS
  ===================================== */

  const productsContainer = productsPage.querySelector("#products-container");

  const filterButtons = productsPage.querySelectorAll("[data-filter]");

  const searchInput = productsPage.querySelector("#productSearch");

  const sortSelect = productsPage.querySelector("#productSort");

  const emptyMessage = productsPage.querySelector(".no-products");

  if (!productsContainer) {
    console.warn("Products container was not found.");
    return;
  }

  /* =====================================
       3. PRODUCT COLLECTION
  ===================================== */

  const productCards = Array.from(
    productsContainer.querySelectorAll(".product-card"),
  );

  if (productCards.length === 0) {
    console.warn("No product cards were found.");
    return;
  }

  let activeFilter = "all";

  /* =====================================
       4. PRODUCT FILTERING
  ===================================== */

  function filterProducts() {
    const searchTerm = searchInput
      ? searchInput.value.toLowerCase().trim()
      : "";

    let visibleCount = 0;

    productCards.forEach((card) => {
      const category = card.dataset.category || "all";

      const searchableText = card.textContent.toLowerCase();

      const matchesCategory =
        activeFilter === "all" || category === activeFilter;

      const matchesSearch = searchableText.includes(searchTerm);

      const visible = matchesCategory && matchesSearch;

      card.hidden = !visible;

      if (visible) {
        visibleCount++;
      }
    });

    /* EMPTY RESULTS MESSAGE */

    if (emptyMessage) {
      emptyMessage.hidden = visibleCount !== 0;
    }
  }

  /* =====================================
       5. CATEGORY FILTERING
  ===================================== */

  filterButtons.forEach((button) => {
    button.addEventListener("click", function () {
      activeFilter = this.dataset.filter || "all";

      filterButtons.forEach((btn) => {
        const isActive = btn === this;

        btn.classList.toggle("active", isActive);

        btn.setAttribute("aria-pressed", String(isActive));
      });

      filterProducts();
    });
  });

  /* =====================================
       6. PRODUCT SEARCH
  ===================================== */

  if (searchInput) {
    searchInput.addEventListener("input", filterProducts);
  }

  /* =====================================
       7. PRODUCT SORTING
  ===================================== */

  function sortProducts(sortValue) {
    const sortedCards = [...productCards];

    switch (sortValue) {
      case "price-low":
        sortedCards.sort((a, b) => {
          return Number(a.dataset.price || 0) - Number(b.dataset.price || 0);
        });
        break;

      case "price-high":
        sortedCards.sort((a, b) => {
          return Number(b.dataset.price || 0) - Number(a.dataset.price || 0);
        });
        break;

      case "name":
        sortedCards.sort((a, b) => {
          const nameA = a.dataset.name || "";
          const nameB = b.dataset.name || "";

          return nameA.localeCompare(nameB);
        });
        break;

      default:
        /* Restore original HTML order */
        sortedCards.sort((a, b) => {
          return productCards.indexOf(a) - productCards.indexOf(b);
        });
    }

    sortedCards.forEach((card) => {
      productsContainer.appendChild(card);
    });

    filterProducts();
  }

  if (sortSelect) {
    sortSelect.addEventListener("change", function () {
      sortProducts(this.value);
    });
  }

  /* =====================================
       8. INITIALIZE FILTER BUTTONS
  ===================================== */

  filterButtons.forEach((button) => {
    const isActive = button.dataset.filter === "all";

    button.classList.toggle("active", isActive);

    button.setAttribute("aria-pressed", String(isActive));
  });

  /* =====================================
       9. INITIALIZATION
  ===================================== */

  if (sortSelect) {
    sortSelect.value = "default";
  }

  filterProducts();

  console.log("Peniricks Products Page initialized successfully.");
});
