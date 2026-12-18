/* =====================================================
   PENIRICKS SOFTWARE SOLUTIONS
   BLOG DETAILS PAGE JAVASCRIPT
   File: js/pages/blog-details.js
===================================================== */

document.addEventListener("DOMContentLoaded", function () {
  "use strict";

  /* =========================
       1. PAGE DETECTION
    ========================= */

  const articlePage = document.querySelector(".blog-details-page");

  if (!articlePage) return;

  /* =========================
       2. ELEMENT SELECTORS
    ========================= */

  const articleTitle = document.querySelector("#articleTitle");
  const shareButton = document.querySelector("#shareArticle");
  const copyButton = document.querySelector("#copyArticleLink");

  /* =========================
       3. PAGE TITLE
    ========================= */

  function updatePageTitle() {
    if (!articleTitle) return;

    const title = articleTitle.textContent.trim();

    if (title) {
      document.title = title + " | Peniricks Software Solutions";
    }
  }

  /* =========================
       4. SHARE STATUS
    ========================= */

  function showShareStatus(message) {
    let status = document.querySelector("#article-share-status");

    if (!status) {
      status = document.createElement("p");
      status.id = "article-share-status";
      status.className = "article-share-status";
      status.setAttribute("role", "status");
      status.setAttribute("aria-live", "polite");

      const shareSection = document.querySelector(".article-share");

      if (shareSection) {
        shareSection.appendChild(status);
      }
    }

    status.textContent = message;

    clearTimeout(status.hideTimer);

    status.hideTimer = setTimeout(function () {
      status.textContent = "";
    }, 4000);
  }

  /* =========================
       5. SHARE ARTICLE
    ========================= */

  async function shareArticle() {
    const title = articleTitle
      ? articleTitle.textContent.trim()
      : document.title;

    const shareData = {
      title: title,
      text: "Read this article from Peniricks Software Solutions.",
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await copyArticleLink();
        showShareStatus("Sharing is unavailable. Article link copied instead.");
      }
    } catch (error) {
      if (error.name !== "AbortError") {
        showShareStatus("Unable to share this article.");
      }
    }
  }

  /* =========================
       6. COPY ARTICLE LINK
    ========================= */

  async function copyArticleLink() {
    const articleURL = window.location.href;

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(articleURL);
      } else {
        const temporaryInput = document.createElement("textarea");

        temporaryInput.value = articleURL;
        temporaryInput.style.position = "fixed";
        temporaryInput.style.opacity = "0";

        document.body.appendChild(temporaryInput);

        temporaryInput.select();

        const copied = document.execCommand("copy");

        temporaryInput.remove();

        if (!copied) {
          throw new Error("Copy operation failed.");
        }
      }

      showShareStatus("Article link copied successfully!");
    } catch (error) {
      showShareStatus("Unable to copy the article link.");
    }
  }

  /* =========================
       7. EVENT LISTENERS
    ========================= */

  if (shareButton) {
    shareButton.addEventListener("click", shareArticle);
  }

  if (copyButton) {
    copyButton.addEventListener("click", copyArticleLink);
  }

  /* =========================
       8. INITIALIZE PAGE
    ========================= */

  updatePageTitle();
});
