/* =====================================================
   PENIRICKS SOFTWARE SOLUTIONS
   SKILLS PAGE JAVASCRIPT
   File: js/pages/skills.js
===================================================== */

document.addEventListener("DOMContentLoaded", function () {
  /* =========================
       1. PAGE DETECTION
    ========================= */

  const skillsPage = document.querySelector(".skills-page");

  if (!skillsPage) return;

  /* =========================
       2. ELEMENT SELECTORS
    ========================= */

  const skillCards = skillsPage.querySelectorAll(".skill-card");

  const filterButtons = skillsPage.querySelectorAll("[data-filter]");

  const searchInput = skillsPage.querySelector("#skillSearch");

  const emptyMessage = skillsPage.querySelector(".no-skills");

  /* =========================
       3. SKILL FILTERING
    ========================= */

  let activeFilter = "all";

  function filterSkills() {
    const searchTerm = searchInput
      ? searchInput.value.toLowerCase().trim()
      : "";

    let visibleCount = 0;

    skillCards.forEach((card) => {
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

      filterSkills();
    });
  });

  /* =========================
       5. SKILL SEARCH
    ========================= */

  if (searchInput) {
    searchInput.addEventListener("input", filterSkills);
  }

  /* =========================
       6. SKILL PROFICIENCY
    ========================= */

  const progressBars = skillsPage.querySelectorAll(".skill-progress");

  function animateProgressBars() {
    progressBars.forEach((bar) => {
      const percentage = Number(bar.dataset.progress);

      if (!Number.isFinite(percentage)) return;

      const safePercentage = Math.min(100, Math.max(0, percentage));

      bar.style.width = `${safePercentage}%`;

      bar.setAttribute("aria-valuenow", safePercentage);
    });
  }

  /* =========================
       7. INITIALIZATION
    ========================= */

  filterSkills();

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateProgressBars();

          observer.unobserve(entry.target);
        }
      });
    });

    const skillsSection = skillsPage.querySelector(".skills-section");

    if (skillsSection) {
      observer.observe(skillsSection);
    }
  } else {
    animateProgressBars();
  }
});
