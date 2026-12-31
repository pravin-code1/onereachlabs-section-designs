/**
 * AARK INNOVATIONS & ONEREACH LABS — EVENT HIGHLIGHTS CONTROLLER
 * Architecture: Vanilla Modular ES6+ (matches OneReach Labs Live standard)
 * Zero external dependencies
 */

document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initZoomCards();
  initBannerInteractions();
  initScrollAnimations();
});

/* --------------------------------------------------------------------------
   1. THEME CONTROLLER (OneReach Labs Light / Dark Toggle)
   -------------------------------------------------------------------------- */
function initThemeToggle() {
  const themeToggle = document.getElementById('theme-toggle');
  if (!themeToggle) return;

  const savedTheme = localStorage.getItem('onereach_theme') || 'light';
  applyTheme(savedTheme);

  themeToggle.addEventListener('click', () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const nextTheme = isDark ? 'light' : 'dark';
    applyTheme(nextTheme);
    localStorage.setItem('onereach_theme', nextTheme);
  });
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  const themeToggle = document.getElementById('theme-toggle');
  if (!themeToggle) return;

  if (theme === 'dark') {
    themeToggle.innerHTML = `
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
      </svg>
    `;
    themeToggle.setAttribute('title', 'Switch to Light mode');
    themeToggle.setAttribute('aria-label', 'Switch to Light mode');
  } else {
    themeToggle.innerHTML = `
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="12" r="5"></circle>
        <line x1="12" y1="1" x2="12" y2="3"></line>
        <line x1="12" y1="21" x2="12" y2="23"></line>
        <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
        <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
        <line x1="1" y1="12" x2="3" y2="12"></line>
        <line x1="21" y1="12" x2="23" y2="12"></line>
        <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
        <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
      </svg>
    `;
    themeToggle.setAttribute('title', 'Switch to Dark mode');
    themeToggle.setAttribute('aria-label', 'Switch to Dark mode');
  }
}

/* --------------------------------------------------------------------------
   2. ZOOM CARDS INTERACTION (Expand / Reveal Micro-Interaction)
   -------------------------------------------------------------------------- */
function initZoomCards() {
  const cards = document.querySelectorAll('.fwrd-zoom-card');
  if (!cards.length) return;

  cards.forEach((card, index) => {
    // Accessibility attributes
    card.setAttribute('role', 'button');
    card.setAttribute('tabindex', '0');
    card.setAttribute('aria-expanded', 'false');

    // Click handler for card
    card.addEventListener('click', (e) => {
      toggleCard(card);
    });

    // Keyboard support (Space & Enter)
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleCard(card);
      }
    });
  });
}

function toggleCard(card) {
  const isExpanded = card.classList.contains('is-active');

  // Toggle this card
  if (isExpanded) {
    card.classList.remove('is-active');
    card.setAttribute('aria-expanded', 'false');
  } else {
    card.classList.add('is-active');
    card.setAttribute('aria-expanded', 'true');
  }
}

/* --------------------------------------------------------------------------
   3. LOWER BANNER LIST INTERACTIONS
   -------------------------------------------------------------------------- */
function initBannerInteractions() {
  const items = document.querySelectorAll('.stat-banner__item');
  items.forEach((item) => {
    item.addEventListener('click', () => {
      // Gentle pulse feedback
      item.style.transform = 'translateX(8px) scale(1.02)';
      setTimeout(() => {
        item.style.transform = '';
      }, 250);
    });
  });
}

/* --------------------------------------------------------------------------
   4. SCROLL REVEAL (IntersectionObserver)
   -------------------------------------------------------------------------- */
function initScrollAnimations() {
  if (!('IntersectionObserver' in window)) return;

  const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -40px 0px'
  };

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      }
    });
  }, observerOptions);

  const animatedElements = document.querySelectorAll('.fwrd-zoom-card, .stat-banner');
  animatedElements.forEach((el, idx) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = `opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${idx * 0.12}s, transform 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${idx * 0.12}s`;
    observer.observe(el);
  });

  // Handle visibility trigger
  document.addEventListener('scroll', () => {
    document.querySelectorAll('.is-visible').forEach((el) => {
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    });
  }, { passive: true });
}
