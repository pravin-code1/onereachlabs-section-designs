(() => {
  'use strict';

  /* =========================================================================
     AARK INNOVATIONS &mdash; CORE APPLICATION SCRIPT
     ========================================================================= */

  const nav = document.getElementById('twostep-nav');
  const navToggleBtn = document.getElementById('nav-toggle-btn');
  const navBackdrop = document.getElementById('nav-backdrop');

  /* =========================================================================
     NAVIGATION TOGGLE & ACCESSIBILITY
     ========================================================================= */
  let isNavOpen = false;

  function toggleNav(forceState) {
    if (!nav) return;
    isNavOpen = typeof forceState === 'boolean' ? forceState : !isNavOpen;
    nav.setAttribute('data-nav-status', isNavOpen ? 'active' : 'closed');
    if (navToggleBtn) {
      navToggleBtn.setAttribute('aria-expanded', isNavOpen ? 'true' : 'false');
    }
    document.body.style.overflow = isNavOpen ? 'hidden' : '';
  }

  if (navToggleBtn) {
    navToggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleNav();
    });
  }

  if (navBackdrop) {
    navBackdrop.addEventListener('click', () => toggleNav(false));
  }

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isNavOpen) {
      toggleNav(false);
    }
  });

  // Close nav when an anchor link inside menu is clicked
  const navLinks = document.querySelectorAll('.twostep-link, .twostep-barCta');
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      if (isNavOpen) {
        toggleNav(false);
      }
    });
  });

})();
