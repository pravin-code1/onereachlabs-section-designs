/**
 * CONNECTED THINKING &mdash; CONTINUOUS NATURAL SCROLL HUB & SPOKE CONTROLLER
 * Zero-dependency Vanilla JS
 * - Section scrolls naturally with the page (never stops or pins)
 * - 4 outer pitch-black cards start tucked behind the central rose card
 * - On slight scroll down, the cards smoothly blossom out to their corners
 * - Diagonal dashed pink connector lines attach directly to the live outer corners of each card
 * - Full ~131px long diagonal lines connecting corner-to-corner with zero cutting/interlinking
 * - Scrolling back up to top smoothly retracts cards back behind the rose card
 */

(() => {
  'use strict';

  document.addEventListener('DOMContentLoaded', () => {
    initNaturalScrollArchitecture();
    initCardHoverFocus();
    initDockInteractions();
  });

  /* =========================================================================
     1. CONTINUOUS NATURAL SCROLL EXPAND & RETRACT
     ========================================================================= */
  function initNaturalScrollArchitecture() {
    const container = document.getElementById('system-diagram-container');
    const svg = document.getElementById('system-connectors-svg');
    const hub = document.getElementById('card-hub');
    const consulting = document.getElementById('card-consulting');
    const strategy = document.getElementById('card-strategy');
    const design = document.getElementById('card-design');
    const delivery = document.getElementById('card-delivery');
    const tagline = document.getElementById('system-tagline-wrap');

    if (!container || !svg || !hub || !consulting || !strategy || !design || !delivery) {
      return;
    }

    const lines = {
      consulting: document.getElementById('line-consulting'),
      strategy: document.getElementById('line-strategy'),
      design: document.getElementById('line-design'),
      delivery: document.getElementById('line-delivery')
    };

    const cards = {
      consulting,
      strategy,
      design,
      delivery
    };

    let offsets = {};

    function measureOffsets() {
      if (window.innerWidth <= 900) {
        // Mobile fallback
        Object.values(cards).forEach(c => {
          c.style.transform = '';
          c.style.opacity = '';
        });
        Object.values(lines).forEach(l => {
          if (l) l.style.opacity = '0';
        });
        if (tagline) {
          tagline.style.opacity = '1';
          tagline.style.transform = 'none';
        }
        return;
      }

      // Clear inline transforms to measure static resting grid geometry
      Object.values(cards).forEach(c => {
        c.style.transform = '';
        c.style.opacity = '';
      });

      const hubRect = hub.getBoundingClientRect();
      const hubCenterX = hubRect.left + hubRect.width / 2;
      const hubCenterY = hubRect.top + hubRect.height / 2;

      // Delta vectors from hub center to each outer card center
      Object.keys(cards).forEach(key => {
        const c = cards[key];
        const rect = c.getBoundingClientRect();
        const cardCenterX = rect.left + rect.width / 2;
        const cardCenterY = rect.top + rect.height / 2;

        offsets[key] = {
          dx: hubCenterX - cardCenterX,
          dy: hubCenterY - cardCenterY
        };
      });

      applyFrame(currentProgress);
    }

    /**
     * Calculates scroll progress based on scroll position.
     * Completes smoothly over the first 140px of scroll so that as soon as the section
     * is reached/viewed, the cards are fully spread out with long ~131px lines and zero overlap.
     */
    function calculateProgress() {
      if (window.innerWidth <= 900) return 1;

      const scrollY = window.scrollY || window.pageYOffset;
      const progress = scrollY / 140;
      return Math.min(1, Math.max(0, progress));
    }

    // Smoothstep interpolation
    function smoothStep(t) {
      return t * t * (3 - 2 * t);
    }

    function applyFrame(p) {
      if (window.innerWidth <= 900) return;

      const e = smoothStep(p);

      // 1. Move cards from behind the hub out to their corners
      Object.keys(cards).forEach(key => {
        const card = cards[key];
        const offset = offsets[key];
        if (!offset) return;

        // When e = 0: card is centered behind the pink hub
        // When e = 1: card is at its resting corner location
        const curX = offset.dx * (1 - e);
        const curY = offset.dy * (1 - e);
        const curScale = 0.8 + 0.2 * e;
        const curOpacity = Math.min(1, Math.max(0, e * 2.5));

        card.style.transform = `translate3d(${curX.toFixed(2)}px, ${curY.toFixed(2)}px, 0) scale(${curScale.toFixed(3)})`;
        card.style.opacity = curOpacity.toFixed(3);
      });

      // 2. Attach lines directly to the LIVE CORNERS of each card (prevents any cutting/interlinking!)
      const containerRect = container.getBoundingClientRect();
      const hubRect = hub.getBoundingClientRect();
      const conRect = consulting.getBoundingClientRect();
      const strRect = strategy.getBoundingClientRect();
      const desRect = design.getBoundingClientRect();
      const delRect = delivery.getBoundingClientRect();

      // Hub corners relative to container
      const hubTL = { x: hubRect.left - containerRect.left, y: hubRect.top - containerRect.top };
      const hubTR = { x: hubRect.right - containerRect.left, y: hubRect.top - containerRect.top };
      const hubBL = { x: hubRect.left - containerRect.left, y: hubRect.bottom - containerRect.top };
      const hubBR = { x: hubRect.right - containerRect.left, y: hubRect.bottom - containerRect.top };

      // Outer card corners (live positions relative to container)
      const conTarget = { x: conRect.right - containerRect.left, y: conRect.bottom - containerRect.top };
      const strTarget = { x: strRect.left - containerRect.left, y: strRect.bottom - containerRect.top };
      const desTarget = { x: desRect.right - containerRect.left, y: desRect.top - containerRect.top };
      const delTarget = { x: delRect.left - containerRect.left, y: delRect.top - containerRect.top };

      const lineConfigs = [
        { line: lines.consulting, origin: hubTL, target: conTarget },
        { line: lines.strategy, origin: hubTR, target: strTarget },
        { line: lines.design, origin: hubBL, target: desTarget },
        { line: lines.delivery, origin: hubBR, target: delTarget }
      ];

      lineConfigs.forEach(({ line, origin, target }) => {
        if (!line) return;

        // Line endpoints attach corner-to-corner across the empty gap
        const curEndX = origin.x + (target.x - origin.x) * e;
        const curEndY = origin.y + (target.y - origin.y) * e;

        line.setAttribute('x1', origin.x.toFixed(1));
        line.setAttribute('y1', origin.y.toFixed(1));
        line.setAttribute('x2', curEndX.toFixed(1));
        line.setAttribute('y2', curEndY.toFixed(1));

        // Line is visible whenever cards emerge
        const lineOpacity = Math.min(1, Math.max(0, (e - 0.05) * 1.5));
        line.style.opacity = lineOpacity.toFixed(3);
      });

      // 3. Tagline reveal
      if (tagline) {
        const tagE = Math.min(1, Math.max(0, (e - 0.7) / 0.3));
        tagline.style.opacity = tagE.toFixed(3);
        tagline.style.transform = `translate3d(0, ${((1 - tagE) * 15).toFixed(1)}px, 0)`;
      }
    }

    // Smooth animation loop
    let targetProgress = 0;
    let currentProgress = 0;
    let isTicking = false;

    function renderLoop() {
      currentProgress += (targetProgress - currentProgress) * 0.2;

      if (Math.abs(targetProgress - currentProgress) < 0.001) {
        currentProgress = targetProgress;
      }

      applyFrame(currentProgress);

      if (Math.abs(targetProgress - currentProgress) > 0.0005) {
        requestAnimationFrame(renderLoop);
      } else {
        isTicking = false;
      }
    }

    function onScroll() {
      targetProgress = calculateProgress();
      if (!isTicking) {
        isTicking = true;
        requestAnimationFrame(renderLoop);
      }
    }

    // Debounced Resize
    let resizeTimer = null;
    function handleResize() {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        measureOffsets();
        targetProgress = calculateProgress();
        currentProgress = targetProgress;
        applyFrame(currentProgress);
      }, 100);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('load', handleResize, { passive: true });

    // Initial pass
    measureOffsets();
    targetProgress = calculateProgress();
    currentProgress = targetProgress;
    applyFrame(currentProgress);
  }

  /* =========================================================================
     2. CARD HOVER FOCUS
     ========================================================================= */
  function initCardHoverFocus() {
    const cards = document.querySelectorAll('.system-card');
    const allLines = document.querySelectorAll('.connector-line');

    cards.forEach((card) => {
      const cardType = card.dataset.card;
      const associatedLine = document.getElementById(`line-${cardType}`);

      card.addEventListener('mouseenter', () => {
        if (cardType === 'hub') {
          allLines.forEach((l) => {
            l.style.opacity = '1';
            l.style.strokeWidth = '2.5px';
          });
        } else if (associatedLine) {
          allLines.forEach((l) => (l.style.opacity = '0.2'));
          associatedLine.style.opacity = '1';
          associatedLine.style.strokeWidth = '2.5px';
        }
      });

      card.addEventListener('mouseleave', () => {
        allLines.forEach((l) => {
          l.style.strokeWidth = '';
        });
      });
    });
  }

  /* =========================================================================
     3. BOTTOM DOCK ACTIONS
     ========================================================================= */
  function initDockInteractions() {
    const menuBtn = document.getElementById('dock-menu-btn');
    if (menuBtn) {
      menuBtn.addEventListener('click', () => {
        const isExpanded = menuBtn.getAttribute('aria-expanded') === 'true';
        menuBtn.setAttribute('aria-expanded', !isExpanded);
      });
    }
  }

})();
