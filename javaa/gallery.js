/**
 * STILL IN LOVE. — Skrip Galeri & Lightbox
 * Mengelola filter kategori masonry dan pratinjau lightbox dengan navigasi papan ketik.
 */
(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));
    const galleryItems = Array.from(document.querySelectorAll(".gallery-item"));
    const statusEl = document.getElementById("gallery-status");

    const lightbox = document.getElementById("lightbox");
    const lightboxStage = document.getElementById("lightbox-stage");
    const lightboxCategory = document.getElementById("lightbox-category");
    const lightboxTitle = document.getElementById("lightbox-title");
    const lightboxCaption = document.getElementById("lightbox-caption");
    const closeBtn = document.getElementById("lightbox-close");
    const prevBtn = document.getElementById("lightbox-prev");
    const nextBtn = document.getElementById("lightbox-next");

    if (!galleryItems.length || !lightbox) return;

    let activeIndex = -1;
    let lastFocusedTrigger = null;

    function getVisibleItems() {
      return galleryItems.filter(function (item) {
        return !item.hidden;
      });
    }

    function applyFilter(category) {
      let visibleCount = 0;

      galleryItems.forEach(function (item) {
        const matches = category === "all" || item.dataset.category === category;
        item.hidden = !matches;
        if (matches) visibleCount += 1;
      });

      filterButtons.forEach(function (btn) {
        btn.setAttribute("aria-pressed", String(btn.dataset.filter === category));
      });

      if (statusEl) {
        statusEl.textContent = "Menampilkan " + visibleCount + " dari " + galleryItems.length + " plat arsip";
      }
    }

    function renderLightboxItem(item) {
      const type = item.dataset.type;
      lightboxStage.innerHTML = "";

      if (type === "typo") {
        const typoSource = item.querySelector(".typo-plate");
        if (typoSource) {
          const clone = typoSource.cloneNode(true);
          clone.classList.add("lightbox__typo");
          lightboxStage.appendChild(clone);
        }
      } else {
        const imgSource = item.querySelector("img");
        if (imgSource) {
          const img = document.createElement("img");
          img.src = imgSource.getAttribute("src");
          img.alt = imgSource.getAttribute("alt") || "";
          lightboxStage.appendChild(img);
        }
      }

      lightboxCategory.textContent = item.dataset.categoryLabel || "Arsip";
      lightboxTitle.textContent = item.dataset.title || "";
      lightboxCaption.textContent = item.dataset.caption || "";
    }

    function openLightbox(item, triggerEl) {
      const visibleItems = getVisibleItems();
      activeIndex = visibleItems.indexOf(item);
      if (activeIndex === -1) return;

      lastFocusedTrigger = triggerEl || document.activeElement;
      renderLightboxItem(item);

      lightbox.hidden = false;
      document.body.style.overflow = "hidden";
      closeBtn.focus();
    }

    function closeLightbox() {
      lightbox.hidden = true;
      document.body.style.overflow = "";
      if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === "function") {
        lastFocusedTrigger.focus();
      }
      activeIndex = -1;
    }

    function stepLightbox(delta) {
      const visibleItems = getVisibleItems();
      if (!visibleItems.length) return;

      activeIndex = (activeIndex + delta + visibleItems.length) % visibleItems.length;
      renderLightboxItem(visibleItems[activeIndex]);
    }

    filterButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyFilter(btn.dataset.filter || "all");
      });
    });

    galleryItems.forEach(function (item) {
      const trigger = item.querySelector(".gallery-item__trigger");
      if (!trigger) return;
      trigger.addEventListener("click", function () {
        openLightbox(item, trigger);
      });
    });

    closeBtn.addEventListener("click", closeLightbox);
    prevBtn.addEventListener("click", function () {
      stepLightbox(-1);
    });
    nextBtn.addEventListener("click", function () {
      stepLightbox(1);
    });

    lightbox.addEventListener("click", function (event) {
      if (event.target === lightbox) {
        closeLightbox();
      }
    });

    document.addEventListener("keydown", function (event) {
      if (lightbox.hidden) return;

      if (event.key === "Escape") {
        closeLightbox();
      } else if (event.key === "ArrowLeft") {
        stepLightbox(-1);
      } else if (event.key === "ArrowRight") {
        stepLightbox(1);
      }
    });
  });
})();
