/**
 * RanSovie Service Pipeline Sticky Scroll Runway (v2.0)
 * Applies uniform bottom-to-top sequential card rise, standing hold plateau,
 * and smooth bidirectional reverse descent across all 8 service pages.
 */
(function () {
  'use strict';

  var prefersReducedMotion = false;
  try {
    prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  } catch (_) {}

  function injectRunwayStyles() {
    if (document.getElementById('rs-runway-scroll-styles')) return;
    var style = document.createElement('style');
    style.id = 'rs-runway-scroll-styles';
    style.textContent = [
      '#service-stickers-runway, #brand-stickers-runway { scroll-margin-top: 76px; }',
      '@media (min-width: 1024px) {',
      '  #service-stickers-runway, #brand-stickers-runway {',
      '    min-height: 250vh !important;',
      '    padding-top: 0 !important;',
      '    padding-bottom: 0 !important;',
      '    overflow-x: clip !important;',
      '    overflow-y: clip !important;',
      '  }',
      '  #service-stickers-sticky, #brand-stickers-sticky {',
      '    position: sticky !important;',
      '    top: 76px !important;',
      '    min-height: calc(100vh - 76px) !important;',
      '    display: flex !important;',
      '    flex-direction: column !important;',
      '    justify-content: center !important;',
      '    padding: 18px 0 26px !important;',
      '    overflow: visible !important;',
      '  }',
      '  .rs-sticker-slot {',
      '    will-change: transform, opacity;',
      '    backface-visibility: hidden;',
      '  }',
      '}',
      '@media (max-width: 1023px) {',
      '  .rs-sticker-slot.rs-mob-hidden {',
      '    transform: translate3d(0, 88px, 0) !important;',
      '    opacity: 0 !important;',
      '    transition: transform 0.62s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.48s ease !important;',
      '  }',
      '  .rs-sticker-slot.rs-mob-visible {',
      '    transform: translate3d(0, 0, 0) !important;',
      '    opacity: 1 !important;',
      '    transition: transform 0.68s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.52s ease !important;',
      '  }',
      '}',
      '@media (prefers-reduced-motion: reduce) {',
      '  #service-stickers-runway, #brand-stickers-runway { min-height: auto !important; }',
      '  #service-stickers-sticky, #brand-stickers-sticky { position: relative !important; top: 0 !important; min-height: auto !important; }',
      '  .rs-sticker-slot { transform: none !important; opacity: 1 !important; transition: none !important; }',
      '}'
    ].join('\n');
    document.head.appendChild(style);
  }

  function initRunway() {
    var runway = document.getElementById('service-stickers-runway') || document.getElementById('brand-stickers-runway');
    var slots = Array.prototype.slice.call(document.querySelectorAll('.rs-sticker-slot'));
    if (!runway || !slots.length) return;

    injectRunwayStyles();

    if (prefersReducedMotion) {
      slots.forEach(function (s) {
        s.style.transform = '';
        s.style.opacity = '';
      });
      return;
    }

    var RISE_DISTANCE_PX = 420;
    var ENTRANCE_END_P = 0.72; // 0.00 -> 0.72: rise one-by-one; 0.72 -> 1.00: stand held in place
    var SLOT_SPAN = 0.24;

    var targetProgress = 0;
    var smoothedProgress = 0;
    var animFrameId = null;
    var cachedRunwayHeight = runway.offsetHeight || 2250;

    function computeTargetProgress() {
      var rect = runway.getBoundingClientRect();
      var vh = Math.max(1, window.innerHeight);
      var startY = vh * 0.48;
      var endY = -(cachedRunwayHeight - vh) + 76;
      var span = Math.max(1, startY - endY);
      return Math.max(0, Math.min(1, (startY - rect.top) / span));
    }

    function applyProgressToSlots(p) {
      if (window.innerWidth < 1024) {
        slots.forEach(function (s) {
          s.style.transform = '';
          s.style.opacity = '';
        });
        return;
      }

      var count = slots.length;
      var stepDelay = count > 1 ? (ENTRANCE_END_P - SLOT_SPAN) / (count - 1) : 0;

      for (var i = 0; i < count; i++) {
        var slot = slots[i];
        var start = i * stepDelay;
        var u = Math.max(0, Math.min(1, (p - start) / SLOT_SPAN));
        var ease = 1 - Math.pow(1 - u, 2.8);
        var yPx = RISE_DISTANCE_PX * (1 - ease);
        var alpha = u <= 0 ? 0 : Math.min(1, u * 1.65);

        slot.style.transform = 'translate3d(0,' + yPx.toFixed(2) + 'px,0)';
        slot.style.opacity = alpha.toFixed(3);
      }
    }

    function tickSmoothScroll() {
      animFrameId = null;
      if (window.innerWidth < 1024) {
        applyProgressToSlots(1);
        return;
      }
      var diff = targetProgress - smoothedProgress;
      if (Math.abs(diff) < 0.0005) {
        smoothedProgress = targetProgress;
        applyProgressToSlots(smoothedProgress);
        return;
      }
      smoothedProgress += diff * 0.16;
      applyProgressToSlots(smoothedProgress);
      animFrameId = window.requestAnimationFrame(tickSmoothScroll);
    }

    function scheduleRunwayUpdate() {
      targetProgress = computeTargetProgress();
      if (!animFrameId) {
        animFrameId = window.requestAnimationFrame(tickSmoothScroll);
      }
    }

    function onResize() {
      cachedRunwayHeight = runway.offsetHeight || 2000;
      scheduleRunwayUpdate();
      setupMobileVisibility();
    }

    var mobObserver = null;
    function setupMobileVisibility() {
      if (window.innerWidth >= 1024) {
        if (mobObserver) {
          mobObserver.disconnect();
          mobObserver = null;
        }
        slots.forEach(function (slot) {
          slot.classList.remove('rs-mob-hidden', 'rs-mob-visible');
          slot.style.transitionDelay = '';
        });
        return;
      }

      if (!('IntersectionObserver' in window)) return;
      if (mobObserver) return;

      slots.forEach(function (slot) {
        var rect = slot.getBoundingClientRect();
        if (rect.top > window.innerHeight * 0.92) {
          slot.classList.add('rs-mob-hidden');
        } else {
          slot.classList.add('rs-mob-visible');
        }
      });

      mobObserver = new IntersectionObserver(function (entries) {
        if (window.innerWidth >= 1024) return;
        entries.forEach(function (entry) {
          var slot = entry.target;
          var idx = parseInt(slot.getAttribute('data-slot-index') || '0', 10);
          if (entry.isIntersecting) {
            slot.style.transitionDelay = ((idx % 2) * 80) + 'ms';
            slot.classList.remove('rs-mob-hidden');
            slot.classList.add('rs-mob-visible');
          } else if (entry.boundingClientRect.top > window.innerHeight * 0.92) {
            slot.style.transitionDelay = '0ms';
            slot.classList.remove('rs-mob-visible');
            slot.classList.add('rs-mob-hidden');
          }
        });
      }, { threshold: 0.08 });

      slots.forEach(function (slot) {
        mobObserver.observe(slot);
      });
    }

    window.addEventListener('scroll', scheduleRunwayUpdate, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    cachedRunwayHeight = runway.offsetHeight || 2000;
    targetProgress = computeTargetProgress();
    smoothedProgress = targetProgress;
    applyProgressToSlots(smoothedProgress);
    setupMobileVisibility();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initRunway);
  } else {
    initRunway();
  }
})();
