/**
 * LUMINUM STUDIOS — Landing page interactions
 * - Mobile navigation toggle
 * - Hero reveal on load
 * - Scroll reveal for sections
 * - Contact form feedback (demo)
 * - Footer year
 */
(() => {
  "use strict";

  // -------------------- Intro overlay (landing) --------------------
  const intro = document.getElementById("intro-overlay");
  if (intro) {
    const prefersReducedIntro = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hideIntro = () => {
      intro.classList.add("is-hidden");
    };

    if (prefersReducedIntro) {
      // Skip animation for reduced-motion users.
      hideIntro();
    } else {
      // Restart the GIF on every load/refresh so it plays from the beginning.
      const introImg = intro.querySelector("img");
      if (introImg) {
        const src = introImg.getAttribute("src");
        if (src) introImg.setAttribute("src", src);
      }

      // Let the GIF play on every load/refresh, then reveal the page.
      const INTRO_DURATION = 3200;
      const timer = window.setTimeout(hideIntro, INTRO_DURATION);

      // Click/tap to skip.
      intro.addEventListener("click", () => {
        window.clearTimeout(timer);
        hideIntro();
      }, { once: true });

      // Also skip with keyboard.
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" || e.key === "Enter" || e.key === " ") {
          window.clearTimeout(timer);
          hideIntro();
        }
      }, { once: true });
    }
  }

  // -------------------- Mobile nav --------------------
  const toggle = document.getElementById("menu-toggle");
  const menu = document.getElementById("nav-menu");

  const setMenu = (open) => {
    if (!toggle || !menu) return;
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    toggle.classList.toggle("is-open", open);
    menu.classList.toggle("is-open", open);
  };

  if (toggle && menu) {
    toggle.addEventListener("click", () => {
      const isOpen = toggle.getAttribute("aria-expanded") === "true";
      setMenu(!isOpen);
    });

    // Close the menu when a nav link is clicked (mobile)
    menu.querySelectorAll('a[href^="#"]').forEach((link) => {
      link.addEventListener("click", () => {
        if (window.matchMedia("(max-width: 980px)").matches) {
          setMenu(false);
        }
      });
    });

    // Close on Escape
    document.addEventListener("keydown", (e) => {
      if (
        e.key === "Escape" &&
        toggle.getAttribute("aria-expanded") === "true"
      ) {
        setMenu(false);
        toggle.focus();
      }
    });

    // Reset menu state when resizing to desktop
    let resizeTimer;
    window.addEventListener("resize", () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        if (!window.matchMedia("(max-width: 980px)").matches) {
          setMenu(false);
        }
      }, 100);
    });
  }

  // -------------------- Hero reveal on load --------------------
  const heroReveals = Array.from(document.querySelectorAll(".hero .reveal"));

  const showHero = () => {
    heroReveals.forEach((el, i) => {
      // Stagger slightly for a polished entrance
      window.setTimeout(
        () => {
          el.classList.add("is-visible");
        },
        120 + i * 140,
      );
    });
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", showHero);
  } else {
    // Run on next frame so the initial hidden state paints first
    requestAnimationFrame(showHero);
  }

  // -------------------- Scroll reveal for sections --------------------
  const revealTargets = Array.from(
    document.querySelectorAll(
      ".service-card, .about-visual, .about-content, .team-card, .contact-copy, .contact-form, .section-heading, .service-item, .services-visual, .services-title, .section-label, .mv-card, .mv-item, .mockup-card",
    ),
  );

  // Add the base reveal class to section elements (hero uses it already)
  revealTargets.forEach((el) => {
    if (!el.classList.contains("reveal")) el.classList.add("reveal");
  });

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  if (prefersReducedMotion) {
    revealTargets.forEach((el) => el.classList.add("is-visible"));
  } else if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );

    revealTargets.forEach((el) => observer.observe(el));
  } else {
    // Fallback: show everything
    revealTargets.forEach((el) => el.classList.add("is-visible"));
  }

  // -------------------- Contact form (demo) --------------------
  const form = document.getElementById("contact-form");
  const note = document.getElementById("form-note");

  if (form && note) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      note.classList.remove("error");

      const name = form.elements.namedItem("name");
      const email = form.elements.namedItem("email");
      const nameVal = name ? String(name.value).trim() : "";
      const emailVal = email ? String(email.value).trim() : "";

      if (!nameVal || !emailVal) {
        note.textContent =
          "Please add your name and email so we can get back to you.";
        note.classList.add("error");
        return;
      }

      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal);
      if (!emailOk) {
        note.textContent = "Please enter a valid email address.";
        note.classList.add("error");
        return;
      }

      note.textContent =
        "Thanks! Your message is ready to send — we'll be in touch soon.";
      form.reset();
    });
  }

  // -------------------- Mockups slideshow --------------------
  const viewer = document.getElementById("mockups-viewer");
  const slideImage = document.getElementById("slide-image");
  const slideCaption = document.getElementById("slide-caption");
  const slideCount = document.getElementById("mockups-count");
  const dotsWrap = document.getElementById("slide-dots");
  const prevBtn = document.getElementById("slide-prev");
  const nextBtn = document.getElementById("slide-next");
  const categoryBtns = Array.from(document.querySelectorAll(".category-btn[data-category]"));

  if (viewer && slideImage && slideCaption && dotsWrap && prevBtn && nextBtn && categoryBtns.length) {
    const catalogs = {
      items: [
        { src: "images/mockups/items/tshirt white.png", caption: "T-shirt \u2014 White" },
        { src: "images/mockups/items/tshirt black.png", caption: "T-shirt \u2014 Black" },
        { src: "images/mockups/items/cap.png", caption: "Cap" },
        { src: "images/mockups/items/cap white.png", caption: "Cap \u2014 White" },
        { src: "images/mockups/items/bag.jpg", caption: "Tote bag" },
        { src: "images/mockups/items/bag ll.jpg", caption: "Tote bag \u2014 Alternate" }
      ],
      social: [
        { src: "images/mockups/social media/mack-up-1.png", caption: "Social media mockup 1" },
        { src: "images/mockups/social media/mack-up-2.png", caption: "Social media mockup 2" },
        { src: "images/mockups/social media/mack-up-3.png", caption: "Social media mockup 3" },
        { src: "images/mockups/social media/mack-up-4.png", caption: "Social media mockup 4" },
        { src: "images/mockups/social media/mack-up-5.png", caption: "Social media mockup 5" },
        { src: "images/mockups/social media/mack-up-6.png", caption: "Social media mockup 6" },
        { src: "images/mockups/social media/mack-up-7.png", caption: "Social media mockup 7" },
        { src: "images/mockups/social media/mack-up-8.png", caption: "Social media mockup 8" }
      ]
    };

    let activeCategory = "items";
    let index = 0;

    const getSlides = () => catalogs[activeCategory] || [];

    const renderDots = () => {
      const slides = getSlides();
      dotsWrap.innerHTML = "";
      slides.forEach((_, i) => {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = "slide-dot" + (i === index ? " is-active" : "");
        dot.setAttribute("aria-label", "Go to slide " + (i + 1));
        dot.addEventListener("click", () => {
          index = i;
          renderSlide();
        });
        dotsWrap.appendChild(dot);
      });
    };

    const renderSlide = () => {
      const slides = getSlides();
      if (!slides.length) return;
      if (index < 0) index = slides.length - 1;
      if (index >= slides.length) index = 0;
      const slide = slides[index];
      slideImage.src = encodeURI(slide.src);
      slideImage.alt = slide.caption;
      slideCaption.textContent = slide.caption;
      if (slideCount) slideCount.textContent = (index + 1) + " / " + slides.length;
      Array.from(dotsWrap.children).forEach((dot, i) => {
        dot.classList.toggle("is-active", i === index);
      });
    };

    const setCategory = (category) => {
      if (!catalogs[category]) return;
      activeCategory = category;
      index = 0;
      categoryBtns.forEach((btn) => {
        const isActive = btn.dataset.category === category;
        btn.classList.toggle("is-active", isActive);
        btn.setAttribute("aria-pressed", String(isActive));
      });
      renderDots();
      renderSlide();
    };

    prevBtn.addEventListener("click", () => {
      index -= 1;
      renderSlide();
    });

    nextBtn.addEventListener("click", () => {
      index += 1;
      renderSlide();
    });

    categoryBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        setCategory(btn.dataset.category || "items");
      });
    });

    viewer.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") { e.preventDefault(); index -= 1; renderSlide(); }
      if (e.key === "ArrowRight") { e.preventDefault(); index += 1; renderSlide(); }
    });

    setCategory("items");
  }

  // -------------------- Footer year --------------------
  const yearEl = document.getElementById("footer-year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
