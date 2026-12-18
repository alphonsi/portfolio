/* =====================================================
   PENIRICKS SOFTWARE SOLUTIONS
   CONTACT PAGE JAVASCRIPT
   File: js/pages/contact.js
===================================================== */

document.addEventListener("DOMContentLoaded", function () {
  /* =========================
       1. PAGE DETECTION
    ========================= */

  const contactPage = document.querySelector(".contact-page");

  if (!contactPage) return;

  /* =========================
       2. ELEMENT SELECTORS
    ========================= */

  const contactForm = contactPage.querySelector("#contactForm");

  if (!contactForm) return;

  const submitButton = contactForm.querySelector('[type="submit"]');

  const formFields = {
    name: contactForm.querySelector("#name"),
    email: contactForm.querySelector("#email"),
    phone: contactForm.querySelector("#phone"),
    subject: contactForm.querySelector("#subject"),
    message: contactForm.querySelector("#message"),
  };

  /* =========================
       3. CSRF TOKEN
    ========================= */

  function getCookie(name) {
    const cookies = document.cookie.split(";");

    for (let cookie of cookies) {
      cookie = cookie.trim();

      if (cookie.startsWith(name + "=")) {
        return decodeURIComponent(cookie.substring(name.length + 1));
      }
    }

    return null;
  }

  function getCSRFToken() {
    const csrfInput = contactForm.querySelector('[name="csrfmiddlewaretoken"]');

    return csrfInput?.value || getCookie("csrftoken");
  }

  /* =========================
       4. NOTIFICATIONS
    ========================= */

  function showNotification(message, type = "info") {
    if (typeof window.showNotification === "function") {
      window.showNotification(message, type);

      return;
    }

    let notification = document.querySelector("#contactNotification");

    if (!notification) {
      notification = document.createElement("div");

      notification.id = "contactNotification";

      notification.setAttribute("role", "status");

      notification.className = "contact-notification";

      contactPage.prepend(notification);
    }

    notification.textContent = message;

    notification.dataset.type = type;

    notification.hidden = false;
  }

  /* =========================
       5. FIELD VALIDATION
    ========================= */

  function showFieldError(field, message) {
    if (!field) return;

    field.classList.add("is-invalid");

    field.setAttribute("aria-invalid", "true");

    let errorElement = field.parentElement.querySelector(".field-error");

    if (!errorElement) {
      errorElement = document.createElement("small");

      errorElement.className = "field-error";

      field.parentElement.appendChild(errorElement);
    }

    errorElement.textContent = message;
  }

  function clearFieldError(field) {
    if (!field) return;

    field.classList.remove("is-invalid");

    field.removeAttribute("aria-invalid");

    const errorElement = field.parentElement.querySelector(".field-error");

    if (errorElement) {
      errorElement.remove();
    }
  }

  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function validatePhone(phone) {
    if (!phone.trim()) return true;

    return /^\+?[0-9\s()-]{7,20}$/.test(phone);
  }

  function validateForm() {
    let isValid = true;

    Object.values(formFields).forEach(clearFieldError);

    if (!formFields.name?.value.trim()) {
      showFieldError(formFields.name, "Please enter your name.");

      isValid = false;
    }

    if (!formFields.email?.value.trim()) {
      showFieldError(formFields.email, "Please enter your email address.");

      isValid = false;
    } else if (!validateEmail(formFields.email.value.trim())) {
      showFieldError(formFields.email, "Please enter a valid email address.");

      isValid = false;
    }

    if (!validatePhone(formFields.phone?.value || "")) {
      showFieldError(formFields.phone, "Please enter a valid phone number.");

      isValid = false;
    }

    if (!formFields.subject?.value.trim()) {
      showFieldError(formFields.subject, "Please enter a subject.");

      isValid = false;
    }

    if (!formFields.message?.value.trim()) {
      showFieldError(formFields.message, "Please enter your message.");

      isValid = false;
    }

    return isValid;
  }

  /* =========================
       6. LOADING STATE
    ========================= */

  function setLoadingState(loading) {
    if (!submitButton) return;

    submitButton.disabled = loading;

    if (loading) {
      submitButton.dataset.originalText = submitButton.textContent;

      submitButton.textContent = "Sending...";
    } else {
      submitButton.textContent =
        submitButton.dataset.originalText || "Send Message";
    }
  }

  /* =========================
       7. SERVER ERROR HANDLING
    ========================= */

  function displayServerErrors(errors) {
    if (!errors || typeof errors !== "object") return;

    Object.entries(errors).forEach(([fieldName, messages]) => {
      const field = formFields[fieldName];

      if (!field) return;

      const message = Array.isArray(messages)
        ? messages.join(" ")
        : String(messages);

      showFieldError(field, message);
    });
  }

  /* =========================
       8. FORM SUBMISSION
    ========================= */

  contactForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    if (!validateForm()) {
      showNotification("Please correct the highlighted fields.", "error");

      return;
    }

    const endpoint = contactForm.action;

    if (!endpoint) {
      showNotification("Contact form endpoint is not configured.", "error");

      return;
    }

    const csrfToken = getCSRFToken();

    if (!csrfToken) {
      showNotification(
        "Security token missing. Please refresh the page.",
        "error",
      );

      return;
    }

    setLoadingState(true);

    try {
      const response = await fetch(endpoint, {
        method: "POST",

        headers: {
          "X-CSRFToken": csrfToken,
          "X-Requested-With": "XMLHttpRequest",
        },

        body: new FormData(contactForm),

        credentials: "same-origin",
      });

      const result = await response.json();

      if (!response.ok) {
        if (response.status === 400) {
          displayServerErrors(result.errors);
        }

        throw new Error(result.message || "Unable to send your message.");
      }

      if (result.success) {
        contactForm.reset();

        Object.values(formFields).forEach(clearFieldError);

        showNotification(
          result.message || "Your message has been sent successfully!",
          "success",
        );
      } else {
        throw new Error(result.message || "Message submission failed.");
      }
    } catch (error) {
      showNotification(
        error.message || "Something went wrong. Please try again.",
        "error",
      );
    } finally {
      setLoadingState(false);
    }
  });

  /* =========================
       9. REAL-TIME VALIDATION
    ========================= */

  Object.values(formFields).forEach((field) => {
    if (!field) return;

    field.addEventListener("input", function () {
      clearFieldError(field);
    });
  });
});
