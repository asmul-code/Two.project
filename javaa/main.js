/**
 * STILL IN LOVE. — Skrip Global
 * Mengatur menu navigasi seluler yang aksesibel dan efek tampil halus.
 */
(function () {
  "use strict";

  const MOBILE_BREAKPOINT = 720;

  function initMobileNav() {
    const toggleBtn = document.querySelector(".nav-toggle");
    const nav = document.getElementById("primary-navigation");

    if (!toggleBtn || !nav) return;

    function setNavState(isOpen) {
      nav.classList.toggle("is-open", isOpen);
      toggleBtn.setAttribute("aria-expanded", String(isOpen));
      toggleBtn.textContent = isOpen ? "Tutup" : "Menu";
    }

    toggleBtn.addEventListener("click", function () {
      const currentlyOpen = toggleBtn.getAttribute("aria-expanded") === "true";
      setNavState(!currentlyOpen);
    });

    nav.addEventListener("click", function (event) {
      if (event.target.closest(".site-nav__link")) {
        setNavState(false);
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        setNavState(false);
        toggleBtn.focus();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > MOBILE_BREAKPOINT && nav.classList.contains("is-open")) {
        setNavState(false);
      }
    });
  }

  function initScrollReveal() {
    const revealTargets = document.querySelectorAll("[data-reveal]");
    if (!revealTargets.length) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      revealTargets.forEach(function (el) {
        el.classList.add("is-visible");
      });
      return;
    }

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -24px 0px" }
    );

    revealTargets.forEach(function (el) {
      observer.observe(el);
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initMobileNav();
    initScrollReveal();
  });
})();
