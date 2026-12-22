/* ==========================================================================
   Personal Resume & Bio-data Website — Interactive Script (jQuery + ES6)
   Features:
   - Responsive hamburger menu
   - Dark / light mode toggle (saved in localStorage)
   - Smooth scrolling for in-page anchor links
   - Animated skill progress bars (triggered on scroll)
   - Fade-in reveal on scroll
   - Contact form validation (front-end only)
   - Print / Download PDF trigger
   - Dynamic footer year & active navigation state
   ========================================================================== */

$(function () {
  const THEME_STORAGE_KEY = "portfolio-theme";
  const $html = $("html");
  const $body = $("body");

  /* ---------- 1. Dark / Light Mode Toggle ---------- */
  function applyTheme(theme) {
    $html.attr("data-theme", theme);
    const isDark = theme === "dark";
    $("#themeToggle").attr({
      "aria-pressed": String(isDark),
      "aria-label": isDark ? "Switch to light mode" : "Switch to dark mode",
      title: isDark ? "Switch to light mode" : "Switch to dark mode",
    });
  }

  const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
  if (savedTheme === "dark" || savedTheme === "light") {
    applyTheme(savedTheme);
  } else if (
    window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches
  ) {
    applyTheme("dark");
  } else {
    applyTheme("light");
  }

  $("#themeToggle").on("click", function () {
    const nextTheme = $html.attr("data-theme") === "dark" ? "light" : "dark";
    applyTheme(nextTheme);
    localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
  });

  /* ---------- 2. Responsive Hamburger Menu ---------- */
  const $menuToggle = $("#menuToggle");
  const $navMenu = $("#navMenu");

  function closeMobileMenu() {
    $menuToggle.removeClass("is-open").attr("aria-expanded", "false");
    $navMenu.removeClass("is-open");
  }

  $menuToggle.on("click", function () {
    const isOpen = $navMenu.toggleClass("is-open").hasClass("is-open");
    $(this).toggleClass("is-open", isOpen).attr("aria-expanded", String(isOpen));
  });

  // Close mobile menu when a nav link is clicked
  $(".nav-link").on("click", closeMobileMenu);

  // Close mobile menu when clicking outside the header
  $(document).on("click", function (event) {
    if (
      $navMenu.hasClass("is-open") &&
      !$(event.target).closest(".site-header").length
    ) {
      closeMobileMenu();
    }
  });

  // Close mobile menu on Escape key
  $(document).on("keydown", function (event) {
    if (event.key === "Escape" && $navMenu.hasClass("is-open")) {
      closeMobileMenu();
      $menuToggle.trigger("focus");
    }
  });

  /* ---------- 3. Active Navigation Highlight ---------- */
  const currentPage =
    window.location.pathname.split("/").pop().toLowerCase() || "index.html";

  $(".nav-link").each(function () {
    const href = ($(this).attr("href") || "").toLowerCase();
    const isActive = href === currentPage;
    $(this).toggleClass("active", isActive);
    if (isActive) {
      $(this).attr("aria-current", "page");
    } else {
      $(this).removeAttr("aria-current");
    }
  });

  /* ---------- 4. Smooth Scrolling for In-Page Anchors ---------- */
  $('a[href^="#"]').on("click", function (event) {
    const targetId = $(this).attr("href");
    if (!targetId || targetId === "#") return;

    const $target = $(targetId);
    if (!$target.length) return;

    event.preventDefault();
    const headerHeight = $(".site-header").outerHeight() || 70;
    const targetTop = $target.offset().top - headerHeight - 16;

    $("html, body").animate({ scrollTop: targetTop }, 450);

    // Move focus for keyboard accessibility without jumping scroll
    $target.attr("tabindex", "-1").trigger("focus");
  });

  /* ---------- 5. Fade-in on Scroll & Animated Skill Bars ---------- */
  function animateSkillBar(barEl) {
    const $bar = $(barEl);
    if ($bar.data("animated")) return;

    const level = parseInt($bar.attr("data-level"), 10);
    if (!Number.isNaN(level)) {
      barEl.style.setProperty("--skill-level", level + "%");
      $bar.css("width", level + "%").data("animated", true);
    }
  }

  const revealElements = document.querySelectorAll(".reveal");
  const skillBars = document.querySelectorAll(".skill-fill");

  // Store CSS custom property on load so printing always shows final width
  skillBars.forEach(function (bar) {
    const level = parseInt(bar.getAttribute("data-level"), 10);
    if (!Number.isNaN(level)) {
      bar.style.setProperty("--skill-level", level + "%");
    }
  });

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealElements.forEach(function (el) {
      revealObserver.observe(el);
    });

    const skillObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateSkillBar(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.25 }
    );

    skillBars.forEach(function (bar) {
      skillObserver.observe(bar);
    });
  } else {
    // Fallback for older browsers without IntersectionObserver
    $(".reveal").addClass("is-visible");
    skillBars.forEach(animateSkillBar);
  }

  /* ---------- 6. Print / Download PDF Button ---------- */
  $(".js-print-page").on("click", function () {
    // Ensure all sections & skill bars are visible before opening print dialog
    $(".reveal").addClass("is-visible");
    skillBars.forEach(animateSkillBar);
    window.print();
  });

  /* ---------- 7. Contact Form Validation (Front-End Only) ---------- */
  const $contactForm = $("#contactForm");
  if ($contactForm.length) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    const $status = $("#formStatus");

    const validators = {
      fullName: function (value) {
        if (!value) return "Please enter your full name.";
        if (value.length < 2) return "Name must be at least 2 characters long.";
        return "";
      },
      email: function (value) {
        if (!value) return "Please enter your email address.";
        if (!emailRegex.test(value)) return "Please enter a valid email address.";
        return "";
      },
      subject: function (value) {
        if (!value) return "Please enter a subject for your message.";
        if (value.length < 3) return "Subject must be at least 3 characters long.";
        return "";
      },
      message: function (value) {
        if (!value) return "Please write a brief message.";
        if (value.length < 15) {
          return "Message must be at least 15 characters long.";
        }
        return "";
      },
    };

    function validateField($field) {
      const id = $field.attr("id");
      const validator = validators[id];
      if (!validator) return true;

      const value = $.trim($field.val());
      const errorMessage = validator(value);
      const $error = $("#" + id + "Error");

      if (errorMessage) {
        $field.addClass("is-invalid").removeClass("is-valid").attr("aria-invalid", "true");
        $error.text(errorMessage).addClass("is-visible");
        return false;
      }

      $field.removeClass("is-invalid").addClass("is-valid").attr("aria-invalid", "false");
      $error.text("").removeClass("is-visible");
      return true;
    }

    // Live validation while typing or leaving a field
    $contactForm.find(".form-control").on("blur input", function () {
      validateField($(this));
      if ($status.hasClass("error")) {
        $status.removeClass("is-visible error success").text("");
      }
    });

    $contactForm.on("submit", function (event) {
      event.preventDefault();

      let allValid = true;
      let $firstInvalid = null;

      $contactForm.find(".form-control").each(function () {
        const $field = $(this);
        const valid = validateField($field);
        if (!valid) {
          allValid = false;
          if (!$firstInvalid) $firstInvalid = $field;
        }
      });

      if (!allValid) {
        $status
          .removeClass("success")
          .addClass("is-visible error")
          .text("Please fix the highlighted errors before submitting.");
        if ($firstInvalid) $firstInvalid.trigger("focus");
        return;
      }

      const senderName = $.trim($("#fullName").val());
      $status
        .removeClass("error")
        .addClass("is-visible success")
        .text(
          "Thank you, " +
            senderName +
            "! Your message has been validated successfully. (Demo mode: no email was sent.)"
        );

      $contactForm[0].reset();
      $contactForm.find(".form-control").removeClass("is-valid is-invalid").removeAttr("aria-invalid");
    });
  }

  /* ---------- 8. Dynamic Footer Year ---------- */
  $("#currentYear").text(new Date().getFullYear());
  $body.addClass("js-ready");
});
