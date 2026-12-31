'use strict';

(() => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.primary-nav');

  if (toggle && nav) {
    const setMenu = (open) => {
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
      nav.classList.toggle('is-open', open);
    };

    toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
    nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setMenu(false)));

    // Close with Escape (and return focus to the button) or by tapping outside the header.
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) {
        setMenu(false);
        toggle.focus();
      }
    });
    document.addEventListener('click', (event) => {
      if (nav.classList.contains('is-open') && !event.target.closest('.site-header')) setMenu(false);
    });
    // Reset if the window is widened past the mobile breakpoint.
    window.matchMedia('(min-width: 861px)').addEventListener('change', (query) => {
      if (query.matches) setMenu(false);
    });
  }

  // Highlight the nav link for the section in view (home page only).
  const sectionLinks = Array.from(document.querySelectorAll('.primary-nav a[href^="/#"]'));
  if ('IntersectionObserver' in window && document.getElementById('work') && sectionLinks.length) {
    const byId = new Map(sectionLinks.map((link) => [link.getAttribute('href').slice(2), link]));
    const targets = [...byId.keys()].map((id) => document.getElementById(id)).filter(Boolean);
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        sectionLinks.forEach((link) => {
          link.classList.remove('active');
          link.removeAttribute('aria-current');
        });
        const link = byId.get(entry.target.id);
        if (link) {
          link.classList.add('active');
          link.setAttribute('aria-current', 'true');
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    targets.forEach((target) => spy.observe(target));
  }

  const filterButtons = Array.from(document.querySelectorAll('[data-filter]'));
  const projectCards = Array.from(document.querySelectorAll('.project-card[data-category]'));
  const emptyState = document.getElementById('filter-empty');

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter || 'all';
      let visible = 0;

      filterButtons.forEach((item) => {
        const active = item === button;
        item.classList.toggle('is-active', active);
        item.setAttribute('aria-pressed', String(active));
      });

      const apply = () => {
        projectCards.forEach((card) => {
          const show = filter === 'all' || card.dataset.category === filter;
          card.hidden = !show;
          if (show) visible += 1;
        });
        if (emptyState) emptyState.hidden = visible !== 0;
      };

      // Cross-fade between filters where the browser supports it.
      const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (document.startViewTransition && !calm) document.startViewTransition(apply);
      else apply();
    });
  });

  document.querySelectorAll('.tech-item img').forEach((image) => {
    image.addEventListener('error', () => {
      image.hidden = true;
      const fallback = image.nextElementSibling;
      if (fallback) fallback.hidden = false;
    }, { once: true });
  });

  const year = document.getElementById('current-year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
