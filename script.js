// script.js — nav toggle, smooth scroll, reveal-on-scroll, small accessibility touches

document.addEventListener('DOMContentLoaded', function () {
  // NAV TOGGLE
  const navToggle = document.getElementById('navToggle');
  const primaryNav = document.getElementById('primary-nav');

  navToggle.addEventListener('click', () => {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!expanded));
    primaryNav.classList.toggle('open');
    // swap icon
    navToggle.innerHTML = primaryNav.classList.contains('open') ? '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
  });

  // CLOSE MENU WHEN CLICKING LINK (for mobile)
  primaryNav.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      if (primaryNav.classList.contains('open')) {
        primaryNav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.innerHTML = '<i class="fas fa-bars"></i>';
      }
    });
  });

  // SMOOTH SCROLL FOR IN-PAGE LINKS (respect sticky header)
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const headerOffset = 84;
      const elementPosition = target.getBoundingClientRect().top + window.pageYOffset;
      const offsetPosition = elementPosition - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    });
  });

  // REVEAL ON SCROLL (IntersectionObserver)
  const revealElements = document.querySelectorAll('.reveal');
  const ioOptions = { root: null, rootMargin: '0px', threshold: 0.12 };

  const io = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        // optional data-delay (ms)
        const delay = parseInt(el.getAttribute('data-delay') || '0', 10);
        setTimeout(() => el.classList.add('visible'), delay);
        observer.unobserve(el);
      }
    });
  }, ioOptions);

  revealElements.forEach(el => io.observe(el));

  // Small accessibility: focus outline visible on keyboard navigation
  function handleFirstTab(e) {
    if (e.key === 'Tab') {
      document.body.classList.add('show-focus-outline');
      window.removeEventListener('keydown', handleFirstTab);
    }
  }
  window.addEventListener('keydown', handleFirstTab);

  // set current year in footer
  const yr = document.getElementById('year');
  if (yr) yr.textContent = new Date().getFullYear();
});
