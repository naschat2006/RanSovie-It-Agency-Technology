/**
 * RanSovie IT Agency & Technology
 * Light-Mode Studio Controller, English Normalization, Mobile Drawer & Active Navigation
 */

(function () {
  'use strict';

  function enforceStudioDefaults() {
    document.documentElement.classList.remove('dark', 'font-bangla');
    document.documentElement.lang = 'en';
    try {
      localStorage.theme = 'light';
      localStorage.lang = 'EN';
      localStorage.preferred_lang = 'EN';
    } catch (_) {}
  }

  enforceStudioDefaults();

  function initApp() {
    enforceStudioDefaults();

    // Hide any legacy theme/language toggle elements defensively
    ['theme-toggle', 'theme-toggle-mobile', 'lang-toggle', 'lang-toggle-mobile', 'lang-toggle-mobile-header'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.remove();
    });

    // Expose no-op EN compatibility hooks
    window.ransovieToggleLanguage = function () {};
    window.ransovieApplyLanguage = function () {
      enforceStudioDefaults();
    };

    // Mobile Menu Toggle
    var mobileMenuBtn = document.getElementById('mobile-menu-btn');
    var mobileMenu = document.getElementById('mobile-menu');

    if (mobileMenuBtn && mobileMenu && !mobileMenuBtn._hasRansovieMenuClick) {
      mobileMenuBtn._hasRansovieMenuClick = true;
      mobileMenuBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        var isHidden = mobileMenu.classList.contains('hidden');
        if (isHidden) {
          mobileMenu.classList.remove('hidden');
          mobileMenuBtn.innerHTML = '<i class="fa-solid fa-xmark"></i>';
        } else {
          mobileMenu.classList.add('hidden');
          mobileMenuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
        }
      });

      mobileMenu.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
          mobileMenu.classList.add('hidden');
          mobileMenuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
        });
      });
    }

    // Auto-highlight active nav link based on current path
    var currentPath = window.location.pathname;
    var navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(function (link) {
      var href = link.getAttribute('href');
      if (href === currentPath || (currentPath !== '/' && href !== '/' && currentPath.startsWith(href))) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
    // Ultra-minimal translucent floating overlay scroll thumb (zero white track/gutter)
    initOverlayScrollThumb();
  }

  function initOverlayScrollThumb() {
    if (document.getElementById('rs-scroll-thumb') || !document.body) return;
    var thumb = document.createElement('div');
    thumb.id = 'rs-scroll-thumb';
    thumb.className = 'rs-scroll-thumb is-idle';
    thumb.setAttribute('aria-hidden', 'true');
    document.body.appendChild(thumb);

    var idleTimer = null;
    var rafId = null;
    var isDragging = false;
    var dragStartY = 0;
    var dragStartScroll = 0;
    var trackPad = 8;

    function getMetrics() {
      var docEl = document.documentElement;
      var winH = window.innerHeight || docEl.clientHeight || 800;
      var docH = Math.max(docEl.scrollHeight || 0, document.body ? document.body.scrollHeight : 0);
      var maxScroll = Math.max(0, docH - winH);
      var usableH = Math.max(40, winH - trackPad * 2);
      var thumbH = maxScroll > 8 ? Math.max(30, Math.min(84, (winH / docH) * usableH)) : 0;
      return { winH: winH, docH: docH, maxScroll: maxScroll, usableH: usableH, thumbH: thumbH };
    }

    function renderThumb() {
      rafId = null;
      var m = getMetrics();
      if (m.maxScroll <= 8) {
        thumb.style.opacity = '0';
        thumb.style.pointerEvents = 'none';
        return;
      }
      thumb.style.opacity = '';
      thumb.style.pointerEvents = 'auto';
      var scrollTop = window.pageYOffset || document.documentElement.scrollTop || 0;
      var ratio = Math.max(0, Math.min(1, scrollTop / m.maxScroll));
      var y = trackPad + ratio * (m.usableH - m.thumbH);
      thumb.style.height = Math.round(m.thumbH) + 'px';
      thumb.style.transform = 'translate3d(0,' + y.toFixed(1) + 'px,0)';
    }

    function scheduleRender(activate) {
      if (activate && !isDragging) {
        thumb.classList.add('is-active');
        thumb.classList.remove('is-idle');
        if (idleTimer) clearTimeout(idleTimer);
        idleTimer = setTimeout(function () {
          if (!isDragging) {
            thumb.classList.remove('is-active');
            thumb.classList.add('is-idle');
          }
        }, 1050);
      }
      if (!rafId) {
        rafId = window.requestAnimationFrame(renderThumb);
      }
    }

    window.addEventListener('scroll', function () {
      scheduleRender(true);
    }, { passive: true });

    window.addEventListener('resize', function () {
      scheduleRender(false);
    }, { passive: true });

    thumb.addEventListener('pointerdown', function (e) {
      var m = getMetrics();
      if (m.maxScroll <= 8) return;
      isDragging = true;
      dragStartY = e.clientY;
      dragStartScroll = window.pageYOffset || document.documentElement.scrollTop || 0;
      thumb.classList.add('is-dragging');
      thumb.classList.remove('is-idle');
      if (thumb.setPointerCapture) {
        try { thumb.setPointerCapture(e.pointerId); } catch (_) {}
      }
      e.preventDefault();
    });

    window.addEventListener('pointermove', function (e) {
      if (!isDragging) return;
      var m = getMetrics();
      var travel = Math.max(1, m.usableH - m.thumbH);
      var dy = e.clientY - dragStartY;
      var nextScroll = dragStartScroll + (dy / travel) * m.maxScroll;
      window.scrollTo(0, Math.max(0, Math.min(m.maxScroll, nextScroll)));
    });

    window.addEventListener('pointerup', function () {
      if (!isDragging) return;
      isDragging = false;
      thumb.classList.remove('is-dragging');
      scheduleRender(true);
    });

    renderThumb();
    if (document.fonts && document.fonts.ready && typeof document.fonts.ready.then === 'function') {
      document.fonts.ready.then(function () { scheduleRender(false); });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
  } else {
    initApp();
  }
})();
