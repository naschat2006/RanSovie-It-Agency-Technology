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
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
  } else {
    initApp();
  }
})();
