window.onload = async function () {
  AOS.init();

  try {
    await import("./birds");

    if (window.VANTA && window.THREE) {
      window.VANTA.BIRDS({
        el: ".hero-container",
        THREE: window.THREE,
        color1: 0xb7e2e0,
        color2: 0x5b79c0,
        mouseControls: true,
        touchControls: true,
        minHeight: 200,
        minWidth: 200,
        scale: 1,
        scaleMobile: 1,
        backgroundColor: 0xffffff,
        colorMode: "lerpGradient",
        birdSize: 3.1,
        separation: 50,
        wingSpan: 40,
        quantity: 2,
      });
    }
  } catch (error) {
    console.warn("Bird animation unavailable:", error);
  }

  let scrollLink = $(".scroll");

  scrollLink.click(function (e) {
    e.preventDefault();
    let target = $(this).attr("href");
    scrollToTarget(target);
  });

  function scrollToTarget(target) {
    $("html, body").animate(
      {
        scrollTop: $(target).offset().top - 99,
      },
      450,
    );
  }

  const sections = document.querySelectorAll("section");
  const navItem = document.querySelectorAll(".nav-list-btn");
  var current = "";

  $(window).scroll(function () {
    activeNav();
  });

  function activeNav() {
    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      if (scrollY >= sectionTop - 101) {
        current = section.getAttribute("id");
      }
    });

    navItem.forEach((item) => {
      item.classList.remove("active");
      if (item.classList.contains(current)) {
        item.classList.add("active");
      }
    });
  }

  activeNav();

  $(window).scroll(function () {
    resizeHeader();
  });

  $(window).resize(function () {
    resizeHeader();
  });

  function resizeHeader() {
    const isHomePage = window.location.pathname === "/";
    const navItems = ["about", "portfolio", "contact"];

    const isShrunk =
      !isHomePage ||
      document.documentElement.scrollTop >
        ($(window).width() > 676 ? 160 : 100);

    $("header").toggleClass("shrunk", isShrunk);

    $("header .title-wrapper .base").css(
      "fontSize",
      isShrunk ? "55px" : "120px",
    );
    $("header .title-wrapper .gradient").css(
      "fontSize",
      isShrunk ? "55px" : "120px",
    );
    $("header .title-wrapper a .base").css(
      "color",
      isShrunk ? "#b8b8b8" : "transparent",
    );

    $.each(navItems, function (i, item) {
      $(`header .${item}-wrapper .base`).css(
        "fontSize",
        isShrunk
          ? $(window).width() > 676
            ? "28px"
            : "24px"
          : $(window).width() > 676
            ? "36px"
            : "24px",
      );
      $(`header .${item}-wrapper .gradient`).css(
        "fontSize",
        isShrunk
          ? $(window).width() > 676
            ? "28px"
            : "24px"
          : $(window).width() > 676
            ? "36px"
            : "24px",
      );
      $(`header .${item}-wrapper a .base`).css(
        "color",
        isShrunk ? "#b8b8b8" : "transparent",
      );
    });
  }

  resizeHeader();

  $("#gform").on("submit", function (e) {
    $(".contact-form-wrapper *").fadeOut(1000);
    setTimeout(() => {
      $("<p>Thank you, your message has been sent.</p>").appendTo(
        ".contact-form-wrapper",
      );
    }, 1000);
  });

  $(".thumbnail-wrapper").mouseenter(function () {
    $(this)
      .children(".thumbnail-overlay")
      .removeClass("slide-down")
      .addClass("slide-up");
  });

  $(".thumbnail-wrapper").mouseleave(function () {
    $(this)
      .children(".thumbnail-overlay")
      .removeClass("slide-up")
      .addClass("slide-down");
  });

  $("#submit").hover(
    function () {
      $(this).addClass("shine");
    },
    function () {
      $(this).removeClass("shine");
    },
  );
};
