/* =====================================================
   PENIRICKS SOFTWARE SOLUTIONS
   BLOG PAGE JAVASCRIPT
   File: js/pages/blog.js
===================================================== */

document.addEventListener("DOMContentLoaded", function () {
  /* =========================
       1. PAGE DETECTION
    ========================= */

  const blogPage = document.querySelector(".blog-page");

  if (!blogPage) return;

  /* =========================
       2. ELEMENT SELECTORS
    ========================= */

  const blogCards = blogPage.querySelectorAll(".blog-card");

  const filterButtons = blogPage.querySelectorAll("[data-filter]");

  const searchInput = blogPage.querySelector("#blogSearch");

  const sortSelect = blogPage.querySelector("#blogSort");

  const emptyMessage = blogPage.querySelector(".no-articles");

  /* =========================
       3. BLOG FILTERING
    ========================= */

  let activeFilter = "all";

  function filterBlogs() {
    const searchTerm = searchInput
      ? searchInput.value.toLowerCase().trim()
      : "";

    let visibleCount = 0;

    blogCards.forEach((card) => {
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

      filterBlogs();
    });
  });

  /* =========================
       5. BLOG SEARCH
    ========================= */

  if (searchInput) {
    searchInput.addEventListener("input", filterBlogs);
  }

  /* =========================
       6. BLOG SORTING
    ========================= */

  if (sortSelect) {
    sortSelect.addEventListener("change", function () {
      const container = blogCards[0]?.parentElement;

      if (!container) return;

      const sortedCards = Array.from(blogCards);

      sortedCards.sort((a, b) => {
        const dateA = new Date(a.dataset.date || 0).getTime();

        const dateB = new Date(b.dataset.date || 0).getTime();

        switch (this.value) {
          case "newest":
            return dateB - dateA;

          case "oldest":
            return dateA - dateB;

          case "title":
            return (a.dataset.title || "").localeCompare(b.dataset.title || "");

          default:
            return 0;
        }
      });

      sortedCards.forEach((card) => {
        container.appendChild(card);
      });
    });
  }

  /* =========================
       7. READING TIME
    ========================= */

  const readingTimeElements = blogPage.querySelectorAll("[data-reading-time]");

  readingTimeElements.forEach((element) => {
    const article = element.closest(".blog-card");

    if (!article) return;

    const wordCount = article.textContent.trim().split(/\s+/).length;

    const readingTime = Math.max(1, Math.ceil(wordCount / 200));

    element.textContent = `${readingTime} min read`;
  });

  /* =========================
       8. ARTICLE NAVIGATION
    ========================= */

  const articleLinks = blogPage.querySelectorAll("[data-blog-link]");

  articleLinks.forEach((link) => {
    link.addEventListener("click", function (event) {
      const destination = this.dataset.blogLink;

      if (!destination) {
        event.preventDefault();
      }
    });
  });

  /* =========================
       9. INITIALIZATION
    ========================= */

  filterBlogs();
});
