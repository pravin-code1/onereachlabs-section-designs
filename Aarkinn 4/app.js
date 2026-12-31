/**
 * Endcap Grid "Who We Work With" Section Engine
 * Framework: OneReach Labs Section Design System (Native Vanilla ES6+)
 * Features:
 *   - IntersectionObserver line-draw SVG reveal
 *   - OneReach Labs Light / Midnight Dark Theme Toggle with persistence
 *   - Dynamic Content Switcher (Endcap Original vs AARK Innovations Consulting Practice)
 *   - Continuous Animation mode toggle
 *   - Full keyboard accessibility and focus management
 */

(function () {
  'use strict';

  // --- Content Datasets ---
  const CONTENT_DATA = {
    endcap: {
      eyebrow: 'Who we work with',
      titleLine1: 'WHO WE',
      titleLine2: 'work with.',
      desc: 'We design websites for businesses of every kind, from local shops and restaurants to professional firms, contractors, and real estate companies.',
      cards: [
        {
          num: '01',
          title: 'Local businesses',
          desc: 'A clear, fast website that answers what customers ask before they call, and brings in more inquiries.'
        },
        {
          num: '02',
          title: 'Restaurants and retail',
          desc: 'A page for every location, with hours, menus, ordering, and the details that bring people in.'
        },
        {
          num: '03',
          title: 'Professional firms',
          desc: 'A portfolio and people pages for architects, designers, and other firms, with inquiries that reach a partner.'
        },
        {
          num: '04',
          title: 'Contractors and builders',
          desc: 'Finished projects with the scope written out, the license on every page, and bid requests that reach the estimator.'
        },
        {
          num: '05',
          title: 'Real estate',
          desc: 'Websites for brokerages, property managers, owners, and developers, with listings, availability, and leasing contacts.'
        },
        {
          num: '06',
          title: 'New locations',
          desc: 'A coming-soon page, a Google profile that appears before you open, and signs that point to the right page.'
        }
      ],
      links: [
        { label: 'Everyone we work with', href: '#everyone' },
        { label: 'City guides', href: '#city-guides' },
        { label: 'Free website check', href: '#website-check' }
      ]
    },
    aarkinn: {
      eyebrow: 'Consulting Practices',
      titleLine1: 'SYSTEMS THAT',
      titleLine2: 'run business.',
      desc: 'Enterprise ERP, modern data platforms and applied AI — delivered by the same principal consultants from scoping through go-live and support.',
      cards: [
        {
          num: '01',
          title: 'Oracle ERP Services',
          desc: 'Fusion Cloud ERP implementations and rollouts, EBS migrations, and OIC integration architecture.'
        },
        {
          num: '02',
          title: 'Cloud & Data Platforms',
          desc: 'Modern Lakehouse builds on Databricks and Snowflake with resilient pipelines and landing zone architecture.'
        },
        {
          num: '03',
          title: 'Applied AI & Automation',
          desc: 'Targeted AI agents and process automation layered on verified ERP and data foundations.'
        },
        {
          num: '04',
          title: 'System Integration',
          desc: 'Enterprise connectors across Oracle Integration Cloud, REST APIs, FBDI, and hybrid cloud ecosystems.'
        },
        {
          num: '05',
          title: 'Mid-Market Modernization',
          desc: 'Modernizing operational workflows without the risk, delays, or multi-year bloat of traditional consultancies.'
        },
        {
          num: '06',
          title: 'Architecture Advisory',
          desc: 'Hands-on principal consultants from initial blueprint and scoping through go-live and ongoing hypercare.'
        }
      ],
      links: [
        { label: 'Explore all practices', href: '#practices' },
        { label: 'Cloud migration guide', href: '#guides' },
        { label: 'Architecture assessment', href: '#assessment' }
      ]
    }
  };

  // --- DOM Elements ---
  const htmlRoot = document.documentElement;
  const themeToggleBtn = document.getElementById('theme-toggle');
  const animToggleBtn = document.getElementById('anim-toggle');
  const animToggleLabel = document.getElementById('anim-toggle-label');
  const btnModeEndcap = document.getElementById('btn-mode-endcap');
  const btnModeAarkinn = document.getElementById('btn-mode-aarkinn');

  const sectionEyebrow = document.getElementById('section-eyebrow');
  const sectionTitleLine1 = document.getElementById('section-title-line1');
  const sectionTitleLine2 = document.getElementById('section-title-line2');
  const sectionDesc = document.getElementById('section-desc');
  const pathGrid = document.getElementById('path-grid');
  const moreLinksContainer = document.querySelector('.hx-paths-more');

  // --- Theme Management ---
  function initTheme() {
    const savedTheme = localStorage.getItem('orl_theme') || 'light';
    setTheme(savedTheme);

    if (themeToggleBtn) {
      themeToggleBtn.addEventListener('click', () => {
        const currentTheme = htmlRoot.getAttribute('data-theme') || 'light';
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        setTheme(newTheme);
      });
    }
  }

  function setTheme(theme) {
    htmlRoot.setAttribute('data-theme', theme);
    localStorage.setItem('orl_theme', theme);
    if (themeToggleBtn) {
      themeToggleBtn.setAttribute('aria-label', `Switch to ${theme === 'light' ? 'Dark' : 'Light'} theme`);
    }
  }

  // --- Animation Mode Toggle ---
  function initAnimationToggle() {
    if (!animToggleBtn) return;

    let isContinuous = false;
    animToggleBtn.addEventListener('click', () => {
      isContinuous = !isContinuous;
      document.body.classList.toggle('anim-continuous', isContinuous);
      animToggleBtn.setAttribute('aria-pressed', String(isContinuous));
      if (animToggleLabel) {
        animToggleLabel.textContent = isContinuous ? 'Pause SVGs' : 'Play SVGs';
      }
    });
  }

  // --- Content Switcher ---
  function initContentSwitcher() {
    if (!btnModeEndcap || !btnModeAarkinn) return;

    btnModeEndcap.addEventListener('click', () => {
      if (btnModeEndcap.classList.contains('is-active')) return;
      btnModeEndcap.classList.add('is-active');
      btnModeEndcap.setAttribute('aria-selected', 'true');
      btnModeAarkinn.classList.remove('is-active');
      btnModeAarkinn.setAttribute('aria-selected', 'false');
      renderContent('endcap');
    });

    btnModeAarkinn.addEventListener('click', () => {
      if (btnModeAarkinn.classList.contains('is-active')) return;
      btnModeAarkinn.classList.add('is-active');
      btnModeAarkinn.setAttribute('aria-selected', 'true');
      btnModeEndcap.classList.remove('is-active');
      btnModeEndcap.setAttribute('aria-selected', 'false');
      renderContent('aarkinn');
    });
  }

  function renderContent(mode) {
    const data = CONTENT_DATA[mode];
    if (!data) return;

    // Smooth fade transition
    const mainSection = document.getElementById('who-we-work-with');
    if (mainSection) {
      mainSection.style.opacity = '0.5';
      mainSection.style.transition = 'opacity 0.25s ease';
    }

    setTimeout(() => {
      if (sectionEyebrow) sectionEyebrow.textContent = data.eyebrow;
      if (sectionTitleLine1) sectionTitleLine1.textContent = data.titleLine1;
      if (sectionTitleLine2) sectionTitleLine2.textContent = data.titleLine2;
      if (sectionDesc) sectionDesc.textContent = data.desc;

      // Update Cards
      const cardNodes = pathGrid.querySelectorAll('.hx-path');
      cardNodes.forEach((card, idx) => {
        const cardData = data.cards[idx];
        if (!cardData) return;

        const numEl = card.querySelector('[data-field="num"]');
        const titleEl = card.querySelector('[data-field="title"]');
        const descEl = card.querySelector('[data-field="desc"]');

        if (numEl) numEl.textContent = cardData.num;
        if (titleEl) titleEl.textContent = cardData.title;
        if (descEl) descEl.textContent = cardData.desc;
      });

      // Update Footer Links
      if (moreLinksContainer) {
        const linkNodes = moreLinksContainer.querySelectorAll('.text-link');
        linkNodes.forEach((linkNode, idx) => {
          const linkData = data.links[idx];
          if (!linkData) return;

          const spanText = linkNode.querySelector('span');
          if (spanText) spanText.textContent = linkData.label;
          linkNode.setAttribute('href', linkData.href);
        });
      }

      if (mainSection) {
        mainSection.style.opacity = '1';
      }
    }, 200);
  }

  // --- Scroll-Triggered Line Drawing Reveal (IntersectionObserver) ---
  function initScrollReveal() {
    const drawables = document.querySelectorAll('.is-drawable');
    if (!('IntersectionObserver' in window)) {
      drawables.forEach(el => el.classList.add('is-in'));
      return;
    }

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          obs.unobserve(entry.target);
        }
      });
    }, {
      root: null,
      threshold: 0.15,
      rootMargin: '0px 0px -50px 0px'
    });

    drawables.forEach(el => observer.observe(el));
  }

  // --- Card Keyboard Interactions & Focus Effects ---
  function initCardInteractions() {
    const cards = document.querySelectorAll('.hx-path');
    cards.forEach(card => {
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          const targetHref = card.getAttribute('href');
          if (targetHref && targetHref.startsWith('#')) {
            const targetEl = document.querySelector(targetHref);
            if (targetEl) targetEl.scrollIntoView({ behavior: 'smooth' });
          }
        }
      });
    });
  }

  // --- Initialize All Features on DOM Ready ---
  document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initAnimationToggle();
    initContentSwitcher();
    initScrollReveal();
    initCardInteractions();
  });

})();
