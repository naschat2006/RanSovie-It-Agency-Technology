/* RanSovie Interactive Hero Studio (v5.0)
 * Dedicated Web Engineering Full-Screen Open Studio (v5.0):
 *  - Dynamic full-canvas background color morphing to match active logo (HTML5, CSS3, JS, Python, Node.js, React)
 *  - Zero boxes, zero bottom line, zero diary grid, zero black background
 *  - Full-screen syntax-highlighted live coding + unboxed floating live UI build
 *  - Smooth 60fps pointer parallax + cursor-follow aura across entire canvas
 *  - Other 7 services preserved on v4.0 until edited one-by-one per user direction
 */
(function () {
  'use strict';

  var REDUCED_MOTION = false;
  try {
    REDUCED_MOTION = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  } catch (e) {}

  function detectService() {
    var attr = document.body && document.body.getAttribute('data-rs-service');
    if (attr) return attr;
    var p = (window.location.pathname || '').toLowerCase();
    if (p === '/' || p === '' || p === '/index' || p === '/index.html') return 'home';
    if (p.indexOf('web') !== -1) return 'web';
    if (p.indexOf('motion') !== -1) return 'motion';
    if (p.indexOf('graphic') !== -1 || p.indexOf('brand') !== -1) return 'brand';
    if (p.indexOf('marketing') !== -1) return 'marketing';
    if (p.indexOf('ai') !== -1) return 'ai';
    if (p.indexOf('app') !== -1) return 'app';
    if (p.indexOf('ui-ux') !== -1 || p.indexOf('uiux') !== -1) return 'uiux';
    if (p.indexOf('api') !== -1) return 'api';
    return 'web';
  }

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function highlightCodeLight(raw) {
    var esc = escapeHtml(raw);
    return esc.replace(
      /("[^"\n]*"|'[^'\n]*')|(&lt;\/?[a-zA-Z0-9._-]+|\/?&gt;)|(\b(?:const|let|async|await|return|export|function|def|class|if|from|import|POST|GET|QUERY|display|gap|background|border|color|border-radius|grid-template-columns|true|false|True|False)\b)|(#[0-9A-Fa-f]{3,8}\b|\b\d+(?:px|ms|fr|%)?\b)/g,
      function (m, str, tag, kw, num) {
        if (str) return '<span style="color:#006C4C;font-weight:700;">' + str + '</span>';
        if (tag) return '<span style="color:#008860;font-weight:700;">' + tag + '</span>';
        if (kw) return '<span style="color:#047857;font-weight:700;">' + kw + '</span>';
        if (num) return '<span style="color:#0A0D12;font-weight:700;">' + num + '</span>';
        return m;
      }
    );
  }

  var SERVICE_KINETIC_COPY = {
    home: {
      part1: 'RanSovie',
      part2: 'IT AGENCY & TECHNOLOGY',
      stacked: true,
      ariaFull: 'RanSovie IT Agency & Technology'
    },
    web: {
      part1: 'Web',
      part2: 'Development',
      ariaFull: 'Web Development & Scalable Software Systems'
    },
    brand: {
      part1: 'Brand',
      part2: 'Design',
      ariaFull: 'Brand Design & Visual Identity Systems'
    },
    marketing: {
      part1: 'Digital',
      part2: 'Marketing',
      ariaFull: 'Digital Marketing, SEO & Paid Growth'
    },
    ai: {
      part1: 'AI',
      part2: 'Automation',
      ariaFull: 'AI Automation & Autonomous Workflows'
    },
    motion: {
      part1: 'Motion',
      part2: 'Graphics',
      ariaFull: 'Motion Graphics & 2D/3D Video Production'
    },
    app: {
      part1: 'App',
      part2: 'Development',
      ariaFull: 'Dual-Platform Mobile App Engineering'
    },
    uiux: {
      part1: 'UI/UX ·',
      part2: 'Figma',
      ariaFull: 'UI/UX Product & Figma Design Systems'
    },
    api: {
      part1: 'API',
      part2: 'Integration',
      ariaFull: 'Custom API & Payment Bridge Sync'
    }
  };

  function buildKineticPartHtml(text, partClass, startIndex) {
    var words = String(text || '').trim().split(/\s+/).filter(Boolean);
    var charCursor = startIndex || 0;
    var maxWordLen = 0;
    var wordsHtml = words.map(function (word, wIdx) {
      if (word.length > maxWordLen) maxWordLen = word.length;
      var charsHtml = '';
      for (var c = 0; c < word.length; c++) {
        var ch = word.charAt(c);
        var up = ch.toUpperCase();
        var vowelAttr = (up === 'A' || up === 'E' || up === 'I' || up === 'O' || up === 'U') ? up : 'C';
        charsHtml +=
          '<span class="rs-kb-char-slot" data-rs-kb-slot-char data-rs-ci="' + charCursor + '" style="--rs-ci:' + charCursor + ';">' +
            '<span class="rs-kb-char" data-vowel="' + vowelAttr + '" style="--rs-ci:' + charCursor + ';--rs-wi:' + wIdx + ';">' + escapeHtml(ch) + '</span>' +
          '</span>';
        charCursor += 1;
      }
      return '<span class="rs-kb-word ' + partClass + '" style="--rs-wi:' + wIdx + ';">' + charsHtml + '</span>';
    }).join('');
    return {
      html: wordsHtml,
      nextIndex: charCursor,
      maxWordLen: maxWordLen
    };
  }

  function attachKineticScrollRunway(section) {
    if (!section || section._rsKbScrollBound) return;
    section._rsKbScrollBound = true;

    var charSlots = [];
    var targetProgress = REDUCED_MOTION ? 1 : 0;
    var smoothedProgress = REDUCED_MOTION ? 1 : 0;
    var animFrameId = null;
    var cachedHeight = section.offsetHeight || Math.round((window.innerHeight || 900) * 2.05);

    function refreshSlots() {
      charSlots = Array.prototype.slice.call(section.querySelectorAll('[data-rs-kb-slot-char]'));
      applyProgress(smoothedProgress);
    }

    function computeTargetProgress() {
      if (REDUCED_MOTION) return 1;
      var rect = section.getBoundingClientRect();
      var vh = Math.max(1, window.innerHeight || 900);
      if (window.innerWidth >= 1024) {
        var h = cachedHeight || Math.round(vh * 2.05);
        var startY = vh * 0.86;
        var endY = -(h - vh) + 76;
        var span = Math.max(1, startY - endY);
        return Math.max(0, Math.min(1, (startY - rect.top) / span));
      }
      var mStartY = vh * 0.94;
      var mEndY = vh * 0.34;
      var mSpan = Math.max(1, mStartY - mEndY);
      return Math.max(0, Math.min(1, (mStartY - rect.top) / mSpan));
    }

    function applyProgress(p) {
      if (!charSlots.length) return;
      if (REDUCED_MOTION) {
        charSlots.forEach(function (el) {
          el.style.transform = '';
          el.style.opacity = '1';
        });
        section.setAttribute('data-rs-kb-settled', '1');
        return;
      }

      var isDesktop = (window.innerWidth || 1280) >= 1024;
      var riseDistance = isDesktop ? Math.round(Math.max(170, Math.min(270, (window.innerHeight || 900) * 0.28))) : 94;
      var entranceEnd = isDesktop ? 0.68 : 0.92;
      var slotSpan = isDesktop ? 0.22 : 0.28;
      var count = charSlots.length;
      var stepDelay = count > 1 ? Math.max(0, (entranceEnd - slotSpan) / (count - 1)) : 0;

      for (var i = 0; i < count; i++) {
        var slot = charSlots[i];
        var start = i * stepDelay;
        var u = Math.max(0, Math.min(1, (p - start) / slotSpan));
        var ease = 1 - Math.pow(1 - u, 2.8);
        var yPx = riseDistance * (1 - ease);
        var alpha = u <= 0 ? 0 : Math.min(1, u * 1.65);

        slot.style.transform = 'translate3d(0,' + yPx.toFixed(2) + 'px,0)';
        slot.style.opacity = alpha.toFixed(3);
      }

      if (p >= entranceEnd - 0.02) {
        section.setAttribute('data-rs-kb-settled', '1');
      } else {
        section.setAttribute('data-rs-kb-settled', '0');
      }
    }

    function tickSmoothScroll() {
      animFrameId = null;
      var diff = targetProgress - smoothedProgress;
      if (Math.abs(diff) < 0.0006) {
        smoothedProgress = targetProgress;
        applyProgress(smoothedProgress);
        return;
      }
      smoothedProgress += diff * 0.16;
      applyProgress(smoothedProgress);
      animFrameId = window.requestAnimationFrame(tickSmoothScroll);
    }

    function scheduleUpdate() {
      targetProgress = computeTargetProgress();
      if (!animFrameId && typeof window.requestAnimationFrame === 'function') {
        animFrameId = window.requestAnimationFrame(tickSmoothScroll);
      } else if (!animFrameId) {
        smoothedProgress = targetProgress;
        applyProgress(smoothedProgress);
      }
    }

    function fitKineticHeading() {
      var headingEl = section.querySelector('[data-rs-kb-heading]');
      if (!headingEl) return;

      var availW = Math.max(200, (headingEl.clientWidth || section.clientWidth || (window.innerWidth || 1280)) - 48);
      var isMobile = (window.innerWidth || 1280) < 640;
      var topRow = section.querySelector('[data-rs-kb-row-top]');
      var subRow = section.querySelector('[data-rs-kb-row-sub]');

      if (topRow && subRow) {
        section.style.setProperty('--rs-kb-fit-top', '1');
        section.style.setProperty('--rs-kb-fit-sub', '1');
        var topW = isMobile ? Math.max(topRow.scrollWidth || 0, headingEl.scrollWidth || 0) : (topRow.scrollWidth || 0);
        if (topW > 0) {
          var rTop = availW / topW;
          section.style.setProperty('--rs-kb-fit-top', (isMobile ? Math.min(1.06, rTop) : Math.max(0.65, Math.min(1.18, rTop))).toFixed(4));
        }
        var subW = isMobile ? Math.max(subRow.scrollWidth || 0, headingEl.scrollWidth || 0) : (subRow.scrollWidth || 0);
        if (subW > 0) {
          var rSub = availW / subW;
          section.style.setProperty('--rs-kb-fit-sub', (isMobile ? Math.min(1, rSub) : Math.max(0.62, Math.min(1.16, rSub))).toFixed(4));
        }
        return;
      }

      var rowEl = section.querySelector('.rs-kb-row');
      if (!rowEl) return;

      section.style.setProperty('--rs-kb-fit', '1');
      var measuredW = isMobile ? Math.max(rowEl.scrollWidth || 0, headingEl.scrollWidth || 0) : (rowEl.scrollWidth || 0);

      if (measuredW > 0) {
        var ratio = availW / measuredW;
        var clamped = isMobile ? Math.min(1, ratio) : Math.max(0.62, Math.min(1.08, ratio));
        section.style.setProperty('--rs-kb-fit', clamped.toFixed(4));
      }
    }

    function onResize() {
      cachedHeight = section.offsetHeight || Math.round((window.innerHeight || 900) * 2.05);
      fitKineticHeading();
      scheduleUpdate();
    }

    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    if (document.fonts && document.fonts.ready && typeof document.fonts.ready.then === 'function') {
      document.fonts.ready.then(function () {
        fitKineticHeading();
      });
    }

    section._rsKbRefreshSlots = refreshSlots;
    section._rsKbScheduleUpdate = scheduleUpdate;
    section._rsKbFitHeading = fitKineticHeading;

    targetProgress = computeTargetProgress();
    smoothedProgress = targetProgress;
    fitKineticHeading();
    refreshSlots();
  }

  function ensureKineticBannerElement(service) {
    var section = document.getElementById('rs-service-kinetic-banner');
    var copy = SERVICE_KINETIC_COPY[service] || SERVICE_KINETIC_COPY.web;
    if (!section) {
      var footerEl = document.querySelector('footer');
      var mainEl = document.querySelector('main');
      if (!footerEl && !mainEl) return null;
      section = document.createElement('section');
      section.id = 'rs-service-kinetic-banner';
      section.className = 'rs-kb-section';
      if (mainEl) {
        mainEl.appendChild(section);
      } else if (footerEl && footerEl.parentNode) {
        footerEl.parentNode.insertBefore(section, footerEl);
      }
    }
    section.classList.add('rs-kb-section');
    if (!section.querySelector('[data-rs-kb-heading]')) {
      section.innerHTML =
        '<div class="rs-kb-sticky" data-rs-kb-sticky>' +
          '<div class="rs-kb-bg-layer" data-rs-kb-bg-a style="opacity:1;"></div>' +
          '<div class="rs-kb-bg-layer" data-rs-kb-bg-b style="opacity:0;"></div>' +
          '<div class="rs-kb-scrim" aria-hidden="true"></div>' +
          '<div class="rs-kb-inner">' +
            '<h2 class="rs-kb-heading" data-rs-kb-heading aria-label="' + escapeHtml(copy.ariaFull || (copy.part1 + ' ' + copy.part2)) + '"></h2>' +
          '</div>' +
        '</div>';
    }
    attachKineticScrollRunway(section);
    return section;
  }

  function syncKineticFooterBanner(opts) {
    opts = opts || {};
    var service = opts.service || detectService();
    var copy = SERVICE_KINETIC_COPY[service] || SERVICE_KINETIC_COPY.web;
    var section = ensureKineticBannerElement(service);
    if (!section) return;

    var part1 = String(opts.part1 || copy.part1).trim();
    var part2 = String(opts.dynamicTool || copy.part2).trim();
    var isStacked = Boolean(opts.stacked || copy.stacked);
    var fullText = part1 + ' ' + part2;
    var maxWordLen = Math.max(
      1,
      part1.split(/\s+/).reduce(function (m, w) { return Math.max(m, w.length); }, 0),
      part2.split(/\s+/).reduce(function (m, w) { return Math.max(m, w.length); }, 0)
    );
    var subWordMax = Math.max(
      4,
      part2.split(/\s+/).reduce(function (m, w) { return Math.max(m, w.length); }, 0)
    );

    section.style.setProperty('--rs-kb-len', String(Math.max(10, fullText.length)));
    section.style.setProperty('--rs-kb-wmax', String(Math.max(6, maxWordLen)));
    section.style.setProperty('--rs-kb-top-len', String(Math.max(6, part1.length)));
    section.style.setProperty('--rs-kb-sub-len', String(Math.max(10, part2.length)));
    section.style.setProperty('--rs-kb-sub-wmax', String(subWordMax));

    var headingEl = section.querySelector('[data-rs-kb-heading]');
    if (headingEl) {
      var renderedKey = headingEl.getAttribute('data-rs-kb-key') || '';
      var nextKey = (isStacked ? 'STACK:' : 'LINE:') + fullText;
      headingEl.classList.toggle('rs-kb-is-stacked', isStacked);
      if (renderedKey !== nextKey) {
        var r1 = buildKineticPartHtml(part1, 'rs-kb-word-primary', 0);
        var r2 = buildKineticPartHtml(part2, 'rs-kb-word-accent', r1.nextIndex);
        if (isStacked) {
          headingEl.innerHTML =
            '<span class="rs-kb-stack" aria-hidden="true">' +
              '<span class="rs-kb-row rs-kb-row-stack-top" data-rs-kb-row-top>' + r1.html + '</span>' +
              '<span class="rs-kb-row rs-kb-row-stack-sub" data-rs-kb-row-sub>' + r2.html + '</span>' +
            '</span>';
        } else {
          headingEl.innerHTML = '<span class="rs-kb-row" aria-hidden="true">' + r1.html + r2.html + '</span>';
        }
        headingEl.setAttribute('aria-label', copy.ariaFull || fullText);
        headingEl.setAttribute('data-rs-kb-key', nextKey);
        if (typeof section._rsKbFitHeading === 'function') {
          section._rsKbFitHeading();
          if (typeof window.requestAnimationFrame === 'function') {
            window.requestAnimationFrame(function () { section._rsKbFitHeading(); });
          }
        }
        if (typeof section._rsKbRefreshSlots === 'function') {
          section._rsKbRefreshSlots();
        }
      }
      if (!REDUCED_MOTION) {
        headingEl.classList.remove('is-pulsing');
        if (typeof headingEl.offsetWidth === 'number') { void headingEl.offsetWidth; }
        headingEl.classList.add('is-pulsing');
      }
    }

    var isDark = Boolean(opts.isDark);
    section.setAttribute('data-rs-kb-dark', isDark ? '1' : '0');

    var bgA = section.querySelector('[data-rs-kb-bg-a]');
    var bgB = section.querySelector('[data-rs-kb-bg-b]');
    var nextBg = opts.bgGradient || (isDark
      ? 'linear-gradient(135deg, #0A0D12 0%, #12161E 60%, #191C21 100%)'
      : 'linear-gradient(118deg, #FFFFFF 0%, #F4FBF8 55%, #E6F4EA 100%)');

    section.style.background = nextBg;

    if (bgA && bgB) {
      var slot = section.getAttribute('data-rs-kb-slot') || '0';
      if (slot === '0') {
        bgB.style.background = nextBg;
        bgB.style.opacity = '1';
        bgA.style.opacity = '0';
        section.setAttribute('data-rs-kb-slot', '1');
      } else {
        bgA.style.background = nextBg;
        bgA.style.opacity = '1';
        bgB.style.opacity = '0';
        section.setAttribute('data-rs-kb-slot', '0');
      }
    }

    var brand = opts.accentColor || opts.brandColor || '#00A878';
    var kicker = opts.kickerColor || opts.brandColor || '#006C4C';
    section.style.setProperty('--rs-kb-ink', isDark ? '#FFFFFF' : '#0A0D12');
    section.style.setProperty('--rs-kb-accent', isDark ? brand : kicker);
    section.style.setProperty('--rs-kb-vowel', isDark ? brand : (opts.brandColor || kicker));
    section.style.setProperty('--rs-kb-brand', brand);
  }

  function injectStyles() {
    if (document.getElementById('rs-hero-workbench-styles')) return;
    var style = document.createElement('style');
    style.id = 'rs-hero-workbench-styles';
    style.textContent = [
      '/* Shared Soft Mint Mist Default for Precision Emerald Studio */',
      '.rs-hero-studio{position:relative;overflow:hidden;background:linear-gradient(122deg,#FFFFFF 0%,#F4FBF8 52%,#E6F4EA 100%);color:#0A0D12 !important;border-bottom:none !important;padding:24px 0 0 !important;display:flex;flex-direction:column;}',
      '@media(min-width:1024px){.rs-hero-studio{min-height:max(620px,calc(100vh - 76px));justify-content:center;padding:30px 0 34px !important;}}',

      '/* Web, Brand, Marketing, AI, Motion, App & UI/UX Full-Screen Dynamic Canvas */',
      '.rs-hero-web-dynamic, .rs-hero-brand-dynamic, .rs-hero-mkt-dynamic, .rs-hero-ai-dynamic, .rs-hero-motion-dynamic, .rs-hero-app-dynamic, .rs-hero-uiux-dynamic{background:var(--rs-web-bg,linear-gradient(118deg,#FFFFFF 0%,#F4FBF8 48%,#E6F4EA 100%)) !important;}',
      '@media(min-width:1024px){.rs-hero-ai-dynamic{min-height:max(690px,calc(100vh - 76px)) !important;}.rs-hero-motion-dynamic{min-height:max(680px,calc(100vh - 76px)) !important;}.rs-hero-app-dynamic,.rs-hero-uiux-dynamic{min-height:max(670px,calc(100vh - 76px)) !important;}}',
      '.rs-web-bg-layer{position:absolute;inset:0;z-index:0;pointer-events:none;transition:opacity .7s cubic-bezier(.16,1,.3,1);will-change:opacity;}',
      '.rs-web-cursor-glow{position:absolute;width:580px;height:580px;border-radius:9999px;pointer-events:none;z-index:2;transform:translate3d(-50%,-50%,0);background:radial-gradient(circle,var(--rs-web-spot,rgba(0,168,120,0.09)) 0%,rgba(255,255,255,0.04) 34%,transparent 68%);opacity:0.65;transition:background .65s ease;will-change:transform;}',
      '.rs-hero-motion-dynamic .rs-web-cursor-glow, .rs-hero-app-dynamic .rs-web-cursor-glow, .rs-hero-uiux-dynamic .rs-web-cursor-glow{left:0 !important;top:0 !important;}',
      '.rs-web-logo-watermark{position:absolute;right:4%;top:50%;transform:translate3d(0,-50%,0);font-size:clamp(190px,24vw,330px);line-height:1;opacity:0.06;pointer-events:none;z-index:2;transition:color .65s ease;color:var(--rs-web-brand,#00A878);}',
      '.rs-hero-ai-dynamic .rs-web-logo-watermark{opacity:0.045;}',
      '.rs-hero-motion-dynamic .rs-web-logo-watermark{opacity:0.04;}',
      '.rs-hero-app-dynamic .rs-web-logo-watermark, .rs-hero-uiux-dynamic .rs-web-logo-watermark{opacity:0.055;}',

      '/* Full-Screen Open Web Code + Unboxed Floating Output (Single Top-to-Bottom Stream) */',
      '.rs-web-fs-stage{position:relative;width:100%;z-index:3;padding:44px 16px 24px;display:grid;grid-template-columns:1fr;gap:22px;align-items:start;}',
      '@media(min-width:1024px){.rs-web-fs-stage{padding:26px 46px 22px 39%;grid-template-columns:1.22fr 0.78fr;gap:34px;min-height:480px;}}',
      '.rs-web-ghost-wrap{position:relative;width:100%;}',
      '.rs-web-ghost-spacer{visibility:hidden;pointer-events:none;margin:0;white-space:pre-wrap;word-break:break-word;font-family:inherit;font-size:inherit;line-height:inherit;}',
      '.rs-web-ghost-live{position:absolute;inset:0;margin:0;white-space:pre-wrap;word-break:break-word;font-family:inherit;font-size:inherit;line-height:inherit;}',
      '.rs-web-ghost-live code{font-family:inherit;font-size:inherit;line-height:inherit;}',
      '.rs-web-code-primary{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11.6px;line-height:1.48;color:#0A0D12;font-weight:600;}',
      '.rs-web-output-layer{display:flex;flex-direction:column;gap:14px;padding-top:34px;}',
      '.rs-web-output-layer .rs-fs-block{transform:none !important;transition:opacity .48s ease !important;}',

      '/* Full-Screen Open Brand, Marketing, AI & Motion Studios */',
      '.rs-brand-fs-stage, .rs-mkt-fs-stage{position:relative;width:100%;z-index:3;padding:44px 16px 24px;display:grid;grid-template-columns:1fr;gap:22px;align-items:center;}',
      '.rs-ai-fs-stage{position:relative;width:100%;z-index:3;padding:38px 14px 20px;display:flex;flex-direction:column;gap:10px;justify-content:center;}',
      '@media(min-width:1024px){.rs-brand-fs-stage, .rs-mkt-fs-stage{padding:30px 46px 26px 39%;grid-template-columns:1.02fr 0.98fr;gap:32px;min-height:480px;}.rs-ai-fs-stage{padding:20px 30px 18px 36%;min-height:590px;}}',
      '/* Full-Screen Motion Studio (100% Inset-0 Background, Theme-Colored Editorial Typography, Minimal Bar) */',
      '.rs-hero-studio.rs-hero-motion-dynamic{justify-content:center !important;padding:24px 0 26px !important;}',
      '@media(min-width:1024px){.rs-hero-studio.rs-hero-motion-dynamic{min-height:max(680px,calc(100vh - 76px)) !important;padding:28px 0 34px !important;}}',
      '.rs-hero-motion-dynamic .rs-hero-studio-inner{max-width:1600px !important;padding:0 16px !important;z-index:5 !important;pointer-events:none;}',
      '.rs-hero-motion-dynamic .rs-hero-studio-inner .lg\\:col-span-4,.rs-hero-motion-dynamic .rs-hero-studio-inner a,.rs-hero-motion-dynamic .rs-hero-studio-inner button{pointer-events:auto;}',
      '@media(min-width:640px){.rs-hero-motion-dynamic .rs-hero-studio-inner{padding:0 28px !important;}}',
      '@media(min-width:1024px){.rs-hero-motion-dynamic .rs-hero-studio-inner{padding:0 48px !important;}}',
      '.rs-mot-bg-artwork{position:relative;order:2;width:100%;height:clamp(220px,52vw,310px);overflow:hidden;pointer-events:none;z-index:1;}',
      '.rs-mot-bg-img{position:relative;width:100%;height:100%;overflow:hidden;}',
      '.rs-mot-work-frame{position:relative;width:100%;height:100%;overflow:hidden;}',
      '.rs-mot-vignette{position:absolute;inset:0;pointer-events:none;z-index:7;background:radial-gradient(ellipse 64% 85% at 18% 50%,rgba(10,13,18,0.82) 0%,rgba(10,13,18,0.46) 52%,rgba(10,13,18,0.14) 100%);transition:opacity .45s ease;}',
      '@media(max-width:1023px){.rs-mot-vignette{display:none;}.rs-hero-motion-dynamic .rs-fs-backdrop{display:flex;flex-direction:column;gap:10px;padding:12px 16px 20px;min-height:0;}.rs-mot-right-ui{display:contents;}.rs-mot-stage-mid{display:none;}.rs-mot-stage-mid.is-lottie{display:flex !important;order:2;position:relative;z-index:4;min-height:190px;margin:4px 0;}.rs-mot-minimal-bar{order:3;z-index:5;position:relative;padding:6px 0;justify-content:flex-start;}}',
      '@media(min-width:1024px){.rs-mot-bg-artwork{position:absolute;order:0;inset:0;width:100%;height:100%;}.rs-mot-bg-img{position:absolute;inset:0;width:100%;height:100%;}.rs-mot-work-frame{position:absolute;inset:0;width:100%;height:100%;}.rs-mot-right-ui{position:absolute;inset:0;padding:18px 38px 18px 34%;min-height:0;display:flex;flex-direction:column;justify-content:flex-end;z-index:4;pointer-events:none;}.rs-mot-right-ui button,.rs-mot-right-ui [data-rs-mot-zone],.rs-mot-right-ui [data-rs-mot-beat]{pointer-events:auto;}}',
      '.rs-mot-bg-img img{display:block;width:100%;height:100%;user-select:none;-webkit-user-drag:none;}',
      '.rs-hero-motion-dynamic h1,.rs-hero-motion-dynamic [data-srv-i18n="heroKicker"],.rs-hero-motion-dynamic [data-srv-i18n="heroDesc"],.rs-hero-motion-dynamic .rs-mot-hero-accent,.rs-hero-motion-dynamic [data-rs-back-btn]{transition:color .45s ease,border-color .45s ease,background-color .45s ease;}',
      '.rs-hero-motion-dynamic[data-rs-mot-dark="1"] [data-srv-i18n="heroKicker"]{color:var(--rs-mot-accent,#00A878) !important;text-shadow:0 2px 14px rgba(0,0,0,0.85);}',
      '.rs-hero-motion-dynamic[data-rs-mot-dark="1"] h1{color:#FFFFFF !important;text-shadow:0 3px 22px rgba(0,0,0,0.88);}',
      '.rs-hero-motion-dynamic .rs-mot-hero-accent{color:var(--rs-mot-accent,#006C4C);}',
      '.rs-hero-motion-dynamic[data-rs-mot-dark="1"] [data-srv-i18n="heroDesc"]{color:rgba(244,251,248,0.92) !important;text-shadow:0 2px 14px rgba(0,0,0,0.85);}',
      '.rs-hero-motion-dynamic[data-rs-mot-dark="1"] nav[aria-label="Breadcrumb"],.rs-hero-motion-dynamic[data-rs-mot-dark="1"] nav[aria-label="Breadcrumb"] a{color:rgba(226,232,240,0.82) !important;}',
      '.rs-hero-motion-dynamic[data-rs-mot-dark="1"] [data-srv-i18n="breadcrumb"]{color:var(--rs-mot-accent,#00A878) !important;}',
      '.rs-hero-motion-dynamic[data-rs-mot-dark="1"] [data-rs-back-btn]{background:rgba(10,13,18,0.72) !important;border-color:rgba(255,255,255,0.24) !important;color:#FFFFFF !important;}',
      '.rs-hero-motion-dynamic[data-rs-mot-dark="1"] a[href="#service-stickers-runway"]{background:rgba(10,13,18,0.72) !important;border-color:var(--rs-mot-accent,#00A878) !important;color:#FFFFFF !important;}',
      '.rs-hero-motion-dynamic[data-rs-mot-dark="1"] a[href="#service-stickers-runway"] i{color:var(--rs-mot-accent,#00A878) !important;}',
      '.rs-mot-minimal-bar{display:flex;flex-wrap:wrap;align-items:center;justify-content:flex-end;gap:8px 18px;padding:6px 0;}',
      '.rs-mot-tab{background:transparent;border:none;border-bottom:2px solid transparent;padding:2px 0 4px;font-family:"Plus Jakarta Sans",sans-serif;font-size:11.5px;font-weight:700;color:rgba(255,255,255,0.65);text-shadow:0 1px 6px rgba(0,0,0,0.85);cursor:pointer;transition:color .2s ease,border-color .2s ease;white-space:nowrap;}',
      '.rs-mot-tab:hover{color:#FFFFFF;}',
      '.rs-mot-tab.is-active{color:#FFFFFF;font-weight:800;border-bottom-color:var(--rs-mot-accent,#00A878);}',
      '.rs-hero-motion-dynamic:not([data-rs-mot-dark="1"]) .rs-mot-tab{color:rgba(10,13,18,0.62);text-shadow:none;}',
      '.rs-hero-motion-dynamic:not([data-rs-mot-dark="1"]) .rs-mot-tab:hover,.rs-hero-motion-dynamic:not([data-rs-mot-dark="1"]) .rs-mot-tab.is-active{color:#0A0D12;}',
      '.rs-mot-stage-mid{position:relative;flex:1;min-height:220px;}',
      '.rs-mot-zone{position:absolute;cursor:pointer;background:transparent;border:none;outline:none;z-index:4;}',
      '.rs-mot-zone::before,.rs-mot-zone::after{content:"";position:absolute;width:13px;height:13px;opacity:0;pointer-events:none;transition:opacity .2s ease;}',
      '.rs-mot-zone::before{top:6px;left:6px;border-top:2px solid var(--rs-mot-accent,#00A878);border-left:2px solid var(--rs-mot-accent,#00A878);}',
      '.rs-mot-zone::after{bottom:6px;right:6px;border-bottom:2px solid var(--rs-mot-accent,#00A878);border-right:2px solid var(--rs-mot-accent,#00A878);}',
      '.rs-mot-zone:hover::before,.rs-mot-zone:hover::after,.rs-mot-zone.is-active::before,.rs-mot-zone.is-active::after{opacity:0.9;}',
      '@keyframes rsMotClickPing{0%{transform:translate3d(-50%,-50%,0) scale(0.25);opacity:0.95;}100%{transform:translate3d(-50%,-50%,0) scale(2.6);opacity:0;}}',
      '.rs-mot-click-ping{position:absolute;width:42px;height:42px;border-radius:999px;border:2px solid #FFFFFF;pointer-events:none;z-index:20;animation:rsMotClickPing .5s ease-out forwards;}',
      '@keyframes rsMotPlayheadSweep{0%{transform:translate3d(0,0,0);}100%{transform:translate3d(380px,0,0);}}',
      '.rs-mot-playhead-beam{position:absolute;top:0;bottom:0;left:22%;width:2px;background:#00A878;pointer-events:none;z-index:6;transition:transform .24s linear;will-change:transform;}',
      '.rs-mot-playhead-beam::before{content:"";position:absolute;top:-5px;left:-4.5px;border-left:5.5px solid transparent;border-right:5.5px solid transparent;border-top:7px solid #00A878;}',
      '.rs-mot-vu-bar{width:5px;border-radius:1.5px;transform-origin:bottom;transition:transform .22s linear;will-change:transform;}',
      '@keyframes rsMotKenBurns{0%{transform:scale(1.03) translate3d(-1.5%,0,0);}50%{transform:scale(1.22) translate3d(1.5%,-1%,0);}100%{transform:scale(1.06) translate3d(0,0,0);}}',
      '.rs-mot-kenburns{animation:rsMotKenBurns 7.5s ease-in-out infinite alternate;will-change:transform;}',
      '.rs-mot-wipe-top{position:absolute;inset:0;overflow:hidden;pointer-events:none;will-change:transform;z-index:3;}',
      '.rs-mot-wipe-seam{position:absolute;top:0;bottom:0;left:45%;width:2px;background:#FFFFFF;pointer-events:none;z-index:6;transition:transform .35s linear;will-change:transform;}',
      '.rs-mot-state-link{background:transparent;border:none;border-bottom:2px solid transparent;padding:3px 2px;font-family:"Inter",system-ui,sans-serif;font-size:11.5px;font-weight:700;color:rgba(10,13,18,0.65);cursor:pointer;transition:color .2s ease,border-color .2s ease;white-space:nowrap;}',
      '.rs-mot-state-link:hover{color:#0A0D12;}',
      '.rs-mot-state-link.is-active{color:#0A0D12;font-weight:800;border-bottom-color:var(--rs-web-brand,#00A878);}',
      '.rs-mot-blender-split{display:grid;grid-template-columns:1fr 1fr;height:100%;width:100%;}',
      '.rs-mot-lottie-open{display:grid;grid-template-columns:1fr;gap:18px;align-items:center;width:100%;height:100%;}',
      '@media(min-width:768px){.rs-mot-lottie-open{grid-template-columns:0.82fr 1.18fr;gap:26px;}}',
      '@keyframes rsMotKineticSweep{0%{opacity:0;transform:translate3d(-16px,0,0);}18%,100%{opacity:1;transform:translate3d(0,0,0);}}',
      '.rs-mot-kinetic{animation:rsMotKineticSweep .85s ease-out forwards;}',
      '@keyframes rsMotOrbit3d{0%{transform:rotate(0deg) scale(0.95);}50%{transform:rotate(180deg) scale(1.08);}100%{transform:rotate(360deg) scale(0.95);}}',
      '.rs-mot-orbit-spin{animation:rsMotOrbit3d 5.5s linear infinite;will-change:transform;}',
      '@keyframes rsMotPacket{0%{offset-distance:0%;opacity:0;}12%,88%{opacity:1;}100%{offset-distance:100%;opacity:0;}}',
      '@keyframes rsMotCaret{0%,49%{opacity:1;}50%,100%{opacity:0;}}',
      '.rs-mot-caret{animation:rsMotCaret .8s steps(1) infinite;}',
      '@keyframes rsMotTapRipple{0%{transform:scale(0.4);opacity:0.9;}100%{transform:scale(2.1);opacity:0;}}',
      '.rs-mot-tap-ring{animation:rsMotTapRipple 1.4s ease-out infinite;will-change:transform,opacity;}',
      '/* Full-Screen App Development Studio (Background UI + Live Code + Interactive Phone) */',
      '.rs-hero-app-dynamic .rs-app-hero-accent{color:var(--rs-web-brand,#006C4C);transition:color .45s ease;}',
      '.rs-app-bg-art{position:absolute;inset:0;pointer-events:none;z-index:1;overflow:hidden;opacity:0.14;}',
      '.rs-app-bg-art img{width:100%;height:100%;object-fit:cover;object-position:75% center;-webkit-mask-image:linear-gradient(90deg,transparent 0%,rgba(0,0,0,0.18) 38%,rgba(0,0,0,0.85) 100%);mask-image:linear-gradient(90deg,transparent 0%,rgba(0,0,0,0.18) 38%,rgba(0,0,0,0.85) 100%);user-select:none;-webkit-user-drag:none;}',
      '@media(max-width:1023px){.rs-app-bg-art{opacity:0.08;}.rs-app-bg-art img{-webkit-mask-image:none;mask-image:none;}}',
      '.rs-app-fs-stage{position:relative;width:100%;z-index:4;padding:16px 16px 22px;display:flex;flex-direction:column;justify-content:space-between;gap:16px;}',
      '@media(min-width:1024px){.rs-app-fs-stage{height:100%;padding:26px 44px 20px 38%;}}',
      '.rs-app-split{display:grid;grid-template-columns:1fr;gap:20px;align-items:center;flex:1;}',
      '@media(min-width:768px){.rs-app-split{grid-template-columns:1.08fr 0.92fr;gap:24px;}}',
      '@media(min-width:1280px){.rs-app-split{grid-template-columns:1.14fr 0.86fr;gap:34px;}}',
      '.rs-app-code-col{border-left:2.5px solid var(--rs-web-brand,#00A878);padding-left:14px;transition:border-color .45s ease;}',
      '.rs-app-code-pre{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11.6px;line-height:1.54;color:#0A0D12;font-weight:600;}',
      '.rs-app-phone-shell{width:100%;max-width:278px;margin:0 auto;border-radius:34px;padding:7px;background:#0A0D12;box-shadow:0 26px 56px -18px rgba(10,13,18,0.34);transition:transform .35s cubic-bezier(.16,1,.3,1);}',
      '.rs-app-phone-screen{border-radius:27px;background:#FFFFFF;overflow:hidden;display:flex;flex-direction:column;min-height:404px;color:#0A0D12;}',
      '.rs-app-phone-top{height:44px;padding:0 14px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #E2E8F0;flex-shrink:0;}',
      '.rs-app-phone-body{flex:1;padding:13px 14px;display:flex;flex-direction:column;justify-content:space-between;gap:10px;}',
      '.rs-app-phone-cta{min-height:44px;width:100%;border-radius:12px;border:none;color:#FFFFFF;font-size:12.5px;font-weight:800;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:7px;transition:transform .16s ease,background-color .28s ease;}',
      '.rs-app-phone-cta:active{transform:scale(0.97);}',
      '.rs-app-phone-tabs{height:50px;border-top:1px solid #E2E8F0;background:#F4FBF8;display:grid;grid-template-columns:repeat(4,1fr);align-items:center;flex-shrink:0;}',
      '.rs-app-phone-tab-btn{background:transparent;border:none;min-height:44px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;font-size:9.5px;font-weight:700;color:#5C5E65;cursor:pointer;transition:color .2s ease;}',
      '.rs-app-phone-tab-btn.is-active{color:var(--rs-web-brand,#006C4C);font-weight:800;}',
      '.rs-app-minimal-bar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px 16px;padding-top:10px;border-top:1px solid rgba(10,13,18,0.11);}',
      '.rs-app-tabs-row{display:flex;flex-wrap:wrap;align-items:center;gap:8px 16px;}',
      '.rs-app-tab{background:transparent;border:none;border-bottom:2px solid transparent;padding:4px 1px;display:inline-flex;align-items:center;gap:6px;font-family:"Plus Jakarta Sans",sans-serif;font-size:12px;font-weight:700;color:rgba(10,13,18,0.62);cursor:pointer;transition:color .2s ease,border-color .2s ease;white-space:nowrap;}',
      '.rs-app-tab:hover{color:#0A0D12;}',
      '.rs-app-tab.is-active{color:#0A0D12;font-weight:800;border-bottom-color:var(--rs-web-brand,#00A878);}',
      '.rs-app-tab svg{width:15px;height:15px;flex-shrink:0;}',
      '/* Full-Screen UI/UX & Figma Design Systems Studio (Unboxed Real Tool Logos + Open Artboard Canvas) */',
      '.rs-hero-uiux-dynamic .rs-uiux-hero-accent{color:var(--rs-web-brand,#006C4C);transition:color .45s ease;}',
      '.rs-uiux-bg-art{position:absolute;inset:0;pointer-events:none;z-index:1;overflow:hidden;opacity:0.15;transition:opacity .45s ease;}',
      '.rs-uiux-bg-art img{width:100%;height:100%;object-fit:cover;object-position:72% center;-webkit-mask-image:linear-gradient(90deg,transparent 0%,rgba(0,0,0,0.16) 36%,rgba(0,0,0,0.88) 100%);mask-image:linear-gradient(90deg,transparent 0%,rgba(0,0,0,0.16) 36%,rgba(0,0,0,0.88) 100%);user-select:none;-webkit-user-drag:none;}',
      '@media(max-width:1023px){.rs-uiux-bg-art{opacity:0.08;}.rs-uiux-bg-art img{-webkit-mask-image:none;mask-image:none;}}',
      '.rs-uiux-fs-stage{position:relative;width:100%;z-index:4;padding:18px 16px 22px;display:flex;flex-direction:column;justify-content:space-between;gap:14px;}',
      '@media(min-width:1024px){.rs-uiux-fs-stage{height:100%;padding:26px 44px 20px 38%;}}',
      '.rs-uiux-split{display:grid;grid-template-columns:1fr;gap:18px;align-items:center;flex:1;}',
      '@media(min-width:768px){.rs-uiux-split{grid-template-columns:1.08fr 0.92fr;gap:24px;}}',
      '@media(min-width:1280px){.rs-uiux-split{grid-template-columns:1.12fr 0.88fr;gap:30px;}}',
      '.rs-uiux-copy-col{min-width:0;padding:4px 0;}',
      '.rs-uiux-prose-live{font-family:"Inter","Plus Jakarta Sans",sans-serif;font-size:13.2px;line-height:1.68;color:#0A0D12;font-weight:500;}',
      '.rs-uiux-open-canvas{position:relative;display:flex;align-items:center;justify-content:center;padding:8px 0;}',
      '.rs-uiux-artboard{position:relative;width:100%;max-width:440px;height:clamp(240px,34vh,340px);display:flex;align-items:center;justify-content:center;}',
      '.rs-uiux-guide-svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:visible;}',
      '.rs-uiux-emblem-btn{position:relative;z-index:3;width:clamp(112px,11.5vw,148px);height:clamp(112px,11.5vw,148px);display:inline-flex;align-items:center;justify-content:center;background:transparent;border:none;cursor:pointer;padding:0;transition:filter .25s ease;filter:drop-shadow(0 20px 32px rgba(10,13,18,0.16));}',
      '.rs-uiux-emblem-btn:hover{filter:drop-shadow(0 24px 38px rgba(10,13,18,0.24));}',
      '.rs-uiux-emblem-btn svg{width:100%;height:100%;display:block;}',
      '@keyframes rsUiuxDashGlide{from{stroke-dashoffset:24;}to{stroke-dashoffset:0;}}',
      '.rs-uiux-flow-line{stroke-dasharray:6 6;animation:rsUiuxDashGlide 1.6s linear infinite;}',
      '@media(prefers-reduced-motion:reduce){.rs-uiux-flow-line{animation:none !important;}}',
      '@media(max-width:1023px){.rs-ai-top-bar{padding-right:0;}}',
      '.rs-ai-dag-shell{display:flex;flex-direction:column;gap:8px;padding:0;width:100%;}',
      '.rs-ai-dag-bar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px 12px;border-bottom:1px solid rgba(10,13,18,0.12);padding-bottom:6px;}',
      '.rs-ai-svg-canvas{width:100%;height:clamp(280px,49vh,448px);display:block;overflow:visible;}',
      '@media(max-width:640px){.rs-ai-svg-canvas{height:auto;min-height:250px;max-height:330px;}}',
      '.rs-ai-trigger-btn{display:inline-flex;align-items:center;gap:6px;padding:5px 11px;border-radius:7px;background:#0A0D12;color:#FFFFFF;font-family:"Inter",system-ui,sans-serif;font-size:10.5px;font-weight:700;cursor:pointer;border:1px solid rgba(255,255,255,0.18);white-space:nowrap;transition:transform .22s ease,background-color .22s ease,box-shadow .22s ease;}',
      '.rs-ai-trigger-btn:hover{transform:translateY(-1px);background:var(--rs-web-brand,#00A878);color:#0A0D12;box-shadow:0 8px 18px -6px rgba(10,13,18,0.32);}',
      '.rs-ai-trigger-btn.is-running{background:var(--rs-web-brand,#00A878);color:#0A0D12;}',
      '.rs-wf-node{cursor:pointer;opacity:0.36;transition:opacity .55s cubic-bezier(.22,1,.36,1),transform .55s cubic-bezier(.22,1,.36,1),filter .55s ease;transform-box:fill-box;transform-origin:center;}',
      '.rs-wf-node.is-visited{opacity:0.88;}',
      '@keyframes rsWfSoftGlow{0%{transform:scale(1.01);filter:drop-shadow(0 0 6px rgba(255,255,255,0.45));}50%{transform:scale(1.06);filter:drop-shadow(0 0 18px var(--rs-web-brand,#00A878));}100%{transform:scale(1.03);filter:drop-shadow(0 0 10px var(--rs-web-brand,#00A878));}}',
      '.rs-wf-node.is-lit{opacity:1;transform:scale(1.045);animation:rsWfSoftGlow 1.15s cubic-bezier(.22,1,.36,1) forwards;}',
      '.rs-wf-node .rs-wf-pulse-ring{opacity:0;pointer-events:none;transition:opacity .4s ease;}',
      '.rs-wf-node.is-lit .rs-wf-pulse-ring{opacity:1;}',
      '.rs-wf-wire{stroke:rgba(10,13,18,0.20);stroke-opacity:0.34;transition:stroke .55s ease,stroke-opacity .55s ease,stroke-width .55s ease;}',
      '.rs-wf-wire.is-traced{stroke:var(--rs-web-brand,#00A878) !important;stroke-opacity:0.96 !important;stroke-width:2.55 !important;}',
      '.rs-wf-wire.is-traced-ok{stroke:#006C4C !important;stroke-opacity:0.96 !important;stroke-width:2.55 !important;}',
      '.rs-wf-wire.is-flowing{stroke-dasharray:7 5;animation:rsWfDash 1.25s linear infinite;}',
      '@keyframes rsWfDash{from{stroke-dashoffset:24;}to{stroke-dashoffset:0;}}',
      '@keyframes rsWfPulse{0%{transform:scale(0.96);opacity:0.82;}75%{transform:scale(1.22);opacity:0;}100%{transform:scale(1.22);opacity:0;}}',
      '.rs-wf-pulse-ring{transform-box:fill-box;transform-origin:center;animation:rsWfPulse 1.5s cubic-bezier(.16,1,.3,1) infinite;}',
      '.rs-wa-hybrid{display:grid;grid-template-columns:1fr;gap:14px;align-items:center;}',
      '@media(min-width:640px){.rs-wa-hybrid{grid-template-columns:0.92fr 1.08fr;gap:16px;}}',
      '.rs-wa-opt-btn{display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%;text-align:left;padding:10px 14px;border-radius:8px;background:rgba(255,255,255,0.82);border:1px solid rgba(0,168,120,0.28);font-size:12.5px;font-weight:700;color:#0A0D12;cursor:pointer;transition:background-color .2s ease,border-color .2s ease,transform .2s ease;}',
      '.rs-wa-opt-btn:hover{background:#FFFFFF;border-color:#00A878;transform:translateX(2px);}',
      '.rs-wa-opt-btn.is-selected{background:#00A878;color:#0A0D12;border-color:#006C4C;}',
      '.rs-ai-stage-foot{display:grid;grid-template-columns:repeat(2,1fr);gap:8px 10px;padding-top:6px;font-variant-numeric:tabular-nums;}',
      '@media(min-width:640px){.rs-ai-stage-foot{grid-template-columns:repeat(4,1fr);}}',
      '.rs-ai-stage-item{border-top:2px solid rgba(10,13,18,0.16);padding-top:5px;cursor:pointer;transition:border-color .35s ease,opacity .35s ease;opacity:0.62;}',
      '.rs-ai-stage-item.is-done{border-top-color:var(--rs-web-brand,#00A878);opacity:0.92;}',
      '.rs-ai-stage-item.is-active{border-top-color:#0A0D12;opacity:1;}',
      '.rs-brand-pipeline{display:flex;flex-wrap:wrap;gap:6px 14px;margin-bottom:14px;padding-bottom:10px;border-bottom:1px solid rgba(10,13,18,0.12);}',
      '.rs-brand-step-item{display:inline-flex;align-items:center;gap:6px;font-family:"Plus Jakarta Sans",sans-serif;font-size:11.5px;font-weight:700;color:rgba(10,13,18,0.48);transition:color .3s ease,transform .3s ease;}',
      '.rs-brand-step-item.is-current{color:#0A0D12;font-weight:800;transform:translateY(-1px);}',
      '.rs-brand-step-dot{width:7px;height:7px;border-radius:999px;background:rgba(10,13,18,0.22);transition:background-color .3s ease,transform .3s ease;}',
      '.rs-brand-step-item.is-current .rs-brand-step-dot{background:var(--rs-web-brand,#00A878);transform:scale(1.3);box-shadow:0 0 0 3px rgba(255,255,255,0.65);}',
      '.rs-brand-craft-visual{display:flex;align-items:center;justify-content:center;padding:8px 0;min-height:230px;}',
      '.rs-mkt-telemetry-col{display:flex;flex-direction:column;gap:14px;padding:6px 0;}',
      '.rs-mkt-tabs{display:flex;flex-wrap:wrap;gap:6px 14px;margin-bottom:12px;padding-bottom:8px;border-bottom:1px solid rgba(10,13,18,0.12);}',
      '.rs-mkt-tab{background:transparent;border:none;border-bottom:2px solid transparent;padding:2px 0 4px;font-family:"Plus Jakarta Sans",sans-serif;font-size:11.5px;font-weight:700;color:rgba(10,13,18,0.52);cursor:pointer;transition:color .2s ease,border-color .2s ease;white-space:nowrap;display:inline-flex;align-items:center;gap:5px;}',
      '.rs-mkt-tab:hover{color:#0A0D12;}',
      '.rs-mkt-tab.is-active{color:#0A0D12;font-weight:800;border-bottom-color:var(--rs-web-brand,#00A878);}',
      '.rs-mkt-col-bar{transform:scaleY(0.08);transform-origin:bottom;transition:transform 1.05s cubic-bezier(.16,1,.3,1);will-change:transform;}',
      '.rs-mkt-col-bar.is-grown{transform:scaleY(1);}',
      '.rs-mkt-h-bar{transform:scaleX(0.06);transform-origin:left;transition:transform 1.05s cubic-bezier(.16,1,.3,1);will-change:transform;}',
      '.rs-mkt-h-bar.is-grown{transform:scaleX(1);}',
      '@keyframes rsTikTokWave{0%,100%{transform:scaleY(0.38);}50%{transform:scaleY(1);}}',
      '.rs-tiktok-split{display:grid;grid-template-columns:118px 1fr;gap:18px;align-items:center;}',
      '@media(max-width:420px){.rs-tiktok-split{grid-template-columns:1fr;gap:14px;}}',
      '.rs-mkt-wave{transform-origin:center;animation:rsTikTokWave 1.15s ease-in-out infinite;}',
      '.rs-brand-draw{stroke-dasharray:680;stroke-dashoffset:680;transition:stroke-dashoffset 1.35s cubic-bezier(.22,1,.36,1);}',
      '.rs-brand-draw.is-drawn{stroke-dashoffset:0;}',
      '.rs-brand-fade-in{opacity:0;transform:translateY(8px);transition:opacity .45s ease,transform .45s ease;}',
      '.rs-brand-fade-in.is-shown{opacity:1;transform:none;}',
      '@keyframes rsSpinSlow{to{transform:rotate(360deg);}}',
      '.rs-spin-slow{animation:rsSpinSlow 18s linear infinite;transform-origin:center;}',

      '/* Open Floating Hero Copy */',
      '.rs-hero-studio-inner{position:relative;z-index:5;order:1;width:100%;max-width:1600px;margin:0 auto;padding:0 16px;pointer-events:none;}',
      '@media(min-width:640px){.rs-hero-studio-inner{padding:0 28px;}}',
      '@media(min-width:1024px){.rs-hero-studio-inner{padding:0 48px;}}',
      '.rs-hero-studio-inner a,.rs-hero-studio-inner button{pointer-events:auto;}',
      '.rs-hero-studio h1{color:#0A0D12 !important;}',
      '.rs-hero-studio [data-srv-i18n="heroDesc"], .rs-hero-studio [data-bd-i18n="heroDesc"]{color:#5C5E65 !important;}',
      '.rs-hero-studio [data-srv-i18n="heroKicker"], .rs-hero-studio [data-bd-i18n="heroKicker"]{color:var(--rs-wb-kicker,#006C4C) !important;font-weight:700 !important;}',
      '.rs-hero-studio [data-srv-i18n="breadcrumb"], .rs-hero-studio [data-bd-i18n="breadcrumb"]{color:#0A0D12 !important;font-weight:700 !important;}',
      '.rs-hero-studio nav[aria-label="Breadcrumb"]{color:#5C5E65 !important;}',
      '.rs-hero-studio nav[aria-label="Breadcrumb"] a:hover{color:#0A0D12 !important;}',
      '.rs-hero-studio button[data-rs-back-btn]{background:rgba(255,255,255,0.88) !important;border-color:#E2E8F0 !important;color:#0A0D12 !important;}',
      '.rs-hero-studio button[data-rs-back-btn]:hover{border-color:#00A878 !important;background:#FFFFFF !important;}',
      '.rs-hero-studio .rs-btn-gradient{border:1px solid #008860 !important;box-shadow:0 12px 28px -10px rgba(0,168,120,0.34) !important;}',
      '.rs-hero-studio a[href="#service-stickers-runway"], .rs-hero-studio a[href="#brand-stickers-runway"]{background:rgba(255,255,255,0.86) !important;border-color:#E2E8F0 !important;color:#0A0D12 !important;}',
      '.rs-hero-studio a[href="#service-stickers-runway"]:hover, .rs-hero-studio a[href="#brand-stickers-runway"]:hover{background:#FFFFFF !important;border-color:#00A878 !important;}',

      '/* Unboxed Active Logo Trigger Top-Right (No White Card Box) */',
      '.rs-fs-active-clean{position:absolute;top:14px;right:18px;z-index:6;display:inline-flex;align-items:center;gap:9px;padding:6px 4px;background:transparent;border:none;cursor:pointer;transition:opacity .2s ease;}',
      '.rs-fs-active-clean:hover{opacity:0.84;}',
      '@media(min-width:1024px){.rs-fs-active-clean{top:24px;right:46px;}}',

      '/* Legacy v4 classes for API integration stage */',
      '.rs-fs-backdrop{position:relative;order:2;margin-top:20px;min-height:390px;overflow:hidden;background:transparent;}',
      '@media(min-width:1024px){.rs-fs-backdrop{position:absolute;inset:0;z-index:1;margin-top:0;min-height:0;}}',
      '.rs-fs-stage{position:relative;width:100%;height:100%;z-index:2;padding:48px 16px 24px;display:flex;flex-direction:column;justify-content:center;}',
      '@media(min-width:1024px){.rs-fs-stage{padding:44px 44px 28px 42%;}}',
      '.rs-fs-active-badge{position:absolute;top:10px;right:16px;z-index:6;display:inline-flex;align-items:center;gap:8px;padding:7px 14px;border-radius:8px;background:rgba(255,255,255,0.92);border:1px solid #E2E8F0;backdrop-filter:blur(8px);cursor:pointer;}',
      '@media(min-width:1024px){.rs-fs-active-badge{top:22px;right:44px;}}',
      '.rs-fs-open-grid{display:grid;grid-template-columns:1fr;gap:20px;width:100%;align-items:center;}',
      '@media(min-width:768px){.rs-fs-open-grid{grid-template-columns:1fr 1.05fr;gap:26px;}}',
      '.rs-fs-open-code-wrap{padding:4px 2px;}',
      '.rs-fs-code-live{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:13px;line-height:1.72;color:#0A0D12;font-weight:500;white-space:pre-wrap;word-break:break-word;}',
      '.rs-fs-cursor{display:inline-block;width:7px;height:15px;background:#0A0D12;vertical-align:middle;margin-left:2px;animation:rsFsBlink .85s steps(2,start) infinite;}',
      '@keyframes rsFsBlink{to{opacity:0;}}',
      '.rs-fs-live-surface{background:rgba(255,255,255,0.88);backdrop-filter:blur(12px);border:1px solid #E2E8F0;border-radius:12px;padding:16px;display:flex;flex-direction:column;gap:11px;box-shadow:0 24px 52px -18px rgba(10,13,18,0.16);}',
      '.rs-fs-block{opacity:0;transform:translateY(12px);transition:opacity .42s cubic-bezier(.16,1,.3,1),transform .42s cubic-bezier(.16,1,.3,1);}',
      '.rs-fs-block.is-built{opacity:1;transform:translateY(0);}',
      '.rs-fs-nle-wrap{position:relative;display:flex;flex-direction:column;justify-content:flex-end;width:100%;min-height:360px;z-index:2;}',
      '@media(min-width:1024px){.rs-fs-nle-wrap{position:absolute;inset:0;padding-left:41%;}}',
      '.rs-fs-nle-monitor{position:relative;flex:1;min-height:200px;margin:14px 16px 10px;border-radius:10px;overflow:hidden;}',
      '@media(min-width:1024px){.rs-fs-nle-monitor{margin:66px 44px 12px 0;}}',
      '.rs-fs-nle-timeline{background:rgba(255,255,255,0.84);border-top:1px solid #E2E8F0;padding:12px 16px 18px;display:flex;flex-direction:column;gap:7px;position:relative;}',
      '@media(min-width:1024px){.rs-fs-nle-timeline{margin:0 44px 20px 0;border-radius:10px;padding:12px 18px;}}',
      '.rs-fs-playhead{position:absolute;top:0;bottom:0;width:2.5px;background:#00A878;transition:left .18s linear;z-index:4;}',
      '.rs-fs-svg-draw{stroke-dasharray:680;stroke-dashoffset:680;transition:stroke-dashoffset 1.4s cubic-bezier(.22,1,.36,1);}',
      '.rs-fs-svg-draw.is-drawn{stroke-dashoffset:0;}',
      '/* Monumental Edge-to-Edge Hero-Synced Scroll-Choreographed Typography Runway */',
      '.rs-kb-section{position:relative;width:100%;overflow-x:clip;overflow-y:visible;border-top:1px solid #E2E8F0;border-bottom:1px solid #E2E8F0;background:#F4FBF8;transition:border-color .45s ease;}',
      '@media(min-width:1024px){.rs-kb-section{min-height:205vh;}}',
      '.rs-kb-section[data-rs-kb-dark="1"]{border-top-color:#2E3036;border-bottom-color:#2E3036;background:#0A0D12;}',
      '.rs-kb-sticky{position:relative;width:100%;overflow:hidden;}',
      '@media(min-width:1024px){.rs-kb-sticky{position:sticky;top:76px;min-height:calc(100vh - 76px);display:flex;align-items:center;justify-content:center;}}',
      '.rs-kb-bg-layer{position:absolute;inset:0;z-index:0;pointer-events:none;transition:opacity .7s cubic-bezier(.16,1,.3,1);will-change:opacity;}',
      '.rs-kb-scrim{position:absolute;inset:0;z-index:1;pointer-events:none;background:linear-gradient(112deg,rgba(255,255,255,0.78) 0%,rgba(244,251,248,0.62) 55%,rgba(230,244,234,0.44) 100%);transition:background .55s ease;}',
      '.rs-kb-section[data-rs-kb-dark="1"] .rs-kb-scrim{background:radial-gradient(ellipse 75% 95% at 75% 50%,rgba(25,28,33,0.46) 0%,rgba(10,13,18,0.92) 100%);}',
      '.rs-kb-inner{position:relative;z-index:2;width:100%;max-width:none;box-sizing:border-box;margin:0 auto;padding:clamp(34px,4.5vw,64px) clamp(20px,3vw,46px);}',
      '.rs-kb-heading{font-family:"Plus Jakarta Sans",sans-serif;font-weight:800;text-transform:none;letter-spacing:-0.04em;line-height:0.98;font-size:calc(clamp(2.25rem,calc(86vw / (var(--rs-kb-wmax,11) * 0.58)),4.3rem) * var(--rs-kb-fit,1));width:100%;box-sizing:border-box;margin:0;padding:24px 8px 28px;overflow:hidden;}',
      '@media(min-width:640px){.rs-kb-heading{font-size:calc(clamp(3rem,calc(88vw / (var(--rs-kb-len,14) * 0.60)),14.2rem) * var(--rs-kb-fit,1));padding:26px 12px 34px;}}',
      '.rs-kb-row{display:flex;flex-wrap:wrap;align-items:baseline;justify-content:center;gap:0.06em 0.24em;width:100%;}',
      '@media(min-width:640px){.rs-kb-row{flex-wrap:nowrap;justify-content:center;gap:0 0.24em;white-space:nowrap;width:max-content;margin:0 auto;}}',
      '.rs-kb-stack{display:flex;flex-direction:column;align-items:center;gap:clamp(8px,1.4vw,22px);width:100%;}',
      '.rs-kb-heading.rs-kb-is-stacked{font-size:inherit;padding:24px 12px 32px;}',
      '.rs-kb-row-stack-top{font-size:calc(clamp(3.2rem,calc(88vw / (var(--rs-kb-top-len,8) * 0.54)),19rem) * var(--rs-kb-fit-top,1));line-height:0.92;letter-spacing:-0.045em;font-weight:800;}',
      '.rs-kb-row-stack-sub{font-size:calc(clamp(1.35rem,calc(84vw / (var(--rs-kb-sub-wmax,10) * 0.66)),3.4rem) * var(--rs-kb-fit-sub,1));line-height:1.08;letter-spacing:0.07em;font-weight:800;gap:0.12em 0.34em;}',
      '@media(min-width:640px){.rs-kb-row-stack-top{flex-wrap:nowrap;white-space:nowrap;width:max-content;margin:0 auto;}.rs-kb-row-stack-sub{font-size:calc(clamp(1.9rem,calc(88vw / (var(--rs-kb-sub-len,22) * 0.72)),6.6rem) * var(--rs-kb-fit-sub,1));flex-wrap:nowrap;white-space:nowrap;width:max-content;margin:0 auto;gap:0 0.34em;}}',
      '.rs-kb-word{display:inline-flex;flex-wrap:nowrap;white-space:nowrap;align-items:baseline;}',
      '.rs-kb-char-slot{display:inline-block;will-change:transform,opacity;backface-visibility:hidden;}',
      '.rs-kb-char{display:inline-block;color:var(--rs-kb-ink,#0A0D12);transition:color .55s cubic-bezier(.16,1,.3,1);will-change:transform;}',
      '.rs-kb-word-primary .rs-kb-char[data-vowel="A"],.rs-kb-word-primary .rs-kb-char[data-vowel="E"],.rs-kb-word-primary .rs-kb-char[data-vowel="I"],.rs-kb-word-primary .rs-kb-char[data-vowel="O"],.rs-kb-word-primary .rs-kb-char[data-vowel="U"]{color:var(--rs-kb-accent,#006C4C);}',
      '.rs-kb-word-accent .rs-kb-char{color:var(--rs-kb-accent,#006C4C);}',
      '.rs-kb-word-accent .rs-kb-char[data-vowel="A"],.rs-kb-word-accent .rs-kb-char[data-vowel="E"],.rs-kb-word-accent .rs-kb-char[data-vowel="I"],.rs-kb-word-accent .rs-kb-char[data-vowel="O"],.rs-kb-word-accent .rs-kb-char[data-vowel="U"]{color:var(--rs-kb-vowel,#00A878);}',
      '.rs-kb-section[data-rs-kb-dark="1"] .rs-kb-word-accent .rs-kb-char[data-vowel="A"],.rs-kb-section[data-rs-kb-dark="1"] .rs-kb-word-accent .rs-kb-char[data-vowel="E"],.rs-kb-section[data-rs-kb-dark="1"] .rs-kb-word-accent .rs-kb-char[data-vowel="I"],.rs-kb-section[data-rs-kb-dark="1"] .rs-kb-word-accent .rs-kb-char[data-vowel="O"],.rs-kb-section[data-rs-kb-dark="1"] .rs-kb-word-accent .rs-kb-char[data-vowel="U"]{color:#FFFFFF;}',
      '@keyframes rsKbVowelA{0%,100%{transform:translate3d(0,0,0) scale(1);}45%{transform:translate3d(0,-10px,0) scale(1.04);}}',
      '@keyframes rsKbVowelE{0%,100%{transform:translate3d(0,0,0) skewX(0deg);}50%{transform:translate3d(3px,-7px,0) skewX(-5deg);}}',
      '@keyframes rsKbVowelI{0%,100%{transform:translate3d(0,0,0) scaleY(1);}45%{transform:translate3d(0,-9px,0) scaleY(1.06);}}',
      '@keyframes rsKbVowelO{0%,100%{transform:translate3d(0,0,0) rotate(0deg) scale(1);}50%{transform:translate3d(0,-8px,0) rotate(-6deg) scale(1.04);}}',
      '@keyframes rsKbVowelU{0%,100%{transform:translate3d(0,0,0) scale(1);}32%{transform:translate3d(0,3px,0) scale(0.98);}68%{transform:translate3d(0,-9px,0) scale(1.035);}}',
      '@keyframes rsKbConsonant{0%,100%{transform:translate3d(0,0,0);}50%{transform:translate3d(0,-4px,0);}}',
      '.rs-kb-section[data-rs-kb-settled="1"] .rs-kb-char[data-vowel="A"]{animation:rsKbVowelA 3.1s cubic-bezier(.37,0,.63,1) infinite;animation-delay:calc(var(--rs-ci,0) * 65ms);}',
      '.rs-kb-section[data-rs-kb-settled="1"] .rs-kb-char[data-vowel="E"]{animation:rsKbVowelE 3.5s cubic-bezier(.37,0,.63,1) infinite;animation-delay:calc(var(--rs-ci,0) * 65ms);}',
      '.rs-kb-section[data-rs-kb-settled="1"] .rs-kb-char[data-vowel="I"]{animation:rsKbVowelI 2.9s cubic-bezier(.37,0,.63,1) infinite;animation-delay:calc(var(--rs-ci,0) * 65ms);}',
      '.rs-kb-section[data-rs-kb-settled="1"] .rs-kb-char[data-vowel="O"]{animation:rsKbVowelO 3.8s cubic-bezier(.37,0,.63,1) infinite;animation-delay:calc(var(--rs-ci,0) * 65ms);}',
      '.rs-kb-section[data-rs-kb-settled="1"] .rs-kb-char[data-vowel="U"]{animation:rsKbVowelU 3.4s cubic-bezier(.37,0,.63,1) infinite;animation-delay:calc(var(--rs-ci,0) * 65ms);}',
      '.rs-kb-section[data-rs-kb-settled="1"] .rs-kb-char[data-vowel="C"]{animation:rsKbConsonant 4.1s ease-in-out infinite;animation-delay:calc(var(--rs-ci,0) * 65ms);}',
      '@keyframes rsKbSectionFlash{0%{opacity:0.78;transform:translate3d(0,4px,0);}100%{opacity:1;transform:translate3d(0,0,0);}}',
      '.rs-kb-heading.is-pulsing{animation:rsKbSectionFlash .55s cubic-bezier(.16,1,.3,1) forwards;}',
      '@media(prefers-reduced-motion:reduce){.rs-fs-cursor{animation:none !important;}.rs-fs-block,.rs-ai-node{opacity:1 !important;transform:none !important;transition:none !important;}.rs-fs-svg-draw,.rs-brand-draw{stroke-dashoffset:0 !important;transition:none !important;}.rs-brand-fade-in{opacity:1 !important;transform:none !important;transition:none !important;}.rs-mkt-col-bar,.rs-mkt-h-bar{transform:none !important;transition:none !important;}.rs-mkt-wave,.rs-wf-dash-flow,.rs-wf-pulse-ring,.rs-mot-pin,.rs-mot-kinetic{animation:none !important;}.rs-spin-slow{animation:none !important;}.rs-web-cursor-glow{display:none !important;}.rs-kb-section{min-height:auto !important;}.rs-kb-sticky{position:relative !important;top:0 !important;min-height:auto !important;}.rs-kb-char-slot,.rs-kb-char,.rs-kb-heading.is-pulsing{animation:none !important;transform:none !important;opacity:1 !important;}}'
    ].join('');
    document.head.appendChild(style);
  }

  /* --------------------------------------------------------------------------
   * WEB DEVELOPMENT: DYNAMIC BRAND LOGO COLOR + OPEN CODE THEMES
   * ------------------------------------------------------------------------ */
  var WEB_THEMES = [
    {
      tool: 'HTML5',
      icon: 'fa-brands fa-html5',
      brandColor: '#00A878',
      kickerColor: '#006C4C',
      bgGradient: 'linear-gradient(118deg, #FFFFFF 0%, #F4FBF8 44%, #E6F4EA 78%, #D1FAE5 100%)',
      spotColor: 'rgba(0, 168, 120, 0.10)',
      file: 'index.html',
      ambientCode:
        '<!DOCTYPE html>\n' +
        '<html lang="en" dir="ltr">\n' +
        '<head>\n' +
        '  <meta charset="UTF-8" />\n' +
        '  <meta name="viewport" content="width=device-width,initial-scale=1" />\n' +
        '  <title>RanSovie Enterprise Store</title>\n' +
        '  <link rel="preload" href="/app.css" as="style" />\n' +
        '</head>\n' +
        '<body class="production">',
      liveCode:
        '<header class="rs-nav" role="banner">\n' +
        '  <brand href="/">RanSovie Store</brand>\n' +
        '  <nav aria-label="Main">\n' +
        '    <a href="/catalog">Catalog</a>\n' +
        '    <a href="/orders">Orders (14)</a>\n' +
        '    <a href="/cart">Cart (3 Items)</a>\n' +
        '  </nav>\n' +
        '</header>\n' +
        '<section class="hero-store" itemscope>\n' +
        '  <h1>Cloud Commerce Platform</h1>\n' +
        '  <cta href="/checkout">Launch Store →</cta>\n' +
        '</section>',
      edgeLeft:
        '<!-- Schema.org SEO & OpenGraph -->\n' +
        '<meta property="og:type" content="website" />\n' +
        '<link rel="canonical" href="/store" />\n' +
        '<script type="application/ld+json">',
      edgeRight:
        '</main>\n' +
        '<footer class="rs-foot">\n' +
        '  <span>99.98% Edge SLA · HTTPS/3</span>\n' +
        '</footer></body></html>',
      siteTitle: 'Cloud Commerce Platform',
      siteSub: 'Semantic HTML5 structure ready for search indexing & instant conversion.',
      metricA: ['Store Orders', '1,482'],
      metricB: ['DOM Ready', '18ms'],
      metricC: ['SEO Score', '100/100']
    },
    {
      tool: 'CSS3',
      icon: 'fa-brands fa-css3-alt',
      brandColor: '#008860',
      kickerColor: '#006C4C',
      bgGradient: 'linear-gradient(118deg, #F4FBF8 0%, #E6F4EA 44%, #D1FAE5 78%, #A7F3D0 100%)',
      spotColor: 'rgba(0, 168, 120, 0.10)',
      file: 'styles/theme.css',
      ambientCode:
        ':root {\n' +
        '  --grid-cols: 12;\n' +
        '  --surface: #0A0D12;\n' +
        '  --accent-emerald: #00A878;\n' +
        '  --ease: cubic-bezier(0.16, 1, 0.3, 1);\n' +
        '}\n' +
        '@media (min-width: 1024px) {\n' +
        '  .layout { max-width: 1600px; gap: 28px; }\n' +
        '}',
      liveCode:
        '.hero-store {\n' +
        '  display: grid;\n' +
        '  grid-template-columns: 1.2fr 1fr;\n' +
        '  align-items: start;\n' +
        '  gap: 24px;\n' +
        '  color: #0A0D12;\n' +
        '}\n' +
        '.cta-emerald {\n' +
        '  background: #00A878;\n' +
        '  padding: 12px 24px;\n' +
        '  border-radius: 8px;\n' +
        '}',
      edgeLeft:
        '.stat-tabular {\n' +
        '  font-variant-numeric: tabular-nums;\n' +
        '  letter-spacing: -0.02em;\n' +
        '}',
      edgeRight:
        '@keyframes glideIn {\n' +
        '  from { opacity: 0; }\n' +
        '  to   { opacity: 1; }\n' +
        '}',
      siteTitle: 'Fluid 60FPS Grid System',
      siteSub: 'Pixel-locked typography, zero layout shift & crisp desktop/mobile parity.',
      metricA: ['Paint Speed', '0.4s'],
      metricB: ['CLS Shift', '0.000'],
      metricC: ['FPS Lock', '60FPS']
    },
    {
      tool: 'JavaScript',
      icon: 'fa-brands fa-js',
      brandColor: '#008860',
      kickerColor: '#006C4C',
      bgGradient: 'linear-gradient(118deg, #FFFFFF 0%, #F4FBF8 48%, #E6F4EA 82%, #CCFBF1 100%)',
      spotColor: 'rgba(0, 168, 120, 0.10)',
      file: 'src/cartEngine.js',
      ambientCode:
        'const currencyFormat = new Intl.NumberFormat("en-US", {\n' +
        '  style: "currency",\n' +
        '  currency: "USD"\n' +
        '});\n' +
        'const storeState = {\n' +
        '  items: [],\n' +
        '  subtotal: 48920,\n' +
        '  channel: "production"\n' +
        '};',
      liveCode:
        'export const addToCart = async (item) => {\n' +
        '  storeState.items.push(item);\n' +
        '  const res = await fetch("/api/cart", {\n' +
        '    method: "POST",\n' +
        '    body: JSON.stringify(item)\n' +
        '  });\n' +
        '  const { total } = await res.json();\n' +
        '  totalEl.textContent = currencyFormat.format(total);\n' +
        '  liveStatus.textContent = "Synced 200 OK";\n' +
        '  return total;\n' +
        '};',
      edgeLeft:
        'window.addEventListener("storage", () => {\n' +
        '  syncCartBadge(storeState.items.length);\n' +
        '});',
      edgeRight:
        'export function trackConversion(id) {\n' +
        '  navigator.sendBeacon("/api/events", id);\n' +
        '}',
      siteTitle: 'Instant Interactive Checkout',
      siteSub: 'Real-time pricing updates, live filters & zero-reload client state.',
      metricA: ['Live Revenue', '$48,920'],
      metricB: ['Hydration', '9ms'],
      metricC: ['Cart Conv.', '+42%']
    },
    {
      tool: 'Python',
      icon: 'fa-brands fa-python',
      brandColor: '#008860',
      kickerColor: '#006C4C',
      bgGradient: 'linear-gradient(118deg, #F4FBF8 0%, #FFFFFF 44%, #E6F4EA 80%, #D1FAE5 100%)',
      spotColor: 'rgba(0, 168, 120, 0.10)',
      file: 'api/orders.py',
      ambientCode:
        'from fastapi import FastAPI, Depends, HTTPException\n' +
        'from pydantic import BaseModel, Field\n' +
        'from db import postgres_pool\n\n' +
        'class OrderInput(BaseModel):\n' +
        '    sku: str\n' +
        '    qty: int = Field(gt=0)\n' +
        '    total: float\n' +
        'app = FastAPI(title="RanSovie Core API")',
      liveCode:
        '@app.post("/api/checkout")\n' +
        'async def create_order(\n' +
        '    req: OrderInput,\n' +
        '    user = Depends(verify_jwt)\n' +
        '):\n' +
        '    tx = await postgres_pool.insert_order(\n' +
        '        user_id=user.id,\n' +
        '        sku=req.sku,\n' +
        '        amount=req.total\n' +
        '    )\n' +
        '    return {"verified": True, "tx": tx.id}',
      edgeLeft:
        'async def verify_jwt(token: str):\n' +
        '    payload = jwt.decode(token, PUBLIC_KEY)\n' +
        '    return payload["sub"]',
      edgeRight:
        '@app.get("/health")\n' +
        'async def health():\n' +
        '    return {"status": "healthy", "ms": 14}',
      siteTitle: 'High-Speed Python Backend',
      siteSub: 'Validated FastAPI data pipelines & automated invoice webhooks.',
      metricA: ['Throughput', '12k/s'],
      metricB: ['API Latency', '14ms'],
      metricC: ['Validation', '100%']
    },
    {
      tool: 'Node.js',
      icon: 'fa-brands fa-node-js',
      brandColor: '#15803D',
      kickerColor: '#166534',
      bgGradient: 'linear-gradient(118deg, #FFFFFF 0%, #F4FBF8 52%, #E2E8F0 86%, #E6F4EA 100%)',
      spotColor: 'rgba(0, 168, 120, 0.10)',
      file: 'server/orders.ts',
      ambientCode:
        'import express from "express";\n' +
        'import { Pool } from "pg";\n' +
        'import { requireAuth } from "./middleware";\n\n' +
        'const pool = new Pool({ max: 20 });\n' +
        'const app = express();\n' +
        'app.use(express.json());\n' +
        'app.use("/api", requireAuth);',
      liveCode:
        'app.post("/api/orders", async (req, res) => {\n' +
        '  const { sku, total } = req.body;\n' +
        '  const { rows } = await pool.query(\n' +
        '    "INSERT INTO orders(sku, total) VALUES($1,$2) RETURNING id",\n' +
        '    [sku, total]\n' +
        '  );\n' +
        '  await emitWebhook("order.paid", rows[0].id);\n' +
        '  res.status(201).json({\n' +
        '    ok: true,\n' +
        '    orderId: rows[0].id,\n' +
        '    latency: "3.2ms"\n' +
        '  });\n' +
        '});',
      edgeLeft:
        'pool.on("error", (err) => {\n' +
        '  console.error("PG reconnect", err.message);\n' +
        '});',
      edgeRight:
        'app.listen(3000, () => {\n' +
        '  console.log("Cluster listening :3000");\n' +
        '});',
      siteTitle: 'Event-Driven Node & SQL',
      siteSub: 'Persistent PostgreSQL transactions, JWT auth & non-blocking APIs.',
      metricA: ['DB Queries', '3.2ms'],
      metricB: ['Uptime', '99.98%'],
      metricC: ['Pool Sync', 'Active']
    },
    {
      tool: 'React',
      icon: 'fa-brands fa-react',
      brandColor: '#008860',
      kickerColor: '#006C4C',
      bgGradient: 'linear-gradient(118deg, #F4FBF8 0%, #E6F4EA 46%, #D1FAE5 82%, #99F6E4 100%)',
      spotColor: 'rgba(0, 168, 120, 0.10)',
      file: 'components/Storefront.tsx',
      ambientCode:
        'import { Suspense, useMemo } from "react";\n' +
        'import { ProductCard } from "./ProductCard";\n' +
        'import { useLiveCart } from "../hooks/cart";\n\n' +
        'interface StoreProps {\n' +
        '  items: CatalogItem[];\n' +
        '  currency: "USD" | "BDT";\n' +
        '}\n' +
        'export const revalidate = 60;',
      liveCode:
        'export function Storefront({ items }: StoreProps) {\n' +
        '  const { add, count } = useLiveCart();\n' +
        '  const featured = useMemo(() =>\n' +
        '    items.filter(p => p.inStock), [items]\n' +
        '  );\n' +
        '  return (\n' +
        '    <main className="grid-12" data-count={count}>\n' +
        '      {featured.map(p => (\n' +
        '        <ProductCard key={p.id} item={p} onAdd={add} />\n' +
        '      ))}\n' +
        '    </main>\n' +
        '  );\n' +
        '}',
      edgeLeft:
        'export function StoreSkeleton() {\n' +
        '  return <div className="grid-12" />;\n' +
        '}',
      edgeRight:
        '<Suspense fallback={<StoreSkeleton />}>\n' +
        '  <Storefront items={catalog} />\n' +
        '</Suspense>',
      siteTitle: 'Modular React Architecture',
      siteSub: 'Clean reusable components compiled for 99+ Google PageSpeed.',
      metricA: ['PageSpeed', '99/100'],
      metricB: ['Bundle Size', '42 KB'],
      metricC: ['SSR Ready', 'Live']
    }
  ];

  function mountWebStudio(heroSection) {
    var innerWrap = heroSection.querySelector('.max-w-7xl') || heroSection.querySelector('.rs-hero-studio-inner');
    if (innerWrap) {
      innerWrap.classList.remove('max-w-7xl', 'px-4', 'sm:px-6', 'lg:px-8');
      innerWrap.classList.add('rs-hero-studio-inner');
    }

    var grid = heroSection.querySelector('.lg\\:grid-cols-12');
    var copyCol = grid && grid.children[0] ? grid.children[0] : null;
    var mediaCol = grid && grid.children[1] ? grid.children[1] : null;
    if (copyCol) {
      copyCol.classList.remove('lg:col-span-7', 'lg:col-span-5');
      copyCol.classList.add('lg:col-span-4');
    }
    if (mediaCol && mediaCol.parentNode) {
      mediaCol.parentNode.removeChild(mediaCol);
    }

    var oldBg = heroSection.querySelector('.rs-fs-backdrop');
    if (oldBg && oldBg.parentNode) oldBg.parentNode.removeChild(oldBg);

    heroSection.classList.add('rs-hero-studio', 'rs-hero-web-dynamic');

    var backBtn = heroSection.querySelector('button[onclick*="history"]');
    if (backBtn) backBtn.setAttribute('data-rs-back-btn', '1');

    var backdrop = document.createElement('div');
    backdrop.className = 'rs-fs-backdrop';
    backdrop.innerHTML =
      '<div class="rs-web-bg-layer" data-rs-bg-a style="opacity:1;"></div>' +
      '<div class="rs-web-bg-layer" data-rs-bg-b style="opacity:0;"></div>' +
      '<div class="rs-web-cursor-glow" data-rs-glow style="left:68%;top:46%;"></div>' +
      '<div class="rs-web-logo-watermark" data-rs-watermark aria-hidden="true"><i class="fa-brands fa-html5"></i></div>' +
      '<div class="rs-web-fs-stage" data-rs-web-stage></div>' +
      '<button type="button" class="rs-fs-active-clean" data-rs-active-btn title="Click to switch stack">' +
        '<i data-rs-btn-icon class="fa-brands fa-html5" style="font-size:22px;"></i>' +
        '<span data-rs-btn-label style="font-size:14px;font-weight:800;color: #0A0D12;letter-spacing:-0.01em;"></span>' +
      '</button>';

    heroSection.insertBefore(backdrop, heroSection.firstChild);

    var bgLayerA = backdrop.querySelector('[data-rs-bg-a]');
    var bgLayerB = backdrop.querySelector('[data-rs-bg-b]');
    var activeBgSlot = 0;
    var stageEl = backdrop.querySelector('[data-rs-web-stage]');
    var activeBtn = backdrop.querySelector('[data-rs-active-btn]');
    var btnIcon = backdrop.querySelector('[data-rs-btn-icon]');
    var btnLabel = backdrop.querySelector('[data-rs-btn-label]');
    var watermark = backdrop.querySelector('[data-rs-watermark]');
    var glow = backdrop.querySelector('[data-rs-glow]');

    var idx = 0;
    var timers = [];
    var cycleTimer = null;

    function clearTimers() {
      while (timers.length) {
        var entry = timers.pop();
        clearInterval(entry);
        clearTimeout(entry);
      }
    }

    function startTyping(targetEl, fullText, intervalMs, targetSteps) {
      if (!targetEl) return;
      if (REDUCED_MOTION) {
        targetEl.innerHTML = highlightCodeLight(fullText);
        return;
      }
      var cursor = 0;
      var total = fullText.length;
      var step = Math.max(2, Math.ceil(total / targetSteps));
      var tid = setInterval(function () {
        cursor = Math.min(total, cursor + step);
        var slice = fullText.slice(0, cursor);
        targetEl.innerHTML = highlightCodeLight(slice);
        if (cursor >= total) clearInterval(tid);
      }, intervalMs);
      timers.push(tid);
    }

    function renderWebTheme(i) {
      clearTimers();
      idx = i;
      var t = WEB_THEMES[i];

      // Smooth cross-fade across full-canvas logo color layers (ONLY color morphs)
      if (activeBgSlot === 0) {
        bgLayerB.style.background = t.bgGradient;
        bgLayerB.style.opacity = '1';
        bgLayerA.style.opacity = '0';
        activeBgSlot = 1;
      } else {
        bgLayerA.style.background = t.bgGradient;
        bgLayerA.style.opacity = '1';
        bgLayerB.style.opacity = '0';
        activeBgSlot = 0;
      }

      heroSection.style.setProperty('--rs-web-bg', t.bgGradient);
      heroSection.style.setProperty('--rs-web-brand', t.brandColor);
      heroSection.style.setProperty('--rs-web-spot', t.spotColor);
      heroSection.style.setProperty('--rs-wb-kicker', t.kickerColor);
      syncKineticFooterBanner({ service: 'web', bgGradient: t.bgGradient, brandColor: t.brandColor, kickerColor: t.kickerColor, isDark: false });

      btnIcon.className = t.icon;
      btnIcon.style.color = t.brandColor;
      btnLabel.textContent = t.tool;
      watermark.innerHTML = '<i class="' + t.icon + '"></i>';

      // Combine all code snippets into ONE continuous top-to-bottom typing flow under the top icon
      var unifiedCode = [t.ambientCode, t.liveCode, t.edgeLeft, t.edgeRight].filter(Boolean).join('\n\n');

      stageEl.innerHTML =
        '<div class="rs-web-code-layer">' +
          '<div style="display:flex;align-items:center;gap:8px;font-family:ui-monospace, SFMono-Regular, Menlo, monospace;font-size:13px;font-weight:800;color:' + t.kickerColor + ';margin-bottom:10px;">' +
            '<i class="' + t.icon + '" style="font-size:18px;color:' + t.brandColor + ';"></i>' +
            '<span>' + escapeHtml(t.file) + '</span>' +
          '</div>' +
          '<div class="rs-web-ghost-wrap rs-web-code-primary">' +
            '<pre class="rs-web-ghost-spacer">' + escapeHtml(unifiedCode) + '</pre>' +
            '<pre class="rs-web-ghost-live"><code data-rs-typewriter></code><span class="rs-fs-cursor"></span></pre>' +
          '</div>' +
        '</div>' +
        '<div class="rs-web-output-layer">' +
          '<div class="rs-fs-block" data-rs-build="1" style="display:flex;align-items:center;justify-content:space-between;border-bottom:1.5px solid rgba(10, 13, 18,0.14);padding-bottom:8px;">' +
            '<span style="font-size:13px;font-weight:800;color: #0A0D12;letter-spacing:-0.01em;">RanSovie Store</span>' +
            '<span style="font-family:ui-monospace, SFMono-Regular, Menlo, monospace;font-size:11px;font-weight:700;color:' + t.kickerColor + ';">Catalog · Cart (3)</span>' +
          '</div>' +
          '<div class="rs-fs-block" data-rs-build="2" style="padding:4px 0;">' +
            '<div style="font-family:Plus Jakarta Sans,sans-serif;font-size:20px;font-weight:800;color: #0A0D12;line-height:1.18;margin-bottom:6px;">' + escapeHtml(t.siteTitle) + '</div>' +
            '<p style="font-size:12.5px;color:#191C21;line-height:1.5;margin-bottom:12px;">' + escapeHtml(t.siteSub) + '</p>' +
            '<span style="display:inline-flex;align-items:center;gap:6px;padding:7px 14px;border-radius:7px;background:#0A0D12;color:#FFFFFF;font-size:11.5px;font-weight:700;">Live Site Assembled →</span>' +
          '</div>' +
          '<div class="rs-fs-block" data-rs-build="3" style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:12px;border-top:1px solid rgba(10, 13, 18,0.12);padding-top:10px;">' +
            '<div><div style="font-size:10px;color:#5C5E65;font-weight:600;">' + escapeHtml(t.metricA[0]) + '</div><div style="font-family:ui-monospace, SFMono-Regular, Menlo, monospace;font-size:15px;font-weight:800;color: #0A0D12;">' + escapeHtml(t.metricA[1]) + '</div></div>' +
            '<div><div style="font-size:10px;color:#5C5E65;font-weight:600;">' + escapeHtml(t.metricB[0]) + '</div><div style="font-family:ui-monospace, SFMono-Regular, Menlo, monospace;font-size:15px;font-weight:800;color:' + t.kickerColor + ';">' + escapeHtml(t.metricB[1]) + '</div></div>' +
            '<div><div style="font-size:10px;color:#5C5E65;font-weight:600;">' + escapeHtml(t.metricC[0]) + '</div><div style="font-family:ui-monospace, SFMono-Regular, Menlo, monospace;font-size:15px;font-weight:800;color: #0A0D12;">' + escapeHtml(t.metricC[1]) + '</div></div>' +
          '</div>' +
        '</div>';

      var codeEl = stageEl.querySelector('[data-rs-typewriter]');
      var blocks = Array.prototype.slice.call(stageEl.querySelectorAll('[data-rs-build]'));

      // Single continuous top-to-bottom typewriter directly beneath the top icon
      startTyping(codeEl, unifiedCode, 28, 118);

      if (REDUCED_MOTION) {
        blocks.forEach(function (b) { b.classList.add('is-built'); });
        return;
      }

      blocks.forEach(function (b) {
        var n = parseInt(b.getAttribute('data-rs-build') || '1', 10);
        timers.push(setTimeout(function () { b.classList.add('is-built'); }, n * 420));
      });
    }

    function scheduleNext() {
      clearTimeout(cycleTimer);
      if (REDUCED_MOTION) return;
      cycleTimer = setTimeout(function () {
        renderWebTheme((idx + 1) % WEB_THEMES.length);
        scheduleNext();
      }, 6800);
    }

    activeBtn.addEventListener('click', function () {
      renderWebTheme((idx + 1) % WEB_THEMES.length);
      scheduleNext();
    });

    // Smooth color glow follows mouse ONLY — foreground code stays 100% locked & steady
    if (!REDUCED_MOTION) {
      var rafPending = false;
      var lastX = 0;
      var lastY = 0;
      heroSection.addEventListener('pointermove', function (e) {
        var rect = heroSection.getBoundingClientRect();
        lastX = e.clientX - rect.left;
        lastY = e.clientY - rect.top;
        if (rafPending) return;
        rafPending = true;
        window.requestAnimationFrame(function () {
          rafPending = false;
          glow.style.left = lastX + 'px';
          glow.style.top = lastY + 'px';
        });
      });
    }

    bgLayerA.style.background = WEB_THEMES[0].bgGradient;
    renderWebTheme(0);
    scheduleNext();
  }

  /* --------------------------------------------------------------------------
   * BRAND DESIGN: DYNAMIC TOOL-COLOR OPEN CRAFT STUDIO (ZERO BOXES / ZERO 'M')
   * ------------------------------------------------------------------------ */
  var BRAND_PIPELINE_STEPS = [
    '01 Audit & Brief',
    '02 Vector Grid',
    '03 Color & Type',
    '04 Print & Die-Line',
    '05 Brand Bible'
  ];

  var BRAND_THEMES = [
    {
      tool: 'Illustrator',
      icon: 'fa-solid fa-bezier-curve',
      brandColor: '#00A878',
      kickerColor: '#006C4C',
      bgGradient: 'linear-gradient(118deg, #FFFFFF 0%, #F4FBF8 44%, #E6F4EA 78%, #D1FAE5 100%)',
      spotColor: 'rgba(0, 168, 120, 0.10)',
      file: '01_identity_grid.ai · Stage 02 · Vector Construction',
      stepIdx: 1,
      specText:
        '// Stage 01-02 · Brand Architecture & Golden Ratio\n' +
        'CONCEPT   : Minimal Geometric Emblem & Monogram\n' +
        'RATIO     : Phi 1 : 1.618 Tangent Circles\n' +
        'NODES     : 14 Clean Bezier Anchor Points\n' +
        'CLEARSPACE: 2x Cap-Height Protected Zone\n' +
        'EXPORTS   : Master AI · SVG · EPS Infinite Scale',
      title: 'Mathematical Vector Logo Grid',
      sub: 'Original pencil concepts refined into clean 1:1.618 Bezier geometry.',
      craftKind: 'illustrator'
    },
    {
      tool: 'Photoshop',
      icon: 'fa-solid fa-wand-magic-sparkles',
      brandColor: '#008860',
      kickerColor: '#006C4C',
      bgGradient: 'linear-gradient(118deg, #F4FBF8 0%, #E6F4EA 44%, #D1FAE5 78%, #A7F3D0 100%)',
      spotColor: 'rgba(0, 168, 120, 0.10)',
      file: '02_color_calibration.psd · Stage 03 · Ink & Proof',
      stepIdx: 2,
      specText:
        '// Stage 03 · Ink Calibration & Press Lighting\n' +
        'COLOR MIX : 60% Porcelain · 30% Mint · 10% Emerald\n' +
        'PROFILE   : ISO Coated CMYK + sRGB Screen Match\n' +
        'FOIL MASK : Metallic Spot Varnish Channel 100%\n' +
        'RESOLUTION: 300 DPI Lossless Print Layers\n' +
        'CONTRAST  : Verified Legible Under Studio Light',
      title: 'Calibrated CMYK & Ink Balance',
      sub: 'Screen RGB and commercial offset CMYK inks calibrated without color drift.',
      craftKind: 'photoshop'
    },
    {
      tool: 'CorelDRAW',
      icon: 'fa-solid fa-pen-nib',
      brandColor: '#15803D',
      kickerColor: '#166534',
      bgGradient: 'linear-gradient(118deg, #FFFFFF 0%, #F4FBF8 48%, #E6F4EA 82%, #CCFBF1 100%)',
      spotColor: 'rgba(0, 168, 120, 0.10)',
      file: '03_press_dieline.cdr · Stage 04 · Print & Packaging',
      stepIdx: 3,
      specText:
        '// Stage 04 · Structural Die-Line & Print Cut\n' +
        'CARD STOCK: 400gsm Matte Suede Laminate\n' +
        'TRIM BLEED: +3.0mm Full-Edge Safety Margin\n' +
        'DIE LINES : Solid Hairline Cut · Dashed Fold\n' +
        'COLLATERAL: Business Card · Letterhead · Box\n' +
        'OUTPUT    : Press-Ready PDF/X-1a Separation',
      title: 'Precision Die-Line & 3mm Bleed',
      sub: 'Unfolded packaging cut paths and hairline folds ready for offset press.',
      craftKind: 'coreldraw'
    },
    {
      tool: 'InDesign',
      icon: 'fa-solid fa-book-open',
      brandColor: '#006C4C',
      kickerColor: '#006C4C',
      bgGradient: 'linear-gradient(118deg, #F4FBF8 0%, #FFFFFF 44%, #E6F4EA 80%, #D1FAE5 100%)',
      spotColor: 'rgba(0, 168, 120, 0.10)',
      file: '04_brand_bible.indd · Stage 05 · Typography & Rules',
      stepIdx: 4,
      specText:
        '// Stage 05 · Display Type Scale & Brand Bible\n' +
        'HEADINGS  : Plus Jakarta Sans Bold (-0.02em)\n' +
        'EDITORIAL : Inter Tabular Precision Accents\n' +
        'BODY SCALE: 16px / 1.65 Clean Optical Rhythm\n' +
        'RULEBOOK  : Logo Clearspace · Do & Do-Not Usage\n' +
        'HANDOVER  : Interactive PDF Brand Guidelines',
      title: 'Typography Hierarchy & Rulebook',
      sub: 'Multi-page Brand Bible locking voice, spacing, and consistent usage.',
      craftKind: 'indesign'
    },
    {
      tool: 'Figma',
      icon: 'fa-brands fa-figma',
      brandColor: '#0F766E',
      kickerColor: '#115E59',
      bgGradient: 'linear-gradient(118deg, #FFFFFF 0%, #F4FBF8 52%, #E2E8F0 86%, #E6F4EA 100%)',
      spotColor: 'rgba(0, 168, 120, 0.10)',
      file: '05_brand_tokens.fig · Digital Brand System',
      stepIdx: 0,
      specText:
        '// Digital Token Rollout & Team Ownership\n' +
        'TOKENS    : Surface · Ink · Accent · Border Vars\n' +
        'WCAG QA   : 9.2:1 Contrast Verified AA / AAA\n' +
        'SOCIAL KIT: Profile · Banner · Watermark Lockups\n' +
        'OWNERSHIP : 100% Source IP & Font License Files\n' +
        'READY     : Web, App & Print Unified Brand',
      title: 'Unified Digital & Print Brand Kit',
      sub: 'Color variables, social banners, and 100% source files ready for scale.',
      craftKind: 'figma'
    }
  ];

  function renderBrandCraftSvg(kind, brandColor, kickerColor) {
    if (kind === 'illustrator') {
      return '<svg viewBox="0 0 320 230" style="width:100%;max-width:340px;" fill="none">' +
        '<line x1="20" y1="115" x2="300" y2="115" stroke="rgba(10, 13, 18,0.16)" stroke-width="1" stroke-dasharray="4 4"/>' +
        '<line x1="160" y1="12" x2="160" y2="218" stroke="rgba(10, 13, 18,0.16)" stroke-width="1" stroke-dasharray="4 4"/>' +
        '<circle cx="160" cy="115" r="88" stroke="rgba(10, 13, 18,0.18)" stroke-width="1.2" stroke-dasharray="5 4" class="rs-spin-slow"/>' +
        '<circle cx="160" cy="115" r="54" stroke="' + brandColor + '" stroke-opacity="0.48" stroke-width="1.4" stroke-dasharray="3 3"/>' +
        '<polygon class="rs-brand-draw" data-rs-brand-draw points="160,34 232,76 232,154 160,196 88,154 88,76" stroke="#0A0D12" stroke-width="3.2" stroke-linejoin="round"/>' +
        '<polygon class="rs-brand-draw" data-rs-brand-draw points="160,64 202,115 160,166 118,115" stroke="' + brandColor + '" stroke-width="2.6" stroke-linejoin="round"/>' +
        '<line class="rs-brand-draw" data-rs-brand-draw x1="88" y1="76" x2="232" y2="154" stroke="' + kickerColor + '" stroke-width="1.4" stroke-opacity="0.55"/>' +
        '<line class="rs-brand-draw" data-rs-brand-draw x1="232" y1="76" x2="88" y2="154" stroke="' + kickerColor + '" stroke-width="1.4" stroke-opacity="0.55"/>' +
        '<rect x="156" y="30" width="8" height="8" fill="#FFFFFF" stroke="#0A0D12" stroke-width="1.8"/>' +
        '<rect x="228" y="72" width="8" height="8" fill="#FFFFFF" stroke="#0A0D12" stroke-width="1.8"/>' +
        '<rect x="156" y="192" width="8" height="8" fill="#FFFFFF" stroke="#0A0D12" stroke-width="1.8"/>' +
        '<rect x="84" y="150" width="8" height="8" fill="#FFFFFF" stroke="#0A0D12" stroke-width="1.8"/>' +
        '<circle cx="160" cy="115" r="8" fill="' + brandColor + '"/>' +
        '<text x="248" y="42" fill="#0A0D12" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="10.5" font-weight="800">Phi 1.618</text>' +
        '<text x="26" y="210" fill="' + kickerColor + '" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="10.5" font-weight="800">2x Clearspace</text>' +
      '</svg>';
    }
    if (kind === 'photoshop') {
      return '<svg viewBox="0 0 320 230" style="width:100%;max-width:340px;" fill="none">' +
        '<line x1="30" y1="184" x2="290" y2="184" stroke="rgba(10, 13, 18,0.22)" stroke-width="1.4"/>' +
        '<line x1="30" y1="28" x2="30" y2="184" stroke="rgba(10, 13, 18,0.22)" stroke-width="1.4"/>' +
        '<line x1="30" y1="132" x2="290" y2="132" stroke="rgba(10, 13, 18,0.08)" stroke-dasharray="4 4"/>' +
        '<line x1="30" y1="80" x2="290" y2="80" stroke="rgba(10, 13, 18,0.08)" stroke-dasharray="4 4"/>' +
        '<path class="rs-brand-draw" data-rs-brand-draw d="M32 180 C 90 176, 130 56, 200 62 C 245 66, 266 36, 288 32" stroke="#008860" stroke-width="3.5" stroke-linecap="round"/>' +
        '<path class="rs-brand-draw" data-rs-brand-draw d="M32 180 C 102 154, 152 104, 212 96 C 248 92, 270 54, 288 46" stroke="#0A0D12" stroke-width="2.4" stroke-dasharray="6 4" stroke-linecap="round"/>' +
        '<circle cx="140" cy="108" r="5" fill="#008860" stroke="#FFFFFF" stroke-width="2"/>' +
        '<circle cx="212" cy="64" r="5" fill="#0A0D12" stroke="#FFFFFF" stroke-width="2"/>' +
        '<rect x="44" y="196" width="54" height="8" rx="4" fill="#008860"/>' +
        '<rect x="108" y="196" width="54" height="8" rx="4" fill="#008860"/>' +
        '<rect x="172" y="196" width="54" height="8" rx="4" fill="#00A878"/>' +
        '<rect x="236" y="196" width="54" height="8" rx="4" fill="#0A0D12"/>' +
        '<text x="44" y="218" fill="#0A0D12" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="10" font-weight="800">C 84% · M 18% · Y 6% · K 92% · 300 DPI</text>' +
      '</svg>';
    }
    if (kind === 'coreldraw') {
      return '<svg viewBox="0 0 320 230" style="width:100%;max-width:340px;" fill="none">' +
        '<rect x="26" y="26" width="268" height="172" stroke="rgba(0, 136, 96,0.34)" stroke-width="1" stroke-dasharray="4 4"/>' +
        '<path class="rs-brand-draw" data-rs-brand-draw d="M52 54 H268 V170 H52 Z" stroke="#0A0D12" stroke-width="2.6"/>' +
        '<line class="rs-brand-draw" data-rs-brand-draw x1="124" y1="54" x2="124" y2="170" stroke="' + brandColor + '" stroke-width="2" stroke-dasharray="6 4"/>' +
        '<line class="rs-brand-draw" data-rs-brand-draw x1="196" y1="54" x2="196" y2="170" stroke="' + brandColor + '" stroke-width="2" stroke-dasharray="6 4"/>' +
        '<path class="rs-brand-draw" data-rs-brand-draw d="M124 54 L136 28 H184 L196 54" stroke="#0A0D12" stroke-width="2.2" stroke-linejoin="round"/>' +
        '<path class="rs-brand-draw" data-rs-brand-draw d="M124 170 L136 196 H184 L196 170" stroke="#0A0D12" stroke-width="2.2" stroke-linejoin="round"/>' +
        '<path d="M22 18 V32 M16 26 H30 M298 18 V32 M290 26 H304 M22 192 V206 M16 198 H30 M298 192 V206 M290 198 H304" stroke="#0A0D12" stroke-width="1.6"/>' +
        '<text x="36" y="216" fill="' + kickerColor + '" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="10.5" font-weight="800">SOLID: CUT · DASHED: FOLD · +3MM PRESS BLEED</text>' +
      '</svg>';
    }
    if (kind === 'indesign') {
      return '<svg viewBox="0 0 320 230" style="width:100%;max-width:340px;" fill="none">' +
        '<line x1="160" y1="20" x2="160" y2="205" stroke="rgba(10, 13, 18,0.22)" stroke-width="1.5" stroke-dasharray="4 4"/>' +
        '<line class="rs-brand-draw" data-rs-brand-draw x1="26" y1="42" x2="294" y2="42" stroke="rgba(10, 13, 18,0.16)" stroke-width="1"/>' +
        '<line class="rs-brand-draw" data-rs-brand-draw x1="26" y1="185" x2="294" y2="185" stroke="rgba(10, 13, 18,0.16)" stroke-width="1"/>' +
        '<text x="32" y="92" fill="#0A0D12" font-family="Plus Jakarta Sans, sans-serif" font-size="40" font-weight="800">Aa</text>' +
        '<text x="98" y="92" fill="' + brandColor + '" font-family="Plus Jakarta Sans, sans-serif" font-style="italic" font-size="38" font-weight="700">Bb</text>' +
        '<line class="rs-brand-draw" data-rs-brand-draw x1="32" y1="116" x2="142" y2="116" stroke="#0A0D12" stroke-width="3" stroke-linecap="round"/>' +
        '<line class="rs-brand-draw" data-rs-brand-draw x1="32" y1="132" x2="124" y2="132" stroke="rgba(10, 13, 18,0.45)" stroke-width="2" stroke-linecap="round"/>' +
        '<line class="rs-brand-draw" data-rs-brand-draw x1="32" y1="146" x2="136" y2="146" stroke="rgba(10, 13, 18,0.45)" stroke-width="2" stroke-linecap="round"/>' +
        '<rect x="176" y="64" width="112" height="24" rx="4" fill="#0A0D12"/>' +
        '<rect x="176" y="96" width="84" height="24" rx="4" fill="' + brandColor + '"/>' +
        '<rect x="176" y="128" width="46" height="24" rx="4" fill="#00A878"/>' +
        '<text x="176" y="172" fill="#0A0D12" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="10.5" font-weight="800">60% · 30% · 10% PALETTE</text>' +
      '</svg>';
    }
    return '<svg viewBox="0 0 320 230" style="width:100%;max-width:340px;" fill="none">' +
      '<line class="rs-brand-draw" data-rs-brand-draw x1="74" y1="68" x2="244" y2="68" stroke="rgba(10, 13, 18,0.28)" stroke-width="1.6"/>' +
      '<line class="rs-brand-draw" data-rs-brand-draw x1="74" y1="126" x2="244" y2="126" stroke="rgba(10, 13, 18,0.28)" stroke-width="1.6"/>' +
      '<line class="rs-brand-draw" data-rs-brand-draw x1="160" y1="36" x2="160" y2="178" stroke="' + brandColor + '" stroke-width="1.5" stroke-dasharray="4 3"/>' +
      '<circle cx="74" cy="68" r="18" fill="#0A0D12"/><circle cx="160" cy="68" r="18" fill="' + brandColor + '"/><circle cx="244" cy="68" r="18" fill="#00A878"/>' +
      '<circle cx="74" cy="126" r="14" fill="#FFFFFF" stroke="#0A0D12" stroke-width="2.2"/><circle cx="160" cy="126" r="14" fill="#0F766E" stroke="#FFFFFF" stroke-width="2"/><circle cx="244" cy="126" r="14" fill="#0A0D12" stroke="#FFFFFF" stroke-width="2"/>' +
      '<text x="48" y="172" fill="#0A0D12" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="11" font-weight="800">COLOR TOKENS · 8PX SCALE · WCAG AAA 9.2:1</text>' +
    '</svg>';
  }

  function mountBrandStudio(heroSection) {
    var innerWrap = heroSection.querySelector('.max-w-7xl') || heroSection.querySelector('.rs-hero-studio-inner');
    if (innerWrap) {
      innerWrap.classList.remove('max-w-7xl', 'px-4', 'sm:px-6', 'lg:px-8');
      innerWrap.classList.add('rs-hero-studio-inner');
    }

    var grid = heroSection.querySelector('.lg\\:grid-cols-12');
    var copyCol = grid && grid.children[0] ? grid.children[0] : null;
    var mediaCol = grid && grid.children[1] ? grid.children[1] : null;
    if (copyCol) {
      copyCol.classList.remove('lg:col-span-7', 'lg:col-span-5');
      copyCol.classList.add('lg:col-span-4');
    }
    if (mediaCol && mediaCol.parentNode) {
      mediaCol.parentNode.removeChild(mediaCol);
    }

    var oldBg = heroSection.querySelector('.rs-fs-backdrop');
    if (oldBg && oldBg.parentNode) oldBg.parentNode.removeChild(oldBg);

    heroSection.classList.add('rs-hero-studio', 'rs-hero-brand-dynamic');

    var backBtn = heroSection.querySelector('button[onclick*="history"]');
    if (backBtn) backBtn.setAttribute('data-rs-back-btn', '1');

    var backdrop = document.createElement('div');
    backdrop.className = 'rs-fs-backdrop';
    backdrop.innerHTML =
      '<div class="rs-web-bg-layer" data-rs-bg-a style="opacity:1;"></div>' +
      '<div class="rs-web-bg-layer" data-rs-bg-b style="opacity:0;"></div>' +
      '<div class="rs-web-cursor-glow" data-rs-glow style="left:68%;top:46%;"></div>' +
      '<div class="rs-web-logo-watermark" data-rs-watermark aria-hidden="true"><i class="fa-solid fa-bezier-curve"></i></div>' +
      '<div class="rs-brand-fs-stage" data-rs-brand-stage></div>' +
      '<button type="button" class="rs-fs-active-clean" data-rs-active-btn title="Click to switch design tool">' +
        '<i data-rs-btn-icon class="fa-solid fa-bezier-curve" style="font-size:22px;"></i>' +
        '<span data-rs-btn-label style="font-size:14px;font-weight:800;color: #0A0D12;letter-spacing:-0.01em;"></span>' +
      '</button>';

    heroSection.insertBefore(backdrop, heroSection.firstChild);

    var bgLayerA = backdrop.querySelector('[data-rs-bg-a]');
    var bgLayerB = backdrop.querySelector('[data-rs-bg-b]');
    var activeBgSlot = 0;
    var stageEl = backdrop.querySelector('[data-rs-brand-stage]');
    var activeBtn = backdrop.querySelector('[data-rs-active-btn]');
    var btnIcon = backdrop.querySelector('[data-rs-btn-icon]');
    var btnLabel = backdrop.querySelector('[data-rs-btn-label]');
    var watermark = backdrop.querySelector('[data-rs-watermark]');
    var glow = backdrop.querySelector('[data-rs-glow]');

    var idx = 0;
    var timers = [];
    var cycleTimer = null;

    function clearTimers() {
      while (timers.length) {
        var entry = timers.pop();
        clearInterval(entry);
        clearTimeout(entry);
      }
    }

    function renderBrandTheme(i) {
      clearTimers();
      idx = i;
      var t = BRAND_THEMES[i];

      if (activeBgSlot === 0) {
        bgLayerB.style.background = t.bgGradient;
        bgLayerB.style.opacity = '1';
        bgLayerA.style.opacity = '0';
        activeBgSlot = 1;
      } else {
        bgLayerA.style.background = t.bgGradient;
        bgLayerA.style.opacity = '1';
        bgLayerB.style.opacity = '0';
        activeBgSlot = 0;
      }

      heroSection.style.setProperty('--rs-web-bg', t.bgGradient);
      heroSection.style.setProperty('--rs-web-brand', t.brandColor);
      heroSection.style.setProperty('--rs-web-spot', t.spotColor);
      heroSection.style.setProperty('--rs-wb-kicker', t.kickerColor);
      syncKineticFooterBanner({ service: 'brand', bgGradient: t.bgGradient, brandColor: t.brandColor, kickerColor: t.kickerColor, isDark: false });

      btnIcon.className = t.icon;
      btnIcon.style.color = t.brandColor;
      btnLabel.textContent = t.tool;
      watermark.innerHTML = '<i class="' + t.icon + '"></i>';

      var pipelineHtml = BRAND_PIPELINE_STEPS.map(function (label, sIdx) {
        var cls = 'rs-brand-step-item' + (sIdx === t.stepIdx ? ' is-current' : '');
        return '<span class="' + cls + '"><span class="rs-brand-step-dot"></span>' + escapeHtml(label) + '</span>';
      }).join('');

      stageEl.innerHTML =
        '<div>' +
          '<div style="display:flex;align-items:center;gap:8px;font-family:ui-monospace, SFMono-Regular, Menlo, monospace;font-size:12.5px;font-weight:800;color:' + t.kickerColor + ';margin-bottom:10px;">' +
            '<i class="' + t.icon + '" style="font-size:17px;color:' + t.brandColor + ';"></i>' +
            '<span>' + escapeHtml(t.file) + '</span>' +
          '</div>' +
          '<div class="rs-brand-pipeline">' + pipelineHtml + '</div>' +
          '<div class="rs-web-ghost-wrap rs-web-code-primary">' +
            '<pre class="rs-web-ghost-spacer">' + escapeHtml(t.specText) + '</pre>' +
            '<pre class="rs-web-ghost-live"><code data-rs-typewriter></code><span class="rs-fs-cursor"></span></pre>' +
          '</div>' +
          '<div class="rs-brand-fade-in" data-rs-brand-caption style="margin-top:14px;padding-top:10px;border-top:1px solid rgba(10, 13, 18,0.12);">' +
            '<div style="font-family:Plus Jakarta Sans,sans-serif;font-size:18px;font-weight:800;color: #0A0D12;margin-bottom:3px;">' + escapeHtml(t.title) + '</div>' +
            '<p style="font-size:12.5px;color:#191C21;line-height:1.45;margin:0;">' + escapeHtml(t.sub) + '</p>' +
          '</div>' +
        '</div>' +
        '<div class="rs-brand-craft-visual">' +
          renderBrandCraftSvg(t.craftKind, t.brandColor, t.kickerColor) +
        '</div>';

      var codeEl = stageEl.querySelector('[data-rs-typewriter]');
      var captionEl = stageEl.querySelector('[data-rs-brand-caption]');
      var draws = Array.prototype.slice.call(stageEl.querySelectorAll('[data-rs-brand-draw]'));

      if (REDUCED_MOTION) {
        if (codeEl) codeEl.innerHTML = highlightCodeLight(t.specText);
        if (captionEl) captionEl.classList.add('is-shown');
        draws.forEach(function (d) { d.classList.add('is-drawn'); });
        return;
      }

      if (codeEl) {
        var c = 0;
        var step = Math.max(2, Math.ceil(t.specText.length / 84));
        var tid = setInterval(function () {
          c = Math.min(t.specText.length, c + step);
          codeEl.innerHTML = highlightCodeLight(t.specText.slice(0, c));
          if (c >= t.specText.length) clearInterval(tid);
        }, 28);
        timers.push(tid);
      }

      timers.push(setTimeout(function () {
        draws.forEach(function (d) { d.classList.add('is-drawn'); });
        if (captionEl) captionEl.classList.add('is-shown');
      }, 120));
    }

    function scheduleNext() {
      clearTimeout(cycleTimer);
      if (REDUCED_MOTION) return;
      cycleTimer = setTimeout(function () {
        renderBrandTheme((idx + 1) % BRAND_THEMES.length);
        scheduleNext();
      }, 5600);
    }

    activeBtn.addEventListener('click', function () {
      renderBrandTheme((idx + 1) % BRAND_THEMES.length);
      scheduleNext();
    });

    if (!REDUCED_MOTION) {
      var rafPending = false;
      var lastX = 0;
      var lastY = 0;
      heroSection.addEventListener('pointermove', function (e) {
        var rect = heroSection.getBoundingClientRect();
        lastX = e.clientX - rect.left;
        lastY = e.clientY - rect.top;
        if (rafPending) return;
        rafPending = true;
        window.requestAnimationFrame(function () {
          rafPending = false;
          glow.style.left = lastX + 'px';
          glow.style.top = lastY + 'px';
        });
      });
    }

    bgLayerA.style.background = BRAND_THEMES[0].bgGradient;
    renderBrandTheme(0);
    scheduleNext();
  }

  /* --------------------------------------------------------------------------
   * DIGITAL MARKETING: DYNAMIC PLATFORM LOGO COLOR + OPEN FUNNEL STUDIO
   * ------------------------------------------------------------------------ */
  var MARKETING_THEMES = [
    {
      tool: 'Google Ads',
      craftKind: 'google',
      icon: 'fa-brands fa-google',
      brandColor: '#008860',
      kickerColor: '#006C4C',
      bgGradient: 'linear-gradient(118deg, #F4FBF8 0%, #E6F4EA 46%, #D1FAE5 82%, #99F6E4 100%)',
      spotColor: 'rgba(0, 168, 120, 0.10)',
      file: '01_google_search_ads.gtm · Stage 03 · High-Intent Capture',
      stepIdx: 2,
      specText:
        '// Stage 03 · Google Search & Shopping Campaigns\n' +
        'MATCH_TYPE : Exact Intent + Negative Keyword Guard\n' +
        'ROAS_TARGET: 4.6x Verified Storefront Return\n' +
        'BID_ENGINE : Value-Based Target CPA + Enhanced CPC\n' +
        'TRACKING   : First-Party Server GTM + GCLID Match\n' +
        'RESULT     : $48,200 Tracked Monthly Search Revenue',
      title: 'High-Intent Search Capture Engine',
      sub: 'Exact commercial keyword bidding wired to Server GTM purchase attribution.'
    },
    {
      tool: 'Meta Ads',
      craftKind: 'meta',
      icon: 'fa-brands fa-meta',
      brandColor: '#008860',
      kickerColor: '#006C4C',
      bgGradient: 'linear-gradient(118deg, #FFFFFF 0%, #F4FBF8 44%, #E6F4EA 78%, #D1FAE5 100%)',
      spotColor: 'rgba(0, 168, 120, 0.10)',
      file: '02_meta_capi_events.json · Stage 04 · Server Attribution',
      stepIdx: 3,
      specText:
        '// Stage 04 · Meta Conversions API (iOS17 Ready)\n' +
        'EVENT_NAME : Purchase + ViewContent Deduplication\n' +
        'MATCH_SCORE: 9.4 / 10 Event Quality via Server CAPI\n' +
        'RETARGET   : Dynamic Catalog 7-Day Cart Recovery\n' +
        'CREATIVE   : 3-Second Hook Video + Static Split A/B\n' +
        'ROAS_LIFT  : 5.2x Return Across Feed & Reels Placements',
      title: 'Server-Side Meta CAPI Attribution',
      sub: 'Zero signal loss across Safari & iOS with Advantage+ dynamic retargeting.'
    },
    {
      tool: 'TikTok Ads',
      craftKind: 'tiktok',
      icon: 'fa-brands fa-tiktok',
      brandColor: '#008860',
      kickerColor: '#006C4C',
      bgGradient: 'linear-gradient(118deg, #F4FBF8 0%, #E6F4EA 44%, #D1FAE5 78%, #A7F3D0 100%)',
      spotColor: 'rgba(0, 168, 120, 0.10)',
      file: '03_tiktok_spark_hooks.script · Stage 05 · Viral Scale',
      stepIdx: 4,
      specText:
        '// Stage 05 · High-Velocity Creative Hook Testing\n' +
        'THUMB_STOP : 42% 3-Second Hook Hold Rate Benchmarked\n' +
        'SPARK_ADS  : Native Creator Formats With Low CPM\n' +
        'CRO_SYNC   : Express One-Tap Mobile Checkout UX\n' +
        'RETENTION  : Automated WhatsApp & Email Cart Flow\n' +
        'VOLUME     : 410,000 Targeted Plays At 4.1x ROAS',
      title: 'Scroll-Stopping Kinetic Creative Scale',
      sub: '3-second native hooks engineered for low customer acquisition cost.'
    },
    {
      tool: 'Instagram',
      craftKind: 'instagram',
      icon: 'fa-brands fa-instagram',
      brandColor: '#00A878',
      kickerColor: '#006C4C',
      bgGradient: 'linear-gradient(118deg, #FFFFFF 0%, #F4FBF8 48%, #E6F4EA 82%, #CCFBF1 100%)',
      spotColor: 'rgba(0, 168, 120, 0.10)',
      file: '04_ig_reels_dm_funnel.flow · Stage 01 · Funnel Audit',
      stepIdx: 0,
      specText:
        '// Stage 01 · Instagram Reels Discovery To DM Booking\n' +
        'FUNNEL_AUDIT: Patched 38% Mobile Checkout Drop-Off\n' +
        'DM_TRIGGER  : Instant Story Keyword Auto-Qualification\n' +
        'RETARGET_WIN: 14-Day Engagement Custom Audience\n' +
        'COST_PER_BK : -34% Lower Lead Acquisition Cost\n' +
        'PIPELINE    : 215 Verified High-Ticket Client Closings',
      title: 'Reels Discovery & Automated Bookings',
      sub: 'Full-funnel visual storytelling converting scrollers into qualified calls.'
    },
    {
      tool: 'GA4 & SEO',
      craftKind: 'ga4',
      icon: 'fa-solid fa-chart-line',
      brandColor: '#059669',
      kickerColor: '#065F46',
      bgGradient: 'linear-gradient(118deg, #F4FBF8 0%, #FFFFFF 44%, #E6F4EA 80%, #D1FAE5 100%)',
      spotColor: 'rgba(0, 168, 120, 0.10)',
      file: '05_schema_seo_ga4.jsonld · Stage 02 · Organic Authority',
      stepIdx: 1,
      specText:
        '// Stage 02 · Technical SEO, JSON-LD & GA4 Signals\n' +
        'SCHEMA_ORG : Product · FAQPage · LocalBusiness Linked\n' +
        'CORE_VITALS: LCP 0.4s · INP 42ms · CLS 0.000 Passed\n' +
        'KEYWORDS   : 64 Commercial Buyer-Intent Top-3 Ranks\n' +
        'SERVER_GTM : First-Party CNAME Analytics Zero Loss\n' +
        'COMPOUNDING: +186% Year-over-Year Organic Growth',
      title: 'Technical SEO & First-Party GA4 Lab',
      sub: 'Schema architecture and high-intent search clusters built for compounding ROI.'
    }
  ];

  function renderGooglePlatformVisual(t) {
    var bars = [
      { label: 'QS 9/10', h: 88, col: '#008860', val: '9.0' },
      { label: 'CTR', h: 74, col: '#006C4C', val: '7.4%' },
      { label: 'CVR', h: 68, col: '#059669', val: '6.8%' },
      { label: 'ROAS', h: 92, col: '#047857', val: '4.6x' }
    ];
    var barsHtml = bars.map(function (b, bi) {
      return '<div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:6px;">' +
        '<span style="font-family:ui-monospace, SFMono-Regular, Menlo, monospace;font-size:11px;font-weight:800;color: #0A0D12;font-variant-numeric:tabular-nums;">' + escapeHtml(b.val) + '</span>' +
        '<div style="width:100%;height:106px;display:flex;align-items:flex-end;justify-content:center;border-bottom:1.5px solid rgba(10, 13, 18,0.2);">' +
          '<div class="rs-mkt-col-bar" data-rs-grow-bar style="width:68%;height:' + b.h + '%;background:' + b.col + ';border-radius:4px 4px 0 0;transition-delay:' + (bi * 70) + 'ms;"></div>' +
        '</div>' +
        '<span style="font-size:10.5px;font-weight:700;color:#191C21;">' + escapeHtml(b.label) + '</span>' +
      '</div>';
    }).join('');

    return '<div class="rs-mkt-telemetry-col rs-brand-fade-in" data-rs-mkt-panel style="gap:16px;">' +
      '<div style="padding-bottom:12px;border-bottom:1px solid rgba(10, 13, 18,0.12);">' +
        '<div style="font-size:10.5px;font-weight:700;color:#065F46;font-family:ui-monospace, SFMono-Regular, Menlo, monospace;margin-bottom:3px;">Sponsored · store.ransovie.com › enterprise</div>' +
        '<div style="font-family:Plus Jakarta Sans,sans-serif;font-size:16px;font-weight:800;color:' + t.kickerColor + ';line-height:1.25;margin-bottom:4px;">Enterprise Cloud Platform — Top-1 Auction Slot</div>' +
        '<div style="font-size:11.5px;color:#191C21;">Exact Intent Keywords · Server GTM · Same-Day Launch</div>' +
      '</div>' +
      '<div style="display:flex;align-items:flex-end;gap:14px;padding:4px 2px 2px;">' + barsHtml + '</div>' +
      '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;padding-top:10px;border-top:1px solid rgba(10, 13, 18,0.12);font-variant-numeric:tabular-nums;">' +
        '<div><div style="font-size:10px;color:#5C5E65;font-weight:700;">Impressions</div><div style="font-family:ui-monospace, SFMono-Regular, Menlo, monospace;font-size:14px;font-weight:800;color: #0A0D12;">142,800</div></div>' +
        '<div><div style="font-size:10px;color:#5C5E65;font-weight:700;">Qualified Clicks</div><div style="font-family:ui-monospace, SFMono-Regular, Menlo, monospace;font-size:14px;font-weight:800;color:#006C4C;">10,560</div></div>' +
        '<div><div style="font-size:10px;color:#5C5E65;font-weight:700;">Search Revenue</div><div style="font-family:ui-monospace, SFMono-Regular, Menlo, monospace;font-size:14px;font-weight:800;color:#047857;">$48,200</div></div>' +
      '</div>' +
    '</div>';
  }

  function renderMetaPlatformVisual(t) {
    var semiLen = 220;
    var arcTarget = (semiLen * (1 - 0.94)).toFixed(1);
    return '<div class="rs-mkt-telemetry-col rs-brand-fade-in" data-rs-mkt-panel style="gap:14px;">' +
      '<div style="display:flex;align-items:center;gap:18px;padding-bottom:10px;border-bottom:1px solid rgba(10, 13, 18,0.12);">' +
        '<svg viewBox="0 0 180 100" style="width:154px;height:86px;flex-shrink:0;" fill="none">' +
          '<path d="M 20 88 A 70 70 0 0 1 160 88" stroke="rgba(10, 13, 18,0.12)" stroke-width="10" stroke-linecap="round"/>' +
          '<path d="M 20 88 A 70 70 0 0 1 160 88" stroke="' + t.brandColor + '" stroke-width="10" stroke-linecap="round" stroke-dasharray="' + semiLen + '" stroke-dashoffset="' + semiLen + '" data-rs-arc-offset="' + arcTarget + '" style="transition:stroke-dashoffset 1.25s cubic-bezier(.16,1,.3,1);"/>' +
          '<text x="90" y="70" text-anchor="middle" fill="#0A0D12" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="20" font-weight="800">9.4</text>' +
          '<text x="90" y="88" text-anchor="middle" fill="' + t.kickerColor + '" font-family="Plus Jakarta Sans, sans-serif" font-size="10" font-weight="700">CAPI Match / 10</text>' +
        '</svg>' +
        '<div style="display:flex;flex-direction:column;gap:6px;font-variant-numeric:tabular-nums;">' +
          '<div><span style="font-size:10.5px;color:#5C5E65;font-weight:700;">Blended ROAS </span><strong style="font-family:ui-monospace, SFMono-Regular, Menlo, monospace;font-size:14.5px;color: #0A0D12;">5.2x</strong></div>' +
          '<div><span style="font-size:10.5px;color:#5C5E65;font-weight:700;">Link CTR </span><strong style="font-family:ui-monospace, SFMono-Regular, Menlo, monospace;font-size:14.5px;color:#008860;">4.9%</strong></div>' +
          '<div><span style="font-size:10.5px;color:#5C5E65;font-weight:700;">Purchases </span><strong style="font-family:ui-monospace, SFMono-Regular, Menlo, monospace;font-size:14.5px;color:#047857;">1,180</strong></div>' +
        '</div>' +
      '</div>' +
      '<svg viewBox="0 0 320 74" style="width:100%;height:74px;display:block;" fill="none">' +
        '<path class="rs-brand-draw" data-rs-brand-draw d="M22 20 H112 L152 37 M22 54 H112 L152 37 M168 37 H296" stroke="' + t.brandColor + '" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<circle cx="22" cy="20" r="5" fill="#008860"/><circle cx="22" cy="54" r="5" fill="#008860"/>' +
        '<circle cx="160" cy="37" r="8" fill="#0A0D12"/>' +
        '<circle cx="296" cy="37" r="6" fill="#059669"/>' +
        '<text x="34" y="16" fill="#0A0D12" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="9.5" font-weight="700">Browser Pixel</text>' +
        '<text x="34" y="66" fill="#0A0D12" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="9.5" font-weight="700">Server GTM CAPI</text>' +
        '<text x="128" y="18" fill="#0A0D12" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="9.5" font-weight="800">SHA-256 Dedupe</text>' +
        '<text x="234" y="24" fill="#047857" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="9.5" font-weight="800">Verified</text>' +
      '</svg>' +
      '<div style="display:flex;flex-direction:column;gap:8px;padding-top:4px;font-variant-numeric:tabular-nums;">' +
        '<div style="display:flex;justify-content:space-between;font-size:11px;font-weight:700;color: #0A0D12;">' +
          '<span>Reels Placement (58%)</span><span>Feed &amp; Stories (42%) · 284,000 Reach</span>' +
        '</div>' +
        '<div style="display:flex;height:8px;border-radius:99px;overflow:hidden;background:rgba(10, 13, 18,0.10);gap:2px;">' +
          '<div class="rs-mkt-h-bar" data-rs-grow-bar style="width:58%;height:100%;background:#008860;"></div>' +
          '<div class="rs-mkt-h-bar" data-rs-grow-bar style="width:42%;height:100%;background:#008860;transition-delay:120ms;"></div>' +
        '</div>' +
      '</div>' +
    '</div>';
  }

  function renderTikTokPlatformVisual(t) {
    var waveHeights = [16, 28, 38, 22, 42, 30, 18];
    var waveBars = waveHeights.map(function (h, wi) {
      return '<span class="rs-mkt-wave" style="width:3.5px;height:' + h + 'px;background:' + t.brandColor + ';border-radius:99px;animation-delay:' + (wi * 110) + 'ms;"></span>';
    }).join('');

    return '<div class="rs-mkt-telemetry-col rs-brand-fade-in" data-rs-mkt-panel>' +
      '<div class="rs-tiktok-split">' +
        '<div style="border-top:2px solid #0A0D12;border-bottom:2px solid #0A0D12;padding:12px 4px;display:flex;flex-direction:column;justify-content:space-between;min-height:176px;">' +
          '<div style="font-family:ui-monospace, SFMono-Regular, Menlo, monospace;font-size:9.5px;font-weight:800;color:' + t.kickerColor + ';display:flex;justify-content:space-between;"><span>00:03</span><span>HOOK</span></div>' +
          '<div style="display:flex;align-items:center;justify-content:center;gap:4px;height:52px;">' + waveBars + '</div>' +
          '<div>' +
            '<div style="font-size:9.5px;font-weight:800;color: #0A0D12;margin-bottom:4px;">42% Hold Rate</div>' +
            '<div style="height:4px;background:rgba(10, 13, 18,0.14);border-radius:99px;overflow:hidden;"><div class="rs-mkt-h-bar" data-rs-grow-bar style="width:74%;height:100%;background:' + t.brandColor + ';"></div></div>' +
          '</div>' +
        '</div>' +
        '<div style="display:flex;flex-direction:column;gap:12px;">' +
          '<div style="font-size:11px;font-weight:800;color:' + t.kickerColor + ';font-family:ui-monospace, SFMono-Regular, Menlo, monospace;">VIDEO RETENTION CURVE (0s → 15s)</div>' +
          '<svg viewBox="0 0 220 112" style="width:100%;height:112px;display:block;" fill="none">' +
            '<line x1="8" y1="94" x2="212" y2="94" stroke="rgba(10, 13, 18,0.18)" stroke-width="1.2"/>' +
            '<line x1="8" y1="54" x2="212" y2="54" stroke="rgba(10, 13, 18,0.08)" stroke-dasharray="4 4"/>' +
            '<path class="rs-brand-draw" data-rs-brand-draw d="M12 18 C 52 20, 72 44, 108 48 C 148 52, 178 64, 208 68" stroke="' + t.brandColor + '" stroke-width="3.2" stroke-linecap="round"/>' +
            '<circle cx="72" cy="40" r="4.5" fill="' + t.brandColor + '" stroke="#FFFFFF" stroke-width="2"/>' +
            '<circle cx="208" cy="68" r="4.5" fill="#059669" stroke="#FFFFFF" stroke-width="2"/>' +
            '<text x="12" y="108" fill="#5C5E65" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="9" font-weight="700">0s Hook</text>' +
            '<text x="64" y="108" fill="' + t.kickerColor + '" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="9" font-weight="800">3s 42%</text>' +
            '<text x="164" y="108" fill="#047857" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="9" font-weight="800">890 Orders</text>' +
          '</svg>' +
          '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;padding-top:8px;border-top:1px solid rgba(10, 13, 18,0.12);font-variant-numeric:tabular-nums;">' +
            '<div><div style="font-size:9.5px;color:#5C5E65;font-weight:700;">3s+ Plays</div><div style="font-family:ui-monospace, SFMono-Regular, Menlo, monospace;font-size:13px;font-weight:800;color: #0A0D12;">410K</div></div>' +
            '<div><div style="font-size:9.5px;color:#5C5E65;font-weight:700;">Spark CTR</div><div style="font-family:ui-monospace, SFMono-Regular, Menlo, monospace;font-size:13px;font-weight:800;color:' + t.brandColor + ';">6.2%</div></div>' +
            '<div><div style="font-size:9.5px;color:#5C5E65;font-weight:700;">Spark ROAS</div><div style="font-family:ui-monospace, SFMono-Regular, Menlo, monospace;font-size:13px;font-weight:800;color:#047857;">4.1x</div></div>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</div>';
  }

  function renderInstagramPlatformVisual(t) {
    return '<div class="rs-mkt-telemetry-col rs-brand-fade-in" data-rs-mkt-panel style="gap:14px;">' +
      '<svg viewBox="0 0 320 68" style="width:100%;height:68px;display:block;" fill="none">' +
        '<path class="rs-brand-draw" data-rs-brand-draw d="M26 30 H114 H206 H294" stroke="' + t.brandColor + '" stroke-width="2.2" stroke-dasharray="5 4"/>' +
        '<circle cx="26" cy="30" r="8" fill="#00A878"/><circle cx="114" cy="30" r="8" fill="#008860"/><circle cx="206" cy="30" r="8" fill="#008860"/><circle cx="294" cy="30" r="9" fill="#059669"/>' +
        '<text x="8" y="56" fill="#0A0D12" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="9.5" font-weight="800">195.4K Reels</text>' +
        '<text x="92" y="56" fill="#0A0D12" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="9.5" font-weight="800">14.2K Taps</text>' +
        '<text x="184" y="56" fill="#0A0D12" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="9.5" font-weight="800">940 Calls</text>' +
        '<text x="260" y="56" fill="#047857" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="9.5" font-weight="800">215 Won</text>' +
      '</svg>' +
      '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:14px;">' +
        '<div style="border-top:2px solid rgba(10, 13, 18,0.28);border-bottom:1px solid rgba(10, 13, 18,0.12);padding:10px 2px;display:flex;flex-direction:column;justify-content:space-between;min-height:112px;">' +
          '<div style="font-size:10px;font-weight:800;color:' + t.kickerColor + ';">01. Reels Hook</div>' +
          '<svg viewBox="0 0 60 40" style="width:100%;height:38px;" fill="none"><polygon points="24,10 24,30 40,20" stroke="#0A0D12" stroke-width="2" stroke-linejoin="round"/></svg>' +
          '<div style="font-family:ui-monospace, SFMono-Regular, Menlo, monospace;font-size:12px;font-weight:800;color: #0A0D12;">4.9x ROAS</div>' +
        '</div>' +
        '<div style="border-top:2px solid rgba(10, 13, 18,0.28);border-bottom:1px solid rgba(10, 13, 18,0.12);padding:10px 2px;display:flex;flex-direction:column;justify-content:space-between;min-height:112px;">' +
          '<div style="font-size:10px;font-weight:800;color:' + t.kickerColor + ';">02. Story Poll</div>' +
          '<div style="display:flex;flex-direction:column;gap:5px;">' +
            '<div style="height:6px;background:rgba(10, 13, 18,0.1);border-radius:99px;overflow:hidden;"><div class="rs-mkt-h-bar" data-rs-grow-bar style="width:82%;height:100%;background:' + t.brandColor + ';"></div></div>' +
            '<div style="height:6px;background:rgba(10, 13, 18,0.1);border-radius:99px;overflow:hidden;"><div class="rs-mkt-h-bar" data-rs-grow-bar style="width:46%;height:100%;background:#008860;transition-delay:100ms;"></div></div>' +
          '</div>' +
          '<div style="font-family:ui-monospace, SFMono-Regular, Menlo, monospace;font-size:12px;font-weight:800;color: #0A0D12;">5.5% CTR</div>' +
        '</div>' +
        '<div style="border-top:2px solid #059669;border-bottom:1px solid rgba(10, 13, 18,0.12);padding:10px 2px;display:flex;flex-direction:column;justify-content:space-between;min-height:112px;">' +
          '<div style="font-size:10px;font-weight:800;color:#047857;">03. Auto DM</div>' +
          '<svg viewBox="0 0 60 36" style="width:100%;height:34px;" fill="none"><path class="rs-brand-draw" data-rs-brand-draw d="M10 18 L22 28 L50 8" stroke="#059669" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
          '<div style="font-family:ui-monospace, SFMono-Regular, Menlo, monospace;font-size:12px;font-weight:800;color:#047857;">-34% CPA</div>' +
        '</div>' +
      '</div>' +
    '</div>';
  }

  function renderGa4PlatformVisual(t) {
    return '<div class="rs-mkt-telemetry-col rs-brand-fade-in" data-rs-mkt-panel style="gap:14px;">' +
      '<svg viewBox="0 0 320 124" style="width:100%;height:124px;display:block;" fill="none">' +
        '<defs><linearGradient id="rsGa4Area" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#059669" stop-opacity="0.28"/><stop offset="100%" stop-color="#059669" stop-opacity="0.02"/></linearGradient></defs>' +
        '<line x1="8" y1="106" x2="312" y2="106" stroke="rgba(10, 13, 18,0.18)" stroke-width="1.2"/>' +
        '<line x1="8" y1="62" x2="312" y2="62" stroke="rgba(10, 13, 18,0.08)" stroke-dasharray="4 4"/>' +
        '<path d="M10 102 C 74 96, 134 74, 198 54 C 244 38, 280 20, 310 14 L310 106 L10 106 Z" fill="url(#rsGa4Area)"/>' +
        '<path class="rs-brand-draw" data-rs-brand-draw d="M10 100 C 86 94, 162 84, 310 74" stroke="rgba(10, 13, 18,0.34)" stroke-width="1.8" stroke-dasharray="5 4"/>' +
        '<path class="rs-brand-draw" data-rs-brand-draw d="M10 102 C 74 96, 134 74, 198 54 C 244 38, 280 20, 310 14" stroke="' + t.brandColor + '" stroke-width="3.4" stroke-linecap="round"/>' +
        '<circle cx="198" cy="54" r="4.5" fill="#FFFFFF" stroke="' + t.brandColor + '" stroke-width="2.5"/>' +
        '<circle cx="310" cy="14" r="5" fill="#059669" stroke="#FFFFFF" stroke-width="2"/>' +
        '<text x="12" y="20" fill="#065F46" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="10.5" font-weight="800">+186% YoY Organic Compounding ROI · 64 Top-3 Ranks</text>' +
      '</svg>' +
      '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;padding-top:6px;border-top:1px solid rgba(10, 13, 18,0.12);font-variant-numeric:tabular-nums;">' +
        '<div><div style="font-size:10px;color:#5C5E65;font-weight:700;">LCP Speed</div><div style="font-family:ui-monospace, SFMono-Regular, Menlo, monospace;font-size:15px;font-weight:800;color: #0A0D12;margin-bottom:4px;">0.4s</div><div style="height:4px;background:rgba(10, 13, 18,0.1);border-radius:99px;overflow:hidden;"><div class="rs-mkt-h-bar" data-rs-grow-bar style="width:98%;height:100%;background:#059669;"></div></div></div>' +
        '<div><div style="font-size:10px;color:#5C5E65;font-weight:700;">INP Latency</div><div style="font-family:ui-monospace, SFMono-Regular, Menlo, monospace;font-size:15px;font-weight:800;color:#008860;margin-bottom:4px;">42ms</div><div style="height:4px;background:rgba(10, 13, 18,0.1);border-radius:99px;overflow:hidden;"><div class="rs-mkt-h-bar" data-rs-grow-bar style="width:94%;height:100%;background:#008860;transition-delay:80ms;"></div></div></div>' +
        '<div><div style="font-size:10px;color:#5C5E65;font-weight:700;">Organic Impr.</div><div style="font-family:ui-monospace, SFMono-Regular, Menlo, monospace;font-size:15px;font-weight:800;color:#047857;margin-bottom:4px;">520K</div><div style="height:4px;background:rgba(10, 13, 18,0.1);border-radius:99px;overflow:hidden;"><div class="rs-mkt-h-bar" data-rs-grow-bar style="width:100%;height:100%;background:#047857;transition-delay:160ms;"></div></div></div>' +
      '</div>' +
    '</div>';
  }

  function renderMarketingCraftHtml(t) {
    if (t.craftKind === 'google') return renderGooglePlatformVisual(t);
    if (t.craftKind === 'meta') return renderMetaPlatformVisual(t);
    if (t.craftKind === 'tiktok') return renderTikTokPlatformVisual(t);
    if (t.craftKind === 'instagram') return renderInstagramPlatformVisual(t);
    return renderGa4PlatformVisual(t);
  }

  function mountMarketingStudio(heroSection) {
    var innerWrap = heroSection.querySelector('.max-w-7xl') || heroSection.querySelector('.rs-hero-studio-inner');
    if (innerWrap) {
      innerWrap.classList.remove('max-w-7xl', 'px-4', 'sm:px-6', 'lg:px-8');
      innerWrap.classList.add('rs-hero-studio-inner');
    }

    var grid = heroSection.querySelector('.lg\\:grid-cols-12');
    var copyCol = grid && grid.children[0] ? grid.children[0] : null;
    var mediaCol = grid && grid.children[1] ? grid.children[1] : null;
    if (copyCol) {
      copyCol.classList.remove('lg:col-span-7', 'lg:col-span-5');
      copyCol.classList.add('lg:col-span-4');
    }
    if (mediaCol && mediaCol.parentNode) {
      mediaCol.parentNode.removeChild(mediaCol);
    }

    var oldBg = heroSection.querySelector('.rs-fs-backdrop');
    if (oldBg && oldBg.parentNode) oldBg.parentNode.removeChild(oldBg);

    heroSection.classList.add('rs-hero-studio', 'rs-hero-mkt-dynamic');

    var backBtn = heroSection.querySelector('button[onclick*="history"]');
    if (backBtn) backBtn.setAttribute('data-rs-back-btn', '1');

    var backdrop = document.createElement('div');
    backdrop.className = 'rs-fs-backdrop';
    backdrop.innerHTML =
      '<div class="rs-web-bg-layer" data-rs-bg-a style="opacity:1;"></div>' +
      '<div class="rs-web-bg-layer" data-rs-bg-b style="opacity:0;"></div>' +
      '<div class="rs-web-cursor-glow" data-rs-glow style="left:68%;top:46%;"></div>' +
      '<div class="rs-web-logo-watermark" data-rs-watermark aria-hidden="true"><i class="fa-brands fa-google"></i></div>' +
      '<div class="rs-mkt-fs-stage" data-rs-mkt-stage></div>' +
      '<button type="button" class="rs-fs-active-clean" data-rs-active-btn title="Click to switch marketing platform">' +
        '<i data-rs-btn-icon class="fa-brands fa-google" style="font-size:22px;"></i>' +
        '<span data-rs-btn-label style="font-size:14px;font-weight:800;color: #0A0D12;letter-spacing:-0.01em;"></span>' +
      '</button>';

    heroSection.insertBefore(backdrop, heroSection.firstChild);

    var bgLayerA = backdrop.querySelector('[data-rs-bg-a]');
    var bgLayerB = backdrop.querySelector('[data-rs-bg-b]');
    var activeBgSlot = 0;
    var stageEl = backdrop.querySelector('[data-rs-mkt-stage]');
    var activeBtn = backdrop.querySelector('[data-rs-active-btn]');
    var btnIcon = backdrop.querySelector('[data-rs-btn-icon]');
    var btnLabel = backdrop.querySelector('[data-rs-btn-label]');
    var watermark = backdrop.querySelector('[data-rs-watermark]');
    var glow = backdrop.querySelector('[data-rs-glow]');

    var idx = 0;
    var timers = [];
    var cycleTimer = null;

    function clearTimers() {
      while (timers.length) {
        var entry = timers.pop();
        clearInterval(entry);
        clearTimeout(entry);
      }
    }

    function renderMarketingTheme(i) {
      clearTimers();
      idx = i;
      var t = MARKETING_THEMES[i];

      if (activeBgSlot === 0) {
        bgLayerB.style.background = t.bgGradient;
        bgLayerB.style.opacity = '1';
        bgLayerA.style.opacity = '0';
        activeBgSlot = 1;
      } else {
        bgLayerA.style.background = t.bgGradient;
        bgLayerA.style.opacity = '1';
        bgLayerB.style.opacity = '0';
        activeBgSlot = 0;
      }

      heroSection.style.setProperty('--rs-web-bg', t.bgGradient);
      heroSection.style.setProperty('--rs-web-brand', t.brandColor);
      heroSection.style.setProperty('--rs-web-spot', t.spotColor);
      heroSection.style.setProperty('--rs-wb-kicker', t.kickerColor);
      syncKineticFooterBanner({ service: 'marketing', bgGradient: t.bgGradient, brandColor: t.brandColor, kickerColor: t.kickerColor, isDark: false });

      btnIcon.className = t.icon;
      btnIcon.style.color = t.brandColor;
      btnLabel.textContent = t.tool;
      watermark.innerHTML = '<i class="' + t.icon + '"></i>';

      var platformTabsHtml = MARKETING_THEMES.map(function (pt, pIdx) {
        var active = (pIdx === i);
        return '<button type="button" class="rs-mkt-tab' + (active ? ' is-active' : '') + '" data-rs-mkt-tab="' + pIdx + '">' +
          escapeHtml(pt.tool) +
        '</button>';
      }).join('');

      stageEl.innerHTML =
        '<div>' +
          '<div style="display:flex;align-items:center;gap:8px;font-family:ui-monospace, SFMono-Regular, Menlo, monospace;font-size:12.5px;font-weight:800;color:' + t.kickerColor + ';margin-bottom:10px;">' +
            '<i class="' + t.icon + '" style="font-size:17px;color:' + t.brandColor + ';"></i>' +
            '<span>' + escapeHtml(t.file) + '</span>' +
          '</div>' +
          '<div class="rs-mkt-tabs">' + platformTabsHtml + '</div>' +
          '<div class="rs-web-ghost-wrap rs-web-code-primary">' +
            '<pre class="rs-web-ghost-spacer">' + escapeHtml(t.specText) + '</pre>' +
            '<pre class="rs-web-ghost-live"><code data-rs-typewriter></code><span class="rs-fs-cursor"></span></pre>' +
          '</div>' +
          '<div class="rs-brand-fade-in" data-rs-mkt-caption style="margin-top:14px;padding-top:10px;border-top:1px solid rgba(10, 13, 18,0.12);">' +
            '<div style="font-family:Plus Jakarta Sans,sans-serif;font-size:18px;font-weight:800;color: #0A0D12;margin-bottom:3px;">' + escapeHtml(t.title) + '</div>' +
            '<p style="font-size:12.5px;color:#191C21;line-height:1.45;margin:0;">' + escapeHtml(t.sub) + '</p>' +
          '</div>' +
        '</div>' +
        '<div>' + renderMarketingCraftHtml(t) + '</div>';

      Array.prototype.forEach.call(stageEl.querySelectorAll('[data-rs-mkt-tab]'), function (btn) {
        btn.addEventListener('click', function () {
          var nextIdx = parseInt(btn.getAttribute('data-rs-mkt-tab') || '0', 10);
          renderMarketingTheme(nextIdx);
          scheduleNext();
        });
      });

      var codeEl = stageEl.querySelector('[data-rs-typewriter]');
      var captionEl = stageEl.querySelector('[data-rs-mkt-caption]');
      var panelEl = stageEl.querySelector('[data-rs-mkt-panel]');
      var draws = Array.prototype.slice.call(stageEl.querySelectorAll('[data-rs-brand-draw]'));
      var arcs = Array.prototype.slice.call(stageEl.querySelectorAll('[data-rs-arc-offset]'));
      var bars = Array.prototype.slice.call(stageEl.querySelectorAll('[data-rs-grow-bar]'));

      if (REDUCED_MOTION) {
        if (codeEl) codeEl.innerHTML = highlightCodeLight(t.specText);
        if (captionEl) captionEl.classList.add('is-shown');
        if (panelEl) panelEl.classList.add('is-shown');
        draws.forEach(function (d) { d.classList.add('is-drawn'); });
        arcs.forEach(function (a) { a.style.strokeDashoffset = a.getAttribute('data-rs-arc-offset'); });
        bars.forEach(function (b) { b.classList.add('is-grown'); });
        return;
      }

      if (codeEl) {
        var c = 0;
        var step = Math.max(2, Math.ceil(t.specText.length / 84));
        var tid = setInterval(function () {
          c = Math.min(t.specText.length, c + step);
          codeEl.innerHTML = highlightCodeLight(t.specText.slice(0, c));
          if (c >= t.specText.length) clearInterval(tid);
        }, 28);
        timers.push(tid);
      }

      timers.push(setTimeout(function () {
        draws.forEach(function (d) { d.classList.add('is-drawn'); });
        if (captionEl) captionEl.classList.add('is-shown');
        if (panelEl) panelEl.classList.add('is-shown');
        arcs.forEach(function (a) { a.style.strokeDashoffset = a.getAttribute('data-rs-arc-offset'); });
        bars.forEach(function (b) { b.classList.add('is-grown'); });
      }, 120));
    }

    function scheduleNext() {
      clearTimeout(cycleTimer);
      if (REDUCED_MOTION) return;
      cycleTimer = setTimeout(function () {
        renderMarketingTheme((idx + 1) % MARKETING_THEMES.length);
        scheduleNext();
      }, 5600);
    }

    activeBtn.addEventListener('click', function () {
      renderMarketingTheme((idx + 1) % MARKETING_THEMES.length);
      scheduleNext();
    });

    if (!REDUCED_MOTION) {
      var rafPending = false;
      var lastX = 0;
      var lastY = 0;
      heroSection.addEventListener('pointermove', function (e) {
        var rect = heroSection.getBoundingClientRect();
        lastX = e.clientX - rect.left;
        lastY = e.clientY - rect.top;
        if (rafPending) return;
        rafPending = true;
        window.requestAnimationFrame(function () {
          rafPending = false;
          glow.style.left = lastX + 'px';
          glow.style.top = lastY + 'px';
        });
      });
    }

    bgLayerA.style.background = MARKETING_THEMES[0].bgGradient;
    renderMarketingTheme(0);
    scheduleNext();
  }

  /* --------------------------------------------------------------------------
   * AI AUTOMATION: REAL PLATFORM WORKFLOW TOPOLOGIES + CLICK-TO-TRIGGER ENGINE
   * (ZERO PURPLE, ZERO WHITE CONTAINERS — AUTHENTIC n8n / Make / OpenAI / Gemini / WhatsApp / Instagram)
   * ------------------------------------------------------------------------ */
  var AI_THEMES = [
    {
      id: 'n8n',
      tool: 'n8n',
      brandSvg: '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="5" cy="12" r="2.5"/><circle cx="19" cy="6" r="2.5"/><circle cx="19" cy="18" r="2.5"/><path d="M7.5 12h4.5c2 0 2.5-6 4.5-6M12 12c2 0 2.5 6 4.5 6"/></svg>',
      brandColor: '#00A878',
      kickerColor: '#006C4C',
      bgGradient: 'linear-gradient(118deg, #FFFFFF 0%, #F4FBF8 52%, #E2E8F0 86%, #E6F4EA 100%)',
      spotColor: 'rgba(0, 168, 120, 0.10)',
      file: '01_n8n_ai_agent.workflow · Self-Hosted n8n',
      specText:
        'Stage 01 · n8n Webhook & Lead AI Agent\n' +
        'TRIGGER_IN : Webhook + Chat Trigger -> 1 item received\n' +
        'TRANSFORM  : SetFields normalized company & budget payload\n' +
        'AI_AGENT   : OpenAI Model + Memory + Google Sheets tools\n' +
        'LEAD_SYNC  : Qualified Hot Lead written -> Respond 200 OK',
      title: 'n8n Multi-Trigger AI Agent & Lead Finder',
      sub: 'Click Trigger or any node to trace payload routing across AI Model, Memory, and CRM.',
      nodes: [
        { k: 'TRIGGER', label: 'Webhook + Chat', trace: 'Trigger fired · 1 incoming lead event queued' },
        { k: 'SET FIELDS', label: 'Lead Filter', trace: 'Normalized payload · score check & dedup OK' },
        { k: 'AI AGENT', label: 'Model + Sheets', trace: 'AI Agent queried Memory & Google Sheets tools' },
        { k: 'OUTPUT', label: 'CRM + Respond', trace: '1 Hot Lead Found · Respond to Webhook 200 OK' }
      ],
      liveBadge: 'Self-Hosted Node Graph · Ready'
    },
    {
      id: 'make',
      tool: 'Make',
      brandSvg: '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="5" width="4" height="14" rx="1.4"/><rect x="10" y="3" width="4" height="18" rx="1.4" transform="rotate(-10 12 12)"/><rect x="17" y="5" width="4" height="14" rx="1.4"/></svg>',
      brandColor: '#008860',
      kickerColor: '#006C4C',
      bgGradient: 'linear-gradient(118deg, #F4FBF8 0%, #E6F4EA 46%, #D1FAE5 82%, #99F6E4 100%)',
      spotColor: 'rgba(0, 168, 120, 0.10)',
      file: '02_make_lead_router.scenario · Make Scenario',
      specText:
        'Stage 02 · Make Multi-Route Lead & Sheet Scenario\n' +
        'WEBHOOK_IN : Instant Webhook triggered from landing form\n' +
        'ROUTER     : Split path -> Google Sheets & Airtable CRM\n' +
        'FILTER     : Qualified Score > 75 routed to Slack Ops\n' +
        'COMPLETE   : Lead row logged + Webhook response 200 OK',
      title: 'Make Circular Router & Multi-App Sync',
      sub: 'Branches incoming triggers live through Router, Airtable enrichment, Filters, and Slack.',
      nodes: [
        { k: 'WEBHOOK', label: 'Instant Trigger', trace: 'Webhook listener caught form payload (12ms)' },
        { k: 'ROUTER', label: 'Split Branches', trace: 'Router split paths to Sheets & Airtable enrich' },
        { k: 'FILTER', label: 'Score > 75', trace: 'Matched qualified lead rules · Slack Ops alerted' },
        { k: 'RESPONSE', label: 'CRM + Webhook', trace: 'Lead saved to CRM · Webhook response 200 OK' }
      ],
      liveBadge: 'Multi-Branch Scenario · Active'
    },
    {
      id: 'openai',
      tool: 'OpenAI GPT',
      brandSvg: '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2M7 10.5l5-3.5 5 3.5M7 14l5 3.5 5-3.5"/></svg>',
      brandColor: '#059669',
      kickerColor: '#065F46',
      bgGradient: 'linear-gradient(118deg, #FFFFFF 0%, #F4FBF8 44%, #E6F4EA 78%, #D1FAE5 100%)',
      spotColor: 'rgba(0, 168, 120, 0.10)',
      file: '03_openai_agent_builder.graph · Guardrailed DAG',
      specText:
        'Stage 03 · OpenAI Agent Builder Branching Graph\n' +
        'GUARDRAIL  : Jailbreak Guardrail -> Pass verified (0 risk)\n' +
        'CLASSIFIER : Intent classified -> lead_qualify branch\n' +
        'IF_ELSE    : Routed dynamically to Specialist GPT Agent\n' +
        'VERIFY     : Hallucination Guardrail passed -> Dispatched',
      title: 'OpenAI Guardrailed Classifier & Sales Agent',
      sub: 'Click any If / else branch below to switch live specialist agent routing.',
      nodes: [
        { k: 'START', label: 'Jailbreak Check', trace: 'Start triggered · Jailbreak Guardrail Passed' },
        { k: 'CLASSIFY', label: 'Classifier AI', trace: 'Intent extracted -> routing to If / else' },
        { k: 'IF / ELSE', label: 'Branch Router', trace: 'Matched condition · dispatching specialist AI' },
        { k: 'GUARDRAIL', label: 'Sales + Verify', trace: 'Hallucination Check Passed · Brief Sent 1.4s' }
      ],
      liveBadge: 'Guardrailed Agent DAG · Live'
    },
    {
      id: 'gemini',
      tool: 'Gemini',
      brandSvg: '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor"><path d="M12 2c.6 5.2 4.8 9.4 10 10-5.2.6-9.4 4.8-10 10-.6-5.2-4.8-9.4-10-10 5.2-.6 9.4-4.8 10-10z"/></svg>',
      brandColor: '#008860',
      kickerColor: '#006C4C',
      bgGradient: 'linear-gradient(118deg, #F4FBF8 0%, #E6F4EA 44%, #D1FAE5 78%, #A7F3D0 100%)',
      spotColor: 'rgba(0, 168, 120, 0.10)',
      file: '04_gemini_workspace_agent.flow · Drive + Apps Script',
      specText:
        'Stage 04 · Gemini Workspace & Document Agent\n' +
        'INBOX_FEED : Lead Briefs & RFP Docs ingested from Drive\n' +
        'TOOLS_SYNC : clasp push Apps Script + Prompt.md loaded\n' +
        'GEMINI_HUB : Agent synthesized scope, pricing & timeline\n' +
        'OUTBOX_DOC : Exec Quote exported to Outbox -> Shared',
      title: 'Gemini Workspace Hub & Document Agent',
      sub: 'Unites Drive Inbox, Apps Script clasp push, and Markdown prompts into ready client briefs.',
      nodes: [
        { k: 'INBOX', label: 'Drive Briefs', trace: 'New RFP Docs dropped in Inbox folder' },
        { k: 'SCRIPTS', label: 'Apps Script + MD', trace: 'Synced Apps Script (clasp) & Prompt.md rules' },
        { k: 'GEMINI HUB', label: 'Gemini Agent', trace: 'Gemini analyzed docs & matched lead scope' },
        { k: 'OUTBOX', label: 'Exec Quote PDF', trace: 'Client Quote saved to Outbox · Ready to send' }
      ],
      liveBadge: 'Drive + Apps Script Hub · Ready'
    },
    {
      id: 'whatsapp',
      tool: 'WhatsApp API',
      brandSvg: '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.2 14.1c-.2.6-1.3 1.2-1.8 1.3-.5.1-1.1.1-1.8-.1-.4-.1-1-.3-1.7-.6-3-1.3-5-4.4-5.1-4.6-.1-.2-1.2-1.6-1.2-3.1s.8-2.2 1-2.5c.3-.3.6-.4.8-.4h.6c.2 0 .4 0 .6.5.2.6.8 2 .9 2.1.1.2.1.3 0 .5l-.4.7c-.2.2-.3.4-.1.7.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.4 2.4 1.5.3.1.5.1.7-.1l.8-1c.2-.2.4-.2.6-.1.2.1 1.6.8 1.9.9.3.1.5.2.5.4 0 .2 0 1-.2 1.6z"/></svg>',
      brandColor: '#15803D',
      kickerColor: '#166534',
      bgGradient: 'linear-gradient(118deg, #FFFFFF 0%, #F4FBF8 48%, #E6F4EA 82%, #CCFBF1 100%)',
      spotColor: 'rgba(0, 168, 120, 0.10)',
      file: '05_whatsapp_cloud_concierge.flow · Meta Official API',
      specText:
        'Stage 05 · Official WhatsApp Cloud Interactive Flow\n' +
        'INBOUND_WA : Customer message triggered Meta webhook\n' +
        'MENU_CLICK : Quick-reply Intent -> Instant Fulfillment\n' +
        'CRM_LOOKUP : Fetched live courier status & lead profile\n' +
        'AUTO_REPLY : Template reply delivered under 1.2s',
      title: 'WhatsApp Interactive Concierge & CRM Bot',
      sub: 'Click any chat option inside the WhatsApp flow to trigger live CRM and order routing.',
      nodes: [
        { k: 'MESSAGE', label: 'Inbound Chat', trace: 'Customer WhatsApp webhook received (200 OK)' },
        { k: 'CHOICE', label: 'Menu Action', trace: 'Interactive button selected · routing intent' },
        { k: 'LOOKUP', label: 'Courier / Lead', trace: 'Fetched live tracking & lead record in 18ms' },
        { k: 'REPLY', label: 'Cloud API Sent', trace: 'Instant WhatsApp reply + CRM ticket updated' }
      ],
      liveBadge: 'Official Meta Cloud API · 24/7 Active'
    },
    {
      id: 'instagram',
      tool: 'Instagram',
      brandSvg: '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none"/></svg>',
      brandColor: '#008860',
      kickerColor: '#006C4C',
      bgGradient: 'linear-gradient(118deg, #F4FBF8 0%, #FFFFFF 44%, #E6F4EA 80%, #D1FAE5 100%)',
      spotColor: 'rgba(0, 168, 120, 0.10)',
      file: '06_instagram_dm_lead_finder.flow · Meta Graph API',
      specText:
        'Stage 06 · Instagram Comment & DM Lead Automation\n' +
        'IG_TRIGGER : Reel Comment "PRICE" & Story Reply caught\n' +
        'KW_FILTER  : Matched buying-intent keyword rules\n' +
        'LEAD_SCORE : Bio & follower lookup -> Hot Lead (92/100)\n' +
        'DM_DISPATCH: Auto DM Quote Link + CRM Lead Saved (0.9s)',
      title: 'Instagram DM Auto-Responder & Lead Finder',
      sub: 'Turns Reel comments and Story replies into qualified CRM leads with instant quote DMs.',
      nodes: [
        { k: 'IG EVENT', label: 'Comment / DM', trace: 'Reel comment "PRICE" & Story reply detected' },
        { k: 'FILTER', label: 'Intent Match', trace: 'Keyword matched commercial inquiry trigger' },
        { k: 'AI SCORER', label: 'Lead Finder', trace: 'Enriched IG handle · Lead Score 92/100 Hot' },
        { k: 'DM + CRM', label: 'Auto DM Sent', trace: 'Sent Quote DM in 0.9s & saved Hot Lead' }
      ],
      liveBadge: 'Meta Graph DM & Comment Bot · Live'
    }
  ];

  function renderN8nWorkflowSvg(t) {
    var col = t.brandColor;
    var ring = function (x, y, w, h, rx) {
      return '<rect class="rs-wf-pulse-ring" x="' + (x - 5) + '" y="' + (y - 5) + '" width="' + (w + 10) + '" height="' + (h + 10) + '" rx="' + (rx + 2) + '" fill="none" stroke="' + col + '" stroke-width="2.4"/>';
    };

    return '<svg class="rs-ai-svg-canvas" viewBox="0 0 820 410" fill="none">' +
      '<defs>' +
        '<pattern id="rsN8nGrid" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.15" fill="rgba(10, 13, 18,0.16)"/></pattern>' +
      '</defs>' +
      '<rect x="4" y="4" width="812" height="402" rx="16" fill="url(#rsN8nGrid)" opacity="0.7"/>' +

      '<!-- Individual Wires (Each Lit Only When Traversed) -->' +
      '<path data-rs-wid="w-tool-set1" class="rs-wf-wire" d="M92 54 C140 54, 146 96, 194 96" stroke-width="2.2"/>' +
      '<path data-rs-wid="w-hook-res" class="rs-wf-wire" d="M92 132 H126" stroke-width="2.2"/>' +
      '<path data-rs-wid="w-res-set" class="rs-wf-wire" d="M180 132 C192 132, 194 176, 206 176" stroke-width="2.2"/>' +
      '<path data-rs-wid="w-chat-mrg" class="rs-wf-wire" d="M92 216 H292" stroke-width="2.2"/>' +
      '<path data-rs-wid="w-mail-mrg" class="rs-wf-wire" d="M92 296 C188 296, 240 232, 292 232" stroke-width="2.2"/>' +

      '<path data-rs-wid="w-set1-ag" class="rs-wf-wire" d="M252 96 C348 96, 366 186, 442 186" stroke-width="2.3"/>' +
      '<path data-rs-wid="w-set-mrg" class="rs-wf-wire" d="M262 176 C278 176, 276 206, 292 206" stroke-width="2.2"/>' +
      '<path data-rs-wid="w-mrg-ag" class="rs-wf-wire" d="M350 214 C396 214, 408 206, 442 206" stroke-width="2.3"/>' +

      '<path data-rs-wid="w-ag-resp" class="rs-wf-wire" d="M598 196 H650" stroke-width="2.4"/>' +
      '<path data-rs-wid="w-resp-upd" class="rs-wf-wire" d="M710 184 C736 184, 742 138, 766 138" stroke-width="2" stroke-dasharray="5 4"/>' +
      '<path data-rs-wid="w-resp-scr" class="rs-wf-wire" d="M710 198 H766" stroke-width="2" stroke-dasharray="5 4"/>' +
      '<path data-rs-wid="w-resp-lead" class="rs-wf-wire" d="M710 212 C736 212, 742 262, 766 262" stroke-width="2" stroke-dasharray="5 4"/>' +

      '<path data-rs-wid="w-top-teams" class="rs-wf-wire" d="M456 84 C470 120, 492 140, 502 164" stroke-width="1.8" stroke-dasharray="4 4"/>' +
      '<path data-rs-wid="w-top-auth" class="rs-wf-wire" d="M536 84 C526 120, 514 140, 514 164" stroke-width="1.8" stroke-dasharray="4 4"/>' +

      '<!-- 7 Bottom Sub-Tool Wires (Each Individual) -->' +
      '<path data-rs-wid="w-ag-oai" class="rs-wf-wire" d="M468 230 C468 272, 232 262, 232 308" stroke-width="1.9" stroke-dasharray="5 4"/>' +
      '<path data-rs-wid="w-ag-mem" class="rs-wf-wire" d="M500 230 C500 272, 314 268, 314 308" stroke-width="1.9" stroke-dasharray="5 4"/>' +
      '<path data-rs-wid="w-ag-calc" class="rs-wf-wire" d="M522 230 C522 272, 396 272, 396 308" stroke-width="1.9" stroke-dasharray="5 4"/>' +
      '<path data-rs-wid="w-ag-sheet" class="rs-wf-wire" d="M540 230 C540 268, 478 268, 478 308" stroke-width="1.9" stroke-dasharray="5 4"/>' +
      '<path data-rs-wid="w-ag-search" class="rs-wf-wire" d="M554 230 C554 276, 560 284, 560 326" stroke-width="1.9" stroke-dasharray="5 4"/>' +
      '<path data-rs-wid="w-ag-task" class="rs-wf-wire" d="M566 230 C574 282, 642 288, 642 326" stroke-width="1.9" stroke-dasharray="5 4"/>' +
      '<path data-rs-wid="w-ag-gmail" class="rs-wf-wire" d="M578 230 C596 278, 724 286, 724 326" stroke-width="1.9" stroke-dasharray="5 4"/>' +

      '<rect x="118" y="44" width="44" height="15" rx="7" fill="#0A0D12"/><text x="140" y="54.5" text-anchor="middle" fill="#FFFFFF" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="8.5" font-weight="700">1 item</text>' +

      '<!-- TRIGGERS (INDIVIDUAL NODES) -->' +
      '<g class="rs-wf-node" data-rs-nid="n-tool" data-rs-ai-trig-path="tool">' +
        ring(34, 24, 58, 56, 11) +
        '<rect x="34" y="24" width="58" height="56" rx="11" fill="#191C21" stroke="rgba(255,255,255,0.28)" stroke-width="2.2"/>' +
        '<circle cx="63" cy="52" r="11" stroke="#F4FBF8" stroke-width="1.9"/><path d="M63 46v6l4.5 2.5" stroke="#6EE7B7" stroke-width="1.9" stroke-linecap="round"/>' +
        '<circle cx="36" cy="26" r="9" fill="#DC2626"/><path d="M37.5 21l-4.5 5.5h3.5l-1 4.5 4.5-5.5h-3.5z" fill="#FFFFFF"/>' +
        '<text x="63" y="94" text-anchor="middle" fill="#0A0D12" font-family="Plus Jakarta Sans,sans-serif" font-size="10.5" font-weight="800">ToolCall</text>' +
      '</g>' +

      '<g class="rs-wf-node" data-rs-nid="n-hook" data-rs-ai-trig-path="hook">' +
        ring(34, 106, 58, 56, 11) +
        '<rect x="34" y="106" width="58" height="56" rx="11" fill="#191C21" stroke="rgba(255,255,255,0.24)" stroke-width="2"/>' +
        '<circle cx="63" cy="134" r="10" stroke="#34D399" stroke-width="1.9"/><circle cx="63" cy="134" r="3" fill="#FFFFFF"/>' +
        '<circle cx="36" cy="108" r="9" fill="#DC2626"/><path d="M37.5 103l-4.5 5.5h3.5l-1 4.5 4.5-5.5h-3.5z" fill="#FFFFFF"/>' +
        '<text x="63" y="176" text-anchor="middle" fill="#0A0D12" font-family="Plus Jakarta Sans,sans-serif" font-size="10" font-weight="800">Lead Webhook</text>' +
      '</g>' +

      '<g class="rs-wf-node" data-rs-nid="n-chat" data-rs-ai-trig-path="chat">' +
        ring(34, 188, 58, 56, 11) +
        '<rect x="34" y="188" width="58" height="56" rx="11" fill="#191C21" stroke="rgba(255,255,255,0.24)" stroke-width="2"/>' +
        '<rect x="49" y="205" width="28" height="20" rx="5" stroke="#F4FBF8" stroke-width="1.9"/><path d="M55 215h16" stroke="#6EE7B7" stroke-width="1.8"/>' +
        '<circle cx="36" cy="190" r="9" fill="#DC2626"/><path d="M37.5 185l-4.5 5.5h3.5l-1 4.5 4.5-5.5h-3.5z" fill="#FFFFFF"/>' +
        '<text x="63" y="258" text-anchor="middle" fill="#0A0D12" font-family="Plus Jakarta Sans,sans-serif" font-size="10" font-weight="800">Chat Trigger</text>' +
      '</g>' +

      '<g class="rs-wf-node" data-rs-nid="n-mail" data-rs-ai-trig-path="mail">' +
        ring(34, 270, 58, 56, 11) +
        '<rect x="34" y="270" width="58" height="56" rx="11" fill="#191C21" stroke="rgba(255,255,255,0.22)" stroke-width="2"/>' +
        '<path d="M47 288h32v20H47z" stroke="#A7F3D0" stroke-width="1.8"/><path d="M47 288l16 12 16-12" stroke="#A7F3D0" stroke-width="1.8"/>' +
        '<circle cx="36" cy="272" r="9" fill="#DC2626"/><path d="M37.5 267l-4.5 5.5h3.5l-1 4.5 4.5-5.5h-3.5z" fill="#FFFFFF"/>' +
        '<text x="63" y="340" text-anchor="middle" fill="#0A0D12" font-family="Plus Jakarta Sans,sans-serif" font-size="10" font-weight="800">Gmail Trigger</text>' +
      '</g>' +

      '<!-- TRANSFORM & ROUTER NODES (INDIVIDUAL) -->' +
      '<g class="rs-wf-node" data-rs-nid="n-res" data-rs-jump-beat="1">' +
        ring(126, 106, 54, 52, 10) +
        '<rect x="126" y="106" width="54" height="52" rx="10" fill="#191C21" stroke="rgba(255,255,255,0.24)" stroke-width="2"/>' +
        '<path d="M145 140l15-15 4 4-15 15h-4z" fill="#34D399"/>' +
        '<text x="153" y="172" text-anchor="middle" fill="#0A0D12" font-family="Plus Jakarta Sans,sans-serif" font-size="9.5" font-weight="800">SetResearch</text>' +
      '</g>' +

      '<g class="rs-wf-node" data-rs-nid="n-set1" data-rs-jump-beat="1">' +
        ring(194, 68, 58, 56, 11) +
        '<rect x="194" y="68" width="58" height="56" rx="11" fill="#191C21" stroke="rgba(255,255,255,0.24)" stroke-width="2"/>' +
        '<path d="M214 104l16-16 4 4-16 16h-4z" fill="#34D399"/>' +
        '<text x="223" y="138" text-anchor="middle" fill="#0A0D12" font-family="Plus Jakarta Sans,sans-serif" font-size="10" font-weight="800">SetSessionID1</text>' +
      '</g>' +

      '<g class="rs-wf-node" data-rs-nid="n-set" data-rs-jump-beat="1">' +
        ring(206, 150, 56, 52, 10) +
        '<rect x="206" y="150" width="56" height="52" rx="10" fill="#191C21" stroke="rgba(255,255,255,0.24)" stroke-width="2"/>' +
        '<path d="M225 184l15-15 4 4-15 15h-4z" fill="#34D399"/>' +
        '<text x="234" y="216" text-anchor="middle" fill="#0A0D12" font-family="Plus Jakarta Sans,sans-serif" font-size="9.5" font-weight="800">SetSessionID</text>' +
      '</g>' +

      '<g class="rs-wf-node" data-rs-nid="n-mrg" data-rs-jump-beat="1">' +
        ring(292, 186, 58, 56, 11) +
        '<rect x="292" y="186" width="58" height="56" rx="11" fill="#191C21" stroke="rgba(255,255,255,0.24)" stroke-width="2.2"/>' +
        '<path d="M308 214h22M322 206l8 8-8 8" stroke="#34D399" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<text x="321" y="256" text-anchor="middle" fill="#0A0D12" font-family="Plus Jakarta Sans,sans-serif" font-size="10" font-weight="800">Merge Router</text>' +
      '</g>' +

      '<!-- TOP OPTIONAL NODES -->' +
      '<g class="rs-wf-node" data-rs-nid="n-teams">' +
        '<circle class="rs-wf-pulse-ring" cx="456" cy="64" r="25" fill="none" stroke="' + col + '" stroke-width="2.2"/>' +
        '<circle cx="456" cy="64" r="20" fill="#191C21" stroke="rgba(255,255,255,0.28)" stroke-width="1.6"/>' +
        '<text x="456" y="68" text-anchor="middle" fill="#FFFFFF" font-family="Plus Jakarta Sans,sans-serif" font-size="12" font-weight="800">T</text>' +
        '<text x="456" y="96" text-anchor="middle" fill="#0A0D12" font-family="Plus Jakarta Sans,sans-serif" font-size="9" font-weight="800">Teams Ops</text>' +
      '</g>' +
      '<g class="rs-wf-node" data-rs-nid="n-auth">' +
        '<circle class="rs-wf-pulse-ring" cx="536" cy="64" r="25" fill="none" stroke="' + col + '" stroke-width="2.2"/>' +
        '<circle cx="536" cy="64" r="20" fill="#191C21" stroke="rgba(255,255,255,0.28)" stroke-width="1.6"/>' +
        '<path d="M528 66l8-8 8 8v6h-16z" stroke="#F4FBF8" stroke-width="1.6"/>' +
        '<text x="536" y="96" text-anchor="middle" fill="#0A0D12" font-family="Plus Jakarta Sans,sans-serif" font-size="9" font-weight="800">Auth Guard</text>' +
      '</g>' +

      '<!-- CENTRAL AI AGENT NODE -->' +
      '<g class="rs-wf-node" data-rs-nid="n-agent" data-rs-jump-beat="2">' +
        ring(442, 164, 156, 66, 13) +
        '<rect x="442" y="164" width="156" height="66" rx="13" fill="#0A0D12" stroke="rgba(255,255,255,0.34)" stroke-width="2.5"/>' +
        '<rect x="460" y="182" width="28" height="26" rx="6" fill="#00A878"/><circle cx="469" cy="193" r="2.5" fill="#0A0D12"/><circle cx="479" cy="193" r="2.5" fill="#0A0D12"/>' +
        '<text x="500" y="201" fill="#FFFFFF" font-family="Plus Jakarta Sans,sans-serif" font-size="14" font-weight="800">AI Agent</text>' +
        '<text x="468" y="244" text-anchor="middle" fill="#006C4C" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="8.5" font-weight="800">Model*</text>' +
        '<text x="514" y="244" text-anchor="middle" fill="#006C4C" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="8.5" font-weight="800">Memory</text>' +
        '<text x="562" y="244" text-anchor="middle" fill="#006C4C" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="8.5" font-weight="800">Tools</text>' +
      '</g>' +

      '<!-- 7 INDIVIDUAL SUB-TOOL NODES -->' +
      '<g class="rs-wf-node" data-rs-nid="n-oai">' +
        '<circle class="rs-wf-pulse-ring" cx="232" cy="332" r="29" fill="none" stroke="' + col + '" stroke-width="2.2"/>' +
        '<circle cx="232" cy="332" r="24" fill="#191C21" stroke="#5C5E65" stroke-width="2"/><circle cx="232" cy="332" r="9" stroke="#FFFFFF" stroke-width="1.8"/>' +
        '<text x="232" y="372" text-anchor="middle" fill="#0A0D12" font-family="Plus Jakarta Sans,sans-serif" font-size="10" font-weight="800">OpenAI Model</text>' +
      '</g>' +
      '<g class="rs-wf-node" data-rs-nid="n-mem">' +
        '<circle class="rs-wf-pulse-ring" cx="314" cy="332" r="29" fill="none" stroke="' + col + '" stroke-width="2.2"/>' +
        '<circle cx="314" cy="332" r="24" fill="#191C21" stroke="#5C5E65" stroke-width="2"/><ellipse cx="314" cy="326" rx="9" ry="4" stroke="#6EE7B7" stroke-width="1.7"/><path d="M305 326v11c0 2.2 4 4 9 4s9-1.8 9-4v-11" stroke="#6EE7B7" stroke-width="1.7"/>' +
        '<text x="314" y="372" text-anchor="middle" fill="#0A0D12" font-family="Plus Jakarta Sans,sans-serif" font-size="10" font-weight="800">Memory</text>' +
      '</g>' +
      '<g class="rs-wf-node" data-rs-nid="n-calc">' +
        '<circle class="rs-wf-pulse-ring" cx="396" cy="332" r="29" fill="none" stroke="' + col + '" stroke-width="2.2"/>' +
        '<circle cx="396" cy="332" r="24" fill="#191C21" stroke="#5C5E65" stroke-width="2"/><rect x="387" y="321" width="18" height="22" rx="3" stroke="#FFFFFF" stroke-width="1.7"/><path d="M391 327h10" stroke="#6EE7B7" stroke-width="2"/>' +
        '<text x="396" y="372" text-anchor="middle" fill="#0A0D12" font-family="Plus Jakarta Sans,sans-serif" font-size="10" font-weight="800">Calculator</text>' +
      '</g>' +
      '<g class="rs-wf-node" data-rs-nid="n-sheet">' +
        '<circle class="rs-wf-pulse-ring" cx="478" cy="332" r="29" fill="none" stroke="#15803D" stroke-width="2.2"/>' +
        '<circle cx="478" cy="332" r="24" fill="#191C21" stroke="#15803D" stroke-width="2"/><rect x="469" y="320" width="18" height="23" rx="3" fill="#22C55E"/><path d="M473 328h10M473 334h10" stroke="#FFFFFF" stroke-width="1.6"/>' +
        '<text x="478" y="372" text-anchor="middle" fill="#0A0D12" font-family="Plus Jakarta Sans,sans-serif" font-size="10" font-weight="800">Google Sheets</text>' +
      '</g>' +
      '<g class="rs-wf-node" data-rs-nid="n-search">' +
        '<circle class="rs-wf-pulse-ring" cx="560" cy="348" r="27" fill="none" stroke="#008860" stroke-width="2.2"/>' +
        '<circle cx="560" cy="348" r="22" fill="#191C21" stroke="#008860" stroke-width="2"/><circle cx="560" cy="348" r="9" stroke="#34D399" stroke-width="1.8"/><path d="M551 348h18M560 339v18" stroke="#34D399" stroke-width="1.3"/>' +
        '<text x="560" y="386" text-anchor="middle" fill="#0A0D12" font-family="Plus Jakarta Sans,sans-serif" font-size="9.5" font-weight="800">Lead Search</text>' +
      '</g>' +
      '<g class="rs-wf-node" data-rs-nid="n-task">' +
        '<circle class="rs-wf-pulse-ring" cx="642" cy="348" r="27" fill="none" stroke="#059669" stroke-width="2.2"/>' +
        '<circle cx="642" cy="348" r="22" fill="#191C21" stroke="#059669" stroke-width="2"/><path d="M635 348l5 5 9-9" stroke="#34D399" stroke-width="2.2" stroke-linecap="round"/>' +
        '<text x="642" y="386" text-anchor="middle" fill="#0A0D12" font-family="Plus Jakarta Sans,sans-serif" font-size="9.5" font-weight="800">Create Task</text>' +
      '</g>' +
      '<g class="rs-wf-node" data-rs-nid="n-gmail">' +
        '<circle class="rs-wf-pulse-ring" cx="724" cy="348" r="27" fill="none" stroke="#00A878" stroke-width="2.2"/>' +
        '<circle cx="724" cy="348" r="22" fill="#191C21" stroke="#00A878" stroke-width="2"/><path d="M714 341h20v14h-20z" stroke="#A7F3D0" stroke-width="1.7"/><path d="M714 341l10 8 10-8" stroke="#A7F3D0" stroke-width="1.7"/>' +
        '<text x="724" y="386" text-anchor="middle" fill="#0A0D12" font-family="Plus Jakarta Sans,sans-serif" font-size="9.5" font-weight="800">Send Gmail</text>' +
      '</g>' +

      '<!-- OUTPUT NODES (INDIVIDUAL) -->' +
      '<g class="rs-wf-node" data-rs-nid="n-resp" data-rs-jump-beat="5">' +
        ring(650, 168, 60, 58, 12) +
        '<rect x="650" y="168" width="60" height="58" rx="12" fill="#191C21" stroke="rgba(255,255,255,0.28)" stroke-width="2.3"/>' +
        '<circle cx="680" cy="197" r="11" stroke="#34D399" stroke-width="2"/><path d="M675 197l4 4 7-7" stroke="#34D399" stroke-width="2.2" stroke-linecap="round"/>' +
        '<text x="680" y="240" text-anchor="middle" fill="#0A0D12" font-family="Plus Jakarta Sans,sans-serif" font-size="10" font-weight="800">Respond</text>' +
        '<text x="680" y="253" text-anchor="middle" fill="#065F46" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="8.5" font-weight="800">200 OK</text>' +
      '</g>' +
      '<g class="rs-wf-node" data-rs-nid="n-upd">' +
        '<circle class="rs-wf-pulse-ring" cx="786" cy="138" r="25" fill="none" stroke="#059669" stroke-width="2.2"/>' +
        '<circle cx="786" cy="138" r="20" fill="#191C21" stroke="#059669" stroke-width="2"/><path d="M780 138l4 4 8-8" stroke="#34D399" stroke-width="2" stroke-linecap="round"/>' +
        '<text x="786" y="170" text-anchor="middle" fill="#0A0D12" font-family="Plus Jakarta Sans,sans-serif" font-size="9" font-weight="800">Update List</text>' +
      '</g>' +
      '<g class="rs-wf-node" data-rs-nid="n-scr">' +
        '<circle class="rs-wf-pulse-ring" cx="786" cy="198" r="25" fill="none" stroke="#059669" stroke-width="2.2"/>' +
        '<circle cx="786" cy="198" r="20" fill="#191C21" stroke="#059669" stroke-width="2"/><path d="M780 198l4 4 8-8" stroke="#34D399" stroke-width="2" stroke-linecap="round"/>' +
        '<text x="786" y="230" text-anchor="middle" fill="#0A0D12" font-family="Plus Jakarta Sans,sans-serif" font-size="9" font-weight="800">Score Lead</text>' +
      '</g>' +
      '<g class="rs-wf-node" data-rs-nid="n-lead" data-rs-jump-beat="6">' +
        '<circle class="rs-wf-pulse-ring" cx="786" cy="262" r="27" fill="none" stroke="#059669" stroke-width="2.4"/>' +
        '<circle cx="786" cy="262" r="22" fill="#059669" stroke="#FFFFFF" stroke-width="2.2"/><circle cx="786" cy="257" r="4.5" fill="#FFFFFF"/><path d="M777 271c0-4 4-6.5 9-6.5s9 2.5 9 6.5" stroke="#FFFFFF" stroke-width="1.9" stroke-linecap="round"/>' +
        '<text x="786" y="298" text-anchor="middle" fill="#065F46" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="8.5" font-weight="800">1 Lead Found</text>' +
      '</g>' +
      '<g data-rs-pulse-host></g>' +
    '</svg>';
  }

  function renderMakeWorkflowSvg() {
    return '<svg class="rs-ai-svg-canvas" viewBox="0 0 820 410" fill="none">' +
      '<defs><pattern id="rsMakeGrid" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.1" fill="rgba(10, 13, 18,0.12)"/></pattern></defs>' +
      '<rect x="4" y="4" width="812" height="402" rx="16" fill="url(#rsMakeGrid)" opacity="0.6"/>' +

      '<path data-rs-wid="m-hook-parse" class="rs-wf-wire" d="M84 188 H132" stroke-width="3" stroke-dasharray="4 6"/>' +
      '<path data-rs-wid="m-parse-rtr" class="rs-wf-wire" d="M184 188 H234" stroke-width="3" stroke-dasharray="4 6"/>' +
      '<path data-rs-wid="m-rtr-top1" class="rs-wf-wire" d="M292 172 C332 130, 344 88, 377 88" stroke-width="3" stroke-dasharray="4 6"/>' +
      '<path data-rs-wid="m-top-slack" class="rs-wf-wire" d="M431 88 H499" stroke-width="3" stroke-dasharray="4 6"/>' +
      '<path data-rs-wid="m-top-200" class="rs-wf-wire" d="M553 88 H625" stroke-width="3" stroke-dasharray="4 6"/>' +
      '<path data-rs-wid="m-rtr-enr" class="rs-wf-wire" d="M292 204 C332 252, 340 282, 358 282" stroke-width="3" stroke-dasharray="4 6"/>' +
      '<path data-rs-wid="m-enr-air" class="rs-wf-wire" d="M410 282 H464" stroke-width="3" stroke-dasharray="4 6"/>' +
      '<path data-rs-wid="m-air-flt" class="rs-wf-wire" d="M516 282 H572" stroke-width="3" stroke-dasharray="4 6"/>' +
      '<path data-rs-wid="m-flt-lead" class="rs-wf-wire" d="M626 282 C652 282, 658 214, 677 214" stroke-width="3" stroke-dasharray="4 6"/>' +
      '<path data-rs-wid="m-lead-out" class="rs-wf-wire" d="M727 214 H754" stroke-width="3" stroke-dasharray="4 6"/>' +
      '<path data-rs-wid="m-flt-sheet" class="rs-wf-wire" d="M626 282 H678" stroke-width="2.6" stroke-dasharray="4 6"/>' +
      '<path data-rs-wid="m-flt-skip" class="rs-wf-wire" d="M626 282 C652 282, 658 346, 682 346" stroke-width="2.2" stroke-dasharray="4 6"/>' +

      '<g class="rs-wf-node" data-rs-nid="mn-hook" data-rs-ai-trigger="1">' +
        '<circle class="rs-wf-pulse-ring" cx="56" cy="188" r="36" fill="none" stroke="#008860" stroke-width="2.6"/>' +
        '<circle cx="56" cy="188" r="30" fill="#008860" stroke="#FFFFFF" stroke-width="2.6"/><circle cx="56" cy="188" r="9.5" stroke="#FFFFFF" stroke-width="2"/>' +
        '<circle cx="34" cy="210" r="10" fill="#DC2626" stroke="#FFFFFF" stroke-width="1.8"/><path d="M35.5 204.5l-4 5h3l-1 4.5 4.2-5.2h-3z" fill="#FFFFFF"/>' +
        '<text x="56" y="236" text-anchor="middle" fill="#0A0D12" font-family="Plus Jakarta Sans,sans-serif" font-size="11.5" font-weight="800">Webhook</text>' +
      '</g>' +

      '<g class="rs-wf-node" data-rs-nid="mn-parse">' +
        '<circle class="rs-wf-pulse-ring" cx="158" cy="188" r="32" fill="none" stroke="#008860" stroke-width="2.4"/>' +
        '<circle cx="158" cy="188" r="26" fill="#008860" stroke="#FFFFFF" stroke-width="2.4"/><path d="M150 188h16M158 180v16" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round"/>' +
        '<text x="158" y="232" text-anchor="middle" fill="#0A0D12" font-family="Plus Jakarta Sans,sans-serif" font-size="11" font-weight="800">Tools Parse</text>' +
      '</g>' +

      '<g class="rs-wf-node" data-rs-nid="mn-rtr">' +
        '<circle class="rs-wf-pulse-ring" cx="264" cy="188" r="36" fill="none" stroke="#008860" stroke-width="2.6"/>' +
        '<circle cx="264" cy="188" r="30" fill="#00A878" stroke="#FFFFFF" stroke-width="2.6"/>' +
        '<circle cx="255" cy="188" r="4" fill="#FFFFFF"/><circle cx="274" cy="178" r="4" fill="#FFFFFF"/><circle cx="274" cy="198" r="4" fill="#FFFFFF"/>' +
        '<text x="264" y="236" text-anchor="middle" fill="#0A0D12" font-family="Plus Jakarta Sans,sans-serif" font-size="11.5" font-weight="800">Router</text>' +
      '</g>' +

      '<g class="rs-wf-node" data-rs-nid="mn-sheets">' +
        '<circle class="rs-wf-pulse-ring" cx="404" cy="88" r="33" fill="none" stroke="#16A34A" stroke-width="2.4"/>' +
        '<circle cx="404" cy="88" r="27" fill="#16A34A" stroke="#FFFFFF" stroke-width="2.4"/><rect x="394" y="75" width="20" height="25" rx="3" fill="#FFFFFF"/><path d="M398 83h12M398 89h12" stroke="#16A34A" stroke-width="1.8"/>' +
        '<text x="404" y="132" text-anchor="middle" fill="#0A0D12" font-family="Plus Jakarta Sans,sans-serif" font-size="11" font-weight="800">Google Sheets</text>' +
      '</g>' +
      '<g class="rs-wf-node" data-rs-nid="mn-slack">' +
        '<circle class="rs-wf-pulse-ring" cx="526" cy="88" r="33" fill="none" stroke="#0A0D12" stroke-width="2.4"/>' +
        '<circle cx="526" cy="88" r="27" fill="#0A0D12" stroke="#FFFFFF" stroke-width="2.4"/><text x="526" y="94" text-anchor="middle" fill="#FFFFFF" font-family="Plus Jakarta Sans,sans-serif" font-size="18" font-weight="800">#</text>' +
        '<text x="526" y="132" text-anchor="middle" fill="#0A0D12" font-family="Plus Jakarta Sans,sans-serif" font-size="11" font-weight="800">Slack Ops</text>' +
      '</g>' +
      '<g class="rs-wf-node" data-rs-nid="mn-hook200">' +
        '<circle class="rs-wf-pulse-ring" cx="652" cy="88" r="33" fill="none" stroke="#059669" stroke-width="2.4"/>' +
        '<circle cx="652" cy="88" r="27" fill="#008860" stroke="#FFFFFF" stroke-width="2.4"/><path d="M642 88l6 6 12-12" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round"/>' +
        '<text x="652" y="132" text-anchor="middle" fill="#065F46" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="10.5" font-weight="800">Webhook 200 OK</text>' +
      '</g>' +

      '<g class="rs-wf-node" data-rs-nid="mn-enr">' +
        '<circle class="rs-wf-pulse-ring" cx="384" cy="282" r="32" fill="none" stroke="#00A878" stroke-width="2.4"/>' +
        '<circle cx="384" cy="282" r="26" fill="#00A878" stroke="#FFFFFF" stroke-width="2.4"/><path d="M384 269l14 7-14 7-14-7z" fill="#FFFFFF"/>' +
        '<text x="384" y="326" text-anchor="middle" fill="#0A0D12" font-family="Plus Jakarta Sans,sans-serif" font-size="11" font-weight="800">Lead Enrich</text>' +
      '</g>' +

      '<g class="rs-wf-node" data-rs-nid="mn-air">' +
        '<circle class="rs-wf-pulse-ring" cx="490" cy="282" r="32" fill="none" stroke="#008860" stroke-width="2.4"/>' +
        '<circle cx="490" cy="282" r="26" fill="#008860" stroke="#FFFFFF" stroke-width="2.4"/><rect x="479" y="272" width="22" height="20" rx="4" stroke="#FFFFFF" stroke-width="2"/><path d="M479 280h22" stroke="#FFFFFF" stroke-width="1.8"/>' +
        '<text x="490" y="326" text-anchor="middle" fill="#0A0D12" font-family="Plus Jakarta Sans,sans-serif" font-size="11" font-weight="800">Airtable CRM</text>' +
      '</g>' +

      '<rect x="524" y="256" width="54" height="17" rx="8" fill="#0A0D12"/><text x="551" y="268" text-anchor="middle" fill="#FFFFFF" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="8.5" font-weight="700">Score&gt;75</text>' +

      '<g class="rs-wf-node" data-rs-nid="mn-flt">' +
        '<circle class="rs-wf-pulse-ring" cx="598" cy="282" r="32" fill="none" stroke="#008860" stroke-width="2.4"/>' +
        '<circle cx="598" cy="282" r="26" fill="#00A878" stroke="#FFFFFF" stroke-width="2.4"/><path d="M589 275h18l-6.5 8v7l-5-2.5v-4.5z" fill="#FFFFFF"/>' +
        '<text x="598" y="326" text-anchor="middle" fill="#0A0D12" font-family="Plus Jakarta Sans,sans-serif" font-size="11" font-weight="800">Lead Filter</text>' +
      '</g>' +

      '<g class="rs-wf-node" data-rs-nid="mn-lead">' +
        '<circle class="rs-wf-pulse-ring" cx="702" cy="214" r="31" fill="none" stroke="#059669" stroke-width="2.4"/>' +
        '<circle cx="702" cy="214" r="25" fill="#059669" stroke="#FFFFFF" stroke-width="2.4"/><path d="M694 214l5 5 11-11" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round"/>' +
        '<text x="702" y="253" text-anchor="middle" fill="#065F46" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="9.5" font-weight="800">1 Lead Saved</text>' +
      '</g>' +
      '<g class="rs-wf-node" data-rs-nid="mn-sync">' +
        '<circle class="rs-wf-pulse-ring" cx="702" cy="282" r="29" fill="none" stroke="#16A34A" stroke-width="2.2"/>' +
        '<circle cx="702" cy="282" r="24" fill="#16A34A" stroke="#FFFFFF" stroke-width="2.2"/><rect x="694" y="271" width="16" height="21" rx="2.5" fill="#FFFFFF"/>' +
        '<text x="702" y="320" text-anchor="middle" fill="#0A0D12" font-family="Plus Jakarta Sans,sans-serif" font-size="10" font-weight="800">Sync Sheet</text>' +
      '</g>' +
      '<g class="rs-wf-node" data-rs-nid="mn-skip">' +
        '<circle class="rs-wf-pulse-ring" cx="702" cy="348" r="25" fill="none" stroke="#5C5E65" stroke-width="2"/>' +
        '<circle cx="702" cy="348" r="20" fill="#E2E8F0" stroke="#FFFFFF" stroke-width="1.8"/><text x="702" y="353" text-anchor="middle" fill="#5C5E65" font-family="Plus Jakarta Sans,sans-serif" font-size="13" font-weight="800">&gt;&gt;</text>' +
        '<text x="702" y="382" text-anchor="middle" fill="#5C5E65" font-family="Plus Jakarta Sans,sans-serif" font-size="9.5" font-weight="700">Skip Low</text>' +
      '</g>' +
      '<g class="rs-wf-node" data-rs-nid="mn-out">' +
        '<circle class="rs-wf-pulse-ring" cx="778" cy="214" r="30" fill="none" stroke="#008860" stroke-width="2.4"/>' +
        '<circle cx="778" cy="214" r="24" fill="#008860" stroke="#FFFFFF" stroke-width="2.4"/><circle cx="778" cy="214" r="7" stroke="#FFFFFF" stroke-width="2"/>' +
        '<text x="778" y="252" text-anchor="middle" fill="#0A0D12" font-family="Plus Jakarta Sans,sans-serif" font-size="10" font-weight="800">Webhook Out</text>' +
      '</g>' +
      '<g data-rs-pulse-host></g>' +
    '</svg>';
  }

  function renderOpenAiWorkflowSvg(t, branchIdx) {
    var col = t.brandColor;
    var b = (typeof branchIdx === 'number') ? branchIdx : 0;
    return '<svg class="rs-ai-svg-canvas" viewBox="0 0 820 410" fill="none">' +
      '<defs><pattern id="rsOaiGrid" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.1" fill="rgba(10, 13, 18,0.13)"/></pattern></defs>' +
      '<rect x="4" y="4" width="812" height="402" rx="16" fill="url(#rsOaiGrid)" opacity="0.65"/>' +

      '<path data-rs-wid="o-st-grd" class="rs-wf-wire" d="M106 184 H140" stroke-width="2.4"/>' +
      '<path data-rs-wid="o-grd-cls" class="rs-wf-wire" d="M286 174 C306 174, 306 138, 326 138" stroke-width="2.4"/>' +
      '<path data-rs-wid="o-grd-end" class="rs-wf-wire" d="M286 218 C306 218, 306 244, 326 244" stroke-width="2"/>' +
      '<path data-rs-wid="o-cls-if" class="rs-wf-wire" d="M472 138 H504" stroke-width="2.4"/>' +

      '<path data-rs-wid="o-if-b0" class="rs-wf-wire" d="M626 132 C644 132, 648 88, 668 88" stroke-width="2.4"/>' +
      '<path data-rs-wid="o-if-b1" class="rs-wf-wire" d="M626 174 H668" stroke-width="2.4"/>' +
      '<path data-rs-wid="o-if-b2" class="rs-wf-wire" d="M626 216 C644 216, 648 244, 668 244" stroke-width="2.4"/>' +
      '<path data-rs-wid="o-b0-hal" class="rs-wf-wire" d="M737 116 C780 180, 770 338, 706 338" stroke-width="2.1" stroke-dasharray="5 4"/>' +
      '<path data-rs-wid="o-b1-hal" class="rs-wf-wire" d="M737 194 C770 230, 764 338, 706 338" stroke-width="2.1" stroke-dasharray="5 4"/>' +
      '<path data-rs-wid="o-b2-hal" class="rs-wf-wire" d="M736 274 V338 H706" stroke-width="2.1" stroke-dasharray="5 4"/>' +

      '<g class="rs-wf-node" data-rs-nid="oa-start" data-rs-ai-trigger="1">' +
        '<rect class="rs-wf-pulse-ring" x="19" y="155" width="92" height="58" rx="14" fill="none" stroke="' + col + '" stroke-width="2.4"/>' +
        '<rect x="24" y="160" width="82" height="48" rx="12" fill="rgba(255,255,255,0.94)" stroke="' + col + '" stroke-width="2.2"/>' +
        '<path d="M40 176l11 8-11 8z" fill="' + col + '"/><text x="60" y="189" fill="#0A0D12" font-family="Plus Jakarta Sans,sans-serif" font-size="13" font-weight="800">Start</text>' +
      '</g>' +

      '<g class="rs-wf-node" data-rs-nid="oa-guard">' +
        '<rect class="rs-wf-pulse-ring" x="135" y="123" width="156" height="128" rx="15" fill="none" stroke="' + col + '" stroke-width="2.4"/>' +
        '<rect x="140" y="128" width="146" height="118" rx="13" fill="rgba(255,255,255,0.95)" stroke="rgba(10, 13, 18,0.22)" stroke-width="2.2"/>' +
        '<text x="158" y="154" fill="#0A0D12" font-family="Plus Jakarta Sans,sans-serif" font-size="12" font-weight="800">Jailbreak Guard</text>' +
        '<rect x="156" y="168" width="114" height="28" rx="7" fill="#DCFCE7"/><text x="213" y="186" text-anchor="middle" fill="#065F46" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="10.5" font-weight="800">Pass</text>' +
        '<rect x="156" y="204" width="114" height="28" rx="7" fill="#E6F4EA"/><text x="213" y="222" text-anchor="middle" fill="#5C5E65" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="10.5" font-weight="700">Fail</text>' +
      '</g>' +

      '<g class="rs-wf-node" data-rs-nid="oa-class">' +
        '<rect class="rs-wf-pulse-ring" x="321" y="101" width="156" height="76" rx="15" fill="none" stroke="' + col + '" stroke-width="2.4"/>' +
        '<rect x="326" y="106" width="146" height="66" rx="13" fill="rgba(255,255,255,0.96)" stroke="rgba(10, 13, 18,0.24)" stroke-width="2.4"/>' +
        '<path d="M346 130l10 6-10 6z" fill="' + col + '"/><text x="364" y="137" fill="#0A0D12" font-family="Plus Jakarta Sans,sans-serif" font-size="12.5" font-weight="800">Classifier</text>' +
        '<text x="364" y="156" fill="#5C5E65" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="10" font-weight="700">Intent Agent</text>' +
      '</g>' +

      '<g class="rs-wf-node" data-rs-nid="oa-end">' +
        '<rect class="rs-wf-pulse-ring" x="321" y="217" width="106" height="54" rx="12" fill="none" stroke="' + col + '" stroke-width="2.2"/>' +
        '<rect x="326" y="222" width="96" height="44" rx="10" fill="rgba(255,255,255,0.88)" stroke="rgba(10, 13, 18,0.22)" stroke-width="2"/>' +
        '<rect x="344" y="237" width="13" height="13" rx="3" stroke="#5C5E65" stroke-width="1.8"/><text x="368" y="249" fill="#0A0D12" font-family="Plus Jakarta Sans,sans-serif" font-size="12" font-weight="800">Fallback</text>' +
      '</g>' +

      '<g class="rs-wf-node" data-rs-nid="oa-ifelse">' +
        '<rect class="rs-wf-pulse-ring" x="499" y="79" width="132" height="168" rx="15" fill="none" stroke="' + col + '" stroke-width="2.4"/>' +
        '<rect x="504" y="84" width="122" height="158" rx="13" fill="rgba(255,255,255,0.96)" stroke="rgba(10, 13, 18,0.24)" stroke-width="2.4"/>' +
        '<text x="522" y="108" fill="#0A0D12" font-family="Plus Jakarta Sans,sans-serif" font-size="12.5" font-weight="800">If / else</text>' +
        '<g data-rs-wf-branch="0" style="cursor:pointer;"><rect data-rs-bpill="0" x="515" y="120" width="100" height="32" rx="7" fill="' + (b === 0 ? col : '#E6F4EA') + '"/><text data-rs-btxt="0" x="565" y="140" text-anchor="middle" fill="' + (b === 0 ? '#FFFFFF' : '#0A0D12') + '" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="10" font-weight="800">lead_qualify</text></g>' +
        '<g data-rs-wf-branch="1" style="cursor:pointer;"><rect data-rs-bpill="1" x="515" y="160" width="100" height="32" rx="7" fill="' + (b === 1 ? col : '#E6F4EA') + '"/><text data-rs-btxt="1" x="565" y="180" text-anchor="middle" fill="' + (b === 1 ? '#FFFFFF' : '#0A0D12') + '" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="10" font-weight="800">book_demo</text></g>' +
        '<g data-rs-wf-branch="2" style="cursor:pointer;"><rect data-rs-bpill="2" x="515" y="200" width="100" height="32" rx="7" fill="' + (b === 2 ? col : '#E6F4EA') + '"/><text data-rs-btxt="2" x="565" y="220" text-anchor="middle" fill="' + (b === 2 ? '#FFFFFF' : '#0A0D12') + '" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="10" font-weight="800">support</text></g>' +
      '</g>' +

      '<g class="rs-wf-node" data-rs-nid="oa-b0">' +
        '<rect class="rs-wf-pulse-ring" x="663" y="55" width="148" height="66" rx="14" fill="none" stroke="' + col + '" stroke-width="2.4"/>' +
        '<rect x="668" y="60" width="138" height="56" rx="12" fill="#065F46" stroke="#FFFFFF" stroke-width="2.2"/>' +
        '<text x="737" y="84" text-anchor="middle" fill="#FFFFFF" font-family="Plus Jakarta Sans,sans-serif" font-size="12" font-weight="800">Sales Lead AI</text>' +
        '<text x="737" y="102" text-anchor="middle" fill="#A7F3D0" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="9.5" font-weight="800">1 Lead Found</text>' +
      '</g>' +
      '<g class="rs-wf-node" data-rs-nid="oa-b1">' +
        '<rect class="rs-wf-pulse-ring" x="663" y="133" width="148" height="66" rx="14" fill="none" stroke="' + col + '" stroke-width="2.4"/>' +
        '<rect x="668" y="138" width="138" height="56" rx="12" fill="#065F46" stroke="#FFFFFF" stroke-width="2.2"/>' +
        '<text x="737" y="162" text-anchor="middle" fill="#FFFFFF" font-family="Plus Jakarta Sans,sans-serif" font-size="12" font-weight="800">Quote &amp; Cal</text>' +
        '<text x="737" y="180" text-anchor="middle" fill="#A7F3D0" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="9.5" font-weight="800">Slot Booked</text>' +
      '</g>' +
      '<g class="rs-wf-node" data-rs-nid="oa-b2">' +
        '<rect class="rs-wf-pulse-ring" x="663" y="211" width="148" height="66" rx="14" fill="none" stroke="' + col + '" stroke-width="2.4"/>' +
        '<rect x="668" y="216" width="138" height="56" rx="12" fill="#065F46" stroke="#FFFFFF" stroke-width="2.2"/>' +
        '<text x="737" y="240" text-anchor="middle" fill="#FFFFFF" font-family="Plus Jakarta Sans,sans-serif" font-size="12" font-weight="800">Support AI</text>' +
        '<text x="737" y="258" text-anchor="middle" fill="#A7F3D0" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="9.5" font-weight="800">Resolved</text>' +
      '</g>' +

      '<g class="rs-wf-node" data-rs-nid="oa-hal">' +
        '<rect class="rs-wf-pulse-ring" x="487" y="309" width="224" height="58" rx="14" fill="none" stroke="' + col + '" stroke-width="2.4"/>' +
        '<rect x="492" y="314" width="214" height="48" rx="12" fill="rgba(255,255,255,0.95)" stroke="' + col + '" stroke-width="2.2"/>' +
        '<path d="M518 329l8 4v6c0 5-8 8-8 8s-8-3-8-8v-6z" fill="#059669"/>' +
        '<text x="538" y="343" fill="#0A0D12" font-family="Plus Jakarta Sans,sans-serif" font-size="12" font-weight="800">Hallucination Guard OK</text>' +
      '</g>' +
      '<g data-rs-pulse-host></g>' +
    '</svg>';
  }

  function renderGeminiWorkflowSvg(t) {
    var col = t.brandColor;
    return '<svg class="rs-ai-svg-canvas" viewBox="0 0 820 410" fill="none">' +
      '<defs><pattern id="rsGemGrid" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.1" fill="rgba(10, 13, 18,0.12)"/></pattern></defs>' +
      '<rect x="4" y="4" width="812" height="402" rx="16" fill="url(#rsGemGrid)" opacity="0.6"/>' +

      '<path data-rs-wid="g-brief-drv" class="rs-wf-wire" d="M82 138 V198" stroke-width="2.4"/>' +
      '<path data-rs-wid="g-drv-in" class="rs-wf-wire" d="M112 228 C142 228, 152 174, 164 164" stroke-width="2.5"/>' +
      '<path data-rs-wid="g-brief-in" class="rs-wf-wire" d="M126 84 C166 84, 184 108, 192 134" stroke-width="2.6"/>' +
      '<path data-rs-wid="g-in-ag" class="rs-wf-wire" d="M244 156 H292" stroke-width="2.6"/>' +
      '<path data-rs-wid="g-scr-ag" class="rs-wf-wire" d="M352 318 V246" stroke-width="2.2" stroke-dasharray="6 4"/>' +
      '<path data-rs-wid="g-md-ag" class="rs-wf-wire" d="M472 318 V246" stroke-width="2.2" stroke-dasharray="6 4"/>' +
      '<path data-rs-wid="g-ag-out" class="rs-wf-wire" d="M530 156 H574" stroke-width="2.6"/>' +
      '<path data-rs-wid="g-out-q" class="rs-wf-wire" d="M650 156 H698" stroke-width="2.6"/>' +
      '<line x1="20" y1="276" x2="800" y2="276" stroke="rgba(10, 13, 18,0.28)" stroke-width="2" stroke-dasharray="9 6"/>' +

      '<g class="rs-wf-node" data-rs-nid="gm-brief" data-rs-ai-trigger="1">' +
        '<rect class="rs-wf-pulse-ring" x="33" y="29" width="80" height="86" rx="9" fill="none" stroke="' + col + '" stroke-width="2.4"/>' +
        '<rect x="38" y="34" width="48" height="62" rx="6" fill="#00A878" stroke="#0A0D12" stroke-width="2.2"/>' +
        '<rect x="60" y="48" width="48" height="62" rx="6" fill="#00A878" stroke="#0A0D12" stroke-width="2.2"/>' +
        '<path d="M72 68h24M72 78h24M72 88h16" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round"/>' +
        '<text x="76" y="132" text-anchor="middle" fill="#0A0D12" font-family="Plus Jakarta Sans,sans-serif" font-size="12" font-weight="800">Lead Briefs</text>' +
      '</g>' +

      '<g class="rs-wf-node" data-rs-nid="gm-drive">' +
        '<circle class="rs-wf-pulse-ring" cx="82" cy="228" r="32" fill="none" stroke="#16A34A" stroke-width="2.4"/>' +
        '<path d="M76 210l15 26h-30z" fill="#16A34A"/><path d="M76 210l15 26h12l-15-26z" fill="#34D399"/><path d="M61 236h42l-6 10H67z" fill="#00A878"/>' +
        '<text x="82" y="264" text-anchor="middle" fill="#0A0D12" font-family="Plus Jakarta Sans,sans-serif" font-size="11" font-weight="800">Google Drive</text>' +
      '</g>' +

      '<g class="rs-wf-node" data-rs-nid="gm-inbox">' +
        '<rect class="rs-wf-pulse-ring" x="159" y="127" width="88" height="62" rx="10" fill="none" stroke="' + col + '" stroke-width="2.4"/>' +
        '<rect x="164" y="132" width="78" height="52" rx="8" fill="#D1FAE5" stroke="#008860" stroke-width="2.4"/>' +
        '<path d="M164 132h32l8 8h38" stroke="#008860" stroke-width="2.4" fill="none"/>' +
        '<text x="203" y="204" text-anchor="middle" fill="#0A0D12" font-family="Plus Jakarta Sans,sans-serif" font-size="12.5" font-weight="800">Inbox</text>' +
      '</g>' +

      '<g class="rs-wf-node" data-rs-nid="gm-script">' +
        '<rect class="rs-wf-pulse-ring" x="325" y="315" width="54" height="50" rx="10" fill="none" stroke="' + col + '" stroke-width="2.4"/>' +
        '<rect x="294" y="282" width="90" height="22" rx="5" fill="#F4FBF8"/><text x="339" y="297" text-anchor="middle" fill="#0A0D12" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="11" font-weight="800">clasp push</text>' +
        '<rect x="330" y="320" width="44" height="40" rx="8" fill="rgba(255,255,255,0.92)" stroke="#0A0D12" stroke-width="2"/>' +
        '<path d="M342 350l8-18M352 350l10-15" stroke="#00A878" stroke-width="4" stroke-linecap="round"/><path d="M360 350l6-11" stroke="#00A878" stroke-width="4" stroke-linecap="round"/>' +
        '<text x="352" y="382" text-anchor="middle" fill="#0A0D12" font-family="Plus Jakarta Sans,sans-serif" font-size="11.5" font-weight="800">Apps Script</text>' +
      '</g>' +

      '<g class="rs-wf-node" data-rs-nid="gm-md">' +
        '<rect class="rs-wf-pulse-ring" x="445" y="315" width="54" height="50" rx="10" fill="none" stroke="' + col + '" stroke-width="2.4"/>' +
        '<rect x="424" y="282" width="110" height="22" rx="5" fill="#F4FBF8"/><text x="479" y="297" text-anchor="middle" fill="#0A0D12" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="11" font-weight="800">deploy-md.py</text>' +
        '<rect x="450" y="320" width="44" height="40" rx="7" fill="#FFFFFF" stroke="#0A0D12" stroke-width="2"/>' +
        '<text x="472" y="345" text-anchor="middle" fill="#008860" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="12" font-weight="800">MD</text>' +
        '<text x="472" y="382" text-anchor="middle" fill="#0A0D12" font-family="Plus Jakarta Sans,sans-serif" font-size="11.5" font-weight="800">Prompt.md</text>' +
      '</g>' +

      '<g class="rs-wf-node" data-rs-nid="gm-agent">' +
        '<rect class="rs-wf-pulse-ring" x="287" y="41" width="248" height="210" rx="30" fill="none" stroke="' + col + '" stroke-width="2.6"/>' +
        '<rect x="292" y="46" width="238" height="200" rx="28" fill="rgba(255,255,255,0.92)" stroke="#0A0D12" stroke-width="2.8"/>' +
        '<text x="411" y="84" text-anchor="middle" fill="#0A0D12" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="15" font-weight="800">Agent</text>' +
        '<path d="M466 106c.8 6.5 6 11.5 12.5 12.5-6.5.8-11.5 6-12.5 12.5-.8-6.5-6-11.5-12.5-12.5 6.5-.8 11.5-6 12.5-12.5z" fill="#008860"/>' +
        '<text x="398" y="154" text-anchor="middle" fill="#008860" font-family="Plus Jakarta Sans,sans-serif" font-size="34" font-weight="800">Gemini</text>' +
        '<rect x="338" y="182" width="64" height="34" rx="8" fill="#E6F4EA" stroke="#008860" stroke-width="1.6"/><text x="370" y="203" text-anchor="middle" fill="#006C4C" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="10.5" font-weight="800">Script</text>' +
        '<rect x="420" y="182" width="64" height="34" rx="8" fill="#E6F4EA" stroke="#008860" stroke-width="1.6"/><text x="452" y="203" text-anchor="middle" fill="#006C4C" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="10.5" font-weight="800">Rules</text>' +
      '</g>' +

      '<g class="rs-wf-node" data-rs-nid="gm-outbox">' +
        '<rect class="rs-wf-pulse-ring" x="569" y="127" width="86" height="62" rx="10" fill="none" stroke="#059669" stroke-width="2.4"/>' +
        '<rect x="574" y="132" width="76" height="52" rx="8" fill="#D1FAE5" stroke="#008860" stroke-width="2.4"/>' +
        '<text x="612" y="204" text-anchor="middle" fill="#0A0D12" font-family="Plus Jakarta Sans,sans-serif" font-size="12.5" font-weight="800">Outbox</text>' +
      '</g>' +

      '<g class="rs-wf-node" data-rs-nid="gm-quote">' +
        '<rect class="rs-wf-pulse-ring" x="693" y="113" width="66" height="82" rx="9" fill="none" stroke="#059669" stroke-width="2.4"/>' +
        '<rect x="698" y="118" width="56" height="72" rx="7" fill="#00A878" stroke="#059669" stroke-width="2.4"/>' +
        '<path d="M712 142h28M712 154h28M712 166h20" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round"/>' +
        '<text x="726" y="210" text-anchor="middle" fill="#0A0D12" font-family="Plus Jakarta Sans,sans-serif" font-size="12.5" font-weight="800">Client Quote</text>' +
        '<text x="726" y="228" text-anchor="middle" fill="#065F46" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="10.5" font-weight="800">1 Lead Ready</text>' +
      '</g>' +
      '<g data-rs-pulse-host></g>' +
    '</svg>';
  }

  function renderInstagramWorkflowSvg(t) {
    var col = t.brandColor;
    return '<svg class="rs-ai-svg-canvas" viewBox="0 0 820 410" fill="none">' +
      '<defs><pattern id="rsIgGrid" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.1" fill="rgba(0, 108, 76,0.13)"/></pattern></defs>' +
      '<rect x="4" y="4" width="812" height="402" rx="16" fill="url(#rsIgGrid)" opacity="0.65"/>' +

      '<path data-rs-wid="i-reel-kw" class="rs-wf-wire" d="M108 72 C156 72, 164 134, 212 134" stroke-width="2.4"/>' +
      '<path data-rs-wid="i-story-kw" class="rs-wf-wire" d="M108 174 H212" stroke-width="2.4"/>' +
      '<path data-rs-wid="i-dm-kw" class="rs-wf-wire" d="M108 276 C156 276, 164 214, 212 214" stroke-width="2.4"/>' +
      '<path data-rs-wid="i-kw-ag" class="rs-wf-wire" d="M358 174 H414" stroke-width="2.6"/>' +
      '<path data-rs-wid="i-ag-bio" class="rs-wf-wire" d="M454 226 C454 274, 386 280, 386 318" stroke-width="2" stroke-dasharray="5 4"/>' +
      '<path data-rs-wid="i-ag-scr" class="rs-wf-wire" d="M498 226 V318" stroke-width="2" stroke-dasharray="5 4"/>' +
      '<path data-rs-wid="i-ag-dd" class="rs-wf-wire" d="M542 226 C542 274, 610 280, 610 318" stroke-width="2" stroke-dasharray="5 4"/>' +
      '<path data-rs-wid="i-ag-dm" class="rs-wf-wire" d="M582 152 C614 152, 622 98, 654 98" stroke-width="2.4"/>' +
      '<path data-rs-wid="i-ag-crm" class="rs-wf-wire" d="M582 196 C614 196, 622 252, 654 252" stroke-width="2.4"/>' +

      '<g class="rs-wf-node" data-rs-nid="ig-reel" data-rs-ai-trig-path="reel">' +
        '<rect class="rs-wf-pulse-ring" x="39" y="37" width="74" height="70" rx="16" fill="none" stroke="' + col + '" stroke-width="2.4"/>' +
        '<rect x="44" y="42" width="64" height="60" rx="14" fill="#191C21" stroke="rgba(255,255,255,0.28)" stroke-width="2.4"/>' +
        '<rect x="62" y="58" width="28" height="28" rx="7" stroke="#6EE7B7" stroke-width="2"/><circle cx="76" cy="72" r="6" stroke="#FFFFFF" stroke-width="1.9"/>' +
        '<circle cx="46" cy="44" r="9.5" fill="#DC2626"/><path d="M47.5 39l-4.5 5.5h3.5l-1 4.5 4.5-5.5h-3.5z" fill="#FFFFFF"/>' +
        '<text x="76" y="120" text-anchor="middle" fill="#0A0D12" font-family="Plus Jakarta Sans,sans-serif" font-size="11" font-weight="800">Reel Comment</text>' +
      '</g>' +

      '<g class="rs-wf-node" data-rs-nid="ig-story" data-rs-ai-trig-path="story">' +
        '<rect class="rs-wf-pulse-ring" x="39" y="139" width="74" height="70" rx="16" fill="none" stroke="' + col + '" stroke-width="2.4"/>' +
        '<rect x="44" y="144" width="64" height="60" rx="14" fill="#191C21" stroke="rgba(255,255,255,0.25)" stroke-width="2"/>' +
        '<circle cx="76" cy="174" r="12" stroke="#6EE7B7" stroke-width="2" stroke-dasharray="4 3"/>' +
        '<circle cx="46" cy="146" r="9.5" fill="#DC2626"/><path d="M47.5 141l-4.5 5.5h3.5l-1 4.5 4.5-5.5h-3.5z" fill="#FFFFFF"/>' +
        '<text x="76" y="222" text-anchor="middle" fill="#0A0D12" font-family="Plus Jakarta Sans,sans-serif" font-size="11" font-weight="800">Story Reply</text>' +
      '</g>' +

      '<g class="rs-wf-node" data-rs-nid="ig-dm" data-rs-ai-trig-path="dm">' +
        '<rect class="rs-wf-pulse-ring" x="39" y="241" width="74" height="70" rx="16" fill="none" stroke="' + col + '" stroke-width="2.4"/>' +
        '<rect x="44" y="246" width="64" height="60" rx="14" fill="#191C21" stroke="rgba(255,255,255,0.25)" stroke-width="2"/>' +
        '<path d="M58 266l32 8-19 19-4-13z" stroke="#6EE7B7" stroke-width="2" fill="none"/>' +
        '<circle cx="46" cy="248" r="9.5" fill="#DC2626"/><path d="M47.5 243l-4.5 5.5h3.5l-1 4.5 4.5-5.5h-3.5z" fill="#FFFFFF"/>' +
        '<text x="76" y="324" text-anchor="middle" fill="#0A0D12" font-family="Plus Jakarta Sans,sans-serif" font-size="11" font-weight="800">Direct DM</text>' +
      '</g>' +

      '<g class="rs-wf-node" data-rs-nid="ig-kw">' +
        '<rect class="rs-wf-pulse-ring" x="207" y="125" width="156" height="98" rx="16" fill="none" stroke="' + col + '" stroke-width="2.4"/>' +
        '<rect x="212" y="130" width="146" height="88" rx="14" fill="rgba(255,255,255,0.94)" stroke="rgba(10, 13, 18,0.22)" stroke-width="2.4"/>' +
        '<text x="285" y="160" text-anchor="middle" fill="#0A0D12" font-family="Plus Jakarta Sans,sans-serif" font-size="12.5" font-weight="800">Keyword Router</text>' +
        '<rect x="228" y="174" width="114" height="26" rx="7" fill="#E6F4EA"/><text x="285" y="191" text-anchor="middle" fill="#006C4C" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="10" font-weight="800">&quot;PRICE&quot; / &quot;DEMO&quot;</text>' +
      '</g>' +

      '<g class="rs-wf-node" data-rs-nid="ig-agent">' +
        '<rect class="rs-wf-pulse-ring" x="409" y="117" width="178" height="114" rx="17" fill="none" stroke="' + col + '" stroke-width="2.4"/>' +
        '<rect x="414" y="122" width="168" height="104" rx="15" fill="#191C21" stroke="rgba(255,255,255,0.32)" stroke-width="2.6"/>' +
        '<text x="498" y="158" text-anchor="middle" fill="#FFFFFF" font-family="Plus Jakarta Sans,sans-serif" font-size="14.5" font-weight="800">AI Lead Finder</text>' +
        '<text x="498" y="181" text-anchor="middle" fill="#6EE7B7" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="10.5" font-weight="700">Bio + Intent Match</text>' +
        '<text x="498" y="203" text-anchor="middle" fill="#34D399" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="10" font-weight="800">Score 92/100 Hot</text>' +
      '</g>' +

      '<g class="rs-wf-node" data-rs-nid="ig-bio">' +
        '<circle class="rs-wf-pulse-ring" cx="386" cy="342" r="29" fill="none" stroke="' + col + '" stroke-width="2.2"/>' +
        '<circle cx="386" cy="342" r="24" fill="#191C21" stroke="' + col + '" stroke-width="2"/><circle cx="386" cy="336" r="5" fill="#6EE7B7"/><path d="M377 351c0-4 4-6.5 9-6.5s9 2.5 9 6.5" stroke="#6EE7B7" stroke-width="1.8"/>' +
        '<text x="386" y="382" text-anchor="middle" fill="#0A0D12" font-family="Plus Jakarta Sans,sans-serif" font-size="10.5" font-weight="800">Bio Lookup</text>' +
      '</g>' +
      '<g class="rs-wf-node" data-rs-nid="ig-scr">' +
        '<circle class="rs-wf-pulse-ring" cx="498" cy="342" r="29" fill="none" stroke="#059669" stroke-width="2.2"/>' +
        '<circle cx="498" cy="342" r="24" fill="#191C21" stroke="#059669" stroke-width="2"/><text x="498" y="347" text-anchor="middle" fill="#34D399" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="11.5" font-weight="800">92%</text>' +
        '<text x="498" y="382" text-anchor="middle" fill="#0A0D12" font-family="Plus Jakarta Sans,sans-serif" font-size="10.5" font-weight="800">Lead Scorer</text>' +
      '</g>' +
      '<g class="rs-wf-node" data-rs-nid="ig-dd">' +
        '<circle class="rs-wf-pulse-ring" cx="610" cy="342" r="29" fill="none" stroke="#008860" stroke-width="2.2"/>' +
        '<circle cx="610" cy="342" r="24" fill="#191C21" stroke="#008860" stroke-width="2"/><path d="M602 342l5 5 11-11" stroke="#34D399" stroke-width="2.2" stroke-linecap="round"/>' +
        '<text x="610" y="382" text-anchor="middle" fill="#0A0D12" font-family="Plus Jakarta Sans,sans-serif" font-size="10.5" font-weight="800">Dedup Check</text>' +
      '</g>' +

      '<g class="rs-wf-node" data-rs-nid="ig-outdm">' +
        '<rect class="rs-wf-pulse-ring" x="649" y="59" width="154" height="78" rx="15" fill="none" stroke="#008860" stroke-width="2.4"/>' +
        '<rect x="654" y="64" width="144" height="68" rx="13" fill="#008860" stroke="#FFFFFF" stroke-width="2.4"/>' +
        '<text x="726" y="94" text-anchor="middle" fill="#FFFFFF" font-family="Plus Jakarta Sans,sans-serif" font-size="13" font-weight="800">Auto DM Quote</text>' +
        '<text x="726" y="114" text-anchor="middle" fill="#E6F4EA" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="10" font-weight="700">Sent in 0.9s</text>' +
      '</g>' +
      '<g class="rs-wf-node" data-rs-nid="ig-outcrm">' +
        '<rect class="rs-wf-pulse-ring" x="649" y="213" width="154" height="78" rx="15" fill="none" stroke="#059669" stroke-width="2.4"/>' +
        '<rect x="654" y="218" width="144" height="68" rx="13" fill="#059669" stroke="#FFFFFF" stroke-width="2.4"/>' +
        '<text x="726" y="248" text-anchor="middle" fill="#FFFFFF" font-family="Plus Jakarta Sans,sans-serif" font-size="13" font-weight="800">CRM + Follow-up</text>' +
        '<text x="726" y="268" text-anchor="middle" fill="#D1FAE5" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="10" font-weight="700">1 Hot Lead Found</text>' +
      '</g>' +
      '<g data-rs-pulse-host></g>' +
    '</svg>';
  }

  function renderWhatsAppWorkflowHtml(t, waOpt) {
    var sel = (typeof waOpt === 'number' && waOpt >= 0) ? waOpt : 0;
    var opts = [
      { label: 'Track My Order (#RS-409)', out: 'Out For Delivery · 4:00 PM', nodeA: 'Courier API', nodeB: 'SMS + WA Alert' },
      { label: 'Lead Capture & Pricing', out: '1 Hot Lead Saved · CRM Updated', nodeA: 'AI Qualifier', nodeB: 'HubSpot Sync' },
      { label: 'Talk to Live Support', out: 'Assigned Senior Rep · Ticket #812', nodeA: 'Round-Robin', nodeB: 'Slack Escalation' }
    ];
    var cur = opts[sel] || opts[0];
    var optButtons = opts.map(function (o, oi) {
      return '<button type="button" class="rs-wa-opt-btn' + (oi === sel ? ' is-selected' : '') + '" data-rs-wa-opt="' + oi + '">' +
        '<span>' + escapeHtml(o.label) + '</span>' +
        '<span style="font-family:ui-monospace, SFMono-Regular, Menlo, monospace;font-size:10px;opacity:0.86;">Trigger →</span>' +
      '</button>';
    }).join('');

    var rightSvg =
      '<svg class="rs-ai-svg-canvas" viewBox="0 0 460 360" fill="none">' +
        '<path data-rs-wid="w-op-a" class="rs-wf-wire" d="M16 ' + (88 + sel * 84) + ' C110 ' + (88 + sel * 84) + ', 116 74, 188 74" stroke-width="3" stroke-dasharray="5 5"/>' +
        '<path data-rs-wid="w-a-b" class="rs-wf-wire" d="M218 102 V152" stroke-width="3" stroke-dasharray="5 5"/>' +
        '<path data-rs-wid="w-b-c" class="rs-wf-wire" d="M218 208 V258" stroke-width="3" stroke-dasharray="5 5"/>' +

        '<g class="rs-wf-node" data-rs-nid="wa-a">' +
          '<circle class="rs-wf-pulse-ring" cx="218" cy="74" r="34" fill="none" stroke="#15803D" stroke-width="2.4"/>' +
          '<circle cx="218" cy="74" r="28" fill="#15803D" stroke="#FFFFFF" stroke-width="2.6"/><path d="M208 74l7 7 13-13" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round"/>' +
          '<text data-rs-wa-lbl="a" x="262" y="68" fill="#0A0D12" font-family="Plus Jakarta Sans,sans-serif" font-size="14.5" font-weight="800">' + escapeHtml(cur.nodeA) + '</text>' +
          '<text x="262" y="88" fill="#166534" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="11" font-weight="700">Intent Verified</text>' +
        '</g>' +

        '<g class="rs-wf-node" data-rs-nid="wa-b">' +
          '<circle class="rs-wf-pulse-ring" cx="218" cy="180" r="34" fill="none" stroke="#15803D" stroke-width="2.4"/>' +
          '<circle cx="218" cy="180" r="28" fill="#0A0D12" stroke="#FFFFFF" stroke-width="2.6"/><text x="218" y="186" text-anchor="middle" fill="#86EFAC" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="13" font-weight="800">DB</text>' +
          '<text data-rs-wa-lbl="b" x="262" y="174" fill="#0A0D12" font-family="Plus Jakarta Sans,sans-serif" font-size="14.5" font-weight="800">' + escapeHtml(cur.nodeB) + '</text>' +
          '<text x="262" y="194" fill="#166534" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="11" font-weight="700">24/7 Cloud Sync</text>' +
        '</g>' +

        '<g class="rs-wf-node" data-rs-nid="wa-c">' +
          '<circle class="rs-wf-pulse-ring" cx="218" cy="286" r="34" fill="none" stroke="#059669" stroke-width="2.4"/>' +
          '<circle cx="218" cy="286" r="28" fill="#059669" stroke="#FFFFFF" stroke-width="2.6"/><path d="M207 286h22M220 278l9 8-9 8" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round"/>' +
          '<text x="262" y="280" fill="#0A0D12" font-family="Plus Jakarta Sans,sans-serif" font-size="14.5" font-weight="800">Auto Reply Sent</text>' +
          '<text data-rs-wa-lbl="out" x="262" y="300" fill="#047857" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="10.5" font-weight="800">' + escapeHtml(cur.out) + '</text>' +
        '</g>' +
        '<g data-rs-pulse-host></g>' +
      '</svg>';

    return '<div class="rs-wa-hybrid">' +
      '<div style="display:flex;flex-direction:column;gap:10px;">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;padding:10px 14px;border-radius:10px;background:#0A0D12;color:#FFFFFF;font-size:13px;font-weight:800;">' +
          '<span style="display:inline-flex;align-items:center;gap:8px;">' + t.brandSvg + ' Official WhatsApp Business</span>' +
          '<span style="font-family:ui-monospace, SFMono-Regular, Menlo, monospace;font-size:10.5px;color:#86EFAC;">Online 24/7</span>' +
        '</div>' +
        '<div style="align-self:flex-end;background:#DCFCE7;border:1px solid rgba(0, 136, 96,0.22);padding:9px 14px;border-radius:11px 11px 3px 11px;font-size:12.5px;font-weight:600;color: #0A0D12;">Hi, need order update &amp; quote</div>' +
        '<div style="align-self:flex-start;background:rgba(255,255,255,0.9);border:1px solid rgba(10, 13, 18,0.12);padding:9px 14px;border-radius:11px 11px 11px 3px;font-size:12.5px;font-weight:700;color: #0A0D12;">Hello! Choose an action to trigger live:</div>' +
        '<div style="display:flex;flex-direction:column;gap:7px;">' + optButtons + '</div>' +
      '</div>' +
      '<div>' + rightSvg + '</div>' +
    '</div>';
  }

  var WA_OPTIONS = [
    { label: 'Track My Order (#RS-409)', out: 'Out For Delivery · 4:00 PM', nodeA: 'Courier API', nodeB: 'SMS + WA Alert' },
    { label: 'Lead Capture & Pricing', out: '1 Hot Lead Saved · CRM Updated', nodeA: 'AI Qualifier', nodeB: 'HubSpot Sync' },
    { label: 'Talk to Live Support', out: 'Assigned Senior Rep · Ticket #812', nodeA: 'Round-Robin', nodeB: 'Slack Escalation' }
  ];

  function getAiWorkflowSequence(t, n8nTrig, igTrig, branchIdx, waOpt) {
    if (t.id === 'n8n') {
      if (n8nTrig === 'hook') {
        return [
          { foot: 0, node: 'n-hook', wires: [], trace: 'Lead Webhook fired · 1 form event', pulse: '' },
          { foot: 1, node: 'n-res', wires: ['w-hook-res'], trace: 'SetResearch normalized company data', pulse: 'M92 132 H126' },
          { foot: 1, node: 'n-set', wires: ['w-res-set'], trace: 'SetSessionID bound lead key', pulse: 'M180 132 C192 132, 194 176, 206 176' },
          { foot: 1, node: 'n-mrg', wires: ['w-set-mrg'], trace: 'Merge Router queued AI payload', pulse: 'M262 176 C278 176, 276 206, 292 206' },
          { foot: 2, node: 'n-agent', wires: ['w-mrg-ag'], trace: 'AI Agent inspecting lead profile', pulse: 'M350 214 C396 214, 408 206, 442 206' },
          { foot: 2, node: 'n-mem', wires: ['w-ag-mem'], trace: 'AI Agent calling Memory context', pulse: 'M500 230 C500 272, 314 268, 314 308' },
          { foot: 2, node: 'n-sheet', wires: ['w-ag-sheet'], trace: 'AI Agent writing row to Google Sheets', pulse: 'M540 230 C540 268, 478 268, 478 308' },
          { foot: 3, node: 'n-resp', wires: ['w-ag-resp'], okWires: ['w-ag-resp'], trace: 'Respond returning 200 OK', pulse: 'M598 196 H650' },
          { foot: 3, node: 'n-lead', wires: ['w-resp-lead'], okWires: ['w-resp-lead'], trace: '1 Hot Lead Found · CRM synced', pulse: 'M710 212 C736 212, 742 262, 766 262' }
        ];
      }
      if (n8nTrig === 'chat') {
        return [
          { foot: 0, node: 'n-chat', wires: [], trace: 'Chat Trigger opened inquiry', pulse: '' },
          { foot: 1, node: 'n-mrg', wires: ['w-chat-mrg'], trace: 'Merge Router parsed chat message', pulse: 'M92 216 H292' },
          { foot: 2, node: 'n-agent', wires: ['w-mrg-ag'], trace: 'AI Agent drafting chat response', pulse: 'M350 214 C396 214, 408 206, 442 206' },
          { foot: 2, node: 'n-oai', wires: ['w-ag-oai'], trace: 'AI Agent calling OpenAI Model', pulse: 'M468 230 C468 272, 232 262, 232 308' },
          { foot: 2, node: 'n-gmail', wires: ['w-ag-gmail'], trace: 'AI Agent sending follow-up via Gmail', pulse: 'M578 230 C596 278, 724 286, 724 326' },
          { foot: 3, node: 'n-resp', wires: ['w-ag-resp'], okWires: ['w-ag-resp'], trace: 'Respond returning 200 OK', pulse: 'M598 196 H650' },
          { foot: 3, node: 'n-upd', wires: ['w-resp-upd'], okWires: ['w-resp-upd'], trace: 'Update List · Chat lead logged', pulse: 'M710 184 C736 184, 742 138, 766 138' }
        ];
      }
      if (n8nTrig === 'mail') {
        return [
          { foot: 0, node: 'n-mail', wires: [], trace: 'Gmail Trigger caught client RFP', pulse: '' },
          { foot: 1, node: 'n-mrg', wires: ['w-mail-mrg'], trace: 'Merge Router extracted email brief', pulse: 'M92 296 C188 296, 240 232, 292 232' },
          { foot: 2, node: 'n-agent', wires: ['w-mrg-ag'], trace: 'AI Agent scoping project quote', pulse: 'M350 214 C396 214, 408 206, 442 206' },
          { foot: 2, node: 'n-oai', wires: ['w-ag-oai'], trace: 'AI Agent reasoning with OpenAI Model', pulse: 'M468 230 C468 272, 232 262, 232 308' },
          { foot: 2, node: 'n-task', wires: ['w-ag-task'], trace: 'AI Agent calling Create Task tool', pulse: 'M566 230 C574 282, 642 288, 642 326' },
          { foot: 3, node: 'n-resp', wires: ['w-ag-resp'], okWires: ['w-ag-resp'], trace: 'Respond confirmed task 200 OK', pulse: 'M598 196 H650' },
          { foot: 3, node: 'n-lead', wires: ['w-resp-lead'], okWires: ['w-resp-lead'], trace: '1 Hot Lead Found · Assigned Rep', pulse: 'M710 212 C736 212, 742 262, 766 262' }
        ];
      }
      if (n8nTrig === 'tool') {
        return [
          { foot: 0, node: 'n-tool', wires: [], trace: 'ToolCall Trigger fired (1 item)', pulse: '' },
          { foot: 1, node: 'n-set1', wires: ['w-tool-set1'], trace: 'SetSessionID1 tagged session key', pulse: 'M92 54 C140 54, 146 96, 194 96' },
          { foot: 2, node: 'n-agent', wires: ['w-set1-ag'], trace: 'AI Agent analyzing inquiry', pulse: 'M252 96 C348 96, 366 186, 442 186' },
          { foot: 2, node: 'n-oai', wires: ['w-ag-oai'], trace: 'AI Agent calling OpenAI Model', pulse: 'M468 230 C468 272, 232 262, 232 308' },
          { foot: 2, node: 'n-sheet', wires: ['w-ag-sheet'], trace: 'AI Agent querying Google Sheets', pulse: 'M540 230 C540 268, 478 268, 478 308' },
          { foot: 2, node: 'n-search', wires: ['w-ag-search'], trace: 'AI Agent matching Lead Search', pulse: 'M554 230 C554 276, 560 284, 560 326' },
          { foot: 3, node: 'n-resp', wires: ['w-ag-resp'], okWires: ['w-ag-resp'], trace: 'Respond Webhook 200 OK', pulse: 'M598 196 H650' },
          { foot: 3, node: 'n-lead', wires: ['w-resp-lead'], okWires: ['w-resp-lead'], trace: '1 Hot Lead Found & Saved', pulse: 'M710 212 C736 212, 742 262, 766 262' }
        ];
      }
      return [
        { foot: 0, node: 'n-tool', wires: [], trace: '01 · ToolCall cron fired (1 item)', pulse: '' },
        { foot: 1, node: 'n-set1', wires: ['w-tool-set1'], trace: '02 · SetSessionID1 tagged session', pulse: 'M92 54 C140 54, 146 96, 194 96' },
        { foot: 0, node: 'n-hook', wires: [], trace: '03 · Lead Webhook caught form POST', pulse: '' },
        { foot: 1, node: 'n-res', wires: ['w-hook-res'], trace: '04 · SetResearch enriched domain', pulse: 'M92 132 H126' },
        { foot: 1, node: 'n-set', wires: ['w-res-set'], trace: '05 · SetSessionID bound lead ID', pulse: 'M180 132 C192 132, 194 176, 206 176' },
        { foot: 0, node: 'n-chat', wires: [], trace: '06 · Chat Trigger queued live user', pulse: '' },
        { foot: 0, node: 'n-mail', wires: [], trace: '07 · Gmail Trigger parsed RFP mail', pulse: '' },
        { foot: 1, node: 'n-mrg', wires: ['w-set-mrg', 'w-chat-mrg', 'w-mail-mrg'], trace: '08 · Merge Router unified 4 inputs', pulse: 'M262 176 C278 176, 276 206, 292 206' },
        { foot: 2, node: 'n-agent', wires: ['w-set1-ag', 'w-mrg-ag'], trace: '09 · AI Agent orchestrating tools', pulse: 'M350 214 C396 214, 408 206, 442 206' },
        { foot: 2, node: 'n-teams', wires: ['w-top-teams'], trace: '10 · Teams Ops notified sales desk', pulse: 'M502 164 C492 140, 470 120, 456 84' },
        { foot: 2, node: 'n-auth', wires: ['w-top-auth'], trace: '11 · Auth Guard verified workspace', pulse: 'M514 164 C514 140, 526 120, 536 84' },
        { foot: 2, node: 'n-oai', wires: ['w-ag-oai'], trace: '12 · OpenAI Model scored intent', pulse: 'M468 230 C468 272, 232 262, 232 308' },
        { foot: 2, node: 'n-mem', wires: ['w-ag-mem'], trace: '13 · Memory fetched client history', pulse: 'M500 230 C500 272, 314 268, 314 308' },
        { foot: 2, node: 'n-calc', wires: ['w-ag-calc'], trace: '14 · Calculator priced scope & ROI', pulse: 'M522 230 C522 272, 396 272, 396 308' },
        { foot: 2, node: 'n-sheet', wires: ['w-ag-sheet'], trace: '15 · Google Sheets appended row', pulse: 'M540 230 C540 268, 478 268, 478 308' },
        { foot: 2, node: 'n-search', wires: ['w-ag-search'], trace: '16 · Lead Search verified contact', pulse: 'M554 230 C554 276, 560 284, 560 326' },
        { foot: 2, node: 'n-task', wires: ['w-ag-task'], trace: '17 · Create Task assigned rep', pulse: 'M566 230 C574 282, 642 288, 642 326' },
        { foot: 2, node: 'n-gmail', wires: ['w-ag-gmail'], trace: '18 · Send Gmail dispatched brief', pulse: 'M578 230 C596 278, 724 286, 724 326' },
        { foot: 3, node: 'n-resp', wires: ['w-ag-resp'], okWires: ['w-ag-resp'], trace: '19 · Respond returned 200 OK', pulse: 'M598 196 H650' },
        { foot: 3, node: 'n-upd', wires: ['w-resp-upd'], okWires: ['w-resp-upd'], trace: '20 · Update List synced CRM', pulse: 'M710 184 C736 184, 742 138, 766 138' },
        { foot: 3, node: 'n-scr', wires: ['w-resp-scr'], okWires: ['w-resp-scr'], trace: '21 · Score Lead confirmed 94/100', pulse: 'M710 198 H766' },
        { foot: 3, node: 'n-lead', wires: ['w-resp-lead'], okWires: ['w-resp-lead'], trace: '22 · 1 Hot Lead Found & Saved', pulse: 'M710 212 C736 212, 742 262, 766 262' }
      ];
    }
    if (t.id === 'make') {
      return [
        { foot: 0, node: 'mn-hook', wires: [], trace: '01 · Webhook listener received payload', pulse: '' },
        { foot: 1, node: 'mn-parse', wires: ['m-hook-parse'], trace: '02 · Tools Parse extracted fields', pulse: 'M84 188 H132' },
        { foot: 1, node: 'mn-rtr', wires: ['m-parse-rtr'], trace: '03 · Router triggered all branches', pulse: 'M184 188 H234' },
        { foot: 2, node: 'mn-sheets', wires: ['m-rtr-top1'], trace: '04 · Google Sheets logged incoming lead', pulse: 'M292 172 C332 130, 344 88, 377 88' },
        { foot: 2, node: 'mn-slack', wires: ['m-top-slack'], trace: '05 · Slack Ops alerted sales channel', pulse: 'M431 88 H499' },
        { foot: 3, node: 'mn-hook200', wires: ['m-top-200'], okWires: ['m-top-200'], trace: '06 · Webhook 200 OK acknowledged', pulse: 'M553 88 H625' },
        { foot: 2, node: 'mn-enr', wires: ['m-rtr-enr'], trace: '07 · Lead Enrich fetched company data', pulse: 'M292 204 C332 252, 340 282, 358 282' },
        { foot: 2, node: 'mn-air', wires: ['m-enr-air'], trace: '08 · Airtable CRM matched account', pulse: 'M410 282 H464' },
        { foot: 2, node: 'mn-flt', wires: ['m-air-flt'], trace: '09 · Lead Filter scored > 75', pulse: 'M516 282 H572' },
        { foot: 2, node: 'mn-skip', wires: ['m-flt-skip'], trace: '10 · Skip Low filtered cold noise', pulse: 'M626 282 C652 282, 658 346, 682 346' },
        { foot: 2, node: 'mn-sync', wires: ['m-flt-sheet'], trace: '11 · Sync Sheet updated backup log', pulse: 'M626 282 H678' },
        { foot: 3, node: 'mn-lead', wires: ['m-flt-lead'], okWires: ['m-flt-lead'], trace: '12 · 1 Qualified Lead Saved', pulse: 'M626 282 C652 282, 658 214, 677 214' },
        { foot: 3, node: 'mn-out', wires: ['m-lead-out'], okWires: ['m-lead-out'], trace: '13 · Webhook Out 200 OK completed', pulse: 'M727 214 H754' }
      ];
    }
    if (t.id === 'openai') {
      if (typeof branchIdx === 'number' && branchIdx >= 0) {
        var b = branchIdx;
        var bPaths = [
          'M626 132 C644 132, 648 88, 668 88',
          'M626 174 H668',
          'M626 216 C644 216, 648 244, 668 244'
        ];
        var bLabels = ['Sales Lead AI qualified lead', 'Quote & Cal booked slot', 'Support AI drafted reply'];
        return [
          { foot: 0, node: 'oa-start', wires: [], oaBranch: b, trace: 'Start triggered inquiry pipeline', pulse: '' },
          { foot: 0, node: 'oa-guard', wires: ['o-st-grd'], oaBranch: b, trace: 'Jailbreak Guard verified Pass', pulse: 'M106 184 H140' },
          { foot: 1, node: 'oa-class', wires: ['o-grd-cls'], oaBranch: b, trace: 'Classifier detected user intent', pulse: 'M286 174 C306 174, 306 138, 326 138' },
          { foot: 2, node: 'oa-ifelse', wires: ['o-cls-if'], oaBranch: b, trace: 'If / else selected active route', pulse: 'M472 138 H504' },
          { foot: 3, node: 'oa-b' + b, wires: ['o-if-b' + b], okWires: ['o-if-b' + b], oaBranch: b, trace: bLabels[b], pulse: bPaths[b] },
          { foot: 3, node: 'oa-hal', wires: ['o-b' + b + '-hal'], okWires: ['o-b' + b + '-hal'], oaBranch: b, trace: 'Hallucination Guard OK · Dispatched', pulse: '' }
        ];
      }
      return [
        { foot: 0, node: 'oa-start', wires: [], oaBranch: 0, trace: '01 · Start triggered inquiry pipeline', pulse: '' },
        { foot: 0, node: 'oa-guard', wires: ['o-st-grd'], oaBranch: 0, trace: '02 · Jailbreak Guard verified Pass', pulse: 'M106 184 H140' },
        { foot: 0, node: 'oa-end', wires: ['o-grd-end'], oaBranch: 0, trace: '03 · Fallback rail armed & ready', pulse: 'M286 218 C306 218, 306 244, 326 244' },
        { foot: 1, node: 'oa-class', wires: ['o-grd-cls'], oaBranch: 0, trace: '04 · Classifier parsed user intent', pulse: 'M286 174 C306 174, 306 138, 326 138' },
        { foot: 2, node: 'oa-ifelse', wires: ['o-cls-if'], oaBranch: 0, trace: '05 · If / else branching routes', pulse: 'M472 138 H504' },
        { foot: 3, node: 'oa-b0', wires: ['o-if-b0'], okWires: ['o-if-b0'], oaBranch: 0, trace: '06 · Sales Lead AI · 1 Lead Found', pulse: 'M626 132 C644 132, 648 88, 668 88' },
        { foot: 3, node: 'oa-b1', wires: ['o-if-b1'], okWires: ['o-if-b1'], oaBranch: 1, trace: '07 · Quote & Cal · Slot Booked', pulse: 'M626 174 H668' },
        { foot: 3, node: 'oa-b2', wires: ['o-if-b2'], okWires: ['o-if-b2'], oaBranch: 2, trace: '08 · Support AI · Ticket Resolved', pulse: 'M626 216 C644 216, 648 244, 668 244' },
        { foot: 3, node: 'oa-hal', wires: ['o-b0-hal', 'o-b1-hal', 'o-b2-hal'], okWires: ['o-b0-hal', 'o-b1-hal', 'o-b2-hal'], oaBranch: 0, trace: '09 · Hallucination Guard OK · Safe', pulse: 'M737 194 C770 230, 764 338, 706 338' }
      ];
    }
    if (t.id === 'gemini') {
      return [
        { foot: 0, node: 'gm-brief', wires: [], trace: '01 · Lead Briefs synced from Docs', pulse: '' },
        { foot: 0, node: 'gm-drive', wires: ['g-brief-drv'], trace: '02 · Google Drive indexed RFP files', pulse: 'M82 138 V198' },
        { foot: 0, node: 'gm-inbox', wires: ['g-drv-in', 'g-brief-in'], trace: '03 · Inbox queued incoming RFP', pulse: 'M112 228 C142 228, 152 174, 164 164' },
        { foot: 1, node: 'gm-script', wires: ['g-scr-ag'], trace: '04 · Apps Script (clasp push) loaded', pulse: 'M352 318 V246' },
        { foot: 1, node: 'gm-md', wires: ['g-md-ag'], trace: '05 · Prompt.md policy rules synced', pulse: 'M472 318 V246' },
        { foot: 2, node: 'gm-agent', wires: ['g-in-ag'], trace: '06 · Gemini Agent scoped full quote', pulse: 'M244 156 H292' },
        { foot: 3, node: 'gm-outbox', wires: ['g-ag-out'], okWires: ['g-ag-out'], trace: '07 · Exported brief to Outbox', pulse: 'M530 156 H574' },
        { foot: 3, node: 'gm-quote', wires: ['g-out-q'], okWires: ['g-out-q'], trace: '08 · Client Quote PDF · 1 Lead Ready', pulse: 'M650 156 H698' }
      ];
    }
    if (t.id === 'whatsapp') {
      if (typeof waOpt === 'number' && waOpt >= 0) {
        var ySingle = 88 + waOpt * 84;
        return [
          { foot: 0, node: '', wires: [], waSelect: waOpt, trace: 'Customer selected WhatsApp action', pulse: '' },
          { foot: 1, node: 'wa-a', wires: ['w-op-a'], waSelect: waOpt, trace: 'API verified user intent in 18ms', pulse: 'M16 ' + ySingle + ' C110 ' + ySingle + ', 116 74, 188 74' },
          { foot: 2, node: 'wa-b', wires: ['w-a-b'], waSelect: waOpt, trace: 'Synced live CRM & courier DB', pulse: 'M218 102 V152' },
          { foot: 3, node: 'wa-c', wires: ['w-b-c'], okWires: ['w-b-c'], waSelect: waOpt, trace: 'Instant Cloud API reply sent', pulse: 'M218 208 V258' }
        ];
      }
      return [
        { foot: 0, node: '', wires: [], waSelect: 0, trace: '01 · Triggered Track My Order (#RS-409)', pulse: '' },
        { foot: 1, node: 'wa-a', wires: ['w-op-a'], waSelect: 0, trace: '02 · Courier API verified tracking', pulse: 'M16 88 C110 88, 116 74, 188 74' },
        { foot: 2, node: 'wa-b', wires: ['w-a-b'], waSelect: 0, trace: '03 · SMS + WA Alert dispatched', pulse: 'M218 102 V152' },
        { foot: 3, node: 'wa-c', wires: ['w-b-c'], okWires: ['w-b-c'], waSelect: 0, trace: '04 · Out For Delivery sent 4:00 PM', pulse: 'M218 208 V258' },
        { foot: 0, node: '', wires: [], waSelect: 1, trace: '05 · Triggered Lead Capture & Pricing', pulse: '' },
        { foot: 1, node: 'wa-a', wires: ['w-op-a'], waSelect: 1, trace: '06 · AI Qualifier scored buyer fit', pulse: 'M16 172 C110 172, 116 74, 188 74' },
        { foot: 2, node: 'wa-b', wires: ['w-a-b'], waSelect: 1, trace: '07 · HubSpot Sync saved contact', pulse: 'M218 102 V152' },
        { foot: 3, node: 'wa-c', wires: ['w-b-c'], okWires: ['w-b-c'], waSelect: 1, trace: '08 · 1 Hot Lead Saved · CRM Updated', pulse: 'M218 208 V258' },
        { foot: 0, node: '', wires: [], waSelect: 2, trace: '09 · Triggered Talk to Live Support', pulse: '' },
        { foot: 1, node: 'wa-a', wires: ['w-op-a'], waSelect: 2, trace: '10 · Round-Robin matched specialist', pulse: 'M16 256 C110 256, 116 74, 188 74' },
        { foot: 2, node: 'wa-b', wires: ['w-a-b'], waSelect: 2, trace: '11 · Slack Escalation created room', pulse: 'M218 102 V152' },
        { foot: 3, node: 'wa-c', wires: ['w-b-c'], okWires: ['w-b-c'], waSelect: 2, trace: '12 · Assigned Senior Rep · #812', pulse: 'M218 208 V258' }
      ];
    }
    if (igTrig === 'story') {
      return [
        { foot: 0, node: 'ig-story', wires: [], trace: 'Story Reply triggered inquiry', pulse: '' },
        { foot: 1, node: 'ig-kw', wires: ['i-story-kw'], trace: 'Keyword Router matched intent', pulse: 'M108 174 H212' },
        { foot: 2, node: 'ig-agent', wires: ['i-kw-ag'], trace: 'AI Lead Finder checking handle', pulse: 'M358 174 H414' },
        { foot: 2, node: 'ig-bio', wires: ['i-ag-bio'], trace: 'Bio Lookup enriched profile', pulse: 'M454 226 C454 274, 386 280, 386 318' },
        { foot: 2, node: 'ig-scr', wires: ['i-ag-scr'], trace: 'Lead Scorer rated 92% Hot Lead', pulse: 'M498 226 V318' },
        { foot: 2, node: 'ig-dd', wires: ['i-ag-dd'], trace: 'Dedup Check cleared contact', pulse: 'M542 226 C542 274, 610 280, 610 318' },
        { foot: 3, node: 'ig-outcrm', wires: ['i-ag-crm'], okWires: ['i-ag-crm'], trace: '1 Hot Lead saved in CRM + DM', pulse: 'M582 196 C614 196, 622 252, 654 252' }
      ];
    }
    if (igTrig === 'dm') {
      return [
        { foot: 0, node: 'ig-dm', wires: [], trace: 'Direct DM inquiry received', pulse: '' },
        { foot: 1, node: 'ig-kw', wires: ['i-dm-kw'], trace: 'Keyword Router matched "DEMO"', pulse: 'M108 276 C156 276, 164 214, 212 214' },
        { foot: 2, node: 'ig-agent', wires: ['i-kw-ag'], trace: 'AI Lead Finder profiling buyer', pulse: 'M358 174 H414' },
        { foot: 2, node: 'ig-scr', wires: ['i-ag-scr'], trace: 'Lead Scorer confirmed 92% fit', pulse: 'M498 226 V318' },
        { foot: 2, node: 'ig-dd', wires: ['i-ag-dd'], trace: 'Dedup Check verified unique user', pulse: 'M542 226 C542 274, 610 280, 610 318' },
        { foot: 3, node: 'ig-outdm', wires: ['i-ag-dm'], okWires: ['i-ag-dm'], trace: 'Auto DM Quote sent in 0.9s', pulse: 'M582 152 C614 152, 622 98, 654 98' }
      ];
    }
    if (igTrig === 'reel') {
      return [
        { foot: 0, node: 'ig-reel', wires: [], trace: 'Reel Comment "PRICE" detected', pulse: '' },
        { foot: 1, node: 'ig-kw', wires: ['i-reel-kw'], trace: 'Keyword Router matched "PRICE"', pulse: 'M108 72 C156 72, 164 134, 212 134' },
        { foot: 2, node: 'ig-agent', wires: ['i-kw-ag'], trace: 'AI Lead Finder qualifying handle', pulse: 'M358 174 H414' },
        { foot: 2, node: 'ig-bio', wires: ['i-ag-bio'], trace: 'Bio Lookup enriched follower data', pulse: 'M454 226 C454 274, 386 280, 386 318' },
        { foot: 2, node: 'ig-scr', wires: ['i-ag-scr'], trace: 'Lead Scorer rated 92/100 Hot', pulse: 'M498 226 V318' },
        { foot: 2, node: 'ig-dd', wires: ['i-ag-dd'], trace: 'Dedup Check passed clean', pulse: 'M542 226 C542 274, 610 280, 610 318' },
        { foot: 3, node: 'ig-outdm', wires: ['i-ag-dm'], trace: 'Auto DM Quote dispatched (0.9s)', pulse: 'M582 152 C614 152, 622 98, 654 98' },
        { foot: 3, node: 'ig-outcrm', wires: ['i-ag-crm'], okWires: ['i-ag-crm'], trace: 'CRM + Follow-up · 1 Hot Lead Found', pulse: 'M582 196 C614 196, 622 252, 654 252' }
      ];
    }
    return [
      { foot: 0, node: 'ig-reel', wires: [], trace: '01 · Reel Comment "PRICE" caught', pulse: '' },
      { foot: 0, node: 'ig-story', wires: [], trace: '02 · Story Reply captured intent', pulse: '' },
      { foot: 0, node: 'ig-dm', wires: [], trace: '03 · Direct DM queued buyer chat', pulse: '' },
      { foot: 1, node: 'ig-kw', wires: ['i-reel-kw', 'i-story-kw', 'i-dm-kw'], trace: '04 · Keyword Router matched all 3', pulse: 'M108 174 H212' },
      { foot: 2, node: 'ig-agent', wires: ['i-kw-ag'], trace: '05 · AI Lead Finder scoring handle', pulse: 'M358 174 H414' },
      { foot: 2, node: 'ig-bio', wires: ['i-ag-bio'], trace: '06 · Bio Lookup enriched company', pulse: 'M454 226 C454 274, 386 280, 386 318' },
      { foot: 2, node: 'ig-scr', wires: ['i-ag-scr'], trace: '07 · Lead Scorer rated 92/100 Hot', pulse: 'M498 226 V318' },
      { foot: 2, node: 'ig-dd', wires: ['i-ag-dd'], trace: '08 · Dedup Check confirmed unique', pulse: 'M542 226 C542 274, 610 280, 610 318' },
      { foot: 3, node: 'ig-outdm', wires: ['i-ag-dm'], okWires: ['i-ag-dm'], trace: '09 · Auto DM Quote sent in 0.9s', pulse: 'M582 152 C614 152, 622 98, 654 98' },
      { foot: 3, node: 'ig-outcrm', wires: ['i-ag-crm'], okWires: ['i-ag-crm'], trace: '10 · CRM + Follow-up · 1 Hot Lead', pulse: 'M582 196 C614 196, 622 252, 654 252' }
    ];
  }

  function renderAiWorkflowDiagram(t, branchIdx, waOpt) {
    var kik = t.kickerColor;
    var canvasHtml = '';
    if (t.id === 'n8n') canvasHtml = renderN8nWorkflowSvg(t);
    else if (t.id === 'make') canvasHtml = renderMakeWorkflowSvg();
    else if (t.id === 'openai') canvasHtml = renderOpenAiWorkflowSvg(t, branchIdx);
    else if (t.id === 'gemini') canvasHtml = renderGeminiWorkflowSvg(t);
    else if (t.id === 'whatsapp') canvasHtml = renderWhatsAppWorkflowHtml(t, waOpt);
    else canvasHtml = renderInstagramWorkflowSvg(t);

    var stagesRow = t.nodes.map(function (nd, ni) {
      return '<div class="rs-ai-stage-item" data-rs-wf-foot="' + ni + '">' +
        '<div style="font-family:ui-monospace, SFMono-Regular, Menlo, monospace;font-size:9.5px;font-weight:800;color:' + kik + ';">0' + (ni + 1) + ' · ' + escapeHtml(nd.k) + '</div>' +
        '<div style="font-size:12px;font-weight:800;color: #0A0D12;margin-top:2px;">' + escapeHtml(nd.label) + '</div>' +
      '</div>';
    }).join('');

    return '<div class="rs-ai-dag-shell rs-brand-fade-in" data-rs-ai-panel>' +
      '<div class="rs-ai-dag-bar">' +
        '<div style="display:flex;align-items:center;flex-wrap:wrap;gap:6px 14px;">' +
          '<span style="font-family:Plus Jakarta Sans,sans-serif;font-size:14px;font-weight:800;color: #0A0D12;">' + escapeHtml(t.title) + '</span>' +
          '<span data-rs-trace-line style="font-family:ui-monospace, SFMono-Regular, Menlo, monospace;font-size:11px;font-weight:700;color:' + kik + ';">· Initializing...</span>' +
        '</div>' +
        '<button type="button" class="rs-ai-trigger-btn is-running" data-rs-ai-trigger="1">' +
          '<i class="fa-solid fa-bolt" data-rs-trig-icon style="color:#34D399;"></i>' +
          '<span data-rs-trig-text>Running...</span>' +
        '</button>' +
      '</div>' +
      '<div data-rs-wf-canvas>' + canvasHtml + '</div>' +
      '<div class="rs-ai-stage-foot">' + stagesRow + '</div>' +
    '</div>';
  }

  function mountAiStudio(heroSection) {
    var innerWrap = heroSection.querySelector('.max-w-7xl') || heroSection.querySelector('.rs-hero-studio-inner');
    if (innerWrap) {
      innerWrap.classList.remove('max-w-7xl', 'px-4', 'sm:px-6', 'lg:px-8');
      innerWrap.classList.add('rs-hero-studio-inner');
    }

    var grid = heroSection.querySelector('.lg\\:grid-cols-12');
    var copyCol = grid && grid.children[0] ? grid.children[0] : null;
    var mediaCol = grid && grid.children[1] ? grid.children[1] : null;
    if (copyCol) {
      copyCol.classList.remove('lg:col-span-7', 'lg:col-span-5');
      copyCol.classList.add('lg:col-span-4');
    }
    if (mediaCol && mediaCol.parentNode) {
      mediaCol.parentNode.removeChild(mediaCol);
    }

    var oldBg = heroSection.querySelector('.rs-fs-backdrop');
    if (oldBg && oldBg.parentNode) oldBg.parentNode.removeChild(oldBg);

    heroSection.classList.add('rs-hero-studio', 'rs-hero-ai-dynamic');

    var backBtn = heroSection.querySelector('button[onclick*="history"]');
    if (backBtn) backBtn.setAttribute('data-rs-back-btn', '1');

    var backdrop = document.createElement('div');
    backdrop.className = 'rs-fs-backdrop';
    backdrop.innerHTML =
      '<div class="rs-web-bg-layer" data-rs-bg-a style="opacity:1;"></div>' +
      '<div class="rs-web-bg-layer" data-rs-bg-b style="opacity:0;"></div>' +
      '<div class="rs-web-cursor-glow" data-rs-glow style="left:68%;top:46%;"></div>' +
      '<div class="rs-web-logo-watermark" data-rs-watermark aria-hidden="true"></div>' +
      '<div class="rs-ai-fs-stage" data-rs-ai-stage></div>' +
      '<button type="button" class="rs-fs-active-clean" data-rs-active-btn title="Click to switch to next workflow">' +
        '<span data-rs-btn-icon style="display:inline-flex;align-items:center;font-size:21px;"></span>' +
        '<span data-rs-btn-label style="font-size:14px;font-weight:800;color: #0A0D12;letter-spacing:-0.01em;"></span>' +
      '</button>';

    heroSection.insertBefore(backdrop, heroSection.firstChild);

    var bgLayerA = backdrop.querySelector('[data-rs-bg-a]');
    var bgLayerB = backdrop.querySelector('[data-rs-bg-b]');
    var activeBgSlot = 0;
    var stageEl = backdrop.querySelector('[data-rs-ai-stage]');
    var activeBtn = backdrop.querySelector('[data-rs-active-btn]');
    var btnIcon = backdrop.querySelector('[data-rs-btn-icon]');
    var btnLabel = backdrop.querySelector('[data-rs-btn-label]');
    var watermark = backdrop.querySelector('[data-rs-watermark]');
    var glow = backdrop.querySelector('[data-rs-glow]');

    var idx = 0;
    var n8nTrig = 'all';
    var igTrig = 'all';
    var branchIdx = -1;
    var waOpt = -1;
    var timers = [];
    var beatTimers = [];
    var cycleTimer = null;

    function clearTimers() {
      while (timers.length) {
        var entry = timers.pop();
        clearInterval(entry);
        clearTimeout(entry);
      }
    }

    function clearBeatTimers() {
      while (beatTimers.length) {
        clearTimeout(beatTimers.pop());
      }
    }

    function getStepMs(seqLen) {
      if (seqLen >= 18) return 440;
      if (seqLen >= 12) return 560;
      if (seqLen >= 9) return 640;
      return 680;
    }

    function applyBeatDom(t, seq, beatIdx, stepMs) {
      var cur = seq[beatIdx] || seq[seq.length - 1];
      var isWa = (t.id === 'whatsapp');

      if (isWa && typeof cur.waSelect === 'number') {
        var selOpt = cur.waSelect;
        var optMeta = WA_OPTIONS[selOpt] || WA_OPTIONS[0];
        Array.prototype.forEach.call(stageEl.querySelectorAll('[data-rs-wa-opt]'), function (btn) {
          var oi = parseInt(btn.getAttribute('data-rs-wa-opt') || '0', 10);
          btn.classList.toggle('is-selected', oi === selOpt);
        });
        var opWire = stageEl.querySelector('[data-rs-wid="w-op-a"]');
        if (opWire) {
          var oy = 88 + selOpt * 84;
          opWire.setAttribute('d', 'M16 ' + oy + ' C110 ' + oy + ', 116 74, 188 74');
        }
        var lblA = stageEl.querySelector('[data-rs-wa-lbl="a"]');
        var lblB = stageEl.querySelector('[data-rs-wa-lbl="b"]');
        var lblOut = stageEl.querySelector('[data-rs-wa-lbl="out"]');
        if (lblA) lblA.textContent = optMeta.nodeA;
        if (lblB) lblB.textContent = optMeta.nodeB;
        if (lblOut) lblOut.textContent = optMeta.out;
      }

      if (t.id === 'openai' && typeof cur.oaBranch === 'number') {
        var actB = cur.oaBranch;
        Array.prototype.forEach.call(stageEl.querySelectorAll('[data-rs-bpill]'), function (rp) {
          var ri = parseInt(rp.getAttribute('data-rs-bpill') || '0', 10);
          rp.setAttribute('fill', ri === actB ? t.brandColor : '#E6F4EA');
        });
        Array.prototype.forEach.call(stageEl.querySelectorAll('[data-rs-btxt]'), function (tp) {
          var ti = parseInt(tp.getAttribute('data-rs-btxt') || '0', 10);
          tp.setAttribute('fill', ti === actB ? '#FFFFFF' : '#0A0D12');
        });
      }

      var visitedNodes = {};
      var tracedWires = {};
      var okWires = {};
      var scanStart = 0;
      if (isWa) {
        scanStart = Math.floor(beatIdx / 4) * 4;
      }
      var bi;
      for (bi = scanStart; bi <= beatIdx && bi < seq.length; bi++) {
        var sb = seq[bi];
        if (sb.node) visitedNodes[sb.node] = true;
        if (sb.wires) {
          sb.wires.forEach(function (wid) { tracedWires[wid] = true; });
        }
        if (sb.okWires) {
          sb.okWires.forEach(function (wid) { okWires[wid] = true; });
        }
      }

      Array.prototype.forEach.call(stageEl.querySelectorAll('[data-rs-nid]'), function (ndEl) {
        var nid = ndEl.getAttribute('data-rs-nid');
        ndEl.classList.remove('is-lit', 'is-visited');
        if (nid === cur.node) {
          ndEl.classList.add('is-lit');
        } else if (visitedNodes[nid]) {
          ndEl.classList.add('is-visited');
        }
      });

      var curWireMap = {};
      if (cur.wires) {
        cur.wires.forEach(function (w) { curWireMap[w] = true; });
      }
      Array.prototype.forEach.call(stageEl.querySelectorAll('[data-rs-wid]'), function (wEl) {
        var wid = wEl.getAttribute('data-rs-wid');
        wEl.classList.remove('is-traced', 'is-traced-ok', 'is-flowing');
        if (tracedWires[wid]) {
          wEl.classList.add(okWires[wid] ? 'is-traced-ok' : 'is-traced');
          if (curWireMap[wid]) wEl.classList.add('is-flowing');
        }
      });

      var pulseHost = stageEl.querySelector('[data-rs-pulse-host]');
      if (pulseHost) {
        if (cur.pulse && !REDUCED_MOTION) {
          var pCol = (cur.okWires && cur.okWires.length) ? '#059669' : t.brandColor;
          var durSec = Math.max(0.4, ((stepMs || 620) / 1000) * 0.92).toFixed(2) + 's';
          pulseHost.innerHTML = '<circle r="5" fill="' + pCol + '" stroke="#FFFFFF" stroke-width="1.9"><animateMotion dur="' + durSec + '" repeatCount="indefinite" path="' + cur.pulse + '"/></circle>';
        } else {
          pulseHost.innerHTML = '';
        }
      }

      var traceEl = stageEl.querySelector('[data-rs-trace-line]');
      if (traceEl) traceEl.textContent = '· ' + cur.trace;

      var isFinished = (beatIdx >= seq.length - 1);
      var trigBtn = stageEl.querySelector('[data-rs-ai-trigger]');
      var trigIcon = stageEl.querySelector('[data-rs-trig-icon]');
      var trigTxt = stageEl.querySelector('[data-rs-trig-text]');
      if (trigBtn && trigTxt) {
        if (isFinished) {
          trigBtn.classList.remove('is-running');
          if (trigIcon) {
            trigIcon.className = 'fa-solid fa-rotate-right';
            trigIcon.style.color = '#86EFAC';
          }
          trigTxt.textContent = 'Trigger Again';
        } else {
          trigBtn.classList.add('is-running');
          if (trigIcon) {
            trigIcon.className = 'fa-solid fa-bolt';
            trigIcon.style.color = '#34D399';
          }
          trigTxt.textContent = 'Step ' + (beatIdx + 1) + '/' + seq.length;
        }
      }

      Array.prototype.forEach.call(stageEl.querySelectorAll('[data-rs-wf-foot]'), function (fEl) {
        var fi = parseInt(fEl.getAttribute('data-rs-wf-foot') || '0', 10);
        fEl.classList.remove('is-active', 'is-done');
        if (fi === cur.foot) fEl.classList.add('is-active');
        else if (fi < cur.foot) fEl.classList.add('is-done');
      });
    }

    function runBeatCascade(t, startBeat) {
      clearBeatTimers();
      var seq = getAiWorkflowSequence(t, n8nTrig, igTrig, branchIdx, waOpt);
      var stepMs = getStepMs(seq.length);
      var b0 = Math.max(0, Math.min(startBeat || 0, seq.length - 1));
      applyBeatDom(t, seq, b0, stepMs);
      if (REDUCED_MOTION) {
        applyBeatDom(t, seq, seq.length - 1, stepMs);
        return 0;
      }
      var k = b0 + 1;
      while (k < seq.length) {
        (function (stepK, delay) {
          beatTimers.push(setTimeout(function () {
            applyBeatDom(t, seq, stepK, stepMs);
          }, delay));
        })(k, (k - b0) * stepMs);
        k++;
      }
      return (seq.length - 1 - b0) * stepMs + 2200;
    }

    function wireCanvasEvents(t) {
      var wfSlot = stageEl.querySelector('[data-rs-wf-canvas]');
      if (!wfSlot) return;

      Array.prototype.forEach.call(wfSlot.querySelectorAll('[data-rs-ai-trig-path]'), function (trEl) {
        trEl.addEventListener('click', function (ev) {
          ev.stopPropagation();
          clearTimeout(cycleTimer);
          var pKey = trEl.getAttribute('data-rs-ai-trig-path');
          if (t.id === 'n8n') n8nTrig = pKey;
          else if (t.id === 'instagram') igTrig = pKey;
          var dur = runBeatCascade(t, 0);
          scheduleNext(dur);
        });
      });

      Array.prototype.forEach.call(wfSlot.querySelectorAll('[data-rs-wf-branch]'), function (brEl) {
        brEl.addEventListener('click', function (ev) {
          ev.stopPropagation();
          clearTimeout(cycleTimer);
          branchIdx = parseInt(brEl.getAttribute('data-rs-wf-branch') || '0', 10);
          wfSlot.innerHTML = renderOpenAiWorkflowSvg(t, branchIdx);
          wireCanvasEvents(t);
          var dur = runBeatCascade(t, 3);
          scheduleNext(dur);
        });
      });

      Array.prototype.forEach.call(wfSlot.querySelectorAll('[data-rs-wa-opt]'), function (waEl) {
        waEl.addEventListener('click', function (ev) {
          ev.stopPropagation();
          clearTimeout(cycleTimer);
          waOpt = parseInt(waEl.getAttribute('data-rs-wa-opt') || '0', 10);
          wfSlot.innerHTML = renderWhatsAppWorkflowHtml(t, waOpt);
          wireCanvasEvents(t);
          var dur = runBeatCascade(t, 0);
          scheduleNext(dur);
        });
      });
    }

    function wireWorkflowEvents(t) {
      Array.prototype.forEach.call(stageEl.querySelectorAll('[data-rs-ai-trigger]'), function (trig) {
        trig.addEventListener('click', function (ev) {
          ev.stopPropagation();
          clearTimeout(cycleTimer);
          n8nTrig = 'all';
          igTrig = 'all';
          branchIdx = -1;
          waOpt = -1;
          var dur = runBeatCascade(t, 0);
          scheduleNext(dur);
        });
      });

      Array.prototype.forEach.call(stageEl.querySelectorAll('[data-rs-wf-foot]'), function (fEl) {
        fEl.addEventListener('click', function (ev) {
          ev.stopPropagation();
          clearTimeout(cycleTimer);
          var wantFoot = parseInt(fEl.getAttribute('data-rs-wf-foot') || '0', 10);
          var seq = getAiWorkflowSequence(t, n8nTrig, igTrig, branchIdx, waOpt);
          var firstMatch = 0;
          for (var si = 0; si < seq.length; si++) {
            if (seq[si].foot >= wantFoot) { firstMatch = si; break; }
          }
          var dur = runBeatCascade(t, firstMatch);
          scheduleNext(dur);
        });
      });

      wireCanvasEvents(t);
    }

    function scheduleNext(delayMs) {
      clearTimeout(cycleTimer);
      if (REDUCED_MOTION) return;
      cycleTimer = setTimeout(function () {
        renderAiTheme((idx + 1) % AI_THEMES.length);
      }, delayMs || 8500);
    }

    function renderAiTheme(i) {
      clearTimers();
      clearBeatTimers();
      idx = i;
      n8nTrig = 'all';
      igTrig = 'all';
      branchIdx = -1;
      waOpt = -1;
      var t = AI_THEMES[i];

      if (activeBgSlot === 0) {
        bgLayerB.style.background = t.bgGradient;
        bgLayerB.style.opacity = '1';
        bgLayerA.style.opacity = '0';
        activeBgSlot = 1;
      } else {
        bgLayerA.style.background = t.bgGradient;
        bgLayerA.style.opacity = '1';
        bgLayerB.style.opacity = '0';
        activeBgSlot = 0;
      }

      heroSection.style.setProperty('--rs-web-bg', t.bgGradient);
      heroSection.style.setProperty('--rs-web-brand', t.brandColor);
      heroSection.style.setProperty('--rs-web-spot', t.spotColor);
      heroSection.style.setProperty('--rs-wb-kicker', t.kickerColor);
      syncKineticFooterBanner({ service: 'ai', bgGradient: t.bgGradient, brandColor: t.brandColor, kickerColor: t.kickerColor, isDark: false });

      btnIcon.innerHTML = t.brandSvg;
      btnIcon.style.color = t.brandColor;
      btnLabel.textContent = t.tool;
      watermark.innerHTML = t.brandSvg;

      stageEl.innerHTML =
        '<div class="rs-ai-top-bar">' +
          '<div style="display:inline-flex;align-items:center;gap:8px;font-family:ui-monospace, SFMono-Regular, Menlo, monospace;font-size:11.5px;font-weight:800;color:' + t.kickerColor + ';">' +
            '<span style="display:inline-flex;align-items:center;font-size:16px;color:' + t.brandColor + ';">' + t.brandSvg + '</span>' +
            '<span>' + escapeHtml(t.file) + '</span>' +
          '</div>' +
        '</div>' +
        '<div data-rs-ai-workflow-col style="width:100%;">' + renderAiWorkflowDiagram(t, branchIdx, waOpt) + '</div>';

      wireWorkflowEvents(t);

      var panelEl = stageEl.querySelector('[data-rs-ai-panel]');

      if (REDUCED_MOTION) {
        if (panelEl) panelEl.classList.add('is-shown');
        var seqFull = getAiWorkflowSequence(t, n8nTrig, igTrig, branchIdx, waOpt);
        applyBeatDom(t, seqFull, seqFull.length - 1, 600);
        return;
      }

      timers.push(setTimeout(function () {
        if (panelEl) panelEl.classList.add('is-shown');
        var dur = runBeatCascade(t, 0);
        scheduleNext(dur);
      }, 120));
    }

    activeBtn.addEventListener('click', function () {
      renderAiTheme((idx + 1) % AI_THEMES.length);
    });

    if (!REDUCED_MOTION) {
      var rafPending = false;
      var lastX = 0;
      var lastY = 0;
      heroSection.addEventListener('pointermove', function (e) {
        var rect = heroSection.getBoundingClientRect();
        lastX = e.clientX - rect.left;
        lastY = e.clientY - rect.top;
        if (rafPending) return;
        rafPending = true;
        window.requestAnimationFrame(function () {
          rafPending = false;
          glow.style.left = lastX + 'px';
          glow.style.top = lastY + 'px';
        });
      });
    }

    bgLayerA.style.background = AI_THEMES[0].bgGradient;
    renderAiTheme(0);
  }

  /* --------------------------------------------------------------------------
   * MOTION GRAPHICS: 7 AUTHENTIC FULL-BLEED DESKTOP WORKSTATIONS (ZERO LAG)
   * Premiere Pro · DaVinci Resolve · Final Cut Pro · After Effects · Cinema 4D · Blender 3D · Lottie & Rive
   * ------------------------------------------------------------------------ */
  var MOTION_THEMES = [
    {
      id: 'premiere',
      tool: 'Premiere Pro',
      brandSvg: '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none"><rect x="2.5" y="2.5" width="19" height="19" rx="4.5" stroke="currentColor" stroke-width="2"/><path d="M7.2 16.5V7.5h3.2c1.8 0 2.9.95 2.9 2.55 0 1.65-1.15 2.6-2.95 2.6H9v3.85H7.2zm7.7 0v-5.7h1.65v.95c.35-.7 1.02-1.08 1.9-1.08h.45v1.68h-.58c-1.1 0-1.65.58-1.65 1.78v2.37H14.9z" fill="currentColor"/></svg>',
      brandColor: '#00A878',
      accentColor: '#34D399',
      kickerColor: '#34D399',
      isDark: true,
      bgGradient: 'linear-gradient(125deg, #0A0D12 0%, #12161E 48%, #191C21 100%)',
      spotColor: 'rgba(0, 168, 120, 0.14)',
      fps: 24,
      screenSrc: '/assets/aistudio/image_b66110e5.png',
      clipSrcs: [
        '/assets/aistudio/image_b66110e5.png',
        '/images/motion_cinema_studio_1796128122528.jpg',
        '/images/motion_reel_showcase_1796128122471.jpg',
        '/assets/aistudio/image_b66110e5.png'
      ],
      beats: [
        { posPct: 24, vu: [72, 64] },
        { posPct: 48, vu: [90, 84] },
        { posPct: 72, vu: [82, 76] },
        { posPct: 89, vu: [68, 71] }
      ]
    },
    {
      id: 'davinci',
      tool: 'DaVinci Resolve',
      brandSvg: '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none"><circle cx="12" cy="7.2" r="4.1" stroke="#00A878" stroke-width="2.1"/><circle cx="7.8" cy="14.6" r="4.1" stroke="#10B981" stroke-width="2.1"/><circle cx="16.2" cy="14.6" r="4.1" stroke="#008860" stroke-width="2.1"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/></svg>',
      brandColor: '#059669',
      accentColor: '#34D399',
      kickerColor: '#34D399',
      isDark: true,
      bgGradient: 'linear-gradient(125deg, #0A0D12 0%, #0E1715 48%, #064E3B 100%)',
      spotColor: 'rgba(0, 168, 120, 0.14)',
      fps: 24,
      screenSrc: '/assets/aistudio/hero-still_dff8fa21.jpg',
      altSrc: '/images/motion_davinci_grade_1796385991896.jpg',
      beats: [
        { nodeIdx: 0, wipeX: 56, scope: [44, 52, 48] },
        { nodeIdx: 1, wipeX: 46, scope: [64, 58, 70] },
        { nodeIdx: 2, wipeX: 35, scope: [78, 82, 66] },
        { nodeIdx: 3, wipeX: 25, scope: [88, 76, 72] }
      ]
    },
    {
      id: 'finalcut',
      tool: 'Final Cut Pro',
      brandSvg: '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none"><rect x="3" y="8" width="18" height="12.5" rx="2.4" stroke="currentColor" stroke-width="2"/><path d="M3.5 8L19.5 4.2L20.5 7.5L4.5 11.3" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><circle cx="12" cy="14.2" r="3.1" stroke="currentColor" stroke-width="1.9"/><path d="M7.5 7L9.5 10.2M13 5.7L15 8.9" stroke="currentColor" stroke-width="1.7"/></svg>',
      brandColor: '#008860',
      accentColor: '#34D399',
      kickerColor: '#34D399',
      isDark: true,
      bgGradient: 'linear-gradient(125deg, #0A0D12 0%, #14191F 48%, #0F2922 100%)',
      spotColor: 'rgba(0, 168, 120, 0.14)',
      fps: 60,
      screenSrc: '/assets/aistudio/28c80a8290631bba9b7795ad03ea4edc491288226a8d64eec072600234b6ef07_28c80a82.png',
      altSrc: '/images/motion_finalcut_reel_1796385992099.jpg',
      beats: [
        { bladeX: 34 },
        { bladeX: 48 },
        { bladeX: 66 },
        { bladeX: 84 }
      ]
    },
    {
      id: 'aftereffects',
      tool: 'After Effects',
      brandSvg: '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none"><rect x="2.5" y="2.5" width="19" height="19" rx="4.5" stroke="currentColor" stroke-width="2"/><path d="M6.4 16.5L9.1 7.5h1.85l2.7 9h-1.85l-.58-2.1H8.78l-.58 2.1H6.4zm2.75-3.55h1.68l-.84-3.1-.84 3.1zm8.4 3.7c-1.85 0-3-1.15-3-2.95 0-1.82 1.15-3.02 2.88-3.02 1.75 0 2.72 1.18 2.72 2.9v.52h-3.95c.14.88.65 1.38 1.45 1.38.62 0 1.08-.25 1.32-.7h1.65c-.36 1.18-1.45 1.87-3.07 1.87zm-1.32-3.52h2.32c-.08-.8-.52-1.26-1.15-1.26-.65 0-1.08.46-1.17 1.26z" fill="currentColor"/></svg>',
      brandColor: '#008860',
      accentColor: '#34D399',
      kickerColor: '#34D399',
      isDark: true,
      bgGradient: 'linear-gradient(125deg, #0A0D12 0%, #12161E 48%, #191C21 100%)',
      spotColor: 'rgba(0, 168, 120, 0.14)',
      fps: 60,
      screenSrc: '/assets/aistudio/image_c08c49bd.png',
      beats: [
        { ctiPct: 12, dotY: 54 },
        { ctiPct: 40, dotY: 66 },
        { ctiPct: 68, dotY: 28 },
        { ctiPct: 92, dotY: 78 }
      ]
    },
    {
      id: 'cinema4d',
      tool: 'Cinema 4D',
      brandSvg: '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none"><polygon points="12,2.5 20.5,7.2 20.5,16.8 12,21.5 3.5,16.8 3.5,7.2" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="12" cy="12" r="4.3" stroke="currentColor" stroke-width="1.8"/><path d="M12 2.5v5.2M20.5 7.2l-4.5 2.6M20.5 16.8L16 14.2M12 21.5v-5.2M3.5 16.8L8 14.2M3.5 7.2L8 9.8" stroke="currentColor" stroke-width="1.3"/></svg>',
      brandColor: '#0D9488',
      accentColor: '#2DD4BF',
      kickerColor: '#2DD4BF',
      isDark: true,
      bgGradient: 'linear-gradient(125deg, #0A0D12 0%, #0E1715 48%, #115E59 100%)',
      spotColor: 'rgba(0, 168, 120, 0.14)',
      fps: 30,
      screenSrc: '/assets/aistudio/Cinema_4D_gdWE3AVghC_38201d1b.gif',
      beats: [
        { frame: 18, shaderCol: '#EF4444', shaderRgb: '(0.94, 0.27, 0.27)', label: '01 Python Shader Rig' },
        { frame: 48, shaderCol: '#00A878', shaderRgb: '(0.05, 0.65, 0.91)', label: '02 RS Standard Node' },
        { frame: 88, shaderCol: '#10B981', shaderRgb: '(0.06, 0.72, 0.51)', label: '03 PBR Attributes' },
        { frame: 120, shaderCol: '#00A878', shaderRgb: '(0.96, 0.62, 0.04)', label: '04 EXR Multi-Pass' }
      ]
    },
    {
      id: 'blender',
      tool: 'Blender 3D',
      brandSvg: '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none"><circle cx="13.5" cy="13" r="6.2" stroke="currentColor" stroke-width="2.1"/><circle cx="13.5" cy="13" r="2.5" fill="currentColor"/><path d="M9.6 8.3L4.2 5.2M8.2 12.2H2.5M9.5 16.4L5 19.6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
      brandColor: '#00A878',
      accentColor: '#34D399',
      kickerColor: '#34D399',
      isDark: true,
      bgGradient: 'linear-gradient(125deg, #0A0D12 0%, #14191F 48%, #064E3B 100%)',
      spotColor: 'rgba(0, 168, 120, 0.14)',
      fps: 30,
      screenView: '/assets/aistudio/images_12135e32.jpg',
      screenNodes: '/assets/aistudio/images_47abdbdb.jpg',
      beats: [
        { slot: 0 },
        { slot: 2 },
        { slot: 4 },
        { slot: 5 }
      ]
    },
    {
      id: 'lottie',
      tool: 'Lottie & Rive',
      brandSvg: '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none"><path d="M4 17C4 10 9 5 16 5h4v4c0 7-5 12-12 12H4v-4z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="12.5" cy="11.5" r="2.4" fill="currentColor"/><path d="M5 19l5.5-5.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
      brandColor: '#008860',
      accentColor: '#008860',
      kickerColor: '#006C4C',
      isDark: false,
      bgGradient: 'linear-gradient(118deg, #FFFFFF 0%, #F4FBF8 52%, #E2E8F0 86%, #E6F4EA 100%)',
      spotColor: 'rgba(0, 168, 120, 0.10)',
      fps: 60,
      beats: [
        { state: 'Idle', shape: 'idle', amount: '$12,480' },
        { state: 'Hover', shape: 'hover', amount: '$13,240' },
        { state: 'Active', shape: 'active', amount: '$14,680' },
        { state: 'Success', shape: 'done', amount: '$14,920' }
      ]
    }
  ];

  var C4D_STATIC_LINES = [
    '<span style="color:#34D399;">graph</span> = mat.GetNodeMaterialReference().GetGraph(RS)',
    'nodes = []',
    '<span style="color:#34D399;">graph</span>.GetViewRoot().GetChildren(nodes, <span style="color:#34D399;">maxon</span>.NODE)',
    '<span style="color:#00A878;">with</span> <span style="color:#34D399;">graph</span>.BeginTransaction() <span style="color:#00A878;">as</span> <span style="color:#34D399;">tx</span>:',
    '  <span style="color:#00A878;">for</span> node <span style="color:#00A878;">in</span> nodes:',
    '    <span style="color:#34D399;">port</span> = node.GetInputs().FindChild(<span style="color:#34D399;">"base_color"</span>)',
    '    <span style="color:#34D399;">port</span>.SetPortValue(<span style="color:#34D399;">maxon</span>.Color<span data-rs-mot-c4d-rgb style="color:#E2E8F0;">(0.94, 0.27, 0.27)</span>)',
    '  <span style="color:#34D399;">tx</span>.Commit()',
    '<span style="color:#34D399;">c4d</span>.EventAdd()  <span style="color:#34D399;"># Refresh Redshift IPR 3D</span>'
  ];

  function buildC4dStaticCodeHtml(shaderCol) {
    return C4D_STATIC_LINES.map(function (htmlLn, li) {
      return '<div data-rs-mot-c4d-line="' + li + '" style="white-space:pre;line-height:1.42;"><span style="color:#5C5E65;margin-right:8px;">' + String(li + 7).padStart(2, '0') + '</span>' + htmlLn + '</div>';
    }).join('') + '<span data-rs-mot-c4d-caret class="rs-mot-caret" style="display:inline-block;width:6px;height:11px;background:' + (shaderCol || '#34D399') + ';vertical-align:middle;margin-top:2px;"></span>';
  }

  function getLottieShapeSvg(shape, br) {
    if (shape === 'idle') {
      return '<circle cx="55" cy="55" r="38" stroke="' + br + '" stroke-width="3.5" stroke-dasharray="12 7"/>' +
        '<circle cx="55" cy="55" r="15" stroke="#0A0D12" stroke-opacity="0.25" stroke-width="2.5"/>';
    }
    if (shape === 'hover') {
      return '<circle cx="55" cy="55" r="41" stroke="' + br + '" stroke-width="3.5" fill="' + br + '" fill-opacity="0.14"/>' +
        '<rect x="39" y="39" width="32" height="32" rx="10" fill="' + br + '" transform="rotate(24 55 55)"/>';
    }
    if (shape === 'active') {
      return '<circle cx="55" cy="55" r="44" stroke="' + br + '" stroke-width="4" stroke-dasharray="56 18" fill="' + br + '" fill-opacity="0.20"/>' +
        '<circle cx="55" cy="55" r="22" stroke="#0A0D12" stroke-width="3" stroke-dasharray="18 8"/>' +
        '<path d="M40 55h30" stroke="#0A0D12" stroke-width="4" stroke-linecap="round"/>';
    }
    return '<circle cx="55" cy="55" r="40" fill="#059669"/>' +
      '<circle cx="55" cy="55" r="46" stroke="#10B981" stroke-width="2" stroke-dasharray="4 7"/>' +
      '<path d="M38 55l11 11 23-23" stroke="#FFFFFF" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>';
  }

  function formatSmpteTc(ms, fps) {
    var totalSeconds = Math.floor(ms / 1000);
    var secs = totalSeconds % 60;
    var mins = Math.floor(totalSeconds / 60);
    var remMs = ms % 1000;
    var frames = Math.floor((remMs / 1000) * (fps || 24));
    return '00:' + String(mins).padStart(2, '0') + ':' + String(secs).padStart(2, '0') + ':' + String(frames).padStart(2, '0');
  }

  function formatSemicolonTc(baseSec, ms, fps) {
    var tSec = baseSec + Math.floor(ms / 1000);
    var ss = tSec % 60;
    var mm = Math.floor(tSec / 60) % 60;
    var fr = Math.floor(((ms % 1000) / 1000) * (fps || 24));
    return '00;' + String(mm).padStart(2, '0') + ';' + String(ss).padStart(2, '0') + ';' + String(fr).padStart(2, '0');
  }

  function renderMotionToolArtworkHtml(t, beatIdx) {
    var b = t.beats[beatIdx] || t.beats[0];
    var vig = '<div class="rs-mot-vignette"></div>';

    if (t.id === 'premiere') {
      return (
        '<div class="rs-mot-bg-img">' +
          '<div class="rs-mot-work-frame">' +
            '<img src="' + escapeHtml(t.screenSrc) + '" alt="Adobe Premiere Pro workstation" decoding="async" referrerpolicy="no-referrer" style="width:100%;height:100%;object-fit:fill;" />' +
            '<div data-rs-mot-pr-mon style="position:absolute;left:26.2%;top:13.7%;width:37.6%;height:34.8%;overflow:hidden;background:#09090B;z-index:3;">' +
              '<div class="rs-mot-kenburns" style="position:relative;width:100%;height:100%;transform-origin:center center;">' +
                '<img src="' + escapeHtml(t.screenSrc) + '" alt="" decoding="async" style="position:absolute;max-width:none;width:265.9%;height:287.3%;left:-69.7%;top:-39.4%;object-fit:fill;" />' +
                '<img data-rs-mot-pr-broll src="' + escapeHtml(t.clipSrcs[1]) + '" alt="" decoding="async" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity .35s ease;" />' +
              '</div>' +
            '</div>' +
            '<div data-rs-mot-tc-mon style="position:absolute;left:26.1%;top:53.0%;background:#0A0D12;padding:1px 5px;font-family:ui-monospace, SFMono-Regular, Menlo, monospace;font-size:10px;font-weight:700;color:#34D399;z-index:5;font-variant-numeric:tabular-nums;">00;00;42;12</div>' +
            '<div data-rs-mot-tc-tl style="position:absolute;left:5.2%;top:64.5%;background:#0A0D12;padding:1px 6px;font-family:ui-monospace, SFMono-Regular, Menlo, monospace;font-size:11px;font-weight:800;color:#34D399;z-index:5;font-variant-numeric:tabular-nums;">00;00;42;12</div>' +
            '<div style="position:absolute;left:70.7%;top:17.8%;width:7.4%;height:11.8%;background:#191C21;display:flex;flex-direction:column;justify-content:space-around;padding:1px 3px;font-family:ui-monospace, SFMono-Regular, Menlo, monospace;font-size:8.5px;font-weight:700;color:#34D399;z-index:5;font-variant-numeric:tabular-nums;">' +
              '<span data-rs-mot-fx-pos>640.0  360.0</span><span data-rs-mot-fx-scl>108.4%</span><span data-rs-mot-fx-rot>0.0°</span>' +
            '</div>' +
            '<div style="position:absolute;left:94.6%;top:66.5%;width:2.2%;height:26%;display:flex;align-items:flex-end;justify-content:center;gap:2px;background:#0A0D12;padding:3px 2px;z-index:5;">' +
              '<div data-rs-mot-vu="0" class="rs-mot-vu-bar" style="width:42%;height:100%;background:#10B981;transform:scaleY(0.72);"></div>' +
              '<div data-rs-mot-vu="1" class="rs-mot-vu-bar" style="width:42%;height:100%;background:#10B981;transform:scaleY(0.64);"></div>' +
            '</div>' +
            '<div style="position:absolute;top:61%;bottom:4%;left:20%;right:8%;pointer-events:none;z-index:6;overflow:hidden;">' +
              '<div data-rs-mot-playhead style="width:100%;height:100%;transform:translate3d(12%,0,0);transition:transform .24s linear;will-change:transform;">' +
                '<div style="width:2px;height:100%;background:#34D399;box-shadow:0 0 10px rgba(0, 168, 120,0.85);"></div>' +
              '</div>' +
            '</div>' +
          '</div>' +
          vig +
        '</div>'
      );
    }

    if (t.id === 'davinci') {
      return (
        '<div class="rs-mot-bg-img">' +
          '<div class="rs-mot-work-frame">' +
            '<img src="' + escapeHtml(t.screenSrc) + '" alt="DaVinci Resolve Wave Runner suite" decoding="async" referrerpolicy="no-referrer" style="width:100%;height:100%;object-fit:fill;" />' +
            '<div style="position:absolute;left:24.0%;top:7.8%;width:40.6%;height:41.7%;overflow:hidden;z-index:3;">' +
              '<div class="rs-mot-kenburns" style="position:relative;width:100%;height:100%;transform-origin:58% 52%;">' +
                '<img src="' + escapeHtml(t.screenSrc) + '" alt="" decoding="async" style="position:absolute;max-width:none;width:246.3%;height:239.8%;left:-59.1%;top:-18.7%;object-fit:fill;" />' +
                '<img data-rs-mot-dv-alt src="' + escapeHtml(t.altSrc) + '" alt="" decoding="async" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity .35s ease;" />' +
              '</div>' +
              '<div data-rs-mot-wipetop class="rs-mot-wipe-top" style="clip-path:inset(0 ' + (100 - b.wipeX) + '% 0 0);transition:clip-path .3s linear;">' +
                '<div class="rs-mot-kenburns" style="position:relative;width:100%;height:100%;transform-origin:58% 52%;">' +
                  '<img src="' + escapeHtml(t.screenSrc) + '" alt="" decoding="async" style="position:absolute;max-width:none;width:246.3%;height:239.8%;left:-59.1%;top:-18.7%;object-fit:fill;filter:saturate(0.25) contrast(0.75) brightness(1.09);" />' +
                '</div>' +
                '<span style="position:absolute;left:8px;top:8px;font-family:ui-monospace, SFMono-Regular, Menlo, monospace;font-size:9px;font-weight:800;color:#E2E8F0;background:rgba(10, 13, 18,0.7);padding:2px 5px;border-radius:3px;">LOG RAW</span>' +
              '</div>' +
              '<span style="position:absolute;right:8px;top:8px;font-family:ui-monospace, SFMono-Regular, Menlo, monospace;font-size:9px;font-weight:800;color:#6EE7B7;background:rgba(10, 13, 18,0.7);padding:2px 5px;border-radius:3px;z-index:4;">2383 LUT</span>' +
              '<div style="position:absolute;inset:0;pointer-events:none;z-index:6;overflow:hidden;">' +
                '<div data-rs-mot-wipeseam style="width:100%;height:100%;transform:translate3d(' + b.wipeX + '%,0,0);transition:transform .3s linear;will-change:transform;">' +
                  '<div style="width:2px;height:100%;background:#FFFFFF;"></div>' +
                '</div>' +
              '</div>' +
            '</div>' +
            '<div data-rs-mot-dv-tc style="position:absolute;left:56.8%;top:46.8%;background:#0A0D12;padding:1px 6px;font-family:ui-monospace, SFMono-Regular, Menlo, monospace;font-size:9.5px;font-weight:700;color:#E2E8F0;z-index:5;font-variant-numeric:tabular-nums;">01:00:04:18</div>' +
            '<span data-rs-mot-dv-puck="0" style="position:absolute;left:4.5%;top:79%;width:7px;height:7px;border-radius:999px;background:#FFFFFF;box-shadow:0 0 8px #00A878;z-index:5;will-change:transform;"></span>' +
            '<span data-rs-mot-dv-puck="1" style="position:absolute;left:13.8%;top:79%;width:7px;height:7px;border-radius:999px;background:#FFFFFF;box-shadow:0 0 8px #10B981;z-index:5;will-change:transform;"></span>' +
            '<span data-rs-mot-dv-puck="2" style="position:absolute;left:23.2%;top:79%;width:7px;height:7px;border-radius:999px;background:#FFFFFF;box-shadow:0 0 8px #00A878;z-index:5;will-change:transform;"></span>' +
            '<span data-rs-mot-dv-puck="3" style="position:absolute;left:32.5%;top:79%;width:7px;height:7px;border-radius:999px;background:#FFFFFF;box-shadow:0 0 8px #34D399;z-index:5;will-change:transform;"></span>' +
            '<div data-rs-mot-dv-node style="position:absolute;left:69.5%;top:22%;width:9px;height:9px;border-radius:999px;background:#10B981;box-shadow:0 0 12px #10B981;z-index:5;transition:transform .3s ease;will-change:transform;"></div>' +
            '<div style="position:absolute;left:76.8%;top:71%;width:21.5%;height:22%;display:flex;align-items:flex-end;justify-content:space-around;pointer-events:none;z-index:4;opacity:0.75;">' +
              '<div data-rs-mot-dv-scope="0" style="width:18%;height:100%;background:linear-gradient(180deg,rgba(0, 168, 120,0.65),transparent);transform-origin:bottom;transform:scaleY(0.48);transition:transform .25s linear;will-change:transform;"></div>' +
              '<div data-rs-mot-dv-scope="1" style="width:18%;height:100%;background:linear-gradient(180deg,rgba(16,185,129,0.65),transparent);transform-origin:bottom;transform:scaleY(0.58);transition:transform .25s linear;will-change:transform;"></div>' +
              '<div data-rs-mot-dv-scope="2" style="width:18%;height:100%;background:linear-gradient(180deg,rgba(0, 168, 120,0.65),transparent);transform-origin:bottom;transform:scaleY(0.62);transition:transform .25s linear;will-change:transform;"></div>' +
            '</div>' +
          '</div>' +
          vig +
        '</div>'
      );
    }

    if (t.id === 'finalcut') {
      return (
        '<div class="rs-mot-bg-img">' +
          '<div class="rs-mot-work-frame">' +
            '<img src="' + escapeHtml(t.screenSrc) + '" alt="Apple Final Cut Pro editing storyline" decoding="async" referrerpolicy="no-referrer" style="width:100%;height:100%;object-fit:fill;" />' +
            '<div style="position:absolute;left:36.2%;top:15.2%;width:37.8%;height:25.2%;overflow:hidden;background:#09090B;z-index:3;">' +
              '<div class="rs-mot-kenburns" style="position:relative;width:100%;height:100%;transform-origin:52% 45%;">' +
                '<img src="' + escapeHtml(t.screenSrc) + '" alt="" decoding="async" style="position:absolute;max-width:none;width:264.5%;height:396.8%;left:-95.7%;top:-60.3%;object-fit:fill;" />' +
                '<img data-rs-mot-fc-alt src="' + escapeHtml(t.altSrc) + '" alt="" decoding="async" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity .35s ease;" />' +
              '</div>' +
              '<div class="rs-mot-kinetic" style="position:absolute;left:12px;bottom:10px;background:rgba(10, 13, 18,0.78);border-left:3px solid #00A878;padding:4px 9px;color:#FFFFFF;font-family:Plus Jakarta Sans,sans-serif;font-size:10px;font-weight:800;letter-spacing:0.03em;z-index:4;">MOTION TITLE · 60FPS METAL</div>' +
            '</div>' +
            '<div data-rs-mot-fc-tc style="position:absolute;left:50.2%;top:49.0%;background:#0A0D12;padding:1px 6px;font-family:ui-monospace, SFMono-Regular, Menlo, monospace;font-size:11px;font-weight:800;color:#F4FBF8;z-index:5;font-variant-numeric:tabular-nums;">00:00:07:23</div>' +
            '<div data-rs-mot-fc-scl style="position:absolute;left:91.4%;top:21.2%;background:#191C21;padding:0 4px;font-family:ui-monospace, SFMono-Regular, Menlo, monospace;font-size:9px;font-weight:700;color:#34D399;z-index:5;font-variant-numeric:tabular-nums;">104.2 %</div>' +
            '<div style="position:absolute;top:56%;bottom:3%;left:26%;right:8%;pointer-events:none;z-index:6;overflow:hidden;">' +
              '<div data-rs-mot-blade style="width:100%;height:100%;transform:translate3d(' + b.bladeX + '%,0,0);transition:transform .35s ease;will-change:transform;">' +
                '<div style="width:2.5px;height:100%;background:#00A878;box-shadow:0 0 10px rgba(0, 168, 120,0.9);"></div>' +
              '</div>' +
            '</div>' +
            '<div style="position:absolute;top:56%;bottom:3%;left:20%;right:8%;pointer-events:none;z-index:6;overflow:hidden;">' +
              '<div data-rs-mot-playhead style="width:100%;height:100%;transform:translate3d(15%,0,0);transition:transform .24s linear;will-change:transform;">' +
                '<div style="width:2px;height:100%;background:#34D399;"></div>' +
              '</div>' +
            '</div>' +
          '</div>' +
          vig +
        '</div>'
      );
    }

    if (t.id === 'aftereffects') {
      return (
        '<div class="rs-mot-bg-img">' +
          '<div class="rs-mot-work-frame">' +
            '<img src="' + escapeHtml(t.screenSrc) + '" alt="Adobe After Effects speed curve and keyframes" decoding="async" referrerpolicy="no-referrer" style="width:100%;height:100%;object-fit:fill;" />' +
            '<div style="position:absolute;left:0;top:0;right:0;height:13.2%;background:#191C21;display:flex;align-items:center;justify-content:space-between;padding:0 16px;font-family:ui-monospace, SFMono-Regular, Menlo, monospace;font-size:10px;font-weight:700;color:#A9ABB2;z-index:5;border-bottom:1px solid #5C5E65;">' +
              '<span>Comp 1 · 1920×1080 · 60.00 fps</span><span style="color:#34D399;">Multi-Frame Rendering · GPU</span>' +
            '</div>' +
            '<div data-rs-mot-ae-tc style="position:absolute;left:1.5%;top:22.4%;width:10.5%;background:#191C21;font-family:ui-monospace, SFMono-Regular, Menlo, monospace;font-size:11px;font-weight:800;color:#34D399;z-index:5;font-variant-numeric:tabular-nums;">0:00:00:24</div>' +
            '<div style="position:absolute;left:30.6%;top:37.2%;width:12%;height:13%;background:#191C21;display:flex;flex-direction:column;justify-content:space-around;padding:0 4px;font-family:ui-monospace, SFMono-Regular, Menlo, monospace;font-size:9px;font-weight:700;color:#34D399;z-index:5;font-variant-numeric:tabular-nums;">' +
              '<span data-rs-mot-ae-p>226.0, 93.5</span><span data-rs-mot-ae-s>184.0%</span><span data-rs-mot-ae-r>0x+45.0°</span>' +
            '</div>' +
            '<div style="position:absolute;left:2.4%;top:57.5%;width:57.0%;height:37.5%;background:#0A0D12;border:1px solid rgba(0, 168, 120,0.30);overflow:hidden;z-index:5;">' +
              '<div style="position:absolute;inset:0;background-image:radial-gradient(rgba(169, 171, 178,0.16) 1px,transparent 1px);background-size:18px 18px;"></div>' +
              '<div style="position:absolute;left:8px;top:6px;font-family:ui-monospace, SFMono-Regular, Menlo, monospace;font-size:9px;font-weight:700;color:#34D399;">COMP 1 PREVIEW · OBJECT1 MOTION PATH</div>' +
              '<svg viewBox="0 0 320 120" style="position:absolute;inset:0;width:100%;height:100%;" fill="none">' +
                '<path d="M 38 88 C 110 20, 210 105, 282 32" stroke="#34D399" stroke-opacity="0.45" stroke-width="1.6" stroke-dasharray="5 4"/>' +
                '<circle cx="38" cy="88" r="3" fill="#34D399"/><circle cx="282" cy="32" r="3" fill="#10B981"/>' +
              '</svg>' +
              '<div data-rs-mot-ae-obj style="position:absolute;left:14%;top:54%;width:32px;height:32px;margin:-16px 0 0 -16px;border-radius:8px;border:2px solid #34D399;background:rgba(0, 136, 96,0.28);box-shadow:0 0 18px rgba(0, 168, 120,0.55);display:flex;align-items:center;justify-content:center;transition:transform .24s linear;will-change:transform;">' +
                '<div style="width:10px;height:10px;background:#FFFFFF;border-radius:2px;"></div>' +
              '</div>' +
            '</div>' +
            '<div style="position:absolute;left:62.5%;top:22.8%;width:36.8%;height:71.8%;background:#12161E;border-left:1px solid #5C5E65;overflow:hidden;z-index:5;">' +
              '<svg viewBox="0 0 260 220" preserveAspectRatio="none" style="position:absolute;inset:0;width:100%;height:100%;" fill="none">' +
                '<line x1="0" y1="55" x2="260" y2="55" stroke="#5C5E65" stroke-width="0.6"/><line x1="0" y1="110" x2="260" y2="110" stroke="#5C5E65" stroke-width="0.6"/><line x1="0" y1="165" x2="260" y2="165" stroke="#5C5E65" stroke-width="0.6"/>' +
                '<path d="M 10 165 C 72 165, 92 42, 148 42 C 195 42, 212 155, 252 155" stroke="#EF4444" stroke-width="2.4"/>' +
                '<path d="M 10 135 C 66 135, 118 190, 165 82 C 204 28, 224 98, 252 98" stroke="#34D399" stroke-width="1.8" stroke-opacity="0.85"/>' +
              '</svg>' +
              '<div data-rs-mot-ae-cti style="position:absolute;inset:0;pointer-events:none;transform:translate3d(' + b.ctiPct + '%,0,0);transition:transform .24s linear;will-change:transform;">' +
                '<div style="position:relative;width:2px;height:100%;background:#34D399;box-shadow:0 0 12px rgba(0, 168, 120,0.95);">' +
                  '<span data-rs-mot-diamond style="position:absolute;top:' + b.dotY + '%;left:-5.5px;width:12px;height:12px;background:#008860;border:2px solid #FFFFFF;transform:rotate(45deg);box-shadow:0 0 10px #34D399;transition:top .24s linear;"></span>' +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
          vig +
        '</div>'
      );
    }

    if (t.id === 'cinema4d') {
      return (
        '<div class="rs-mot-bg-img">' +
          '<div class="rs-mot-work-frame">' +
            '<img src="' + escapeHtml(t.screenSrc) + '" alt="Maxon Cinema 4D Redshift live workspace" decoding="async" referrerpolicy="no-referrer" style="width:100%;height:100%;object-fit:fill;" />' +
            '<div data-rs-mot-c4d-orb style="position:absolute;left:25.8%;top:23.8%;width:10.4%;height:9.6%;border-radius:6px;display:flex;align-items:center;justify-content:center;background:radial-gradient(circle at 35% 30%,#FFFFFF 0%,' + b.shaderCol + ' 45%,#0A0D12 100%);box-shadow:0 0 16px ' + b.shaderCol + ';z-index:5;transition:background .3s ease;"></div>' +
            '<div style="position:absolute;left:16.5%;top:64.5%;width:31.5%;height:17.2%;background:#191C21;padding:6px 8px;font-family:ui-monospace, SFMono-Regular, Menlo, monospace;font-size:9px;color:#34D399;overflow:hidden;z-index:5;" data-rs-mot-c4d-con>' +
              '<div>&gt;&gt;&gt; [Redshift] Node MyMat live</div><div>&gt;&gt;&gt; c4d.EventAdd() -&gt; 3D synced</div>' +
            '</div>' +
            '<div data-rs-mot-c4d-code style="position:absolute;left:50.6%;top:27.0%;width:27.2%;height:50.2%;background:#191C21;padding:8px 9px;font-family:ui-monospace, SFMono-Regular, Menlo, monospace;font-size:9.5px;color:#E2E8F0;overflow:hidden;z-index:5;">' +
              buildC4dStaticCodeHtml(b.shaderCol) +
            '</div>' +
            '<div style="position:absolute;left:78.6%;top:11.2%;width:20.6%;height:46.5%;background:radial-gradient(circle at 50% 45%,#191C21 0%,#0A0D12 100%);border:1px solid rgba(94,234,212,0.28);display:flex;flex-direction:column;align-items:center;justify-content:center;overflow:hidden;z-index:5;">' +
              '<span style="position:absolute;top:6px;left:8px;font-family:ui-monospace, SFMono-Regular, Menlo, monospace;font-size:8.5px;font-weight:800;color:#5EEAD4;">3D IPR RENDER</span>' +
              '<div class="rs-mot-orbit-spin" style="width:74px;height:74px;position:relative;">' +
                '<svg viewBox="0 0 100 100" style="width:100%;height:100%;" fill="none">' +
                  '<polygon data-rs-mot-c4d-poly points="50,8 88,30 88,70 50,92 12,70 12,30" fill="' + b.shaderCol + '" fill-opacity="0.28" stroke="' + b.shaderCol + '" stroke-width="2.5"/>' +
                  '<polygon points="50,8 88,30 50,50 12,30" fill="#FFFFFF" fill-opacity="0.18"/>' +
                  '<circle cx="50" cy="50" r="18" stroke="#FFFFFF" stroke-opacity="0.7" stroke-width="1.5" stroke-dasharray="4 3"/>' +
                '</svg>' +
              '</div>' +
            '</div>' +
            '<div style="position:absolute;top:84%;bottom:3%;left:20%;right:8%;pointer-events:none;z-index:6;overflow:hidden;">' +
              '<div data-rs-mot-playhead style="width:100%;height:100%;transform:translate3d(15%,0,0);transition:transform .24s linear;will-change:transform;">' +
                '<div style="width:2px;height:100%;background:#34D399;"></div>' +
              '</div>' +
            '</div>' +
          '</div>' +
          vig +
        '</div>'
      );
    }

    if (t.id === 'blender') {
      return (
        '<div class="rs-mot-bg-img">' +
          '<div class="rs-mot-work-frame">' +
            '<div class="rs-mot-blender-split">' +
              '<div style="position:relative;overflow:hidden;">' +
                '<img class="rs-mot-kenburns" src="' + escapeHtml(t.screenView) + '" alt="Blender 3D architectural glass viewport" decoding="async" referrerpolicy="no-referrer" style="width:100%;height:100%;object-fit:cover;transform-origin:52% 45%;" />' +
                '<div style="position:absolute;inset:0;background:linear-gradient(125deg,transparent 35%,rgba(52, 211, 153,0.22) 50%,transparent 65%);pointer-events:none;"></div>' +
                '<div data-rs-mot-bl-tile style="position:absolute;left:12%;top:18%;width:22%;height:20%;border:2px solid #00A878;box-shadow:0 0 14px rgba(0, 168, 120,0.8);pointer-events:none;transition:transform .3s ease;will-change:transform;"><span style="position:absolute;top:2px;left:4px;font-family:ui-monospace, SFMono-Regular, Menlo, monospace;font-size:8px;font-weight:800;color:#FFFFFF;background:#00A878;padding:0 3px;">OPTIX</span></div>' +
              '</div>' +
              '<div style="position:relative;overflow:hidden;border-left:1px solid #5C5E65;">' +
                '<img src="' + escapeHtml(t.screenNodes) + '" alt="Blender shader node graph" decoding="async" referrerpolicy="no-referrer" style="width:100%;height:100%;object-fit:fill;" />' +
                '<div style="position:absolute;left:0;top:0;right:0;height:14%;background:#191C21;border-bottom:1px solid #5C5E65;display:flex;align-items:center;justify-content:space-between;padding:0 12px;font-family:ui-monospace, SFMono-Regular, Menlo, monospace;font-size:9.5px;font-weight:800;color:#6EE7B7;">' +
                  '<span>Blender 4.2 · Principled BSDF Shader</span><span style="color:#34D399;">OptiX GPU Live</span>' +
                '</div>' +
                '<svg viewBox="0 0 320 200" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;" fill="none">' +
                  '<path d="M 30 92 C 95 92, 110 74, 178 74" stroke="#00A878" stroke-width="2" stroke-opacity="0.75"/>' +
                  '<path d="M 180 74 C 225 74, 240 96, 290 96" stroke="#10B981" stroke-width="2" stroke-opacity="0.75"/>' +
                  '<circle r="4" fill="#34D399" style="offset-path:path(\'M 30 92 C 95 92, 110 74, 178 74\');animation:rsMotPacket 1.4s linear infinite;"/>' +
                  '<circle r="4" fill="#34D399" style="offset-path:path(\'M 180 74 C 225 74, 240 96, 290 96\');animation:rsMotPacket 1.6s linear infinite;"/>' +
                '</svg>' +
              '</div>' +
            '</div>' +
          '</div>' +
          vig +
        '</div>'
      );
    }

    return (
      '<div class="rs-mot-bg-img">' +
        '<div class="rs-mot-work-frame">' +
          '<svg viewBox="0 0 900 600" preserveAspectRatio="none" style="position:absolute;inset:0;width:100%;height:100%;opacity:0.45;" fill="none">' +
            '<defs><pattern id="rs-riv-grid" width="36" height="36" patternUnits="userSpaceOnUse"><path d="M 36 0 L 0 0 0 36" stroke="#008860" stroke-opacity="0.14" stroke-width="1"/></pattern></defs>' +
            '<rect width="900" height="600" fill="url(#rs-riv-grid)"/>' +
            '<path d="M 0 420 Q 240 290, 480 390 T 900 320" stroke="#008860" stroke-opacity="0.28" stroke-width="2.5"/>' +
            '<path d="M 0 480 Q 320 350, 620 440 T 900 380" stroke="#00A878" stroke-opacity="0.20" stroke-width="2"/>' +
          '</svg>' +
        '</div>' +
      '</div>'
    );
  }

  function renderMotionZonesHtml(t, beatIdx) {
    var b = t.beats[beatIdx] || t.beats[0];
    if (t.id === 'lottie') {
      var shapeSvg = getLottieShapeSvg(b.shape, t.brandColor);
      var stateLinks = t.beats.map(function (st, si) {
        return '<button type="button" class="rs-mot-state-link' + (si === beatIdx ? ' is-active' : '') + '" data-rs-mot-state="' + si + '" data-rs-mot-beat="' + si + '">' + escapeHtml(st.state) + '</button>';
      }).join('');
      var toggleX = (beatIdx >= 2) ? '18px' : '2px';
      var toggleBg = (beatIdx >= 2) ? '#059669' : '#008860';
      var cardBtnTxt = (beatIdx === 3) ? 'Transfer Verified ✓' : (beatIdx === 2 ? 'Processing 60fps...' : 'Tap Trigger Action');
      var cardBtnBg = (beatIdx === 3) ? '#059669' : '#0A0D12';
      return (
        '<div class="rs-mot-stage-mid is-lottie" style="display:flex;align-items:center;pointer-events:none;">' +
          '<div class="rs-mot-lottie-open" style="pointer-events:auto;">' +
            '<div style="display:flex;flex-direction:column;align-items:flex-start;gap:14px;padding:12px 4px;">' +
              '<svg data-rs-mot-shape viewBox="0 0 110 110" style="width:128px;height:128px;transition:transform .35s cubic-bezier(.16,1,.3,1);will-change:transform;" fill="none">' + shapeSvg + '</svg>' +
              '<div style="display:flex;flex-wrap:wrap;gap:14px;">' + stateLinks + '</div>' +
              '<div style="font-family:ui-monospace, SFMono-Regular, Menlo, monospace;font-size:10.5px;font-weight:800;color:#059669;">Lottie JSON 42 KB · 60fps State Machine</div>' +
            '</div>' +
            '<div style="display:flex;flex-direction:column;gap:14px;padding:14px 8px;max-width:340px;">' +
              '<div style="display:flex;align-items:baseline;justify-content:space-between;border-bottom:1px solid rgba(10, 13, 18,0.12);padding-bottom:8px;">' +
                '<div>' +
                  '<div style="font-family:ui-monospace, SFMono-Regular, Menlo, monospace;font-size:9.5px;font-weight:800;color:#006C4C;">INTERACTIVE UI STREAM</div>' +
                  '<div data-rs-mot-riv-amt style="font-family:Plus Jakarta Sans,sans-serif;font-size:28px;font-weight:800;color: #0A0D12;letter-spacing:-0.02em;">' + escapeHtml(b.amount) + '</div>' +
                '</div>' +
                '<div data-rs-mot-riv-tog style="width:40px;height:22px;border-radius:99px;background:' + toggleBg + ';position:relative;cursor:pointer;transition:background .3s ease;" data-rs-mot-beat="' + ((beatIdx + 1) % 4) + '">' +
                  '<span data-rs-mot-riv-knob style="position:absolute;top:2px;left:' + toggleX + ';width:18px;height:18px;border-radius:999px;background:#FFFFFF;transition:left .3s cubic-bezier(.16,1,.3,1);"></span>' +
                '</div>' +
              '</div>' +
              '<svg viewBox="0 0 260 72" style="width:100%;height:72px;" fill="none">' +
                '<path d="M 4 58 C 44 52, 68 20, 108 34 C 148 48, 176 14, 218 22 L 254 10" stroke="#008860" stroke-width="2.5" stroke-linecap="round"/>' +
                '<circle data-rs-mot-riv-dot cx="' + (40 + beatIdx * 68) + '" cy="' + (48 - beatIdx * 10) + '" r="5.5" fill="#008860" stroke="#FFFFFF" stroke-width="2" style="transition:cx .35s ease,cy .35s ease;"/>' +
              '</svg>' +
              '<div style="position:relative;display:inline-flex;align-items:center;gap:10px;">' +
                '<button type="button" data-rs-mot-beat="' + ((beatIdx + 1) % 4) + '" data-rs-mot-riv-btn style="position:relative;background:' + cardBtnBg + ';color:#FFFFFF;border:none;border-radius:8px;padding:9px 16px;font-family:Plus Jakarta Sans,sans-serif;font-size:12px;font-weight:800;cursor:pointer;transition:background .3s ease,transform .2s ease;">' + escapeHtml(cardBtnTxt) + '</button>' +
                '<span class="rs-mot-tap-ring" style="width:20px;height:20px;border-radius:999px;border:2px solid #008860;display:inline-block;"></span>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }

    return (
      '<div class="rs-mot-stage-mid">' +
        '<div data-rs-mot-zone="0" data-rs-mot-beat="0" class="rs-mot-zone' + (beatIdx === 0 ? ' is-active' : '') + '" style="left:0;top:0;width:30%;height:54%;"></div>' +
        '<div data-rs-mot-zone="1" data-rs-mot-beat="1" class="rs-mot-zone' + (beatIdx === 1 ? ' is-active' : '') + '" style="left:0;top:55%;width:100%;height:45%;"></div>' +
        '<div data-rs-mot-zone="2" data-rs-mot-beat="2" class="rs-mot-zone' + (beatIdx === 2 ? ' is-active' : '') + '" style="left:31%;top:0;width:36%;height:54%;"></div>' +
        '<div data-rs-mot-zone="3" data-rs-mot-beat="3" class="rs-mot-zone' + (beatIdx === 3 ? ' is-active' : '') + '" style="left:68%;top:0;width:32%;height:54%;"></div>' +
      '</div>'
    );
  }

  function collectMotionRefs(artworkEl, uiEl) {
    return {
      zones: [].slice.call(uiEl.querySelectorAll('[data-rs-mot-zone]')),
      playhead: artworkEl.querySelector('[data-rs-mot-playhead]'),
      prBroll: artworkEl.querySelector('[data-rs-mot-pr-broll]'),
      tcMon: artworkEl.querySelector('[data-rs-mot-tc-mon]'),
      tcTl: artworkEl.querySelector('[data-rs-mot-tc-tl]'),
      fxPos: artworkEl.querySelector('[data-rs-mot-fx-pos]'),
      fxScl: artworkEl.querySelector('[data-rs-mot-fx-scl]'),
      fxRot: artworkEl.querySelector('[data-rs-mot-fx-rot]'),
      vu0: artworkEl.querySelector('[data-rs-mot-vu="0"]'),
      vu1: artworkEl.querySelector('[data-rs-mot-vu="1"]'),
      dvAlt: artworkEl.querySelector('[data-rs-mot-dv-alt]'),
      dvTc: artworkEl.querySelector('[data-rs-mot-dv-tc]'),
      wipeTop: artworkEl.querySelector('[data-rs-mot-wipetop]'),
      wipeSeam: artworkEl.querySelector('[data-rs-mot-wipeseam]'),
      pucks: [].slice.call(artworkEl.querySelectorAll('[data-rs-mot-dv-puck]')),
      dvNode: artworkEl.querySelector('[data-rs-mot-dv-node]'),
      dvScopes: [
        artworkEl.querySelector('[data-rs-mot-dv-scope="0"]'),
        artworkEl.querySelector('[data-rs-mot-dv-scope="1"]'),
        artworkEl.querySelector('[data-rs-mot-dv-scope="2"]')
      ],
      fcAlt: artworkEl.querySelector('[data-rs-mot-fc-alt]'),
      fcTc: artworkEl.querySelector('[data-rs-mot-fc-tc]'),
      fcScl: artworkEl.querySelector('[data-rs-mot-fc-scl]'),
      blade: artworkEl.querySelector('[data-rs-mot-blade]'),
      aeCti: artworkEl.querySelector('[data-rs-mot-ae-cti]'),
      dia: artworkEl.querySelector('[data-rs-mot-diamond]'),
      obj: artworkEl.querySelector('[data-rs-mot-ae-obj]'),
      aeTc: artworkEl.querySelector('[data-rs-mot-ae-tc]'),
      aeP: artworkEl.querySelector('[data-rs-mot-ae-p]'),
      aeS: artworkEl.querySelector('[data-rs-mot-ae-s]'),
      aeR: artworkEl.querySelector('[data-rs-mot-ae-r]'),
      c4dOrb: artworkEl.querySelector('[data-rs-mot-c4d-orb]'),
      c4dPoly: artworkEl.querySelector('[data-rs-mot-c4d-poly]'),
      c4dCon: artworkEl.querySelector('[data-rs-mot-c4d-con]'),
      c4dRgb: artworkEl.querySelector('[data-rs-mot-c4d-rgb]'),
      c4dCaret: artworkEl.querySelector('[data-rs-mot-c4d-caret]'),
      c4dLines: [].slice.call(artworkEl.querySelectorAll('[data-rs-mot-c4d-line]')),
      blTile: artworkEl.querySelector('[data-rs-mot-bl-tile]'),
      shp: uiEl.querySelector('[data-rs-mot-shape]'),
      rAmt: uiEl.querySelector('[data-rs-mot-riv-amt]'),
      rTog: uiEl.querySelector('[data-rs-mot-riv-tog]'),
      rKnb: uiEl.querySelector('[data-rs-mot-riv-knob]'),
      rDot: uiEl.querySelector('[data-rs-mot-riv-dot]'),
      rBtn: uiEl.querySelector('[data-rs-mot-riv-btn]'),
      stateBtns: [].slice.call(uiEl.querySelectorAll('[data-rs-mot-state]'))
    };
  }

  function tickMotionPlayback(refs, t, elapsedMs, beatIdx) {
    var prog = (elapsedMs % 9600) / 9600;
    var pct = Math.min(92, Math.max(4, Math.round(prog * 88 + 4)));
    var liveTcStr = formatSmpteTc(elapsedMs, t.fps);
    var b = t.beats[beatIdx] || t.beats[0];

    if (refs.playhead) {
      refs.playhead.style.transform = 'translate3d(' + pct + '%,0,0)';
    }

    if (t.id === 'premiere') {
      var prTc = formatSemicolonTc(42, elapsedMs, t.fps);
      if (refs.tcMon) refs.tcMon.textContent = prTc;
      if (refs.tcTl) refs.tcTl.textContent = prTc;
      var panX = Math.sin(elapsedMs * 0.0012) * 3;
      var zoomVal = 1.08 + Math.abs(Math.sin(elapsedMs * 0.0007)) * 0.14;
      if (refs.fxPos) refs.fxPos.textContent = (640 + panX * 4).toFixed(1) + '  ' + (360 - panX * 2).toFixed(1);
      if (refs.fxScl) refs.fxScl.textContent = (zoomVal * 100).toFixed(1) + '%';
      if (refs.fxRot) refs.fxRot.textContent = (Math.sin(elapsedMs * 0.001) * 2.4).toFixed(1) + '°';

      var wavePulse = Math.sin(elapsedMs * 0.015) * 14;
      var v0 = Math.max(18, Math.min(98, b.vu[0] * 0.85 + wavePulse));
      var v1 = Math.max(18, Math.min(98, b.vu[1] * 0.92 - wavePulse * 0.6));
      if (refs.vu0) {
        refs.vu0.style.background = v0 > 84 ? '#EF4444' : (v0 > 68 ? '#00A878' : '#10B981');
        refs.vu0.style.transform = 'scaleY(' + (v0 / 100).toFixed(2) + ')';
      }
      if (refs.vu1) {
        refs.vu1.style.background = v1 > 84 ? '#EF4444' : (v1 > 68 ? '#00A878' : '#10B981');
        refs.vu1.style.transform = 'scaleY(' + (v1 / 100).toFixed(2) + ')';
      }
    } else if (t.id === 'davinci') {
      if (refs.dvAlt) refs.dvAlt.style.opacity = (beatIdx === 3 && (elapsedMs % 2400) < 1500) ? '1' : '0';
      if (refs.dvTc) refs.dvTc.textContent = '01:' + liveTcStr.slice(3, 6) + String(4 + Math.floor(elapsedMs / 1000)).padStart(2, '0') + ':' + liveTcStr.slice(9);

      var liveWipe = Math.round(50 + Math.sin(elapsedMs * 0.0011) * 26);
      if (refs.wipeTop) refs.wipeTop.style.clipPath = 'inset(0 ' + (100 - liveWipe) + '% 0 0)';
      if (refs.wipeSeam) refs.wipeSeam.style.transform = 'translate3d(' + liveWipe + '%,0,0)';

      refs.pucks.forEach(function (pk, pi) {
        var ang = elapsedMs * 0.002 + pi * 1.4;
        pk.style.transform = 'translate3d(' + (Math.cos(ang) * 7).toFixed(1) + 'px,' + (Math.sin(ang) * 7).toFixed(1) + 'px,0)';
      });

      var shimmer = Math.round(Math.sin(elapsedMs * 0.012) * 8);
      b.scope.forEach(function (sv, si) {
        var sEl = refs.dvScopes[si];
        if (sEl) sEl.style.transform = 'scaleY(' + (Math.max(22, Math.min(96, sv + shimmer)) / 100).toFixed(2) + ')';
      });
    } else if (t.id === 'finalcut') {
      var fcZoom = 1.03 + Math.abs(Math.sin(elapsedMs * 0.0008)) * 0.21;
      if (refs.fcTc) refs.fcTc.textContent = '00:00:' + String(7 + Math.floor(elapsedMs / 1000)).padStart(2, '0') + ':' + liveTcStr.slice(9);
      if (refs.fcScl) refs.fcScl.textContent = (fcZoom * 100).toFixed(1) + ' %';
    } else if (t.id === 'aftereffects') {
      var curFrame = Math.min(180, Math.round(prog * 180));
      var ctiX = 6 + prog * 88;
      var curveY = 50 - Math.sin(prog * Math.PI * 1.5) * 28;
      if (refs.aeCti) refs.aeCti.style.transform = 'translate3d(' + ctiX.toFixed(1) + '%,0,0)';
      if (refs.dia) refs.dia.style.top = curveY.toFixed(1) + '%';

      var objS = 0.88 + Math.sin(prog * Math.PI) * 0.55;
      var objRot = Math.round(prog * 360);
      var objDx = Math.round(prog * 210);
      var objDy = Math.round(-Math.sin(prog * Math.PI) * 58);
      if (refs.obj) {
        refs.obj.style.transform = 'translate3d(' + objDx + 'px,' + objDy + 'px,0) scale(' + objS.toFixed(2) + ') rotate(' + objRot + 'deg)';
      }
      if (refs.aeTc) refs.aeTc.textContent = '0:00:' + String(Math.floor(elapsedMs / 1000)).padStart(2, '0') + ':' + String(curFrame % 60).padStart(2, '0');
      if (refs.aeP) refs.aeP.textContent = (226 + prog * 148).toFixed(1) + ', ' + (93.5 + (72 - Math.sin(prog * Math.PI) * 44) * 4).toFixed(1);
      if (refs.aeS) refs.aeS.textContent = Math.round(100 + Math.sin(prog * Math.PI) * 217) + '.0%';
      if (refs.aeR) refs.aeR.textContent = '0x+' + objRot + '°';
    } else if (t.id === 'cinema4d') {
      var visCount = 2 + Math.floor(((elapsedMs % 4400) / 4400) * 8);
      refs.c4dLines.forEach(function (ln, li) {
        ln.style.opacity = (li < visCount) ? '1' : '0.16';
      });
    } else if (t.id === 'blender') {
      if (refs.blTile) {
        var slot = Math.floor(elapsedMs / 660) % 6;
        var col = slot % 3;
        var row = Math.floor(slot / 3);
        refs.blTile.style.transform = 'translate3d(' + (col * 115) + '%,' + (row * 155) + '%,0)';
      }
    } else if (t.id === 'lottie') {
      if (refs.shp) refs.shp.style.transform = 'scale(' + (1 + Math.sin(elapsedMs * 0.005) * 0.06).toFixed(3) + ')';
    }
  }

  function updateMotionBeatDom(refs, t, beatIdx) {
    var b = t.beats[beatIdx] || t.beats[0];
    var br = t.brandColor;

    refs.zones.forEach(function (zEl, zi) {
      zEl.classList.toggle('is-active', zi === beatIdx);
    });

    if (t.id === 'premiere') {
      if (refs.prBroll) {
        if (beatIdx === 1 || beatIdx === 2) {
          var nextClip = t.clipSrcs[beatIdx];
          if (refs.prBroll.getAttribute('src') !== nextClip) refs.prBroll.setAttribute('src', nextClip);
          refs.prBroll.style.opacity = '1';
        } else {
          refs.prBroll.style.opacity = '0';
        }
      }
    } else if (t.id === 'davinci') {
      var nodeOffsets = [
        'translate3d(0px,0px,0)',
        'translate3d(48px,-22px,0)',
        'translate3d(88px,28px,0)',
        'translate3d(88px,64px,0)'
      ];
      if (refs.dvNode) refs.dvNode.style.transform = nodeOffsets[b.nodeIdx] || nodeOffsets[0];
    } else if (t.id === 'finalcut') {
      if (refs.fcAlt) refs.fcAlt.style.opacity = (beatIdx === 2) ? '1' : '0';
      if (refs.blade) refs.blade.style.transform = 'translate3d(' + b.bladeX + '%,0,0)';
    } else if (t.id === 'cinema4d') {
      if (refs.c4dRgb) refs.c4dRgb.textContent = b.shaderRgb;
      if (refs.c4dCaret) refs.c4dCaret.style.background = b.shaderCol;
      if (refs.c4dOrb) {
        refs.c4dOrb.style.background = 'radial-gradient(circle at 35% 30%,#FFFFFF 0%,' + b.shaderCol + ' 45%,#0A0D12 100%)';
        refs.c4dOrb.style.boxShadow = '0 0 16px ' + b.shaderCol;
      }
      if (refs.c4dPoly) {
        refs.c4dPoly.setAttribute('fill', b.shaderCol);
        refs.c4dPoly.setAttribute('stroke', b.shaderCol);
      }
      if (refs.c4dCon) {
        refs.c4dCon.innerHTML = '<div>&gt;&gt;&gt; SetPortValue' + escapeHtml(b.shaderRgb) + '</div><div>&gt;&gt;&gt; ' + escapeHtml(b.label) + ' compiled cleanly</div>';
      }
    } else if (t.id === 'lottie') {
      if (refs.shp) refs.shp.innerHTML = getLottieShapeSvg(b.shape, br);
      if (refs.rAmt) refs.rAmt.textContent = b.amount;
      if (refs.rTog) {
        refs.rTog.style.background = (beatIdx >= 2) ? '#059669' : '#008860';
        refs.rTog.setAttribute('data-rs-mot-beat', String((beatIdx + 1) % 4));
      }
      if (refs.rKnb) refs.rKnb.style.left = (beatIdx >= 2) ? '18px' : '2px';
      if (refs.rDot) {
        refs.rDot.setAttribute('cx', String(40 + beatIdx * 68));
        refs.rDot.setAttribute('cy', String(48 - beatIdx * 10));
      }
      if (refs.rBtn) {
        refs.rBtn.textContent = (beatIdx === 3) ? 'Transfer Verified ✓' : (beatIdx === 2 ? 'Processing 60fps...' : 'Tap Trigger Action');
        refs.rBtn.style.background = (beatIdx === 3) ? '#059669' : '#0A0D12';
        refs.rBtn.setAttribute('data-rs-mot-beat', String((beatIdx + 1) % 4));
      }
      refs.stateBtns.forEach(function (btn, si) {
        btn.classList.toggle('is-active', si === beatIdx);
      });
    }
  }

  function mountMotionStudio(heroSection) {
    var innerWrap = heroSection.querySelector('.rs-hero-studio-inner') || heroSection.querySelector('.max-w-7xl');
    if (innerWrap) {
      innerWrap.classList.remove('max-w-7xl', 'px-4', 'sm:px-6', 'lg:px-8');
      innerWrap.classList.add('rs-hero-studio-inner');
    }

    function ensureHeroAccentSpan() {
      var h1 = heroSection.querySelector('h1[data-srv-i18n="heroTitle"]') || heroSection.querySelector('h1');
      if (!h1 || h1.querySelector('.rs-mot-hero-accent')) return;
      var html = h1.innerHTML;
      var m = html.match(/<br\b[^>]*>/i);
      if (m) {
        var cutIdx = m.index + m[0].length;
        var before = html.slice(0, cutIdx);
        var after = html.slice(cutIdx);
        h1.innerHTML = before + '<span class="rs-mot-hero-accent">' + after + '</span>';
      }
    }

    ensureHeroAccentSpan();
    window.addEventListener('ransovieLangChanged', function () {
      window.setTimeout(ensureHeroAccentSpan, 0);
    });

    var oldBg = heroSection.querySelector('.rs-fs-backdrop');
    if (oldBg && oldBg.parentNode) oldBg.parentNode.removeChild(oldBg);
    var oldStage = heroSection.querySelector('.rs-motion-fs-stage');
    if (oldStage && oldStage.parentNode) oldStage.parentNode.removeChild(oldStage);

    heroSection.classList.add('rs-hero-studio', 'rs-hero-motion-dynamic');

    var backBtn = heroSection.querySelector('button[onclick*="history"]');
    if (backBtn) backBtn.setAttribute('data-rs-back-btn', '1');

    var backdrop = document.createElement('div');
    backdrop.className = 'rs-fs-backdrop';
    backdrop.innerHTML =
      '<div class="rs-web-bg-layer" data-rs-bg-a style="opacity:1;"></div>' +
      '<div class="rs-web-bg-layer" data-rs-bg-b style="opacity:0;"></div>' +
      '<div class="rs-web-cursor-glow" data-rs-glow style="left:0;top:0;transform:translate3d(62vw,48vh,0) translate3d(-50%,-50%,0);"></div>' +
      '<div class="rs-web-logo-watermark" data-rs-watermark aria-hidden="true"></div>' +
      '<div class="rs-mot-bg-artwork" data-rs-mot-artwork></div>' +
      '<div class="rs-mot-right-ui" data-rs-mot-ui></div>';

    heroSection.insertBefore(backdrop, heroSection.firstChild);

    var bgLayerA = backdrop.querySelector('[data-rs-bg-a]');
    var bgLayerB = backdrop.querySelector('[data-rs-bg-b]');
    var activeBgSlot = 0;
    var watermark = backdrop.querySelector('[data-rs-watermark]');
    var glow = backdrop.querySelector('[data-rs-glow]');
    var artworkEl = backdrop.querySelector('[data-rs-mot-artwork]');
    var uiEl = backdrop.querySelector('[data-rs-mot-ui]');

    var idx = 0;
    var beatIdx = 0;
    var elapsedMs = 0;
    var isPlaying = !REDUCED_MOTION;
    var liveTimer = null;
    var currentRefs = null;

    function stopTicker() {
      clearInterval(liveTimer);
      liveTimer = null;
    }

    function startTicker(t) {
      stopTicker();
      if (REDUCED_MOTION || !isPlaying) return;
      liveTimer = setInterval(function () {
        if (!isPlaying || !currentRefs) return;
        elapsedMs += 220;
        if (elapsedMs >= 9600) {
          elapsedMs = 0;
          renderMotionTheme((idx + 1) % MOTION_THEMES.length, 0);
          return;
        }
        var targetBeat = Math.min(3, Math.floor(elapsedMs / 2400));
        if (targetBeat !== beatIdx) {
          beatIdx = targetBeat;
          updateMotionBeatDom(currentRefs, t, beatIdx);
        }
        tickMotionPlayback(currentRefs, t, elapsedMs, beatIdx);
      }, 220);
    }

    function spawnClickPing(e) {
      var stageEl = uiEl.querySelector('.rs-mot-stage-mid');
      if (!stageEl || typeof e.clientX !== 'number') return;
      var rect = stageEl.getBoundingClientRect();
      var ping = document.createElement('span');
      ping.className = 'rs-mot-click-ping';
      ping.style.left = (e.clientX - rect.left) + 'px';
      ping.style.top = (e.clientY - rect.top) + 'px';
      stageEl.appendChild(ping);
      setTimeout(function () {
        if (ping && ping.parentNode) ping.parentNode.removeChild(ping);
      }, 540);
    }

    function wireStageHandlers(t) {
      Array.prototype.forEach.call(uiEl.querySelectorAll('[data-rs-mot-tab]'), function (btn) {
        btn.addEventListener('click', function () {
          var nextTool = parseInt(btn.getAttribute('data-rs-mot-tab') || '0', 10);
          isPlaying = !REDUCED_MOTION;
          renderMotionTheme(nextTool, 0);
        });
      });

      Array.prototype.forEach.call(uiEl.querySelectorAll('[data-rs-mot-beat]'), function (bEl) {
        bEl.addEventListener('click', function (ev) {
          if (bEl.hasAttribute('data-rs-mot-zone')) spawnClickPing(ev);
          beatIdx = parseInt(bEl.getAttribute('data-rs-mot-beat') || '0', 10);
          elapsedMs = beatIdx * 2400 + 250;
          if (currentRefs) {
            updateMotionBeatDom(currentRefs, t, beatIdx);
            tickMotionPlayback(currentRefs, t, elapsedMs, beatIdx);
          }
        });
      });
    }

    function renderMotionTheme(i, startBeat) {
      stopTicker();
      idx = i;
      beatIdx = startBeat || 0;
      elapsedMs = beatIdx * 2400 + 100;
      var t = MOTION_THEMES[i];

      if (activeBgSlot === 0) {
        bgLayerB.style.background = t.bgGradient;
        bgLayerB.style.opacity = '1';
        bgLayerA.style.opacity = '0';
        activeBgSlot = 1;
      } else {
        bgLayerA.style.background = t.bgGradient;
        bgLayerA.style.opacity = '1';
        bgLayerB.style.opacity = '0';
        activeBgSlot = 0;
      }

      heroSection.setAttribute('data-rs-mot-dark', t.isDark ? '1' : '0');
      heroSection.style.setProperty('--rs-web-bg', t.bgGradient);
      heroSection.style.setProperty('--rs-web-brand', t.brandColor);
      heroSection.style.setProperty('--rs-mot-accent', t.accentColor || t.brandColor);
      heroSection.style.setProperty('--rs-web-spot', t.spotColor);
      heroSection.style.setProperty('--rs-wb-kicker', t.kickerColor);
      watermark.innerHTML = t.brandSvg;
      syncKineticFooterBanner({ service: 'motion', bgGradient: t.bgGradient, brandColor: t.brandColor, accentColor: t.accentColor, kickerColor: t.kickerColor, isDark: Boolean(t.isDark) });

      var tabsHtml = MOTION_THEMES.map(function (mt, mIdx) {
        return '<button type="button" class="rs-mot-tab' + (mIdx === i ? ' is-active' : '') + '" data-rs-mot-tab="' + mIdx + '">' +
          escapeHtml(mt.tool) +
        '</button>';
      }).join('');

      artworkEl.innerHTML = renderMotionToolArtworkHtml(t, beatIdx);

      uiEl.innerHTML =
        renderMotionZonesHtml(t, beatIdx) +
        '<div class="rs-mot-minimal-bar">' +
          tabsHtml +
        '</div>';

      currentRefs = collectMotionRefs(artworkEl, uiEl);
      wireStageHandlers(t);

      if (REDUCED_MOTION) {
        beatIdx = t.beats.length - 1;
        elapsedMs = 7600;
        updateMotionBeatDom(currentRefs, t, beatIdx);
        tickMotionPlayback(currentRefs, t, elapsedMs, beatIdx);
        return;
      }

      updateMotionBeatDom(currentRefs, t, beatIdx);
      tickMotionPlayback(currentRefs, t, elapsedMs, beatIdx);
      startTicker(t);
    }

    if (!REDUCED_MOTION) {
      var rafPending = false;
      var lastX = 0;
      var lastY = 0;
      heroSection.addEventListener('pointermove', function (e) {
        var rect = heroSection.getBoundingClientRect();
        lastX = e.clientX - rect.left;
        lastY = e.clientY - rect.top;
        if (rafPending) return;
        rafPending = true;
        window.requestAnimationFrame(function () {
          rafPending = false;
          glow.style.transform = 'translate3d(' + lastX + 'px,' + lastY + 'px,0) translate3d(-50%,-50%,0)';
        });
      }, { passive: true });
    }

    bgLayerA.style.background = MOTION_THEMES[0].bgGradient;
    renderMotionTheme(0, 0);
  }

  /* --------------------------------------------------------------------------
   * APP DEVELOPMENT: HYBRID BACKGROUND UI + LIVE TYPING CODE + INTERACTIVE PHONE
   * React Native · Flutter · SwiftUI · Kotlin · Firebase
   * ------------------------------------------------------------------------ */
  var APP_THEMES = [
    {
      id: 'react-native',
      tool: 'React Native',
      platform: 'iOS & Android · TypeScript',
      brandSvg: '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none"><circle cx="12" cy="12" r="2.1" fill="currentColor"/><ellipse cx="12" cy="12" rx="9.8" ry="3.8" stroke="currentColor" stroke-width="1.6"/><ellipse cx="12" cy="12" rx="9.8" ry="3.8" stroke="currentColor" stroke-width="1.6" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9.8" ry="3.8" stroke="currentColor" stroke-width="1.6" transform="rotate(120 12 12)"/></svg>',
      brandColor: '#008860',
      kickerColor: '#006C4C',
      bgGradient: 'linear-gradient(118deg, #F4FBF8 0%, #E6F4EA 46%, #D1FAE5 82%, #99F6E4 100%)',
      spotColor: 'rgba(0, 168, 120, 0.10)',
      file: 'src/screens/BiometricWallet.tsx',
      code:
        'import { useBiometrics, WalletVault } from "@ransovie/native";\n' +
        'export function BiometricWallet() {\n' +
        '  const { verified, verifyFaceID } = useBiometrics();\n' +
        '  return (\n' +
        '    <Screen safeArea="edges">\n' +
        '      <WalletCard balance="BDT 48,920" lock={!verified} />\n' +
        '      <TouchAction minHeight={48} onPress={verifyFaceID}>\n' +
        '        {verified ? "Face ID Unlocked" : "Unlock Wallet"}\n' +
        '      </TouchAction>\n' +
        '    </Screen>\n' +
        '  );\n' +
        '}',
      appTitle: 'RanSovie Pay',
      states: [
        { chip: '60fps Native', eyebrow: 'HARDWARE ENCLAVE', heroNum: 'BDT 48,920', sub: 'Biometric Face ID locked', rowA: ['Monthly Limit', 'BDT 120k'], rowB: ['Encryption', 'AES-256'], cta: 'Verify with Face ID', ctaOk: false },
        { chip: 'Scanning...', eyebrow: 'TRUE DEPTH SENSOR', heroNum: 'BDT 48,920', sub: 'Checking device Secure Enclave...', rowA: ['Latency', '11ms'], rowB: ['Keychain', 'Active'], cta: 'Authenticating...', ctaOk: false },
        { chip: 'Verified', eyebrow: 'WALLET UNLOCKED', heroNum: 'BDT 48,920', sub: 'Ready for instant transfer', rowA: ['Last Deposit', '+BDT 14,500'], rowB: ['Sync Status', 'Live 200'], cta: 'Wallet Unlocked ✓', ctaOk: true }
      ]
    },
    {
      id: 'flutter',
      tool: 'Flutter',
      platform: 'Dart Impeller Engine · 120Hz',
      brandSvg: '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none"><path d="M14.3 2L4.2 12.1l3.1 3.1L20.5 2h-6.2zm0 9.4L8.9 16.8l5.4 5.2h6.2l-5.3-5.2 5.3-5.4h-6.2z" fill="currentColor"/></svg>',
      brandColor: '#008860',
      kickerColor: '#006C4C',
      bgGradient: 'linear-gradient(118deg, #FFFFFF 0%, #F4FBF8 44%, #E6F4EA 78%, #D1FAE5 100%)',
      spotColor: 'rgba(0, 168, 120, 0.10)',
      file: 'lib/screens/courier_tracker.dart',
      code:
        'class CourierTracker extends ConsumerWidget {\n' +
        '  @override\n' +
        '  Widget build(BuildContext ctx, WidgetRef ref) {\n' +
        '    final rider = ref.watch(liveRiderStream("RS-409"));\n' +
        '    return AnimatedMapRoute(\n' +
        '      etaMinutes: rider.etaMins,\n' +
        '      polyline: rider.dhakaVectorPath,\n' +
        '      fpsTarget: 120,\n' +
        '    );\n' +
        '  }\n' +
        '}',
      appTitle: 'Live Parcel #409',
      states: [
        { chip: 'GPS Ready', eyebrow: 'BANANI HUB', heroNum: '18 mins', sub: 'Courier departing Banani Road 11', rowA: ['Distance', '3.4 km'], rowB: ['Render', '120Hz Metal'], cta: 'Ping Rider Location', ctaOk: false },
        { chip: 'En Route', eyebrow: 'GULSHAN AVE', heroNum: '11 mins', sub: 'Socket frame updated 400ms ago', rowA: ['Distance', '1.9 km'], rowB: ['Traffic AI', 'Clear'], cta: 'Live Tracking Active', ctaOk: false },
        { chip: 'Arriving', eyebrow: 'AT GATE NOW', heroNum: '2 mins', sub: 'OTP #8412 shared automatically', rowA: ['Recipient', 'Verified'], rowB: ['Parcel', 'Signature OK'], cta: 'Confirm Delivery ✓', ctaOk: true }
      ]
    },
    {
      id: 'swiftui',
      tool: 'SwiftUI',
      platform: 'Native iOS 18 · Swift 6',
      brandSvg: '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none"><path d="M20.2 16.3c.8-2.6.2-6.1-2.5-8.9 1 2.2.8 4.4-.2 5.9-1.9-1.7-4.8-4.7-7.7-8.4 1.2 2.4 3.2 5 5.1 7.1-2.4-1.5-5.6-4.2-8.2-7.1 1.4 2.8 4 5.9 6.6 8.2-3.1-1-6.5-2.6-9.1-4.8 1.5 2.7 4.9 5.9 9 7.3-2.5.9-5.4.8-8-.4 2.5 2.6 6.8 3.9 10.9 2.5 1.8-.6 3.1.2 4.3 1.4.4-1 .2-2.1-.2-2.8z" fill="currentColor"/></svg>',
      brandColor: '#00A878',
      kickerColor: '#006C4C',
      bgGradient: 'linear-gradient(118deg, #F4FBF8 0%, #E6F4EA 44%, #D1FAE5 78%, #A7F3D0 100%)',
      spotColor: 'rgba(0, 168, 120, 0.10)',
      file: 'Views/ExpressCheckoutView.swift',
      code:
        'struct ExpressCheckoutView: View {\n' +
        '  @State private var authorized = false\n' +
        '  var body: some View {\n' +
        '    NavigationStack {\n' +
        '      OrderSummaryCard(total: 129.00)\n' +
        '      PayWithApplePayButton(.checkout) {\n' +
        '        authorized = await StoreKit.authorize()\n' +
        '      }\n' +
        '      .sensoryFeedback(.success, trigger: authorized)\n' +
        '    }\n' +
        '  }\n' +
        '}',
      appTitle: 'iOS Express Checkout',
      states: [
        { chip: 'iOS Native', eyebrow: 'BAG · 2 ITEMS', heroNum: '$129.00', sub: 'Free Express Dhaka / Intl Shipping', rowA: ['Method', 'Apple Pay'], rowB: ['Haptics', 'CoreHaptic'], cta: 'Pay with Apple Pay', ctaOk: false },
        { chip: 'Touch ID', eyebrow: 'PKPAYMENT TOKEN', heroNum: '$129.00', sub: 'Signing payment token on Secure Element...', rowA: ['Gateway', 'Stripe iOS'], rowB: ['Latency', '24ms'], cta: 'Processing Token...', ctaOk: false },
        { chip: 'Approved', eyebrow: 'RECEIPT #AP-91', heroNum: '$129.00', sub: 'Haptic success confirmed & emailed', rowA: ['Order', 'Confirmed'], rowB: ['Dispatch', 'Same Day'], cta: 'Payment Authorized ✓', ctaOk: true }
      ]
    },
    {
      id: 'kotlin',
      tool: 'Kotlin',
      platform: 'Android Jetpack Compose',
      brandSvg: '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none"><path d="M3.5 3.5h17L12 12l8.5 8.5h-17V3.5z" fill="currentColor"/></svg>',
      brandColor: '#15803D',
      kickerColor: '#166534',
      bgGradient: 'linear-gradient(118deg, #FFFFFF 0%, #F4FBF8 48%, #E6F4EA 82%, #CCFBF1 100%)',
      spotColor: 'rgba(0, 168, 120, 0.10)',
      file: 'ui/QuickPayScreen.kt',
      code:
        '@Composable\n' +
        'fun QuickPayScreen(state: PayUiState) {\n' +
        '  Scaffold(bottomBar = { AppBottomNav() }) {\n' +
        '    MerchantBadge("RanSovie Official", verified = true)\n' +
        '    AnimatedAmountText(bdt = 2450)\n' +
        '    PrimaryButton(\n' +
        '      text = "Confirm bKash Pay",\n' +
        '      onClick = { viewModel.executeTokenPay() }\n' +
        '    )\n' +
        '  }\n' +
        '}',
      appTitle: 'Android QuickPay',
      states: [
        { chip: 'Material 3', eyebrow: 'MERCHANT VERIFIED', heroNum: 'BDT 2,450', sub: 'Tokenized bKash checkout ready', rowA: ['Invoice', '#RS-884'], rowB: ['Min Touch', '48dp'], cta: 'Confirm bKash Pay', ctaOk: false },
        { chip: 'Executing', eyebrow: 'COROUTINE IO', heroNum: 'BDT 2,450', sub: 'Verifying SHA-256 signature with server...', rowA: ['Thread', 'Dispatchers.IO'], rowB: ['Timeout', 'Zero Drop'], cta: 'Verifying TrxID...', ctaOk: false },
        { chip: 'Settled', eyebrow: 'TRX #BK9K4M', heroNum: 'BDT 2,450', sub: 'Offline SQLite ledger reconciled', rowA: ['Balance', 'Synced'], rowB: ['Status', '0000 OK'], cta: 'bKash Confirmed ✓', ctaOk: true }
      ]
    },
    {
      id: 'firebase',
      tool: 'Firebase',
      platform: 'Firestore Offline Sync & FCM Push',
      brandSvg: '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none"><path d="M5.4 17.6L7.6 3.9c.1-.7 1-.9 1.4-.3l2.4 4.5-6 9.5zm13.2.2L16.5 6.8c-.2-.6-1-.8-1.4-.3L4.9 17.8l6.6 3.7c.4.2 1 .2 1.4 0l5.7-3.7zM12.9 9.7l-1.9-3.6-5.2 9.9 7.1-6.3z" fill="currentColor"/></svg>',
      brandColor: '#008860',
      kickerColor: '#006C4C',
      bgGradient: 'linear-gradient(118deg, #F4FBF8 0%, #FFFFFF 44%, #E6F4EA 80%, #D1FAE5 100%)',
      spotColor: 'rgba(0, 168, 120, 0.10)',
      file: 'services/orderStream.ts',
      code:
        'export function watchOrderPush(orderId: string) {\n' +
        '  const ref = doc(db, "orders", orderId);\n' +
        '  return onSnapshot(ref, { includeMetadataChanges: true },\n' +
        '    (snap) => {\n' +
        '      const syncMode = snap.metadata.fromCache ? "Local" : "Cloud";\n' +
        '      triggerLocalBanner(snap.data().status, syncMode);\n' +
        '    }\n' +
        '  );\n' +
        '}',
      appTitle: 'Live Push & Sync',
      states: [
        { chip: 'FCM Ready', eyebrow: 'FIRESTORE STREAM', heroNum: '14ms', sub: 'Listening to orders/409 document changes', rowA: ['Offline Cache', 'Indexed'], rowB: ['APNs/FCM', 'Armed'], cta: 'Trigger Push Alert', ctaOk: false },
        { chip: 'Push Sent', eyebrow: 'NOTIFICATION', heroNum: '#RS-409', sub: 'Rich push delivered to iOS & Android lockscreen', rowA: ['Delivery', '99.94%'], rowB: ['Payload', 'DeepLink'], cta: 'Syncing Local Cache...', ctaOk: false },
        { chip: 'Synced', eyebrow: 'CLOUD RECONCILED', heroNum: '200 OK', sub: 'Offline queue flushed · 0 conflict drops', rowA: ['Firestore', 'Verified'], rowB: ['Crash-Free', '99.96%'], cta: 'All Devices Synced ✓', ctaOk: true }
      ]
    }
  ];

  function mountAppStudio(heroSection) {
    var innerWrap = heroSection.querySelector('.max-w-7xl') || heroSection.querySelector('.rs-hero-studio-inner');
    if (innerWrap) {
      innerWrap.classList.remove('max-w-7xl', 'px-4', 'sm:px-6', 'lg:px-8');
      innerWrap.classList.add('rs-hero-studio-inner');
    }

    var grid = heroSection.querySelector('.lg\\:grid-cols-12');
    var copyCol = grid && grid.children[0] ? grid.children[0] : null;
    var mediaCol = grid && grid.children[1] ? grid.children[1] : null;
    if (copyCol) {
      copyCol.classList.remove('lg:col-span-7', 'lg:col-span-5');
      copyCol.classList.add('lg:col-span-4');
    }
    if (mediaCol && mediaCol.parentNode) {
      mediaCol.parentNode.removeChild(mediaCol);
    }

    function ensureHeroAccentSpan() {
      var h1 = heroSection.querySelector('h1[data-srv-i18n="heroTitle"]') || heroSection.querySelector('h1');
      if (!h1 || h1.querySelector('.rs-app-hero-accent')) return;
      var html = h1.innerHTML;
      var m = html.match(/<br\b[^>]*>/i);
      if (m) {
        var cutIdx = m.index + m[0].length;
        h1.innerHTML = html.slice(0, cutIdx) + '<span class="rs-app-hero-accent">' + html.slice(cutIdx) + '</span>';
      }
    }
    ensureHeroAccentSpan();
    window.addEventListener('ransovieLangChanged', function () {
      window.setTimeout(ensureHeroAccentSpan, 0);
    });

    var oldBg = heroSection.querySelector('.rs-fs-backdrop');
    if (oldBg && oldBg.parentNode) oldBg.parentNode.removeChild(oldBg);

    heroSection.classList.add('rs-hero-studio', 'rs-hero-app-dynamic');

    var backBtn = heroSection.querySelector('button[onclick*="history"]');
    if (backBtn) backBtn.setAttribute('data-rs-back-btn', '1');

    var backdrop = document.createElement('div');
    backdrop.className = 'rs-fs-backdrop';
    backdrop.innerHTML =
      '<div class="rs-web-bg-layer" data-rs-bg-a style="opacity:1;"></div>' +
      '<div class="rs-web-bg-layer" data-rs-bg-b style="opacity:0;"></div>' +
      '<div class="rs-app-bg-art" aria-hidden="true">' +
        '<img src="/images/luxury_fintech_mobile_ui_1796135576971.jpg" alt="" referrerpolicy="no-referrer" />' +
      '</div>' +
      '<div class="rs-web-cursor-glow" data-rs-glow style="transform:translate3d(68vw,46vh,0) translate3d(-50%,-50%,0);"></div>' +
      '<div class="rs-web-logo-watermark" data-rs-watermark aria-hidden="true"></div>' +
      '<div class="rs-app-fs-stage" data-rs-app-stage></div>';

    heroSection.insertBefore(backdrop, heroSection.firstChild);

    var bgLayerA = backdrop.querySelector('[data-rs-bg-a]');
    var bgLayerB = backdrop.querySelector('[data-rs-bg-b]');
    var activeBgSlot = 0;
    var watermark = backdrop.querySelector('[data-rs-watermark]');
    var glow = backdrop.querySelector('[data-rs-glow]');
    var stageEl = backdrop.querySelector('[data-rs-app-stage]');

    var idx = 0;
    var stepIdx = 0;
    var activePhoneTab = 0;
    var isPlaying = !REDUCED_MOTION;
    var timers = [];
    var cycleTimer = null;
    var phoneRefs = null;

    function clearTimers() {
      while (timers.length) {
        var entry = timers.pop();
        clearInterval(entry);
        clearTimeout(entry);
      }
    }

    function startTyping(targetEl, fullText) {
      if (!targetEl) return;
      if (REDUCED_MOTION) {
        targetEl.innerHTML = highlightCodeLight(fullText);
        return;
      }
      var cursor = 0;
      var total = fullText.length;
      var step = Math.max(3, Math.ceil(total / 46));
      var tid = setInterval(function () {
        cursor = Math.min(total, cursor + step);
        targetEl.innerHTML = highlightCodeLight(fullText.slice(0, cursor));
        if (cursor >= total) clearInterval(tid);
      }, 32);
      timers.push(tid);
    }

    function applyPhoneState(t, sIdx) {
      if (!phoneRefs) return;
      stepIdx = sIdx;
      var st = t.states[sIdx] || t.states[0];
      if (phoneRefs.chip) phoneRefs.chip.textContent = st.chip;
      if (phoneRefs.eyebrow) phoneRefs.eyebrow.textContent = st.eyebrow;
      if (phoneRefs.heroNum) phoneRefs.heroNum.textContent = st.heroNum;
      if (phoneRefs.sub) phoneRefs.sub.textContent = st.sub;
      if (phoneRefs.rowAK) phoneRefs.rowAK.textContent = st.rowA[0];
      if (phoneRefs.rowAV) phoneRefs.rowAV.textContent = st.rowA[1];
      if (phoneRefs.rowBK) phoneRefs.rowBK.textContent = st.rowB[0];
      if (phoneRefs.rowBV) phoneRefs.rowBV.textContent = st.rowB[1];
      if (phoneRefs.cta) {
        phoneRefs.cta.textContent = st.cta;
        phoneRefs.cta.style.backgroundColor = st.ctaOk ? '#059669' : t.brandColor;
      }
      if (phoneRefs.cardBox) {
        phoneRefs.cardBox.style.borderColor = st.ctaOk ? '#10B981' : 'rgba(10, 13, 18,0.09)';
        phoneRefs.cardBox.style.backgroundColor = st.ctaOk ? '#ECFDF5' : '#F4FBF8';
      }
    }

    function renderAppTheme(i) {
      clearTimers();
      clearTimeout(cycleTimer);
      idx = i;
      stepIdx = REDUCED_MOTION ? 2 : 0;
      activePhoneTab = 0;
      var t = APP_THEMES[i];

      if (activeBgSlot === 0) {
        bgLayerB.style.background = t.bgGradient;
        bgLayerB.style.opacity = '1';
        bgLayerA.style.opacity = '0';
        activeBgSlot = 1;
      } else {
        bgLayerA.style.background = t.bgGradient;
        bgLayerA.style.opacity = '1';
        bgLayerB.style.opacity = '0';
        activeBgSlot = 0;
      }

      heroSection.style.setProperty('--rs-web-bg', t.bgGradient);
      heroSection.style.setProperty('--rs-web-brand', t.brandColor);
      heroSection.style.setProperty('--rs-web-spot', t.spotColor);
      heroSection.style.setProperty('--rs-wb-kicker', t.kickerColor);
      watermark.innerHTML = t.brandSvg;
      syncKineticFooterBanner({ service: 'app', bgGradient: t.bgGradient, brandColor: t.brandColor, kickerColor: t.kickerColor, isDark: false });

      var tabsHtml = APP_THEMES.map(function (at, aIdx) {
        return '<button type="button" class="rs-app-tab' + (aIdx === i ? ' is-active' : '') + '" data-rs-app-tab="' + aIdx + '">' +
          '<span style="color:' + at.brandColor + ';display:inline-flex;">' + at.brandSvg + '</span>' +
          '<span>' + escapeHtml(at.tool) + '</span>' +
        '</button>';
      }).join('');

      var initSt = t.states[stepIdx];

      stageEl.innerHTML =
        '<div class="rs-app-split">' +
          '<div class="rs-app-code-col">' +
            '<div style="display:flex;align-items:center;gap:8px;font-family:ui-monospace, SFMono-Regular, Menlo, monospace;font-size:12.5px;font-weight:800;color:' + t.kickerColor + ';margin-bottom:4px;">' +
              '<span style="font-size:18px;color:' + t.brandColor + ';display:inline-flex;">' + t.brandSvg + '</span>' +
              '<span>' + escapeHtml(t.file) + '</span>' +
            '</div>' +
            '<div style="font-size:11px;font-weight:700;color:#5C5E65;margin-bottom:10px;">' + escapeHtml(t.platform) + '</div>' +
            '<div class="rs-web-ghost-wrap rs-app-code-pre">' +
              '<pre class="rs-web-ghost-spacer">' + escapeHtml(t.code) + '</pre>' +
              '<pre class="rs-web-ghost-live"><code data-rs-typewriter></code><span class="rs-fs-cursor"></span></pre>' +
            '</div>' +
          '</div>' +

          '<div class="rs-app-phone-shell">' +
            '<div class="rs-app-phone-screen">' +
              '<div class="rs-app-phone-top">' +
                '<span style="display:inline-flex;align-items:center;gap:6px;font-size:12px;font-weight:800;color: #0A0D12;">' +
                  '<span style="color:' + t.brandColor + ';display:inline-flex;">' + t.brandSvg + '</span>' +
                  '<span>' + escapeHtml(t.appTitle) + '</span>' +
                '</span>' +
                '<span data-rs-p-chip style="font-family:ui-monospace, SFMono-Regular, Menlo, monospace;font-size:10px;font-weight:800;color:' + t.kickerColor + ';">' + escapeHtml(initSt.chip) + '</span>' +
              '</div>' +

              '<div class="rs-app-phone-body">' +
                '<div data-rs-p-card style="border:1.5px solid rgba(10, 13, 18,0.09);background:#F4FBF8;border-radius:16px;padding:15px 13px;transition:background-color .28s ease,border-color .28s ease;">' +
                  '<div data-rs-p-eyebrow style="font-family:ui-monospace, SFMono-Regular, Menlo, monospace;font-size:9.5px;font-weight:800;letter-spacing:0.06em;color:' + t.kickerColor + ';margin-bottom:4px;">' + escapeHtml(initSt.eyebrow) + '</div>' +
                  '<div data-rs-p-hero style="font-family:Plus Jakarta Sans,sans-serif;font-size:25px;font-weight:800;letter-spacing:-0.02em;font-variant-numeric:tabular-nums;color: #0A0D12;line-height:1.15;margin-bottom:4px;">' + escapeHtml(initSt.heroNum) + '</div>' +
                  '<div data-rs-p-sub style="font-size:11.5px;color:#5C5E65;line-height:1.4;">' + escapeHtml(initSt.sub) + '</div>' +
                '</div>' +

                '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">' +
                  '<div style="padding:10px 10px;border-radius:12px;border:1px solid #E2E8F0;background:#FFFFFF;">' +
                    '<div data-rs-p-rk1 style="font-size:10px;color:#5C5E65;font-weight:600;margin-bottom:2px;">' + escapeHtml(initSt.rowA[0]) + '</div>' +
                    '<div data-rs-p-rv1 style="font-family:ui-monospace, SFMono-Regular, Menlo, monospace;font-size:12px;font-weight:800;color: #0A0D12;font-variant-numeric:tabular-nums;">' + escapeHtml(initSt.rowA[1]) + '</div>' +
                  '</div>' +
                  '<div style="padding:10px 10px;border-radius:12px;border:1px solid #E2E8F0;background:#FFFFFF;">' +
                    '<div data-rs-p-rk2 style="font-size:10px;color:#5C5E65;font-weight:600;margin-bottom:2px;">' + escapeHtml(initSt.rowB[0]) + '</div>' +
                    '<div data-rs-p-rv2 style="font-family:ui-monospace, SFMono-Regular, Menlo, monospace;font-size:12px;font-weight:800;color:' + t.kickerColor + ';font-variant-numeric:tabular-nums;">' + escapeHtml(initSt.rowB[1]) + '</div>' +
                  '</div>' +
                '</div>' +

                '<button type="button" class="rs-app-phone-cta" data-rs-p-cta style="background-color:' + (initSt.ctaOk ? '#059669' : t.brandColor) + ';">' +
                  escapeHtml(initSt.cta) +
                '</button>' +
              '</div>' +

              '<div class="rs-app-phone-tabs">' +
                '<button type="button" class="rs-app-phone-tab-btn is-active" data-rs-ptab="0"><i class="fa-solid fa-house" style="font-size:14px;"></i><span>Home</span></button>' +
                '<button type="button" class="rs-app-phone-tab-btn" data-rs-ptab="1"><i class="fa-solid fa-location-dot" style="font-size:14px;"></i><span>Track</span></button>' +
                '<button type="button" class="rs-app-phone-tab-btn" data-rs-ptab="2"><i class="fa-solid fa-circle-check" style="font-size:14px;"></i><span>Verify</span></button>' +
                '<button type="button" class="rs-app-phone-tab-btn" data-rs-ptab="3"><i class="fa-solid fa-bell" style="font-size:14px;"></i><span>Alerts</span></button>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +

        '<div class="rs-app-minimal-bar">' +
          '<div class="rs-app-tabs-row">' + tabsHtml + '</div>' +
        '</div>';

      phoneRefs = {
        chip: stageEl.querySelector('[data-rs-p-chip]'),
        cardBox: stageEl.querySelector('[data-rs-p-card]'),
        eyebrow: stageEl.querySelector('[data-rs-p-eyebrow]'),
        heroNum: stageEl.querySelector('[data-rs-p-hero]'),
        sub: stageEl.querySelector('[data-rs-p-sub]'),
        rowAK: stageEl.querySelector('[data-rs-p-rk1]'),
        rowAV: stageEl.querySelector('[data-rs-p-rv1]'),
        rowBK: stageEl.querySelector('[data-rs-p-rk2]'),
        rowBV: stageEl.querySelector('[data-rs-p-rv2]'),
        cta: stageEl.querySelector('[data-rs-p-cta]')
      };

      var codeEl = stageEl.querySelector('[data-rs-typewriter]');
      startTyping(codeEl, t.code);

      if (phoneRefs.cta) {
        phoneRefs.cta.addEventListener('click', function () {
          applyPhoneState(t, (stepIdx + 1) % t.states.length);
        });
      }

      Array.prototype.forEach.call(stageEl.querySelectorAll('[data-rs-ptab]'), function (ptBtn) {
        ptBtn.addEventListener('click', function () {
          var tabNum = parseInt(ptBtn.getAttribute('data-rs-ptab') || '0', 10);
          activePhoneTab = tabNum;
          Array.prototype.forEach.call(stageEl.querySelectorAll('[data-rs-ptab]'), function (b, bi) {
            b.classList.toggle('is-active', bi === tabNum);
          });
          applyPhoneState(t, Math.min(t.states.length - 1, tabNum % t.states.length));
        });
      });

      Array.prototype.forEach.call(stageEl.querySelectorAll('[data-rs-app-tab]'), function (tabBtn) {
        tabBtn.addEventListener('click', function () {
          var nextIdx = parseInt(tabBtn.getAttribute('data-rs-app-tab') || '0', 10);
          isPlaying = !REDUCED_MOTION;
          renderAppTheme(nextIdx);
        });
      });

      if (!REDUCED_MOTION && isPlaying) {
        timers.push(setTimeout(function () { applyPhoneState(t, 1); }, 1800));
        timers.push(setTimeout(function () { applyPhoneState(t, 2); }, 3600));
        scheduleCycle(t);
      }
    }

    function scheduleCycle(t) {
      clearTimeout(cycleTimer);
      if (REDUCED_MOTION || !isPlaying) return;
      cycleTimer = setTimeout(function () {
        renderAppTheme((idx + 1) % APP_THEMES.length);
      }, 6400);
    }

    if (!REDUCED_MOTION) {
      var rafPending = false;
      var lastX = 0;
      var lastY = 0;
      heroSection.addEventListener('pointermove', function (e) {
        var rect = heroSection.getBoundingClientRect();
        lastX = e.clientX - rect.left;
        lastY = e.clientY - rect.top;
        if (rafPending) return;
        rafPending = true;
        window.requestAnimationFrame(function () {
          rafPending = false;
          glow.style.transform = 'translate3d(' + lastX + 'px,' + lastY + 'px,0) translate3d(-50%,-50%,0)';
        });
      }, { passive: true });
    }

    bgLayerA.style.background = APP_THEMES[0].bgGradient;
    renderAppTheme(0);
  }

  /* --------------------------------------------------------------------------
   * UI/UX & FIGMA DESIGN SYSTEMS: UNBOXED REAL TOOL LOGOS + OPEN CANVAS
   * Figma · Adobe XD · Framer · Sketch · Storybook
   * ------------------------------------------------------------------------ */
  var UIUX_THEMES = [
    {
      id: 'figma',
      tool: 'Figma',
      roleLabel: 'Product UI & Auto-Layout Systems',
      heroKicker: 'Product Strategy, Figma Auto-Layout & Design Systems',
      heroAccent: 'Figma Design Systems',
      heroDesc: 'We craft research-driven product interfaces, scalable Figma component libraries with semantic variables, interactive prototypes, and WCAG AA accessibility handoffs built for engineering speed.',
      heroCta: 'Explore Figma Workflow',
      brandSvg: '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none"><path d="M8.5 2h3.5v6.5H8.5a3.25 3.25 0 010-6.5z" fill="#00A878"/><path d="M12 2h3.5a3.25 3.25 0 010 6.5H12V2z" fill="#34D399"/><path d="M8.5 8.5H12V15H8.5a3.25 3.25 0 010-6.5z" fill="#008860"/><path d="M8.5 15H12v3.25A3.25 3.25 0 118.5 15z" fill="#0ACF83"/><circle cx="15.25" cy="11.75" r="3.25" fill="#00A878"/></svg>',
      brandColor: '#00A878',
      kickerColor: '#006C4C',
      bgGradient: 'linear-gradient(118deg, #FFFFFF 0%, #F4FBF8 52%, #E2E8F0 86%, #E6F4EA 100%)',
      spotColor: 'rgba(0, 168, 120, 0.10)',
      bgArt: '/images/hero_design_uiux_1788153499618.jpg',
      canvasKind: 'figma',
      specText:
        'What We Craft in Figma\n' +
        '• User flows, wireframes & clean product screens\n' +
        '• Auto-layout grids for mobile, tablet & desktop\n' +
        '• Shared color palettes, fonts & button states\n' +
        '• Interactive clickable flows for team feedback\n' +
        '• Clear spacing specs ready for fast development',
      title: 'Scalable Figma Component Libraries',
      sub: 'Unified layouts, brand styles, and interactive user journeys built for engineering speed.'
    },
    {
      id: 'xd',
      tool: 'Adobe XD',
      roleLabel: 'Interactive Flows & Screen Prototyping',
      heroKicker: 'User Flow Mapping, Auto-Animate & Screen Prototyping',
      heroAccent: 'Adobe XD Prototyping',
      heroDesc: 'We design multi-screen mobile and web experiences in Adobe XD with smooth auto-animate transitions, repeat layout grids, and shareable browser previews built for rapid client review.',
      heroCta: 'Explore XD Workflow',
      brandSvg: '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none"><rect x="2" y="2" width="20" height="20" rx="4.5" fill="#0A0D12"/><path d="M6.4 7.4h2.1l1.6 3.1 1.6-3.1h2l-2.4 4.4 2.5 4.8h-2.1l-1.7-3.3-1.7 3.3H6.2l2.6-4.7-2.4-4.5z" fill="#34D399"/><path d="M17.2 7v9.6h-1.7v-.8c-.5.6-1.1 1-1.9 1-1.6 0-2.7-1.3-2.7-3.4s1.1-3.4 2.8-3.4c.7 0 1.3.3 1.7.8V7h1.8zm-1.7 6.4c0-1-.5-1.7-1.4-1.7s-1.4.7-1.4 1.7c0 1.1.5 1.8 1.4 1.8s1.4-.7 1.4-1.8z" fill="#34D399"/></svg>',
      brandColor: '#008860',
      kickerColor: '#006C4C',
      bgGradient: 'linear-gradient(118deg, #F4FBF8 0%, #E6F4EA 46%, #D1FAE5 82%, #99F6E4 100%)',
      spotColor: 'rgba(0, 168, 120, 0.10)',
      bgArt: '/images/luxury_fintech_mobile_ui_1796135576971.jpg',
      canvasKind: 'xd',
      specText:
        'What We Build in Adobe XD\n' +
        '• Multi-screen mobile & web app navigation flows\n' +
        '• Smooth auto-animate transitions between views\n' +
        '• Repeat grids for dashboards, cards & catalogs\n' +
        '• Shareable browser preview links for review\n' +
        '• Export-ready SVG assets & typography hierarchy',
      title: 'Connected Screen Journeys & Prototypes',
      sub: 'End-to-end user flows tested and refined visually before a single line of code is written.'
    },
    {
      id: 'framer',
      tool: 'Framer',
      roleLabel: 'Live Motion & Responsive Web Canvas',
      heroKicker: 'Interactive Motion, Breakpoints & Live Web Canvas',
      heroAccent: 'Framer Interactive Web',
      heroDesc: 'We transform high-converting web layouts in Framer using fluid 60fps spring choreography, responsive desktop-to-mobile breakpoints, and live interactive links tested directly in browser.',
      heroCta: 'Explore Framer Workflow',
      brandSvg: '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none"><path d="M4.5 2.5h15v6.2H12l-7.5-6.2zm0 6.2H12l7.5 6.3H4.5V8.7zm0 6.3H12v6.5l-7.5-6.5z" fill="#00A878"/></svg>',
      brandColor: '#008860',
      kickerColor: '#006C4C',
      bgGradient: 'linear-gradient(118deg, #FFFFFF 0%, #F4FBF8 44%, #E6F4EA 78%, #D1FAE5 100%)',
      spotColor: 'rgba(0, 168, 120, 0.10)',
      bgArt: '/images/agency_web_dashboard_ui_1796135580960.jpg',
      canvasKind: 'framer',
      specText:
        'What We Create in Framer\n' +
        '• Live responsive pages for desktop & mobile\n' +
        '• Smooth scroll choreography & spring motion\n' +
        '• Real hover, tap & navigation micro-interactions\n' +
        '• Interactive browser links to test real UX feel\n' +
        '• High-conversion landing layouts & showcases',
      title: 'Fluid Interactive Web Experiences',
      sub: 'High-fidelity responsive layouts brought to life with smooth 60fps transitions.'
    },
    {
      id: 'sketch',
      tool: 'Sketch',
      roleLabel: 'Precision Vectors & Modular Symbols',
      heroKicker: 'Precision Vector Symbols, 8px Grids & Modular UI Kits',
      heroAccent: 'Sketch Vector UI Kits',
      heroDesc: 'We craft pixel-sharp vector symbols, disciplined 8px spacing grids, and modular UI kits in Sketch with nested component overrides and clean Retina SVG exports ready for production.',
      heroCta: 'Explore Sketch Workflow',
      brandSvg: '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none"><polygon points="12,2.5 5.4,3.3 2,9.2 12,21.5 22,9.2 18.6,3.3" fill="#00A878"/><polygon points="2,9.2 12,21.5 6.2,9.2" fill="#006C4C"/><polygon points="22,9.2 12,21.5 17.8,9.2" fill="#006C4C"/><polygon points="6.2,9.2 17.8,9.2 12,21.5" fill="#008860"/><polygon points="12,2.5 6.2,9.2 17.8,9.2" fill="#D1FAE5"/><polygon points="5.4,3.3 6.2,9.2 2,9.2" fill="#34D399"/><polygon points="18.6,3.3 17.8,9.2 22,9.2" fill="#34D399"/></svg>',
      brandColor: '#008860',
      kickerColor: '#006C4C',
      bgGradient: 'linear-gradient(118deg, #F4FBF8 0%, #E6F4EA 44%, #D1FAE5 78%, #A7F3D0 100%)',
      spotColor: 'rgba(0, 168, 120, 0.10)',
      bgArt: '/images/hero_design_uiux_1788153499618.jpg',
      canvasKind: 'sketch',
      specText:
        'What We Design in Sketch\n' +
        '• Pixel-sharp vector icons, symbols & emblems\n' +
        '• Lightweight modular UI kits for enterprise apps\n' +
        '• Clean 8px grid alignment & balanced spacing\n' +
        '• Nested button, input & navigation symbols\n' +
        '• Clean Retina SVG exports ready for production',
      title: 'Crisp Vector Architecture & UI Kits',
      sub: 'Sharp geometry, disciplined grid alignment, and reusable interface symbols.'
    },
    {
      id: 'storybook',
      tool: 'Storybook',
      roleLabel: 'Verified Live UI Component System',
      heroKicker: 'Component Documentation, UI States & Browser Verification',
      heroAccent: 'Storybook UI Catalogs',
      heroDesc: 'We organize every designed button, form, modal, and navigation state inside Storybook so product and engineering teams test responsive UI fidelity live before shipping to customers.',
      heroCta: 'Explore Storybook Flow',
      brandSvg: '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none"><path d="M4.5 3.6A1.5 1.5 0 015.9 2.1l12.2-.6A1.5 1.5 0 0119.6 3v18.2a1 1 0 01-1.5.85L12 18.5l-6.1 3.55a1 1 0 01-1.4-.86V3.6z" fill="#00A878"/><path d="M14.7 9c0-1.1-.9-1.8-2.4-1.8-1.5 0-2.6.8-2.6 2 0 2.3 5 1.6 5 4.3 0 1.4-1.1 2.3-2.8 2.3-1.6 0-2.8-.8-3-2.2h1.8c.2.6.6.9 1.2.9.7 0 1.1-.4 1.1-.9 0-1.6-4.9-1-4.9-4.1 0-1.9 1.6-3.3 4.2-3.3 2.4 0 3.9 1.2 4 3h-1.6z" fill="#FFFFFF"/><rect x="14.5" y="1.8" width="2.4" height="3.2" rx=".4" fill="#FFFFFF"/></svg>',
      brandColor: '#008860',
      kickerColor: '#006C4C',
      bgGradient: 'linear-gradient(118deg, #FFFFFF 0%, #F4FBF8 48%, #E6F4EA 82%, #CCFBF1 100%)',
      spotColor: 'rgba(0, 168, 120, 0.10)',
      bgArt: '/images/agency_web_dashboard_ui_1796135580960.jpg',
      canvasKind: 'storybook',
      specText:
        'What We Verify in Storybook\n' +
        '• Live UI catalog matching design files 1-to-1\n' +
        '• Interactive buttons, forms, drawers & tables\n' +
        '• Visual checks across desktop & mobile screens\n' +
        '• High-contrast readability & keyboard support\n' +
        '• Battle-tested building blocks for your team',
      title: 'Design-to-Code Visual Fidelity',
      sub: 'Every designed state verified live in the browser before shipping to customers.'
    }
  ];

  function formatNormalProseHtml(raw, headingColor) {
    var lines = escapeHtml(raw).split('\n');
    return lines.map(function (ln, li) {
      if (li === 0) {
        return '<span style="display:inline-block;font-family:\'Plus Jakarta Sans\',sans-serif;font-size:14.5px;font-weight:800;color:' + headingColor + ';margin-bottom:4px;">' + ln + '</span>';
      }
      if (ln.indexOf('• ') === 0) {
        return '<span style="color:' + headingColor + ';font-weight:800;">• </span><span>' + ln.slice(2) + '</span>';
      }
      return ln;
    }).join('\n');
  }

  function renderUiuxVectorGuidesSvg(kind, brandColor) {
    var frameOutline =
      '<line x1="20" y1="190" x2="540" y2="190" stroke="' + brandColor + '" stroke-opacity="0.24" stroke-width="1" stroke-dasharray="5 5"/>' +
      '<line x1="280" y1="20" x2="280" y2="360" stroke="' + brandColor + '" stroke-opacity="0.24" stroke-width="1" stroke-dasharray="5 5"/>' +
      '<rect x="130" y="54" width="300" height="272" fill="none" stroke="' + brandColor + '" stroke-opacity="0.34" stroke-width="1.2" stroke-dasharray="4 4"/>' +
      '<rect x="126" y="50" width="8" height="8" fill="#FFFFFF" stroke="' + brandColor + '" stroke-width="1.6"/>' +
      '<rect x="426" y="50" width="8" height="8" fill="#FFFFFF" stroke="' + brandColor + '" stroke-width="1.6"/>' +
      '<rect x="126" y="322" width="8" height="8" fill="#FFFFFF" stroke="' + brandColor + '" stroke-width="1.6"/>' +
      '<rect x="426" y="322" width="8" height="8" fill="#FFFFFF" stroke="' + brandColor + '" stroke-width="1.6"/>';

    if (kind === 'figma') {
      return '<svg class="rs-uiux-guide-svg" viewBox="0 0 560 380" fill="none">' +
        frameOutline +
        '<line x1="88" y1="96" x2="188" y2="146" class="rs-uiux-flow-line" stroke="' + brandColor + '" stroke-width="1.5"/>' +
        '<line x1="372" y1="234" x2="472" y2="284" class="rs-uiux-flow-line" stroke="' + brandColor + '" stroke-width="1.5"/>' +
        '<circle cx="88" cy="96" r="5" fill="#FFFFFF" stroke="' + brandColor + '" stroke-width="2"/>' +
        '<circle cx="472" cy="284" r="5" fill="' + brandColor + '"/>' +
      '</svg>';
    }
    if (kind === 'xd') {
      return '<svg class="rs-uiux-guide-svg" viewBox="0 0 560 380" fill="none">' +
        frameOutline +
        '<rect x="42" y="132" width="68" height="116" rx="10" stroke="' + brandColor + '" stroke-opacity="0.45" stroke-width="1.5" stroke-dasharray="4 4"/>' +
        '<rect x="450" y="132" width="68" height="116" rx="10" stroke="' + brandColor + '" stroke-opacity="0.45" stroke-width="1.5" stroke-dasharray="4 4"/>' +
        '<path d="M110 190 C 165 130, 175 130, 200 164" class="rs-uiux-flow-line" stroke="' + brandColor + '" stroke-width="2"/>' +
        '<path d="M360 190 C 395 230, 415 230, 450 190" class="rs-uiux-flow-line" stroke="' + brandColor + '" stroke-width="2"/>' +
        '<circle cx="110" cy="190" r="4.5" fill="' + brandColor + '"/>' +
        '<circle cx="450" cy="190" r="4.5" fill="' + brandColor + '"/>' +
      '</svg>';
    }
    if (kind === 'framer') {
      return '<svg class="rs-uiux-guide-svg" viewBox="0 0 560 380" fill="none">' +
        frameOutline +
        '<circle cx="280" cy="190" r="118" stroke="' + brandColor + '" stroke-opacity="0.30" stroke-width="1.4" stroke-dasharray="6 6" class="rs-spin-slow"/>' +
        '<path d="M60 280 C 150 280, 180 96, 280 96 C 380 96, 410 280, 500 280" stroke="' + brandColor + '" stroke-opacity="0.38" stroke-width="1.8" fill="none"/>' +
      '</svg>';
    }
    if (kind === 'sketch') {
      return '<svg class="rs-uiux-guide-svg" viewBox="0 0 560 380" fill="none">' +
        frameOutline +
        '<polygon points="280,34 456,190 280,346 104,190" stroke="' + brandColor + '" stroke-opacity="0.34" stroke-width="1.5" stroke-dasharray="5 4"/>' +
        '<circle cx="280" cy="190" r="134" stroke="' + brandColor + '" stroke-opacity="0.20" stroke-width="1.2"/>' +
      '</svg>';
    }
    return '<svg class="rs-uiux-guide-svg" viewBox="0 0 560 380" fill="none">' +
      frameOutline +
      '<circle cx="90" cy="120" r="16" stroke="' + brandColor + '" stroke-opacity="0.48" stroke-width="1.5"/>' +
      '<circle cx="90" cy="260" r="16" stroke="' + brandColor + '" stroke-opacity="0.48" stroke-width="1.5"/>' +
      '<circle cx="470" cy="120" r="16" stroke="' + brandColor + '" stroke-opacity="0.48" stroke-width="1.5"/>' +
      '<circle cx="470" cy="260" r="16" stroke="' + brandColor + '" stroke-opacity="0.48" stroke-width="1.5"/>' +
      '<line x1="106" y1="120" x2="205" y2="160" class="rs-uiux-flow-line" stroke="' + brandColor + '" stroke-width="1.4"/>' +
      '<line x1="106" y1="260" x2="205" y2="220" class="rs-uiux-flow-line" stroke="' + brandColor + '" stroke-width="1.4"/>' +
      '<line x1="454" y1="120" x2="355" y2="160" class="rs-uiux-flow-line" stroke="' + brandColor + '" stroke-width="1.4"/>' +
      '<line x1="454" y1="260" x2="355" y2="220" class="rs-uiux-flow-line" stroke="' + brandColor + '" stroke-width="1.4"/>' +
    '</svg>';
  }

  function mountUiuxStudio(heroSection) {
    var innerWrap = heroSection.querySelector('.max-w-7xl') || heroSection.querySelector('.rs-hero-studio-inner');
    if (innerWrap) {
      innerWrap.classList.remove('max-w-7xl', 'px-4', 'sm:px-6', 'lg:px-8');
      innerWrap.classList.add('rs-hero-studio-inner');
    }

    var grid = heroSection.querySelector('.lg\\:grid-cols-12');
    var copyCol = grid && grid.children[0] ? grid.children[0] : null;
    var mediaCol = grid && grid.children[1] ? grid.children[1] : null;
    if (copyCol) {
      copyCol.classList.remove('lg:col-span-7', 'lg:col-span-5');
      copyCol.classList.add('lg:col-span-4');
    }
    if (mediaCol && mediaCol.parentNode) {
      mediaCol.parentNode.removeChild(mediaCol);
    }

    function ensureUiuxAccentSpan() {
      var h1 = heroSection.querySelector('h1[data-srv-i18n="heroTitle"]') || heroSection.querySelector('h1');
      if (!h1 || h1.querySelector('.rs-uiux-hero-accent')) return;
      var html = h1.innerHTML;
      var m = html.match(/<br\b[^>]*>/i);
      if (m) {
        var cutIdx = m.index + m[0].length;
        h1.innerHTML = html.slice(0, cutIdx) + '<span class="rs-uiux-hero-accent">' + html.slice(cutIdx) + '</span>';
      }
    }
    ensureUiuxAccentSpan();
    window.addEventListener('ransovieLangChanged', function () {
      window.setTimeout(ensureUiuxAccentSpan, 0);
    });

    var oldBg = heroSection.querySelector('.rs-fs-backdrop');
    if (oldBg && oldBg.parentNode) oldBg.parentNode.removeChild(oldBg);

    heroSection.classList.add('rs-hero-studio', 'rs-hero-uiux-dynamic');

    var backBtn = heroSection.querySelector('button[onclick*="history"]');
    if (backBtn) backBtn.setAttribute('data-rs-back-btn', '1');

    var backdrop = document.createElement('div');
    backdrop.className = 'rs-fs-backdrop';
    backdrop.innerHTML =
      '<div class="rs-web-bg-layer" data-rs-bg-a style="opacity:1;"></div>' +
      '<div class="rs-web-bg-layer" data-rs-bg-b style="opacity:0;"></div>' +
      '<div class="rs-uiux-bg-art" aria-hidden="true">' +
        '<img data-rs-uiux-art src="' + UIUX_THEMES[0].bgArt + '" alt="" referrerpolicy="no-referrer" />' +
      '</div>' +
      '<div class="rs-web-cursor-glow" data-rs-glow style="transform:translate3d(68vw,46vh,0) translate3d(-50%,-50%,0);"></div>' +
      '<div class="rs-web-logo-watermark" data-rs-watermark aria-hidden="true"></div>' +
      '<div class="rs-uiux-fs-stage" data-rs-uiux-stage></div>';

    heroSection.insertBefore(backdrop, heroSection.firstChild);

    var bgLayerA = backdrop.querySelector('[data-rs-bg-a]');
    var bgLayerB = backdrop.querySelector('[data-rs-bg-b]');
    var bgArtImg = backdrop.querySelector('[data-rs-uiux-art]');
    var activeBgSlot = 0;
    var watermark = backdrop.querySelector('[data-rs-watermark]');
    var glow = backdrop.querySelector('[data-rs-glow]');
    var stageEl = backdrop.querySelector('[data-rs-uiux-stage]');

    var heroKickerEl = heroSection.querySelector('[data-srv-i18n="heroKicker"]');
    var heroDescEl = heroSection.querySelector('[data-srv-i18n="heroDesc"]');
    var heroCtaSecEl = heroSection.querySelector('[data-srv-i18n="heroCtaSecondary"]');

    var idx = 0;
    var timers = [];
    var cycleTimer = null;

    function clearTimers() {
      while (timers.length) {
        var entry = timers.pop();
        clearInterval(entry);
        clearTimeout(entry);
      }
    }

    function startTyping(targetEl, fullText, headingColor) {
      if (!targetEl) return;
      if (REDUCED_MOTION) {
        targetEl.innerHTML = formatNormalProseHtml(fullText, headingColor);
        return;
      }
      var cursor = 0;
      var total = fullText.length;
      var step = Math.max(2, Math.ceil(total / 70));
      var tid = setInterval(function () {
        cursor = Math.min(total, cursor + step);
        targetEl.innerHTML = formatNormalProseHtml(fullText.slice(0, cursor), headingColor);
        if (cursor >= total) clearInterval(tid);
      }, 22);
      timers.push(tid);
    }

    function startPlainTyping(targetEl, fullText) {
      if (!targetEl) return;
      if (REDUCED_MOTION) {
        targetEl.textContent = fullText;
        return;
      }
      var cursor = 0;
      var total = fullText.length;
      var step = Math.max(2, Math.ceil(total / 56));
      var tid = setInterval(function () {
        cursor = Math.min(total, cursor + step);
        targetEl.textContent = fullText.slice(0, cursor);
        if (cursor >= total) clearInterval(tid);
      }, 22);
      timers.push(tid);
    }

    function renderUiuxTheme(i) {
      clearTimers();
      clearTimeout(cycleTimer);
      idx = i;
      var t = UIUX_THEMES[i];

      if (activeBgSlot === 0) {
        bgLayerB.style.background = t.bgGradient;
        bgLayerB.style.opacity = '1';
        bgLayerA.style.opacity = '0';
        activeBgSlot = 1;
      } else {
        bgLayerA.style.background = t.bgGradient;
        bgLayerA.style.opacity = '1';
        bgLayerB.style.opacity = '0';
        activeBgSlot = 0;
      }

      if (bgArtImg && t.bgArt) {
        bgArtImg.src = t.bgArt;
      }

      heroSection.style.setProperty('--rs-web-bg', t.bgGradient);
      heroSection.style.setProperty('--rs-web-brand', t.brandColor);
      heroSection.style.setProperty('--rs-web-spot', t.spotColor);
      heroSection.style.setProperty('--rs-wb-kicker', t.kickerColor);
      watermark.innerHTML = t.brandSvg;
      syncKineticFooterBanner({ service: 'uiux', bgGradient: t.bgGradient, brandColor: t.brandColor, kickerColor: t.kickerColor, dynamicTool: t.tool, isDark: false });

      // Sync Left Hero column texts with active tool
      if (heroKickerEl) heroKickerEl.textContent = t.heroKicker;
      var heroAccentEl = heroSection.querySelector('h1 .rs-uiux-hero-accent');
      if (heroAccentEl) heroAccentEl.textContent = t.heroAccent;
      if (heroCtaSecEl) heroCtaSecEl.textContent = t.heroCta;
      if (heroDescEl) {
        heroDescEl.innerHTML =
          '<span class="rs-web-ghost-wrap" style="display:block;">' +
            '<span class="rs-web-ghost-spacer" style="display:block;white-space:normal;">' + escapeHtml(t.heroDesc) + '</span>' +
            '<span class="rs-web-ghost-live" style="display:block;white-space:normal;"><span data-rs-hero-desc-live></span><span class="rs-fs-cursor"></span></span>' +
          '</span>';
        startPlainTyping(heroDescEl.querySelector('[data-rs-hero-desc-live]'), t.heroDesc);
      }

      var tabsHtml = UIUX_THEMES.map(function (ut, uIdx) {
        return '<button type="button" class="rs-app-tab' + (uIdx === i ? ' is-active' : '') + '" data-rs-uiux-tab="' + uIdx + '">' +
          '<span style="color:' + ut.brandColor + ';display:inline-flex;">' + ut.brandSvg + '</span>' +
          '<span>' + escapeHtml(ut.tool) + '</span>' +
        '</button>';
      }).join('');

      stageEl.innerHTML =
        '<div class="rs-uiux-split">' +
          '<div class="rs-uiux-copy-col">' +
            '<div style="display:flex;align-items:center;gap:8px;font-family:\'Plus Jakarta Sans\',sans-serif;font-size:13px;font-weight:800;color:' + t.kickerColor + ';margin-bottom:10px;">' +
              '<span style="font-size:18px;display:inline-flex;align-items:center;">' + t.brandSvg + '</span>' +
              '<span>' + escapeHtml(t.tool + ' · ' + t.roleLabel) + '</span>' +
            '</div>' +
            '<div class="rs-web-ghost-wrap rs-uiux-prose-live">' +
              '<pre class="rs-web-ghost-spacer">' + escapeHtml(t.specText) + '</pre>' +
              '<pre class="rs-web-ghost-live"><span data-rs-typewriter></span><span class="rs-fs-cursor"></span></pre>' +
            '</div>' +
            '<div class="rs-brand-fade-in" data-rs-uiux-caption style="margin-top:14px;padding-top:10px;border-top:1px solid rgba(10, 13, 18,0.12);">' +
              '<div style="font-family:\'Plus Jakarta Sans\',sans-serif;font-size:17px;font-weight:800;color: #0A0D12;margin-bottom:3px;">' + escapeHtml(t.title) + '</div>' +
              '<p style="font-size:12.5px;color:#191C21;line-height:1.45;margin:0;">' + escapeHtml(t.sub) + '</p>' +
            '</div>' +
          '</div>' +
          '<div class="rs-uiux-open-canvas">' +
            '<div class="rs-uiux-artboard" data-rs-uiux-board>' +
              renderUiuxVectorGuidesSvg(t.canvasKind, t.brandColor) +
              '<button type="button" class="rs-uiux-emblem-btn" data-rs-uiux-next aria-label="' + escapeHtml(t.tool) + ' — Click to switch tool">' +
                t.brandSvg +
              '</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="rs-app-minimal-bar">' +
          '<div class="rs-app-tabs-row">' + tabsHtml + '</div>' +
        '</div>';

      var codeEl = stageEl.querySelector('[data-rs-typewriter]');
      var captionEl = stageEl.querySelector('[data-rs-uiux-caption]');
      startTyping(codeEl, t.specText, t.kickerColor);
      if (captionEl) {
        if (REDUCED_MOTION) {
          captionEl.classList.add('is-shown');
        } else {
          timers.push(setTimeout(function () {
            captionEl.classList.add('is-shown');
          }, 140));
        }
      }

      var nextBtn = stageEl.querySelector('[data-rs-uiux-next]');
      if (nextBtn) {
        nextBtn.addEventListener('click', function () {
          renderUiuxTheme((idx + 1) % UIUX_THEMES.length);
        });
      }

      Array.prototype.forEach.call(stageEl.querySelectorAll('[data-rs-uiux-tab]'), function (tabBtn) {
        tabBtn.addEventListener('click', function () {
          var nextIdx = parseInt(tabBtn.getAttribute('data-rs-uiux-tab') || '0', 10);
          renderUiuxTheme(nextIdx);
        });
      });

      if (!REDUCED_MOTION) {
        cycleTimer = setTimeout(function () {
          renderUiuxTheme((idx + 1) % UIUX_THEMES.length);
        }, 5200);
      }
    }

    if (!REDUCED_MOTION) {
      var rafPending = false;
      var lastX = 0;
      var lastY = 0;
      heroSection.addEventListener('pointermove', function (e) {
        var rect = heroSection.getBoundingClientRect();
        lastX = e.clientX - rect.left;
        lastY = e.clientY - rect.top;
        if (rafPending) return;
        rafPending = true;
        window.requestAnimationFrame(function () {
          rafPending = false;
          glow.style.transform = 'translate3d(' + lastX + 'px,' + lastY + 'px,0) translate3d(-50%,-50%,0)';
        });
      }, { passive: true });
    }

    bgLayerA.style.background = UIUX_THEMES[0].bgGradient;
    renderUiuxTheme(0);
  }

  /* --------------------------------------------------------------------------
   * OTHER SERVICES (PRESERVED ON V4.0 UNTIL CUSTOMIZED ONE-BY-ONE)
   * ------------------------------------------------------------------------ */
  var OTHER_SERVICES = {
    api: {
      kickerColor: '#006C4C', mode: 'api-open',
      stages: [
        { tool: 'Stripe API', icon: 'fa-brands fa-stripe-s', iconColor: '#008860', kickerColor: '#006C4C', bgGradient: 'linear-gradient(118deg, #F4FBF8 0%, #FFFFFF 44%, #E6F4EA 80%, #D1FAE5 100%)', req: 'POST /v1/payment_intents\n{\n  "amount": 24000,\n  "currency": "usd",\n  "idempotency": "rs_9021"\n}', resTitle: 'Stripe Settled', resStatus: '200 OK · 28ms', resLine: 'pi_3Q9x · $240.00 Paid' },
        { tool: 'bKash Tokenized', icon: 'fa-solid fa-wallet', iconColor: '#006C4C', kickerColor: '#006C4C', bgGradient: 'linear-gradient(118deg, #FFFFFF 0%, #F4FBF8 52%, #E2E8F0 86%, #E6F4EA 100%)', req: 'POST /tokenized/checkout/execute\n{\n  "paymentID": "TR0011X",\n  "amount": "4850",\n  "merchant": "RanSovie"\n}', resTitle: 'bKash Verified', resStatus: '0000 Success', resLine: 'TrxID: 9K4M2P · ৳4,850' },
        { tool: 'SSLCommerz IPN', icon: 'fa-solid fa-lock', iconColor: '#006C4C', kickerColor: '#006C4C', bgGradient: 'linear-gradient(118deg, #F4FBF8 0%, #E6F4EA 46%, #D1FAE5 82%, #99F6E4 100%)', req: 'POST /validator/api\n{\n  "val_id": "SSL_88412",\n  "store_id": "ransovie_live",\n  "verify_sign": "sha256..."\n}', resTitle: 'SSLCommerz IPN', resStatus: 'VALIDATED', resLine: 'Order #RS-884 · Confirmed' },
        { tool: 'REST / GraphQL', icon: 'fa-solid fa-code-branch', iconColor: '#047857', kickerColor: '#065F46', bgGradient: 'linear-gradient(118deg, #FFFFFF 0%, #F4FBF8 44%, #E6F4EA 78%, #D1FAE5 100%)', req: 'query DashboardOrders {\n  orders(limit: 5, status: PAID) {\n    id total courierWaybill\n  }\n}', resTitle: 'GraphQL Edge', resStatus: '200 OK · 18ms', resLine: '5 records · Cache HIT' },
        { tool: 'Odoo & Courier', icon: 'fa-solid fa-truck-fast', iconColor: '#15803D', kickerColor: '#166534', bgGradient: 'linear-gradient(118deg, #F4FBF8 0%, #E6F4EA 44%, #D1FAE5 78%, #A7F3D0 100%)', req: 'POST /api/v1/create_order\n{\n  "invoice": "RS-409",\n  "courier": "Steadfast",\n  "odoo_sku_sync": true\n}', resTitle: 'Waybill Created', resStatus: 'DISPATCHED', resLine: 'Consignment #SF-8821' }
      ]
    }
  };

  function renderRingSvgLight(pct, label, val, color) {
    var circ = 163.36;
    var targetOffset = circ - (circ * pct / 100);
    return '<div style="display:flex;flex-direction:column;align-items:center;gap:5px;background:rgba(255,255,255,0.84);border-radius:10px;padding:10px 8px;"><svg viewBox="0 0 64 64" style="width:58px;height:58px;"><circle cx="32" cy="32" r="26" fill="none" stroke="rgba(10, 13, 18,0.1)" stroke-width="5"/><circle cx="32" cy="32" r="26" fill="none" stroke="' + color + '" stroke-width="5" stroke-linecap="round" stroke-dasharray="' + circ + '" stroke-dashoffset="' + circ + '" transform="rotate(-90 32 32)" data-rs-ring-offset="' + targetOffset.toFixed(1) + '" style="transition:stroke-dashoffset 1.2s cubic-bezier(.16,1,.3,1);"/><text x="32" y="36" text-anchor="middle" fill="#0A0D12" font-size="11.5" font-weight="800" font-family="ui-monospace, SFMono-Regular, Menlo, monospace">' + escapeHtml(val) + '</text></svg><span style="font-size:10.5px;font-weight:700;color:#5C5E65;">' + escapeHtml(label) + '</span></div>';
  }

  function resolveMediaUrl(u) {
    if (window.RanSoviePixabay && typeof window.RanSoviePixabay.resolvePhoto === 'function') {
      return window.RanSoviePixabay.resolvePhoto(u);
    }
    return u;
  }

  function renderOtherStageHtml(mode, stage) {
    return '<div class="rs-fs-open-grid"><div class="rs-fs-open-code-wrap"><pre class="rs-fs-code-live"><code data-rs-typewriter></code><span class="rs-fs-cursor"></span></pre></div><div class="rs-fs-live-surface"><div class="rs-fs-block" data-rs-build="2" style="padding:14px;border-radius:8px;background:#ECFDF5;"><div style="font-size:11px;font-weight:800;color:#047857;">' + escapeHtml(stage.resStatus) + '</div><div style="font-size:15px;font-weight:800;color: #0A0D12;">' + escapeHtml(stage.resTitle) + '</div><div style="font-size:12px;color:#5C5E65;font-family:ui-monospace, SFMono-Regular, Menlo, monospace;">' + escapeHtml(stage.resLine) + '</div></div></div></div>';
  }

  function mountOtherServiceStudio(heroSection, service) {
    var config = OTHER_SERVICES[service];
    if (!config) return;
    heroSection.style.setProperty('--rs-wb-kicker', config.kickerColor);
    heroSection.classList.add('rs-hero-studio', 'rs-hero-web-dynamic');
    var backBtn = heroSection.querySelector('button[onclick*="history"]');
    if (backBtn) backBtn.setAttribute('data-rs-back-btn', '1');
    var innerWrap = heroSection.querySelector('.max-w-7xl') || heroSection.querySelector('.rs-hero-studio-inner');
    if (innerWrap) {
      innerWrap.classList.remove('max-w-7xl', 'px-4', 'sm:px-6', 'lg:px-8');
      innerWrap.classList.add('rs-hero-studio-inner');
    }
    var grid = heroSection.querySelector('.lg\\:grid-cols-12');
    var copyCol = grid && grid.children[0] ? grid.children[0] : null;
    var mediaCol = grid && grid.children[1] ? grid.children[1] : null;
    if (copyCol) { copyCol.classList.remove('lg:col-span-7', 'lg:col-span-5'); copyCol.classList.add('lg:col-span-4'); }
    if (mediaCol && mediaCol.parentNode) mediaCol.parentNode.removeChild(mediaCol);

    var backdrop = document.createElement('div');
    backdrop.className = 'rs-fs-backdrop';
    backdrop.innerHTML =
      '<div class="rs-fs-stage" data-rs-fs-stage></div>' +
      '<button type="button" class="rs-fs-active-badge" data-rs-active-badge><i data-rs-badge-icon class="fa-solid fa-code"></i><span data-rs-badge-label style="font-size:12px;font-weight:800;color: #0A0D12;"></span></button>';
    heroSection.insertBefore(backdrop, heroSection.firstChild);

    var stageHost = backdrop.querySelector('[data-rs-fs-stage]');
    var activeBadgeBtn = backdrop.querySelector('[data-rs-active-badge]');
    var badgeIcon = backdrop.querySelector('[data-rs-badge-icon]');
    var badgeLabel = backdrop.querySelector('[data-rs-badge-label]');
    var currentIdx = 0;
    var stageTimers = [];
    var cycleTimer = null;

    function clearTimers() { while (stageTimers.length) { var t = stageTimers.pop(); clearTimeout(t); clearInterval(t); } }

    function renderStage(idx) {
      clearTimers();
      currentIdx = idx;
      var stage = config.stages[idx];
      if (stage.bgGradient) heroSection.style.setProperty('--rs-web-bg', stage.bgGradient);
      heroSection.style.setProperty('--rs-web-brand', stage.iconColor || config.kickerColor);
      heroSection.style.setProperty('--rs-wb-kicker', stage.kickerColor || config.kickerColor);
      syncKineticFooterBanner({
        service: service,
        bgGradient: stage.bgGradient,
        brandColor: stage.iconColor || config.kickerColor,
        kickerColor: stage.kickerColor || config.kickerColor,
        isDark: false
      });
      badgeIcon.className = stage.icon;
      badgeIcon.style.color = stage.iconColor;
      badgeLabel.textContent = stage.tool;
      stageHost.innerHTML = renderOtherStageHtml(config.mode, stage);
      if (window.RanSoviePixabay && typeof window.RanSoviePixabay.hydrate === 'function') {
        window.RanSoviePixabay.hydrate(stageHost);
      }

      var codeTarget = stageHost.querySelector('[data-rs-typewriter]');
      var rawCode = stage.code || stage.req || '';
      var buildBlocks = Array.prototype.slice.call(stageHost.querySelectorAll('[data-rs-build]'));
      var svgDraws = Array.prototype.slice.call(stageHost.querySelectorAll('[data-rs-svg-draw]'));
      var rings = Array.prototype.slice.call(stageHost.querySelectorAll('[data-rs-ring-offset]'));
      var playhead = stageHost.querySelector('[data-rs-playhead]');
      var zoomImg = stageHost.querySelector('[data-rs-zoom-img]');

      if (REDUCED_MOTION) {
        if (codeTarget) codeTarget.innerHTML = highlightCodeLight(rawCode);
        buildBlocks.forEach(function (el) { el.classList.add('is-built'); });
        svgDraws.forEach(function (el) { el.classList.add('is-drawn'); });
        rings.forEach(function (r) { r.style.strokeDashoffset = r.getAttribute('data-rs-ring-offset'); });
        return;
      }
      if (codeTarget && rawCode) {
        var c = 0;
        var step = Math.max(2, Math.ceil(rawCode.length / 54));
        var ti = setInterval(function () {
          c = Math.min(rawCode.length, c + step);
          codeTarget.innerHTML = highlightCodeLight(rawCode.slice(0, c));
          if (c >= rawCode.length) clearInterval(ti);
        }, 38);
        stageTimers.push(ti);
      }
      buildBlocks.forEach(function (el) {
        var n = parseInt(el.getAttribute('data-rs-build') || '1', 10);
        stageTimers.push(setTimeout(function () { el.classList.add('is-built'); }, n * 450));
      });
      if (svgDraws.length) stageTimers.push(setTimeout(function () { svgDraws.forEach(function (s) { s.classList.add('is-drawn'); }); }, 120));
      if (rings.length) stageTimers.push(setTimeout(function () { rings.forEach(function (r) { r.style.strokeDashoffset = r.getAttribute('data-rs-ring-offset'); }); }, 140));
      if (zoomImg) stageTimers.push(setTimeout(function () { zoomImg.style.transform = 'scale(1.07)'; }, 90));
      if (playhead) {
        var tick = 0;
        stageTimers.push(setInterval(function () { tick += 1; playhead.style.left = (12 + ((tick * 5) % 80)) + '%'; }, 140));
      }
    }

    function scheduleNext() {
      clearTimeout(cycleTimer);
      if (REDUCED_MOTION) return;
      cycleTimer = setTimeout(function () { renderStage((currentIdx + 1) % config.stages.length); scheduleNext(); }, 4600);
    }

    activeBadgeBtn.addEventListener('click', function () { renderStage((currentIdx + 1) % config.stages.length); scheduleNext(); });
    renderStage(0);
    scheduleNext();
  }

  function init() {
    var service = detectService();
    if (service === 'home') {
      injectStyles();
      syncKineticFooterBanner({
        service: 'home',
        bgGradient: 'linear-gradient(135deg, #0A0D12 0%, #12161E 52%, #191C21 100%)',
        brandColor: '#00A878',
        accentColor: '#00A878',
        kickerColor: '#D1FAE5',
        isDark: true
      });
      return;
    }
    var heroSection = document.querySelector('main > section:first-of-type');
    if (!heroSection) return;
    injectStyles();
    if (service === 'web') {
      mountWebStudio(heroSection);
    } else if (service === 'brand') {
      mountBrandStudio(heroSection);
    } else if (service === 'marketing') {
      mountMarketingStudio(heroSection);
    } else if (service === 'ai') {
      mountAiStudio(heroSection);
    } else if (service === 'motion') {
      mountMotionStudio(heroSection);
    } else if (service === 'app') {
      mountAppStudio(heroSection);
    } else if (service === 'uiux') {
      mountUiuxStudio(heroSection);
    } else {
      mountOtherServiceStudio(heroSection, service);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
