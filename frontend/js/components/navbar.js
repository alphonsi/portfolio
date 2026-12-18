/* =====================================================
   PENIRICKS SOFTWARE SOLUTIONS
   NAVBAR COMPONENT JAVASCRIPT
   File: js/components/navbar.js
===================================================== */

document.addEventListener("DOMContentLoaded", function () {
  const menuToggle = document.querySelector(".navbar-toggle");
  const navbarMenu = document.querySelector(".navbar-menu");
  const navbar = document.querySelector(".navbar");

  if (!menuToggle || !navbarMenu) return;

  /* =================================
       1. MOBILE MENU
    ================================= */

  function openMenu() {
    navbarMenu.classList.add("active");

    menuToggle.setAttribute("aria-expanded", "true");

    menuToggle.setAttribute("aria-label", "Close navigation menu");
  }

  function closeMenu() {
    navbarMenu.classList.remove("active");

    menuToggle.setAttribute("aria-expanded", "false");

    menuToggle.setAttribute("aria-label", "Open navigation menu");
  }

  menuToggle.addEventListener("click", function () {
    const isOpen = navbarMenu.classList.contains("active");

    if (isOpen) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  /* =================================
       2. CLOSE MENU ON LINK CLICK
    ================================= */

  const navigationLinks = navbarMenu.querySelectorAll("a");

  navigationLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      closeMenu();
    });
  });

  /* =================================
       3. CLOSE MENU OUTSIDE
    ================================= */

  document.addEventListener("click", function (event) {
    const clickedInsideMenu = navbarMenu.contains(event.target);

    const clickedToggle = menuToggle.contains(event.target);

    if (!clickedInsideMenu && !clickedToggle) {
      closeMenu();
    }
  });

  /* =================================
       4. ESCAPE KEY SUPPORT
    ================================= */

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      const isOpen = navbarMenu.classList.contains("active");

      if (isOpen) {
        closeMenu();

        menuToggle.focus();
      }
    }
  });

  /* =================================
       5. ACTIVE NAVIGATION LINK
    ================================= */

  const currentPage = window.location.pathname.split("/").pop() || "index.html";

  navigationLinks.forEach(function (link) {
    const href = link.getAttribute("href");

    if (!href) return;

    let linkPage;

    try {
      const url = new URL(href, window.location.origin);

      if (url.origin !== window.location.origin) return;

      linkPage = url.pathname.split("/").pop() || "index.html";
    } catch {
      return;
    }

    if (linkPage === currentPage && !href.includes("#")) {
      link.classList.add("active");

      link.setAttribute("aria-current", "page");
    } else {
      link.classList.remove("active");

      link.removeAttribute("aria-current");
    }
  });

  /* =================================
       6. STICKY NAVBAR SCROLL EFFECT
    ================================= */

  function handleNavbarScroll() {
    if (!navbar) return;

    navbar.classList.toggle("navbar-scrolled", window.scrollY > 50);
  }

  window.addEventListener("scroll", handleNavbarScroll, { passive: true });

  handleNavbarScroll();

  /* =================================
       7. CLOSE MENU ON WINDOW RESIZE
    ================================= */

  window.addEventListener("resize", function () {
    if (window.innerWidth > 991) {
      closeMenu();
    }
  });
});
