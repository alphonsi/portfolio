/* =====================================================
   PENIRICKS SOFTWARE SOLUTIONS
   NOTIFICATION COMPONENT
   File: js/components/notifications.js
===================================================== */

(function () {
  "use strict";

  /* =====================================
       1. CREATE NOTIFICATION CONTAINER
    ===================================== */

  function createNotificationContainer() {
    let container = document.querySelector("#notification-container");

    if (!container) {
      container = document.createElement("div");

      container.id = "notification-container";

      container.className = "notification-container";

      container.setAttribute("aria-live", "polite");

      container.setAttribute("aria-atomic", "false");

      document.body.appendChild(container);
    }

    return container;
  }

  /* =====================================
       2. DISPLAY NOTIFICATION
    ===================================== */

  function showNotification(message, type = "info", duration = 4000) {
    const validTypes = ["success", "error", "warning", "info"];

    if (!validTypes.includes(type)) {
      type = "info";
    }

    const container = createNotificationContainer();

    const notification = document.createElement("div");

    notification.className = `notification notification-${type}`;

    notification.setAttribute("role", "status");

    const icons = {
      success: "bi-check-circle-fill",

      error: "bi-x-circle-fill",

      warning: "bi-exclamation-triangle-fill",

      info: "bi-info-circle-fill",
    };

    /* ICON */

    const icon = document.createElement("i");

    icon.className = `bi ${icons[type]}`;

    icon.setAttribute("aria-hidden", "true");

    /* MESSAGE */

    const messageElement = document.createElement("span");

    messageElement.textContent = String(message);

    /* CLOSE BUTTON */

    const closeButton = document.createElement("button");

    closeButton.className = "notification-close";

    closeButton.type = "button";

    closeButton.setAttribute("aria-label", "Close notification");

    closeButton.innerHTML = "&times;";

    /* APPEND ELEMENTS */

    notification.appendChild(icon);

    notification.appendChild(messageElement);

    notification.appendChild(closeButton);

    container.appendChild(notification);

    /* =====================================
           3. REMOVE NOTIFICATION
        ===================================== */

    let removed = false;

    let removalTimer;

    function removeNotification() {
      if (removed) return;

      removed = true;

      clearTimeout(removalTimer);

      notification.classList.add("notification-hide");

      const fallbackTimer = setTimeout(function () {
        notification.remove();
      }, 500);

      notification.addEventListener(
        "transitionend",
        function (event) {
          if (event.target === notification) {
            clearTimeout(fallbackTimer);

            notification.remove();
          }
        },
        { once: true },
      );
    }

    /* =====================================
           4. CLOSE BUTTON EVENT
        ===================================== */

    closeButton.addEventListener("click", removeNotification);

    /* =====================================
           5. AUTOMATIC DISMISSAL
        ===================================== */

    const safeDuration = Number(duration);

    if (Number.isFinite(safeDuration) && safeDuration > 0) {
      removalTimer = setTimeout(removeNotification, safeDuration);
    }

    return notification;
  }

  /* =====================================
       6. PUBLIC NOTIFICATION API
    ===================================== */

  window.PeniricksNotifications = {
    success: function (message, duration = 4000) {
      return showNotification(message, "success", duration);
    },

    error: function (message, duration = 4000) {
      return showNotification(message, "error", duration);
    },

    warning: function (message, duration = 4000) {
      return showNotification(message, "warning", duration);
    },

    info: function (message, duration = 4000) {
      return showNotification(message, "info", duration);
    },
  };
})();
