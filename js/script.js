
$(function () {
  const $html = $("html"), $menu = $("#navMenu"), $toggle = $("#menuToggle");

  // Dark / Light Mode
  function theme(t) {
    $html.attr("data-theme", t);
    $("#themeToggle").attr("aria-pressed", t === "dark");
  }
  theme(localStorage.getItem("portfolio-theme") ||
    (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));

  $("#themeToggle").click(function () {
    let t = $html.attr("data-theme") === "dark" ? "light" : "dark";
    theme(t); localStorage.setItem("portfolio-theme", t);
  });

  // Mobile Menu
  $toggle.click(function () {
    let open = $menu.toggleClass("is-open").hasClass("is-open");
    $(this).toggleClass("is-open", open).attr("aria-expanded", open);
  });
  $(".nav-link").click(() => $menu.removeClass("is-open"));

  // Active Navigation
  let page = location.pathname.split("/").pop().toLowerCase() || "index.html";
  $(".nav-link").each(function () {
    if ($(this).attr("href").toLowerCase() === page)
      $(this).addClass("active").attr("aria-current", "page");
  });

  // Smooth Scrolling
  $('a[href^="#"]').click(function (e) {
    let target = $($(this).attr("href"));
    if (target.length) {
      e.preventDefault();
      $("html,body").animate({ scrollTop: target.offset().top - 86 }, 450);
    }
  });

  // Scroll Animations and Skill Bars
  function show(el) {
    $(el).addClass("is-visible");
    if ($(el).hasClass("skill-fill"))
      $(el).css("width", $(el).data("level") + "%");
  }
  if ("IntersectionObserver" in window) {
    let observer = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          show(e.target); observer.unobserve(e.target);
        }
      });
    });
    $(".reveal, .skill-fill").each((i, el) => observer.observe(el));
  } else $(".reveal, .skill-fill").each((i, el) => show(el));

  // Print / Download PDF
  $(".js-print-page").click(() => {
    $(".reveal, .skill-fill").each((i, el) => show(el));
    window.print();
  });

  // Contact Form Validation
  $("#contactForm").submit(function (e) {
    e.preventDefault();
    let valid = true, name = $("#fullName").val().trim();
    const rules = {
      fullName: v => v.length >= 2 ? "" : "Enter a valid name.",
      email: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? "" : "Enter a valid email.",
      subject: v => v.length >= 3 ? "" : "Enter a subject.",
      message: v => v.length >= 15 ? "" : "Message must contain 15 characters."
    };

    $.each(rules, function (id, check) {
      let $f = $("#" + id), error = check($f.val().trim());
      $f.toggleClass("is-invalid", !!error).toggleClass("is-valid", !error)
        .attr("aria-invalid", !!error);
      $("#" + id + "Error").text(error).toggleClass("is-visible", !!error);
      if (error) valid = false;
    });

    $("#formStatus").removeClass("error success").addClass("is-visible " + (valid ? "success" : "error"))
      .text(valid ? "Thank you, " + name + "! Your message is validated. (Demo only; no email sent.)" : "Please fix the highlighted errors.");

    if (valid) this.reset();
  });

  // Footer Year
  $("#currentYear").text(new Date().getFullYear());
  $("body").addClass("js-ready");
});
