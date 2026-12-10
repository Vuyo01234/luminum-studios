/**
 * LUMINUM STUDIOS — "The Future is Bright" landing page
 * - Mobile navigation toggle
 * - Scroll reveal for sections
 * - Contact form feedback (demo, no backend)
 * - Footer year
 */
(() => {
  'use strict';

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // -------------------- Mobile nav --------------------
  const toggle = document.getElementById('menu-toggle');
  const menu = document.getElementById('nav-menu');

  const setMenu = (open) => {
    if (!toggle || !menu) return;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    toggle.classList.toggle('is-open', open);
    menu.classList.toggle('is-open', open);
  };

  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      const isOpen = toggle.getAttribute('aria-expanded') === 'true';
      setMenu(!isOpen);
    });

    // Close when a menu link is followed
    menu.querySelectorAll('a[href^="#"]').forEach((link) => {
      link.addEventListener('click', () => {
        if (window.matchMedia('(max-width: 980px)').matches) setMenu(false);
      });
    });

    // Click outside to dismiss
    document.addEventListener('click', (e) => {
      if (toggle.getAttribute('aria-expanded') !== 'true') return;
      const target = e.target;
      if (target instanceof Node && !menu.contains(target) && !toggle.contains(target)) {
        setMenu(false);
      }
    });

    // Escape to dismiss
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
        toggle.focus();
      }
    });

    // Reset state when returning to desktop
    let resizeTimer;
    window.addEventListener('resize', () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        if (!window.matchMedia('(max-width: 980px)').matches) setMenu(false);
      }, 100);
    });
  }

  // -------------------- Scroll reveal --------------------
  const revealTargets = Array.from(document.querySelectorAll('.reveal'));

  if (prefersReduced || !('IntersectionObserver' in window)) {
    revealTargets.forEach((el) => el.classList.add('is-visible'));
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    revealTargets.forEach((el) => observer.observe(el));
  }

  // -------------------- Contact form (demo) --------------------
  const form = document.getElementById('contact-form');
  const note = document.getElementById('form-note');

  if (form && note) {
    const nameField = form.elements.namedItem('name');
    const emailField = form.elements.namedItem('email');

    const setInvalid = (field, invalid) => {
      if (field && 'setAttribute' in field) {
        field.setAttribute('aria-invalid', String(invalid));
      }
    };

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      note.classList.remove('error');
      setInvalid(nameField, false);
      setInvalid(emailField, false);

      const nameVal = nameField ? String(nameField.value).trim() : '';
      const emailVal = emailField ? String(emailField.value).trim() : '';

      if (!nameVal || !emailVal) {
        note.textContent = 'Please add your name and email so we can get back to you.';
        note.classList.add('error');
        if (!nameVal) setInvalid(nameField, true);
        if (!emailVal) setInvalid(emailField, true);
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
        note.textContent = 'Please enter a valid email address.';
        note.classList.add('error');
        setInvalid(emailField, true);
        if (emailField) emailField.focus();
        return;
      }

      note.textContent = "Thanks! Your message is ready to send — we'll be in touch soon.";
      form.reset();
    });
  }

  // -------------------- Footer year --------------------
  const yearEl = document.getElementById('footer-year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
