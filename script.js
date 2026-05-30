(function () {
  "use strict";

  var header = document.getElementById("site-header");
  var navToggle = document.getElementById("nav-toggle");
  var navLinks = document.querySelectorAll(".nav-link[data-scroll-target], .logo[data-scroll-target]");
  var scrollLinks = document.querySelectorAll("[data-scroll-target]");

  function getHeaderOffset() {
    return header ? header.offsetHeight : 64;
  }

  function closeMobileNav() {
    if (!header || !navToggle) return;
    header.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  }

  function openMobileNav() {
    if (!header || !navToggle) return;
    header.classList.add("is-open");
    navToggle.setAttribute("aria-expanded", "true");
  }

  if (navToggle && header) {
    navToggle.addEventListener("click", function () {
      var expanded = navToggle.getAttribute("aria-expanded") === "true";
      if (expanded) {
        closeMobileNav();
      } else {
        openMobileNav();
      }
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeMobileNav();
  });

  function scrollToSection(id) {
    var el = document.getElementById(id);
    if (!el) return;
    var top = el.getBoundingClientRect().top + window.scrollY - getHeaderOffset() - 8;
    window.scrollTo({
      top: Math.max(0, top),
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
  }

  scrollLinks.forEach(function (link) {
    link.addEventListener("click", function (e) {
      var id = link.getAttribute("data-scroll-target");
      if (!id) return;
      var target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      scrollToSection(id);
      closeMobileNav();
      history.replaceState(null, "", "#" + id);
    });
  });

  if (window.location.hash) {
    var hashId = window.location.hash.slice(1);
    if (document.getElementById(hashId)) {
      window.addEventListener(
        "load",
        function () {
          scrollToSection(hashId);
        },
        { once: true }
      );
    }
  }

  var sectionIds = ["inicio", "funcionalidades", "como-funciona", "app", "descarga"];
  var sections = sectionIds
    .map(function (id) {
      return document.getElementById(id);
    })
    .filter(Boolean);

  function setActiveNav(id) {
    navLinks.forEach(function (link) {
      var t = link.getAttribute("data-scroll-target");
      link.classList.toggle("is-active", t === id);
    });
  }

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if ("IntersectionObserver" in window && sections.length) {
    var obsNav = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            setActiveNav(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-" + getHeaderOffset() + "px 0px -55% 0px",
        threshold: 0,
      }
    );

    sections.forEach(function (sec) {
      obsNav.observe(sec);
    });
  }

  var revealEls = document.querySelectorAll(".reveal");
  if (revealEls.length && "IntersectionObserver" in window) {
    var obsReveal = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obsReveal.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );

    revealEls.forEach(function (el) {
      if (reduceMotion) {
        el.classList.add("visible");
      } else {
        obsReveal.observe(el);
      }
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("visible");
    });
  }

  window.addEventListener("scroll", function () {
    if (window.scrollY < 80) {
      setActiveNav("inicio");
    }
  }, { passive: true });
})();
