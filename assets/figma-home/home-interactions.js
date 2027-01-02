(() => {
  'use strict';

  const ASSET_BASE = '/assets/figma-home/';

  const SERVICES = [
    [
      'Brand Design',
      'LOGO, IDENTITY AND PRINT',
      'A name people recognise and a look your own team can keep up. Custom logos, stationery, colour systems and visual guidelines — you get the master files, not just a picture of a logo.'
    ],
    [
      'Web development',
      'WEBSITES AND WEB PLATFORMS',
      'Fast, accessible websites and scalable web applications, built around what your customers need to do.'
    ],
    [
      'AI automation',
      'SMARTER WORKFLOWS',
      'Connect tools and automate repetitive tasks while keeping your team in control of important decisions.'
    ],
    [
      'App development',
      'PRODUCT ENGINEERING',
      'Take your product from prototype to a dependable application your team can maintain and grow.'
    ],
    [
      'Motion graphics',
      'STORIES IN MOTION',
      'Give your product demos, launches and brand stories a clear visual rhythm.'
    ],
    [
      'UI/UX design',
      'RESEARCH, PROTOTYPES AND SYSTEMS',
      'Turn customer research into clear flows, testable prototypes and a reusable design system.'
    ],
    [
      'API integration',
      'CONNECTED SYSTEMS',
      'Make payments, CRMs and internal tools work together without adding manual steps.'
    ]
  ];

  const PLANS = [
    { name: 'STARTER', cost: 399 },
    { name: 'PROFESSIONAL', cost: 799 },
    { name: 'Enterprise', cost: null }
  ];

  const CLIENTS = [
    {
      name: 'Adrian Cole',
      role: 'CTO at Cedarline',
      quote:
        '“They moved us off a brittle payment system, gave us a safer way to roll out changes, and kept checkout running throughout the migration.”',
      metric: '2.4×',
      metricLabel: 'As many releases'
    },
    { name: 'Marcus Reed', role: 'Engineering Lead at Harborline' },
    { name: 'Owen Bennett', role: 'Co-founder at Fieldwork' },
    { name: 'Elliot James', role: 'Head of Product at Lumenwell' },
    { name: 'Noah Clarke', role: 'VP Engineering at Evertrail' }
  ];

  const NAV_ITEMS = [
    ['Home', '/'],
    ['Service', '/services.html'],
    ['About', '/about.html'],
    ['Project', '/portfolio.html'],
    ['Contact', '/contact.html']
  ];

  let selectServiceExternal = null;

  const CALL_CTA = 'Book a Discovery Call';

  // ---------- 1. Hero Artwork Responsive Scale, Draggable Split Slider & Mobile Toggle ----------
  let syncCodeSplitLayout = null;

  function initHeroPreview() {
    const preview = document.getElementById('hero-preview');
    if (!preview) return;
    const scaleLayer = preview.querySelector(':scope > div[aria-hidden="true"]');
    const shiftLayer = scaleLayer ? scaleLayer.firstElementChild : null;
    const stage = preview.querySelector('[data-node-id="0:109"]');
    const siteLayer = preview.querySelector('[data-node-id="0:110"]');
    const codeLayer = preview.querySelector('[data-node-id="0:633"]');
    const codePre = codeLayer ? codeLayer.querySelector('pre') : null;
    const mq = window.matchMedia('(min-width: 48rem)');

    let splitPct = 50; // 0..100 inside 1336px stage
    let mobileMode = 'site'; // 'site' | 'code'

    if (stage && siteLayer && codeLayer) {
      stage.classList.add('rs-split-stage');
      siteLayer.classList.add('rs-split-site');
      codeLayer.classList.add('rs-split-code');
    }

    // Create interactive white circular < > split handle (desktop/tablet md+)
    const divider = document.createElement('div');
    divider.className = 'rs-split-divider';
    divider.innerHTML =
      `<button type="button" class="rs-split-handle" role="slider" aria-label="Drag to compare website preview and live code" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50">` +
      `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18-6-6 6-6"/><path d="m15 6 6 6-6 6"/></svg>` +
      `</button>`;
    preview.appendChild(divider);
    const handle = divider.querySelector('.rs-split-handle');

    function applySplit(pct) {
      let clamped = Math.max(0, Math.min(100, pct));
      if (clamped <= 1.5) clamped = 0;
      else if (clamped >= 98.5) clamped = 100;
      splitPct = clamped;
      if (mq.matches) {
        const hideCode = splitPct >= 99.5;
        const hideSite = splitPct <= 0.5;
        preview.classList.toggle('rs-is-code-hidden', hideCode);
        preview.classList.toggle('rs-is-site-hidden', hideSite);
        preview.style.setProperty('--rs-split', `${splitPct.toFixed(2)}%`);
        preview.style.setProperty('--rs-line-opacity', hideCode || hideSite ? '0' : '1');
        const splitPx = (splitPct / 100) * 1336;
        const handleLeftPct = ((12 + splitPx) / 1360) * 100;
        preview.style.setProperty('--rs-handle-left', `${handleLeftPct.toFixed(2)}%`);
        if (handle) handle.setAttribute('aria-valuenow', String(Math.round(splitPct)));
        if (codePre) {
          const padLeft = 36;
          const leftPx = splitPx + padLeft;
          const widthPx = Math.max(596, 1336 - leftPx - 36);
          codePre.style.left = `${leftPx.toFixed(1)}px`;
          codePre.style.width = `${widthPx.toFixed(1)}px`;
        }
        if (shiftLayer) {
          shiftLayer.classList.remove('-translate-x-[680px]', 'md:translate-x-0');
        }
      } else {
        // Mobile shows crisp centered 50/50 interactive split slider matching reference PNG
        const rect = preview.getBoundingClientRect();
        const w = rect.width || 350;
        const h = rect.height || Math.round(w * 0.94);
        const scale = Math.max(w / 1360, h / 820);
        const tx = (w - 1360 * scale) / 2;
        const hideCode = splitPct >= 99.5;
        const hideSite = splitPct <= 0.5;
        preview.classList.toggle('rs-is-code-hidden', hideCode);
        preview.classList.toggle('rs-is-site-hidden', hideSite);
        preview.style.setProperty('--rs-split', `${splitPct.toFixed(2)}%`);
        preview.style.setProperty('--rs-line-opacity', hideCode || hideSite ? '0' : '1');
        const splitPx = (splitPct / 100) * 1336;
        const seamPx = tx + (12 + splitPx) * scale;
        const handleLeftPct = Math.max(4, Math.min(96, (seamPx / w) * 100));
        preview.style.setProperty('--rs-handle-left', `${handleLeftPct.toFixed(2)}%`);
        if (handle) handle.setAttribute('aria-valuenow', String(Math.round(splitPct)));
        if (shiftLayer) shiftLayer.classList.remove('-translate-x-[680px]', 'md:translate-x-0');
        if (codePre) {
          const padLeft = 24;
          const leftPx = splitPx + padLeft;
          const widthPx = Math.max(420, 1336 - leftPx - 24);
          codePre.style.left = `${leftPx.toFixed(1)}px`;
          codePre.style.width = `${widthPx.toFixed(1)}px`;
        }
      }
      if (typeof syncCodeSplitLayout === 'function') syncCodeSplitLayout();
    }

    function updateScale() {
      if (!scaleLayer) return;
      const rect = preview.getBoundingClientRect();
      const w = rect.width || 350;
      const h = rect.height || Math.round(w * 0.94);
      if (mq.matches) {
        const scale = w / 1360;
        scaleLayer.style.transformOrigin = 'top left';
        scaleLayer.style.transform = `scale(${scale})`;
      } else {
        const scale = Math.max(w / 1360, h / 820);
        const tx = (w - 1360 * scale) / 2;
        scaleLayer.style.transformOrigin = 'top left';
        scaleLayer.style.transform = `translate3d(${tx.toFixed(1)}px, 0, 0) scale(${scale.toFixed(4)})`;
      }
      applySplit(splitPct);
    }

    function setSplitFromClientX(clientX) {
      const rect = preview.getBoundingClientRect();
      if (!rect.width) return;
      if (mq.matches) {
        const xOn1360 = ((clientX - rect.left) / rect.width) * 1360;
        const pct = ((xOn1360 - 12) / 1336) * 100;
        applySplit(pct);
      } else {
        const w = rect.width;
        const h = rect.height || Math.round(w * 0.94);
        const scale = Math.max(w / 1360, h / 820);
        const tx = (w - 1360 * scale) / 2;
        const xOn1360 = (clientX - rect.left - tx) / scale;
        const pct = ((xOn1360 - 12) / 1336) * 100;
        applySplit(pct);
      }
    }

    let dragging = false;
    if (handle) {
      handle.addEventListener('pointerdown', (e) => {
        dragging = true;
        preview.classList.add('rs-is-dragging');
        try { handle.setPointerCapture(e.pointerId); } catch {}
        setSplitFromClientX(e.clientX);
        e.preventDefault();
      });
      handle.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        setSplitFromClientX(e.clientX);
      });
      const stopDrag = () => {
        if (!dragging) return;
        dragging = false;
        preview.classList.remove('rs-is-dragging');
      };
      handle.addEventListener('pointerup', stopDrag);
      handle.addEventListener('pointercancel', stopDrag);
      handle.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') { applySplit(splitPct - 4); e.preventDefault(); }
        else if (e.key === 'ArrowRight') { applySplit(splitPct + 4); e.preventDefault(); }
        else if (e.key === 'Home') { applySplit(0); e.preventDefault(); }
        else if (e.key === 'End') { applySplit(100); e.preventDefault(); }
      });
    }

    // Allow horizontal finger/pointer dragging anywhere on the hero preview stage
    let stageDownX = 0;
    let stageDownY = 0;
    let stageActive = false;
    let stageMode = 'none';
    preview.addEventListener('pointerdown', (e) => {
      if (handle && handle.contains(e.target)) return;
      if (e.target && e.target.closest && e.target.closest('a, button')) return;
      stageDownX = e.clientX;
      stageDownY = e.clientY;
      stageActive = true;
      stageMode = 'none';
    }, { passive: true });
    preview.addEventListener('pointermove', (e) => {
      if (!stageActive || dragging) return;
      const dx = e.clientX - stageDownX;
      const dy = e.clientY - stageDownY;
      if (stageMode === 'none' && Math.hypot(dx, dy) > 8) {
        stageMode = Math.abs(dx) >= Math.abs(dy) ? 'drag' : 'scroll';
        if (stageMode === 'drag') preview.classList.add('rs-is-dragging');
      }
      if (stageMode === 'drag') {
        setSplitFromClientX(e.clientX);
      }
    }, { passive: true });
    const stopStageDrag = () => {
      if (!stageActive) return;
      stageActive = false;
      stageMode = 'none';
      preview.classList.remove('rs-is-dragging');
    };
    preview.addEventListener('pointerup', stopStageDrag, { passive: true });
    preview.addEventListener('pointercancel', stopStageDrag, { passive: true });

    updateScale();
    if (window.ResizeObserver) {
      const ro = new ResizeObserver(updateScale);
      ro.observe(preview);
    }
    window.addEventListener('resize', updateScale, { passive: true });
    if (mq.addEventListener) mq.addEventListener('change', updateScale);

    const toggleGroup = document.querySelector('[aria-label="Choose an artwork view"]');
    if (toggleGroup) {
      const buttons = Array.from(toggleGroup.querySelectorAll('button'));
      buttons.forEach((btn, idx) => {
        btn.addEventListener('click', () => {
          const isCode = idx === 1;
          mobileMode = isCode ? 'code' : 'site';
          buttons.forEach((b, j) => {
            const active = j === idx;
            b.setAttribute('aria-pressed', String(active));
            b.classList.toggle('bg-accent', active);
            b.classList.toggle('hover:bg-neutral-800', !active);
          });
          applySplit(splitPct);
        });
      });
    }
  }

  // ---------- 2. Client Logo Marquee Pause / Play ----------
  function initLogoMarquee() {
    const section = document.querySelector('[aria-label="Studio client logos"]');
    if (!section) return;
    const track = section.querySelector('.overflow-hidden > div');
    const btn = section.querySelector('button');
    if (!track || !btn) return;
    let paused = false;
    btn.addEventListener('click', () => {
      paused = !paused;
      track.classList.toggle('[animation-play-state:paused]', paused);
      btn.textContent = paused ? 'Play logos' : 'Pause logos';
    });
    const viewport = section.querySelector('.overflow-hidden');
    if (viewport) {
      viewport.addEventListener('touchstart', () => {
        track.classList.add('is-touch-paused');
      }, { passive: true });
      const resumeLogo = () => track.classList.remove('is-touch-paused');
      viewport.addEventListener('touchend', resumeLogo, { passive: true });
      viewport.addEventListener('touchcancel', resumeLogo, { passive: true });
    }
  }

  // ---------- 3. About Section Scroll Transition & Character-by-Character Reveal ----------
  function initAboutTextReveal(heading) {
    if (!heading || heading.dataset.rsRevealInit === '1') return;
    const rawText = (heading.textContent || '').replace(/\s+/g, ' ').trim();
    if (!rawText) return;
    heading.dataset.rsRevealInit = '1';

    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const mqLock = window.matchMedia(
      '(min-width: 768px) and (prefers-reduced-motion: no-preference)'
    );

    // Keep "About Studio" badge on the left, center the heading below it,
    // and lock heading + 3 photos TOGETHER until the full text reveal completes.
    const about = document.getElementById('about');
    const inner = about ? about.firstElementChild : null;
    const headerRow = heading.parentElement;
    const photosGrid = headerRow ? headerRow.nextElementSibling : null;
    let track = null;
    let sticky = null;

    if (headerRow) {
      headerRow.classList.add('rs-about-header-centered');
    }
    if (inner && headerRow && photosGrid && headerRow.parentElement === inner) {
      inner.classList.add('rs-about-inner-locked');
      track = document.createElement('div');
      track.className = 'rs-about-lock-track';
      sticky = document.createElement('div');
      sticky.className = 'rs-about-lock-sticky';
      inner.insertBefore(track, headerRow);
      track.appendChild(sticky);
      sticky.appendChild(headerRow);
      sticky.appendChild(photosGrid);
    }

    heading.setAttribute('aria-label', rawText);
    heading.classList.add('rs-reveal-heading');
    heading.textContent = '';

    const words = rawText.split(' ');
    const chars = [];
    words.forEach((word, wi) => {
      const wSpan = document.createElement('span');
      wSpan.className = 'rs-reveal-word';
      wSpan.setAttribute('aria-hidden', 'true');
      for (let ci = 0; ci < word.length; ci++) {
        const cSpan = document.createElement('span');
        cSpan.className = 'rs-reveal-char';
        cSpan.textContent = word[ci];
        wSpan.appendChild(cSpan);
        chars.push(cSpan);
      }
      heading.appendChild(wSpan);
      if (wi < words.length - 1) {
        heading.appendChild(document.createTextNode(' '));
      }
    });

    const total = chars.length;
    if (prefersReduced || total === 0) {
      heading.classList.add('is-revealed');
      chars.forEach((c) => {
        c.style.color = 'rgb(10, 10, 10)';
      });
      return;
    }

    // Muted grey (#8a929e -> rgb(138,146,158)) to deep black (#0a0a0a -> rgb(10,10,10))
    const startRGB = [138, 146, 158];
    const endRGB = [10, 10, 10];
    let revealed = false;
    let rafId = 0;

    function updateReveal() {
      rafId = 0;
      const vh = window.innerHeight || document.documentElement.clientHeight || 800;
      const hRect = heading.getBoundingClientRect();

      // Subtle one-shot entrance fade + lift as it enters view
      if (!revealed && hRect.top < vh * 0.96 && hRect.bottom > 0) {
        revealed = true;
        heading.classList.add('is-revealed');
      }

      // Desktop/tablet: locked sticky runway drives progress 0 -> 1 before unlocking!
      let progress = 0;
      if (track && sticky && mqLock.matches) {
        const tRect = track.getBoundingClientRect();
        const range = Math.max(1, track.offsetHeight - sticky.offsetHeight);
        progress = Math.max(0, Math.min(1, -tRect.top / range));
      } else {
        const startY = vh * 0.90;
        const endY = vh * 0.24;
        progress = Math.max(0, Math.min(1, (startY - hRect.top) / Math.max(1, startY - endY)));
      }

      // Soft rolling edge across ~3% of characters for silky smooth fill
      const spread = 0.03;
      const scaled = progress * (1 + spread);
      for (let i = 0; i < total; i++) {
        const threshold = i / total;
        const local = Math.max(0, Math.min(1, (scaled - threshold) / spread));
        const r = Math.round(startRGB[0] + (endRGB[0] - startRGB[0]) * local);
        const g = Math.round(startRGB[1] + (endRGB[1] - startRGB[1]) * local);
        const b = Math.round(startRGB[2] + (endRGB[2] - startRGB[2]) * local);
        chars[i].style.color = `rgb(${r}, ${g}, ${b})`;
      }
    }

    function onScroll() {
      if (!rafId) rafId = window.requestAnimationFrame(updateReveal);
    }

    updateReveal();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
  }

  function initAboutTransition() {
    const about = document.getElementById('about');
    if (!about) return;
    const heading = about.querySelector('#about-heading');
    if (heading) initAboutTextReveal(heading);

    if (!window.IntersectionObserver) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        const active = entry.isIntersecting;
        about.classList.toggle('bg-white', active);
        about.classList.toggle('bg-[#edf2fa]', !active);
      },
      { rootMargin: '-18% 0px -22% 0px' }
    );
    observer.observe(about);
  }

  // ---------- 4. Services Showcase (Handled by WebGL2 services-particles.js) ----------
  function initServicesShowcase() {
    selectServiceExternal = (idx) => {
      if (typeof window.__rsSelectService === 'function') {
        window.__rsSelectService(idx);
      }
    };
  }

  // ---------- 5. Pricing Monthly / Yearly Toggle ----------
  function initPricingToggle() {
    const group = document.querySelector('[aria-label="Billing period"]');
    const pricing = document.getElementById('pricing');
    if (!group || !pricing) return;
    const buttons = Array.from(group.querySelectorAll('button'));
    const articles = Array.from(pricing.querySelectorAll('article'));
    let yearly = false;

    function updatePricing() {
      buttons.forEach((btn, i) => {
        const active = yearly === !!i;
        btn.setAttribute('aria-pressed', String(active));
        btn.classList.toggle('bg-accent', active);
        btn.classList.toggle('text-white', active);
        btn.classList.toggle('hover:bg-neutral-100', !active);
      });

      articles.forEach((article, i) => {
        const plan = PLANS[i];
        if (!plan || plan.cost === null) return;
        const priceBlock = article.querySelector('div.border-b');
        if (!priceBlock) return;
        const amountSpan = priceBlock.querySelector('p > span');
        if (amountSpan) {
          amountSpan.textContent = `$${yearly ? (plan.cost * 0.8).toFixed(2) : plan.cost}`;
        }
        let billed = priceBlock.querySelector('[data-billed-yearly]');
        if (yearly) {
          if (!billed) {
            billed = document.createElement('p');
            billed.className = 'text-sm';
            billed.setAttribute('data-billed-yearly', '');
            priceBlock.appendChild(billed);
          }
          billed.textContent = `Billed yearly at $${(plan.cost * 9.6).toFixed(2)}`;
        } else if (billed) {
          billed.remove();
        }
      });
    }

    buttons.forEach((btn, i) => {
      btn.addEventListener('click', () => {
        yearly = !!i;
        updatePricing();
      });
    });

    // Keep the top big blue header strictly on the middle PROFESSIONAL card
    const featuredIdx = Math.min(1, articles.length - 1);
    articles.forEach((article, i) => {
      const featured = i === featuredIdx;
      article.classList.add('rs-plan-card');
      article.classList.toggle('is-selected', featured);
      article.setAttribute('data-plan-active', String(featured));
      article.setAttribute('aria-label', `${PLANS[i] ? PLANS[i].name : ''} plan`);
    });

    // Transfer active blue button highlight exclusively between the 3 CTA buttons on hover/focus/click
    let activeCtaIdx = featuredIdx;
    let hoverCtaIdx = null;
    const ctaButtons = articles.map((article) => article.querySelector('button'));

    function syncPricingButtons() {
      const targetIdx = hoverCtaIdx !== null ? hoverCtaIdx : activeCtaIdx;
      ctaButtons.forEach((btn, i) => {
        if (btn) btn.classList.toggle('is-cta-blue', i === targetIdx);
      });
    }

    syncPricingButtons();

    articles.forEach((article, i) => {
      const plan = PLANS[i];
      const cta = ctaButtons[i];
      if (!plan || !cta) return;

      cta.addEventListener('pointerenter', () => {
        hoverCtaIdx = i;
        syncPricingButtons();
      });
      cta.addEventListener('pointerleave', () => {
        if (hoverCtaIdx === i) {
          hoverCtaIdx = null;
          syncPricingButtons();
        }
      });
      cta.addEventListener('focus', () => {
        hoverCtaIdx = i;
        syncPricingButtons();
      });
      cta.addEventListener('blur', () => {
        if (hoverCtaIdx === i) {
          hoverCtaIdx = null;
          syncPricingButtons();
        }
      });
      cta.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        activeCtaIdx = i;
        hoverCtaIdx = null;
        syncPricingButtons();
        const suffix = plan.cost === null ? '' : yearly ? ' · Yearly' : ' · Monthly';
        openDialog({ type: 'call', plan: `${plan.name}${suffix}` });
      });
    });
  }

  // ---------- 6. Client Voices 2-Row Seamless Infinite Marquee ----------
  function initVoicesMarquee() {
    const marquee = document.querySelector('[data-voices-marquee]');
    const toggle = document.querySelector('[data-voices-toggle]');
    if (!marquee) return;

    const tracks = Array.from(marquee.querySelectorAll('.rs-voices-track'));
    const trackSeedMap = new Map();

    tracks.forEach((track) => {
      const uniqueCards = [];
      const seen = new Set();
      Array.from(track.querySelectorAll('.rs-voice-card')).forEach((card) => {
        const key = (card.textContent || '').replace(/\s+/g, ' ').trim();
        if (!seen.has(key)) {
          seen.add(key);
          uniqueCards.push(card.cloneNode(true));
        }
      });
      if (uniqueCards.length > 0) {
        trackSeedMap.set(track, uniqueCards);
      }
    });

    function fillTrack(track) {
      const seeds = trackSeedMap.get(track);
      if (!seeds || !seeds.length) return;

      const sample = track.querySelector('.rs-voice-card');
      const rectW = sample ? sample.getBoundingClientRect().width : 0;
      const slotW = (rectW > 120 ? rectW : Math.min(window.innerWidth * 0.88, 474)) + 16;
      const baseSetW = seeds.length * slotW;
      const minHalfW = Math.max(2800, (window.innerWidth || 1440) * 1.75);
      const repeatPerHalf = Math.max(3, Math.ceil(minHalfW / baseSetW));
      const desiredTotal = repeatPerHalf * seeds.length * 2;

      if (track.children.length === desiredTotal && track.dataset.rsFilled === String(desiredTotal)) {
        return;
      }

      const frag = document.createDocumentFragment();
      for (let half = 0; half < 2; half++) {
        for (let r = 0; r < repeatPerHalf; r++) {
          seeds.forEach((seed) => {
            const clone = seed.cloneNode(true);
            if (half === 1) clone.setAttribute('aria-hidden', 'true');
            frag.appendChild(clone);
          });
        }
      }
      track.replaceChildren(frag);
      track.dataset.rsFilled = String(desiredTotal);

      const halfWidthPx = repeatPerHalf * baseSetW;
      const isRight = track.classList.contains('rs-voices-track-right');
      const speedPxPerSec = isRight ? 62 : 70;
      const durationSec = Math.max(24, Math.round(halfWidthPx / speedPxPerSec));
      track.style.animationDuration = `${durationSec}s`;
    }

    const fillAllTracks = () => tracks.forEach(fillTrack);
    fillAllTracks();

    let resizeTimer = 0;
    window.addEventListener(
      'resize',
      () => {
        window.clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(fillAllTracks, 150);
      },
      { passive: true }
    );

    if (toggle) {
      let paused = false;
      toggle.addEventListener('click', () => {
        paused = !paused;
        marquee.classList.toggle('rs-voices-paused', paused);
        toggle.textContent = paused ? 'Play reviews' : 'Pause reviews';
      });
    }

    // Touch press-to-pause mirrors desktop hover pause on mobile devices
    marquee.addEventListener('touchstart', () => {
      marquee.classList.add('is-touch-paused');
    }, { passive: true });
    const resumeVoices = () => marquee.classList.remove('is-touch-paused');
    marquee.addEventListener('touchend', resumeVoices, { passive: true });
    marquee.addEventListener('touchcancel', resumeVoices, { passive: true });
  }

  // ---------- 6b. Header Service Mega-Dropdown (Smooth Hover & Click) & Service Jump Links ----------
  function initHeaderDropdown() {
    const dropdown = document.querySelector('.rs-nav-dropdown');
    if (dropdown) {
      const trigger = dropdown.querySelector('.rs-nav-dropdown-trigger');
      const menu = dropdown.querySelector('.rs-nav-dropdown-menu');
      if (trigger && menu) {
        let isOpen = false;
        let closeTimer = 0;
        let openedByHoverAt = 0;

        // Remove [hidden] so CSS opacity/transform transitions animate smoothly
        menu.removeAttribute('hidden');
        menu.setAttribute('aria-hidden', 'true');
        menu.inert = true;

        const clearCloseTimer = () => {
          if (closeTimer) {
            window.clearTimeout(closeTimer);
            closeTimer = 0;
          }
        };

        const setOpen = (open) => {
          clearCloseTimer();
          isOpen = Boolean(open);
          dropdown.setAttribute('data-open', String(isOpen));
          trigger.setAttribute('aria-expanded', String(isOpen));
          menu.setAttribute('aria-hidden', String(!isOpen));
          menu.inert = !isOpen;
        };

        const scheduleClose = () => {
          clearCloseTimer();
          closeTimer = window.setTimeout(() => setOpen(false), 120);
        };

        // Sync active tile highlight when on /services.html#...
        const syncActiveTile = () => {
          const curPath = window.location.pathname;
          const curHash = window.location.hash;
          menu.querySelectorAll('.rs-nav-mega-tile').forEach((tile) => {
            const href = tile.getAttribute('href') || '';
            const matchesHash = curHash && (href === curHash || href.endsWith(curHash));
            const matchesRoot = !curHash && curPath === '/services.html' && href === '/services.html';
            tile.classList.toggle('is-active', Boolean(matchesHash || matchesRoot));
          });
        };
        syncActiveTile();
        window.addEventListener('hashchange', syncActiveTile);

        // Instant smooth hover open on desktop pointer devices
        const hoverMq = window.matchMedia('(hover: hover) and (pointer: fine)');
        dropdown.addEventListener('mouseenter', () => {
          if (!hoverMq.matches) return;
          if (!isOpen) openedByHoverAt = Date.now();
          setOpen(true);
        });
        dropdown.addEventListener('mouseleave', () => {
          if (!hoverMq.matches) return;
          scheduleClose();
        });

        trigger.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          // Don't immediately close if mouseenter just opened it right before the click
          if (isOpen && Date.now() - openedByHoverAt < 300) return;
          setOpen(!isOpen);
        });

        document.addEventListener('click', (e) => {
          if (!dropdown.contains(e.target)) setOpen(false);
        });
        document.addEventListener('keydown', (e) => {
          if (e.key === 'Escape' && isOpen) {
            setOpen(false);
            trigger.focus();
          }
        });

        menu.querySelectorAll('a').forEach((link) => {
          link.addEventListener('click', () => setOpen(false));
        });
      }
    }

    document.querySelectorAll('[data-select-service]').forEach((link) => {
      link.addEventListener('click', () => {
        const idx = Number(link.getAttribute('data-select-service'));
        if (!Number.isNaN(idx) && typeof selectServiceExternal === 'function') {
          window.setTimeout(() => selectServiceExternal(idx), 60);
        }
      });
    });
  }

  // ---------- 6c. Scroll-Reactive Floating Dark Glass Header ----------
  function initFloatingHeader() {
    const header = document.querySelector('header');
    if (!header || header.dataset.rsFloatInit === '1') return;
    header.dataset.rsFloatInit = '1';

    const parent = header.parentElement;
    if (!parent) return;

    const initialH = Math.ceil(header.getBoundingClientRect().height) || (window.innerWidth >= 1024 ? 95 : 80);
    const spacer = document.createElement('div');
    spacer.className = 'rs-header-spacer';
    spacer.setAttribute('aria-hidden', 'true');
    spacer.style.height = `${initialH}px`;
    parent.insertBefore(spacer, header);

    // Promote fixed header to root body stacking context so parent overflow/isolate never traps it under lower sections
    if (header.parentElement !== document.body) {
      const skipLink = document.body.querySelector('a.sr-only[href="#main"]');
      if (skipLink && skipLink.parentElement === document.body) {
        skipLink.after(header);
      } else {
        document.body.insertBefore(header, document.body.firstChild);
      }
    }

    header.classList.add('rs-site-header');

    let rafId = 0;
    let lastY = window.scrollY || window.pageYOffset || 0;
    let scrollAccum = 0;
    let isCompact = false;

    function syncSpacerHeight() {
      const y = window.scrollY || window.pageYOffset || 0;
      if (y <= 2) {
        const h = Math.ceil(header.getBoundingClientRect().height);
        if (h > 40) spacer.style.height = `${h}px`;
      } else {
        spacer.style.height = `${window.innerWidth >= 1024 ? 95 : 80}px`;
      }
    }

    function applyScroll() {
      rafId = 0;
      const y = Math.max(0, window.scrollY || window.pageYOffset || 0);
      const delta = y - lastY;
      lastY = y;

      if (y <= 30) {
        isCompact = false;
        scrollAccum = 0;
        header.classList.remove('rs-header-compact', 'rs-header-expanded', 'rs-header-scrolled');
        return;
      }

      // Reset accumulator whenever scroll direction reverses
      if ((delta > 0 && scrollAccum < 0) || (delta < 0 && scrollAccum > 0)) {
        scrollAccum = 0;
      }
      scrollAccum += delta;

      if (y <= 60) {
        isCompact = false;
      } else if (scrollAccum > 12) {
        isCompact = true;
        scrollAccum = 0;
      } else if (scrollAccum < -12) {
        isCompact = false;
        scrollAccum = 0;
      }

      header.classList.toggle('rs-header-compact', isCompact);
      header.classList.toggle('rs-header-expanded', !isCompact);
      header.classList.remove('rs-header-scrolled');
    }

    function onScroll() {
      if (!rafId) rafId = window.requestAnimationFrame(applyScroll);
    }

    applyScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener(
      'resize',
      () => {
        syncSpacerHeight();
        onScroll();
      },
      { passive: true }
    );
  }

  // ---------- 7. FAQ Accordion (Exact fabour.framer.ai/contact Spring Physics) ----------
  function initFaq() {
    const faq = document.getElementById('faq');
    if (!faq) return;
    const buttons = Array.from(faq.querySelectorAll('h3 button'));
    if (!buttons.length) return;

    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Exact Framer spring from fabour.framer.ai/contact FaqAccordion
    const SPRING_K = 200;
    const SPRING_C = 30;
    const SPRING_M = 1;
    const SLIDE_PX = 14;

    const items = buttons.map((btn) => {
      const panelId = btn.getAttribute('aria-controls');
      const panel = panelId ? document.getElementById(panelId) : null;
      const isExpanded = btn.getAttribute('aria-expanded') === 'true';

      let wrap = null;
      if (panel) {
        wrap = document.createElement('div');
        wrap.className = 'rs-faq-panel-wrap';
        panel.parentNode.insertBefore(wrap, panel);
        wrap.appendChild(panel);
        panel.classList.add('rs-faq-answer-inner');
        panel.hidden = false;

        if (isExpanded) {
          wrap.hidden = false;
          wrap.style.height = 'auto';
          panel.style.opacity = '1';
          panel.style.transform = 'translate3d(0, 0, 0)';
        } else {
          wrap.hidden = true;
          wrap.style.height = '0px';
          panel.style.opacity = '0';
          panel.style.transform = `translate3d(0, ${SLIDE_PX}px, 0)`;
        }
      }

      return {
        btn,
        panel,
        wrap,
        expanded: isExpanded,
        progress: isExpanded ? 1 : 0,
        velocity: 0,
        targetHeight: 0,
        rafId: 0,
        lastTs: 0,
      };
    });

    function measureHeight(item) {
      if (!item.panel) return 0;
      const h = item.panel.getBoundingClientRect().height || item.panel.scrollHeight || 0;
      return Math.max(0, h);
    }

    function applyState(item) {
      if (!item.wrap || !item.panel) return;
      const p = Math.max(0, Math.min(1.06, item.progress));
      const clamped = Math.max(0, Math.min(1, p));
      const h = Math.max(0, p * item.targetHeight);
      item.wrap.style.height = `${h.toFixed(2)}px`;
      item.panel.style.opacity = clamped.toFixed(3);
      const y = (1 - p) * SLIDE_PX;
      item.panel.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0)`;
    }

    function finishItem(item) {
      item.rafId = 0;
      item.lastTs = 0;
      item.velocity = 0;
      item.progress = item.expanded ? 1 : 0;
      if (!item.wrap || !item.panel) return;
      if (item.expanded) {
        item.wrap.style.height = 'auto';
        item.panel.style.opacity = '1';
        item.panel.style.transform = 'translate3d(0, 0, 0)';
      } else {
        item.wrap.style.height = '0px';
        item.wrap.hidden = true;
        item.panel.style.opacity = '0';
        item.panel.style.transform = `translate3d(0, ${SLIDE_PX}px, 0)`;
      }
    }

    function setExpanded(item, open) {
      if (item.expanded === open) return;
      item.expanded = open;
      item.btn.setAttribute('aria-expanded', String(open));
      if (!item.wrap || !item.panel) return;

      if (prefersReduced) {
        item.wrap.hidden = !open;
        finishItem(item);
        return;
      }

      if (open) {
        item.wrap.hidden = false;
      }
      // Measure full natural content height cleanly before stepping spring
      const prevH = item.wrap.style.height;
      item.wrap.style.height = 'auto';
      item.targetHeight = measureHeight(item);
      item.wrap.style.height = prevH === 'auto' ? `${item.targetHeight.toFixed(2)}px` : prevH;

      const target = open ? 1 : 0;
      if (item.rafId) {
        window.cancelAnimationFrame(item.rafId);
        item.rafId = 0;
      }
      item.lastTs = 0;

      function step(ts) {
        if (!item.lastTs) item.lastTs = ts;
        const dt = Math.min(0.033, Math.max(0.001, (ts - item.lastTs) / 1000));
        item.lastTs = ts;

        const force = (target - item.progress) * SPRING_K;
        const damping = item.velocity * SPRING_C;
        const accel = (force - damping) / SPRING_M;
        item.velocity += accel * dt;
        item.progress += item.velocity * dt;

        applyState(item);

        if (Math.abs(target - item.progress) < 0.002 && Math.abs(item.velocity) < 0.004) {
          finishItem(item);
        } else {
          item.rafId = window.requestAnimationFrame(step);
        }
      }

      applyState(item);
      item.rafId = window.requestAnimationFrame(step);
    }

    items.forEach((item) => {
      item.btn.addEventListener('click', () => {
        const shouldOpen = !item.expanded;
        items.forEach((other) => {
          if (other === item) {
            setExpanded(other, shouldOpen);
          } else if (other.expanded) {
            setExpanded(other, false);
          }
        });
      });
    });
  }

  // ---------- 8. CTA Email Signup (Preview) ----------
  function initSignupForm() {
    const contact = document.getElementById('contact');
    if (!contact) return;
    const form = contact.querySelector('form');
    const status = contact.querySelector('[role="status"]');
    const input = form ? form.querySelector('input[type="email"]') : null;
    if (!form || !status) return;

    if (input) {
      input.addEventListener('input', () => {
        status.textContent = 'Preview only. This form does not create a subscription.';
      });
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = String(new FormData(form).get('email') || '').trim();
      if (!email) return;
      status.textContent = `${email} added to this preview session. No subscription was made.`;
      form.reset();
    });
  }

  // ---------- 9. Dialog Modal System ----------
  let lastTrigger = null;
  let dialogEl = null;

  function ensureDialog() {
    if (!dialogEl) {
      dialogEl = document.querySelector('dialog[aria-labelledby="dialog-title"]');
    }
    if (!dialogEl) {
      dialogEl = document.createElement('dialog');
      dialogEl.setAttribute('aria-labelledby', 'dialog-title');
      dialogEl.className =
        'm-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-[620px] rounded-xl border border-neutral-700 bg-panel text-white backdrop:bg-black/70';
      document.body.appendChild(dialogEl);
    }
    dialogEl.addEventListener('close', () => {
      dialogEl.innerHTML = '';
      if (lastTrigger && typeof lastTrigger.focus === 'function') lastTrigger.focus();
    });
    dialogEl.addEventListener('click', (e) => {
      if (e.target === dialogEl) dialogEl.close();
    });
    return dialogEl;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function openDialog(state) {
    const dlg = ensureDialog();
    lastTrigger = document.activeElement instanceof HTMLElement ? document.activeElement : null;

    const titles = {
      call: CALL_CTA,
      project: 'Attitude Fashion DNJ',
      blog: 'Studio notes',
      privacy: 'Privacy Policy',
      terms: 'Terms & Condition'
    };

    let body = '';
    if (state.type === 'call') {
      const planBadge = state.plan
        ? `<span class="inline-block w-fit px-3 py-1.5 text-sm leading-none bg-panel text-white border border-neutral-700">${escapeHtml(state.plan)}</span>`
        : '';
      body = `
        <form data-dialog-call-form class="grid gap-4">
          <p class="text-neutral-300">Prepare a short project brief to take to a discovery call. This preview does not send requests or reserve a time.</p>
          ${planBadge}
          <label class="grid gap-1">Name<input name="name" autocomplete="name" class="min-h-11 rounded border border-neutral-600 bg-black/50 px-3 text-white" required /></label>
          <label class="grid gap-1">Work email<input name="email" type="email" autocomplete="email" class="min-h-11 rounded border border-neutral-600 bg-black/50 px-3 text-white" required /></label>
          <label class="grid gap-1">What are you building?<textarea name="details" rows="3" class="rounded border border-neutral-600 bg-black/50 p-3 text-white" required></textarea></label>
          <button class="inline-flex min-h-14 w-fit items-center justify-center rounded gap-2.5 py-1 pl-5 pr-1 text-center font-action font-medium text-[18px] leading-[1.4] transition-colors bg-accent text-white hover:bg-[#0d52d5]" type="submit">
            Prepare brief
            <span class="grid size-12 shrink-0 place-items-center bg-[#0d52d5]"><img alt="" src="${ASSET_BASE}3a08ff8fa49761e1.svg" /></span>
          </button>
        </form>`;
    } else if (state.type === 'project') {
      body = `
        <img alt="Attitude Fashion DNJ project" class="w-full rounded bg-[#eaeaea]" src="${ASSET_BASE}132cbc1c2663d71d.webp" />
        <p class="font-action text-[#a5bfff]">+123% checkout · E-COMMERCE · Dev. · 2026</p>
        <p class="text-neutral-300">A featured e-commerce project focused on the checkout experience.</p>`;
    } else if (state.type === 'blog') {
      body = `
        <article class="grid gap-3">
          <h3 class="font-display font-medium text-2xl leading-[1.2] tracking-[-0.04em]">Proofs by hand</h3>
          <img alt="Studio material study" class="h-[250px] w-full rounded object-cover" src="${ASSET_BASE}65dc87540e2f7018.webp" />
          <p>Every brand we make starts with two colours and a long argument about them. Working through those early choices by hand gives the team something concrete to discuss before a direction gets locked in.</p>
        </article>`;
    } else if (state.type === 'privacy') {
      body = `<p>Read our full <a class="text-[#a5bfff] underline" href="/privacy-policy.html">Privacy Policy</a>. For any privacy questions, email <a class="text-[#a5bfff] underline" href="mailto:hello@ransovieitagency.com">hello@ransovieitagency.com</a>.</p>`;
    } else if (state.type === 'terms') {
      body = `<p>Read our full <a class="text-[#a5bfff] underline" href="/terms.html">Terms &amp; Conditions</a>. For any questions, email <a class="text-[#a5bfff] underline" href="mailto:hello@ransovieitagency.com">hello@ransovieitagency.com</a>.</p>`;
    }

    dlg.innerHTML = `
      <div class="grid gap-5 p-5 sm:p-8">
        <div class="flex items-start justify-between gap-3">
          <h2 id="dialog-title" class="font-display font-medium text-2xl leading-[1.2] tracking-[-0.04em] pt-2">${escapeHtml(titles[state.type] || CALL_CTA)}</h2>
          <button autofocus type="button" data-dialog-close class="grid size-11 shrink-0 place-items-center rounded border border-neutral-600 text-2xl hover:bg-neutral-800" aria-label="Close dialog">×</button>
        </div>
        ${body}
      </div>`;

    const closeBtn = dlg.querySelector('[data-dialog-close]');
    if (closeBtn) closeBtn.addEventListener('click', () => dlg.close());

    const form = dlg.querySelector('[data-dialog-call-form]');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const fd = new FormData(form);
        const brief = `Discovery call brief\nName: ${fd.get('name')}\nEmail: ${fd.get('email')}${state.plan ? `\nPlan: ${state.plan}` : ''}\n\n${fd.get('details')}`;
        const wrap = dlg.firstElementChild;
        if (!wrap) return;
        form.outerHTML = `
          <p role="status">Your brief is ready to download. Nothing was sent or booked.</p>
          <pre class="rounded bg-black/50 p-4 font-sans text-base whitespace-pre-wrap wrap-anywhere">${escapeHtml(brief)}</pre>
          <div class="flex flex-wrap items-center gap-3">
            <button type="button" data-download-brief class="inline-flex min-h-14 w-fit items-center justify-center rounded gap-2.5 py-1 px-5 text-center font-action font-medium text-[18px] leading-[1.4] transition-colors bg-accent text-white hover:bg-[#0d52d5]">Download brief</button>
            <button type="button" data-reset-brief class="min-h-11 underline">Start a new brief</button>
          </div>`;
        const dlBtn = wrap.querySelector('[data-download-brief]');
        if (dlBtn) {
          dlBtn.addEventListener('click', () => {
            const url = URL.createObjectURL(new Blob([brief], { type: 'text/plain' }));
            const a = document.createElement('a');
            a.href = url;
            a.download = 'discovery-brief.txt';
            a.click();
            window.setTimeout(() => URL.revokeObjectURL(url), 1000);
          });
        }
        const resetBtn = wrap.querySelector('[data-reset-brief]');
        if (resetBtn) {
          resetBtn.addEventListener('click', () => openDialog(state));
        }
        enhanceButtonsIn(wrap);
      });
    }

    enhanceButtonsIn(dlg);
    if (!dlg.open) dlg.showModal();
  }

  function initDialogTriggers() {
    document.querySelectorAll('button').forEach((btn) => {
      const text = (btn.textContent || '').trim();
      const aria = btn.getAttribute('aria-label') || '';
      if (text === CALL_CTA || text === 'Contact Us') {
        if (!btn.closest('#pricing')) {
          btn.addEventListener('click', () => openDialog({ type: 'call' }));
        }
      } else if (text === 'Blog') {
        btn.addEventListener('click', () => openDialog({ type: 'blog' }));
      } else if (text === 'Privacy Policy') {
        btn.addEventListener('click', () => { window.location.href = '/privacy-policy.html'; });
      } else if (text === 'Terms & Condition' || text === 'Terms & Conditions') {
        btn.addEventListener('click', () => { window.location.href = '/terms.html'; });
      } else if (aria === 'View Attitude Fashion DNJ case study') {
        btn.addEventListener('click', () => openDialog({ type: 'project' }));
      }
    });
  }

  // ---------- 10. Mobile Navigation Full-Screen Drawer (Matches Reference Design) ----------
  function initMobileNav() {
    const header = document.querySelector('header');
    if (!header) return;
    const toggleBtn = header.querySelector('button[aria-controls="mobile-navigation"]');
    if (!toggleBtn || toggleBtn.dataset.rsMobInit === '1') return;
    toggleBtn.dataset.rsMobInit = '1';

    toggleBtn.className = 'rs-mob-hamburger lg:hidden';
    toggleBtn.setAttribute('aria-label', 'Open menu');
    toggleBtn.innerHTML =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true">' +
      '<line x1="3" y1="6" x2="21" y2="6"/>' +
      '<line x1="9" y1="12" x2="21" y2="12"/>' +
      '<line x1="3" y1="18" x2="15" y2="18"/>' +
      '</svg>';

    const MOBILE_SERVICES = [
      ['Web development', '/services.html#web-development'],
      ['AI automation', '/services.html#ai-automation'],
      ['App development', '/services.html#app-development'],
      ['Motion graphics', '/services.html#motion-graphics'],
      ['UI/UX design', '/services.html#ui-ux-design'],
      ['API integration', '/services.html#api-integration']
    ];

    const CHEVRON_RIGHT =
      '<svg class="rs-mob-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>';
    const CHEVRON_DOWN =
      '<svg class="rs-mob-chevron rs-mob-chevron--down" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';

    let mobileNav = document.getElementById('mobile-navigation');
    if (!mobileNav) {
      mobileNav = document.createElement('nav');
      mobileNav.id = 'mobile-navigation';
    }

    // Mount directly on document.body so header transform/backdrop-filter never traps fixed overlay
    if (mobileNav.parentElement !== document.body) {
      document.body.appendChild(mobileNav);
    }

    mobileNav.setAttribute('aria-label', 'Mobile navigation');
    mobileNav.setAttribute('role', 'dialog');
    mobileNav.setAttribute('aria-modal', 'true');
    mobileNav.className = 'rs-mob-drawer lg:hidden';
    mobileNav.hidden = true;
    mobileNav.setAttribute('data-open', 'false');

    const currentPath = (window.location.pathname || '/').replace(/\/index\.html$/, '/') || '/';
    const isCurrent = (href) => {
      const clean = href.replace(/\/index\.html$/, '/') || '/';
      return clean === currentPath;
    };

    const serviceItemsHtml = MOBILE_SERVICES.map(
      ([label, href]) => `<a href="${href}" class="rs-mob-sublink">${label}</a>`
    ).join('');

    const navItemHtml = (label, href) =>
      `<a href="${href}" class="rs-mob-row"${isCurrent(href) ? ' aria-current="page"' : ''}><span>${label}</span>${CHEVRON_RIGHT}</a>`;

    mobileNav.innerHTML =
      `<div class="rs-mob-inner">` +
      `<div class="rs-mob-top">` +
      `<a href="/" class="rs-mob-brand" aria-label="RanSovie home">` +
      `<img src="${ASSET_BASE}d6873f06d4083483.svg" alt="RanSovie" width="44" height="44" />` +
      `</a>` +
      `<button type="button" class="rs-mob-close" data-mob-close aria-label="Close menu">` +
      `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>` +
      `</button>` +
      `</div>` +
      `<div class="rs-mob-list">` +
      navItemHtml('Home', '/') +
      `<div class="rs-mob-service-wrap" data-mob-service-open="false">` +
      `<button type="button" class="rs-mob-row rs-mob-row--btn" data-mob-service-toggle aria-expanded="false" aria-controls="rs-mob-services-panel">` +
      `<span>Service</span>${CHEVRON_DOWN}` +
      `</button>` +
      `<div id="rs-mob-services-panel" class="rs-mob-subpanel" aria-hidden="true">` +
      `<div class="rs-mob-subgrid">${serviceItemsHtml}</div>` +
      `</div>` +
      `</div>` +
      navItemHtml('Project', '/portfolio.html') +
      navItemHtml('About', '/about.html') +
      navItemHtml('Contact', '/contact.html') +
      `</div>` +
      `<div class="rs-mob-bottom">` +
      `<button type="button" data-mobile-call class="rs-mob-cta">` +
      `<span>${CALL_CTA}</span>` +
      `<span class="rs-mob-cta-icon"><img alt="" src="${ASSET_BASE}3a08ff8fa49761e1.svg" /></span>` +
      `</button>` +
      `<div class="rs-mob-socials" aria-label="Social links">` +
      `<a href="https://www.facebook.com/profile.php?id=61595368688854" target="_blank" rel="noopener noreferrer" class="rs-mob-social" aria-label="Facebook">` +
      `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M14 8h-1.2a2.2 2.2 0 0 0-2.2 2.2V21"/><path d="M8.8 13.5H14"/></svg>` +
      `</a>` +
      `<a href="/contact.html" class="rs-mob-social" aria-label="LinkedIn">` +
      `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M8 11v5"/><path d="M8 8v.01"/><path d="M12 16v-5"/><path d="M16 16v-3a2 2 0 1 0-4 0"/></svg>` +
      `</a>` +
      `<a href="https://x.com/RanSovieItAge" target="_blank" rel="noopener noreferrer" class="rs-mob-social" aria-label="X (Twitter)">` +
      `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>` +
      `</a>` +
      `<a href="/contact.html" class="rs-mob-social" aria-label="Instagram">` +
      `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="3.6"/><circle cx="17.2" cy="6.8" r="0.8" fill="currentColor" stroke="none"/></svg>` +
      `</a>` +
      `</div>` +
      `</div>` +
      `</div>`;

    const serviceWrap = mobileNav.querySelector('[data-mob-service-open]');
    const serviceToggle = mobileNav.querySelector('[data-mob-service-toggle]');
    const servicePanel = mobileNav.querySelector('#rs-mob-services-panel');
    const closeBtn = mobileNav.querySelector('[data-mob-close]');
    const callBtn = mobileNav.querySelector('[data-mobile-call]');

    let prevOverflow = '';
    function setServiceOpen(isOpen) {
      if (!serviceWrap || !serviceToggle || !servicePanel) return;
      serviceWrap.setAttribute('data-mob-service-open', String(isOpen));
      serviceToggle.setAttribute('aria-expanded', String(isOpen));
      servicePanel.setAttribute('aria-hidden', String(!isOpen));
    }

    function openDrawer() {
      if (!mobileNav.hidden && mobileNav.getAttribute('data-open') === 'true') return;
      prevOverflow = document.documentElement.style.overflow;
      document.documentElement.style.overflow = 'hidden';
      mobileNav.hidden = false;
      toggleBtn.setAttribute('aria-expanded', 'true');
      window.requestAnimationFrame(() => {
        mobileNav.setAttribute('data-open', 'true');
      });
      if (closeBtn) closeBtn.focus({ preventScroll: true });
    }

    function closeDrawer(restoreFocus) {
      if (mobileNav.hidden) return;
      mobileNav.setAttribute('data-open', 'false');
      toggleBtn.setAttribute('aria-expanded', 'false');
      document.documentElement.style.overflow = prevOverflow;
      window.setTimeout(() => {
        if (mobileNav.getAttribute('data-open') === 'false') {
          mobileNav.hidden = true;
        }
      }, 240);
      if (restoreFocus) toggleBtn.focus({ preventScroll: true });
    }

    toggleBtn.addEventListener('click', () => {
      if (mobileNav.hidden) {
        openDrawer();
      } else {
        closeDrawer(true);
      }
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', () => closeDrawer(true));
    }

    if (serviceToggle) {
      serviceToggle.addEventListener('click', () => {
        const openNow = serviceWrap.getAttribute('data-mob-service-open') === 'true';
        setServiceOpen(!openNow);
      });
    }

    mobileNav.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        closeDrawer(false);
      });
    });

    if (callBtn) {
      callBtn.addEventListener('click', () => {
        closeDrawer(false);
        window.setTimeout(() => openDialog({ type: 'call' }), 80);
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !mobileNav.hidden) {
        closeDrawer(true);
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth >= 1024 && !mobileNav.hidden) {
        mobileNav.setAttribute('data-open', 'false');
        mobileNav.hidden = true;
        toggleBtn.setAttribute('aria-expanded', 'false');
        document.documentElement.style.overflow = prevOverflow;
      }
    });
  }


  // ---------- 12. Endless Non-Stop Live Typing Code Editor (Starts Empty, Bigger Font, Never Stops) ----------
  function initHeroLiveCoding() {
    const panel = document.querySelector('#hero-preview [data-node-id="0:633"]');
    if (!panel) return;
    const pre = panel.querySelector('pre');
    const code = pre ? pre.querySelector('code') : null;
    if (!pre || !code) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // Parse existing syntax-highlighted lines from Figma mockup, skipping "\n" separator spans
    const rawLineEls = Array.from(code.children).filter(
      (el) => !(el.children.length === 0 && (el.textContent || '') === '\n')
    );
    const baseLines = rawLineEls.map((lineEl) => {
      const tokens = [];
      lineEl.childNodes.forEach((node) => {
        if (node.nodeType === 3) {
          const text = (node.textContent || '').replace(/\r?\n/g, '');
          if (text) tokens.push({ text, color: null });
        } else if (node.nodeType === 1) {
          const text = (node.textContent || '').replace(/\r?\n/g, '');
          const color = node.style ? node.style.color : null;
          if (text) tokens.push({ text, color });
        }
      });
      return tokens;
    });

    // Helper for syntax-highlighted extra RanSovie IT engineering lines
    const t = (text, color) => ({ text, color: color || '#e1e5ee' });
    const KW = '#c792ea';
    const FN = '#82aaff';
    const STR = '#c3e88d';
    const NUM = '#f78c6c';
    const TYP = '#ffcb6b';
    const CM = '#697098';
    const OP = '#89ddff';

    const extraLines = [
      [],
      [t('// RanSovie IT — Real-Time WebGL & API Engine', CM)],
      [t('import', KW), t(' { createEngine, ShaderPass } '), t('from', KW), t(" '@ransovie/core'", STR), t(';')],
      [t('import', KW), t(' type { ServiceConfig, MetricsPayload } '), t('from', KW), t(" './types'", STR), t(';')],
      [],
      [t('export const', KW), t(' studioConfig: '), t('ServiceConfig', TYP), t(' = {')],
      [t('  brand: '), t("'RanSovie IT'", STR), t(',')],
      [t('  targetUptime: '), t('99.99', NUM), t(',')],
      [t('  lighthouseGoal: '), t('98', NUM), t(',')],
      [t('  regions: ['), t("'global-edge'", STR), t(', '), t("'asia-south1'", STR), t(', '), t("'us-central1'", STR), t('],')],
      [t('};')],
      [],
      [t('export async function', KW), t(' '), t('deployPlatform', FN), t('(projectId: '), t('string', TYP), t(') {')],
      [t('  const', KW), t(' engine = '), t('createEngine', FN), t('({')],
      [t('    antialias: '), t('true', NUM), t(',')],
      [t('    particleBudget: '), t('4200', NUM), t(',')],
      [t('    smoothDamping: '), t('0.92', NUM), t(',')],
      [t('  });')],
      [t('  const', KW), t(' pipeline = '), t('await', KW), t(' engine.'), t('compilePass', FN), t('('), t('ShaderPass', TYP), t('.morph);')],
      [t('  '), t('return', KW), t(' { projectId, status: '), t("'LIVE'", STR), t(', latencyMs: '), t('14', NUM), t(', pipeline };')],
      [t('}')],
      [],
      [t('// Automated API Gateway & Webhook Sync', CM)],
      [t('export async function', KW), t(' '), t('syncClientMetrics', FN), t('(data: '), t('MetricsPayload', TYP), t(') {')],
      [t('  const', KW), t(' res = '), t('await', KW), t(' '), t('fetch', FN), t('('), t("'/api/v2/telemetry'", STR), t(', {')],
      [t('    method: '), t("'POST'", STR), t(',')],
      [t('    headers: { '), t("'Content-Type'", STR), t(': '), t("'application/json'", STR), t(' },')],
      [t('    body: JSON.'), t('stringify', FN), t('({ ...data, agency: '), t("'RanSovie IT'", STR), t(' }),')],
      [t('  });')],
      [t('  '), t('if', KW), t(' (!res.ok) '), t('throw new', KW), t(' '), t('Error', TYP), t('('), t("'Sync failed'", STR), t(');')],
      [t('  '), t('return', KW), t(' res.'), t('json', FN), t('();')],
      [t('}')],
      [],
      [t('/* Responsive Glassmorphic Grid System */', CM)],
      [t('.rs-hero-split', FN), t(' { ')],
      [t('  display', OP), t(': grid; '), t('grid-template-columns', OP), t(': '), t('1fr', NUM), t(';')],
      [t('  will-change', OP), t(': clip-path; '), t('transform', OP), t(': translateZ('), t('0', NUM), t(');')],
      [t('}')],
      [t('.rs-motion-card:hover', FN), t(' {')],
      [t('  border-color', OP), t(': rgba('), t('19', NUM), t(', '), t('91', NUM), t(', '), t('226', NUM), t(', '), t('0.65', NUM), t(');')],
      [t('  box-shadow', OP), t(': '), t('0 24px 64px', NUM), t(' rgba('), t('19', NUM), t(', '), t('91', NUM), t(', '), t('226', NUM), t(', '), t('0.18', NUM), t(');')],
      [t('}')],
      [],
      [t('// Continuous 60fps Particle Interpolation Loop', CM)],
      [t('export function', KW), t(' '), t('lerpMorph', FN), t('(current: '), t('number', TYP), t(', target: '), t('number', TYP), t(', dt: '), t('number', TYP), t(') {')],
      [t('  const', KW), t(' alpha = '), t('1', NUM), t(' - Math.'), t('exp', FN), t('(-dt * '), t('11.0', NUM), t(');')],
      [t('  '), t('return', KW), t(' current + (target - current) * alpha;')],
      [t('}')],
      [],
    ];

    const lines = baseLines.concat(extraLines);
    if (!lines.length) return;

    // Clear immediately so zero code is pre-shown before typing begins
    code.innerHTML = '';
    panel.classList.add('rs-code-panel-live');
    pre.classList.add('rs-code-pre-live');
    pre.style.opacity = '1';
    pre.style.transform = 'translate3d(0, 0, 0)';

    const caret = document.createElement('span');
    caret.className = 'rs-code-caret';
    caret.setAttribute('aria-hidden', 'true');

    let lineIdx = 0;
    let tokIdx = 0;
    let charIdx = 0;
    let activeRow = null;
    let typedSpan = null;
    let timerId = 0;
    const MAX_ROWS = 80;
    const mqDesktop = window.matchMedia('(min-width: 48rem)');

    function createRow(isActive) {
      const row = document.createElement('span');
      row.className = isActive ? 'rs-code-line-row rs-code-active-line' : 'rs-code-line-row';
      code.appendChild(row);
      return row;
    }

    function updateScroll() {
      if (!activeRow) return;
      const visibleHeight = mqDesktop.matches ? 900 : 650;
      const cursorBottom = activeRow.offsetTop + activeRow.offsetHeight;
      const targetOffset = cursorBottom > visibleHeight - 120 ? cursorBottom - (visibleHeight - 120) : 0;
      pre.style.transform = `translate3d(0, ${-targetOffset}px, 0)`;
    }

    // Trim far-off top rows so DOM stays lightweight forever while never jumping visibly
    function trimOldRows() {
      const children = code.children;
      if (children.length <= MAX_ROWS) return;
      const removeCount = children.length - MAX_ROWS;
      const prevTransition = pre.style.transition;
      pre.style.transition = 'none';
      for (let i = 0; i < removeCount; i++) {
        if (code.firstChild) code.removeChild(code.firstChild);
      }
      updateScroll();
      void pre.offsetHeight;
      pre.style.transition = prevTransition;
    }

    syncCodeSplitLayout = updateScroll;

    function startLine() {
      trimOldRows();
      activeRow = createRow(true);
      activeRow.appendChild(caret);
      typedSpan = null;
      tokIdx = 0;
      charIdx = 0;
      updateScroll();
    }

    function step() {
      // Seamless endless loop: never stops, never pauses, never fades to blank
      if (lineIdx >= lines.length) {
        lineIdx = 0;
        startLine();
        timerId = window.setTimeout(step, 24);
        return;
      }

      const lineTokens = lines[lineIdx];

      if (!lineTokens.length || tokIdx >= lineTokens.length) {
        if (activeRow) activeRow.className = 'rs-code-line-row';
        lineIdx++;
        startLine();
        timerId = window.setTimeout(step, 22);
        return;
      }

      const tok = lineTokens[tokIdx];
      const isLeadingSpaces = tokIdx === 0 && tok.text.trim() === '' && charIdx === 0;
      const chunkLen = isLeadingSpaces ? tok.text.length : Math.min(3, tok.text.length - charIdx);
      const slice = tok.text.slice(charIdx, charIdx + chunkLen);

      if (!typedSpan) {
        typedSpan = document.createElement('span');
        if (tok.color) typedSpan.style.color = tok.color;
        activeRow.insertBefore(typedSpan, caret);
      }
      typedSpan.textContent += slice;
      charIdx += chunkLen;

      if (charIdx >= tok.text.length) {
        tokIdx++;
        charIdx = 0;
        typedSpan = null;
      }

      const ch = slice[slice.length - 1] || '';
      let delay = 12 + Math.random() * 8;
      if (ch === ';' || ch === '{' || ch === '}') delay = 28;
      else if (ch === '>') delay = 20;
      else if (isLeadingSpaces) delay = 8;

      timerId = window.setTimeout(step, delay);
    }

    startLine();
    timerId = window.setTimeout(step, 100);
    void timerId;
  }

  // ---------- 13. Backend-Ready Scroll-Triggered Stats Counter (0 → target) ----------
  function initStatsCounter() {
    const group = document.querySelector('[data-stats-group]');
    if (!group) return;
    const items = Array.from(group.querySelectorAll('[data-metric-key]'));
    if (!items.length) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const rafIds = new WeakMap();
    let hasTriggered = false;

    function formatValue(val, el) {
      const decimals = Math.max(0, Number(el.getAttribute('data-count-decimals') || '0') || 0);
      const prefix = el.getAttribute('data-count-prefix') || '';
      const suffix = el.getAttribute('data-count-suffix') || '';
      const formatted = decimals > 0 ? val.toFixed(decimals) : String(Math.round(val));
      return `${prefix}${formatted}${suffix}`;
    }

    function getTarget(el) {
      const raw = Number(el.getAttribute('data-count-to'));
      return Number.isFinite(raw) ? raw : 0;
    }

    function animateEl(el, fromVal, toVal, durationMs, delayMs) {
      const prevRaf = rafIds.get(el);
      if (prevRaf) window.cancelAnimationFrame(prevRaf);

      if (prefersReduced || durationMs <= 0) {
        el.textContent = formatValue(toVal, el);
        el.setAttribute('data-current-value', String(toVal));
        return;
      }

      const startAt = performance.now() + (delayMs || 0);
      el.textContent = formatValue(fromVal, el);
      el.setAttribute('data-current-value', String(fromVal));

      function tick(now) {
        if (now < startAt) {
          rafIds.set(el, window.requestAnimationFrame(tick));
          return;
        }
        const t = Math.min(1, (now - startAt) / durationMs);
        const eased = 1 - Math.pow(1 - t, 4); // smooth easeOutQuart
        const current = fromVal + (toVal - fromVal) * eased;
        el.textContent = formatValue(current, el);
        el.setAttribute('data-current-value', String(current));
        if (t < 1) {
          rafIds.set(el, window.requestAnimationFrame(tick));
        } else {
          el.textContent = formatValue(toVal, el);
          el.setAttribute('data-current-value', String(toVal));
          rafIds.delete(el);
        }
      }

      rafIds.set(el, window.requestAnimationFrame(tick));
    }

    function triggerCountAll() {
      hasTriggered = true;
      items.forEach((el, idx) => {
        const target = getTarget(el);
        animateEl(el, 0, target, 1600, idx * 90);
      });
    }

    // Initialize at 0 before first scroll-in so counting starts cleanly from 0 once
    if (!prefersReduced) {
      items.forEach((el) => {
        el.textContent = formatValue(0, el);
        el.setAttribute('data-current-value', '0');
      });
    }

    if (window.IntersectionObserver && !prefersReduced) {
      const io = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting) && !hasTriggered) {
            triggerCountAll();
            io.disconnect();
          }
        },
        { threshold: 0.2 }
      );
      io.observe(group);
    } else {
      triggerCountAll();
    }

    // Public backend hook: call window.__rsUpdateStats({ products_shipped: 72, ... })
    function applyMetrics(payload) {
      if (!payload || typeof payload !== 'object') return;
      items.forEach((el, idx) => {
        const key = el.getAttribute('data-metric-key');
        if (!key || !(key in payload)) return;
        const entry = payload[key];
        let nextVal;
        if (entry && typeof entry === 'object') {
          nextVal = Number(entry.value);
          if (typeof entry.prefix === 'string') el.setAttribute('data-count-prefix', entry.prefix);
          if (typeof entry.suffix === 'string') el.setAttribute('data-count-suffix', entry.suffix);
          if (Number.isFinite(entry.decimals)) el.setAttribute('data-count-decimals', String(entry.decimals));
        } else {
          nextVal = Number(entry);
        }
        if (!Number.isFinite(nextVal)) return;
        el.setAttribute('data-count-to', String(nextVal));
        if (hasTriggered || prefersReduced) {
          const cur = Number(el.getAttribute('data-current-value'));
          animateEl(el, Number.isFinite(cur) ? cur : 0, nextVal, 900, idx * 60);
        }
      });
    }

    window.__rsUpdateStats = applyMetrics;

    // Optional automatic fetch when data-stats-endpoint is wired to a backend URL later
    const endpoint = (group.getAttribute('data-stats-endpoint') || '').trim();
    if (endpoint && typeof window.fetch === 'function') {
      window.fetch(endpoint, { headers: { Accept: 'application/json' } })
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => { if (data) applyMetrics(data); })
        .catch(() => {});
    }
  }

  // ---------- 14. Why RanSovie Bento Grid (Figma Make Synchronized Loops + Endless Toggles) ----------
  function initWhyBento() {
    const section = document.getElementById('why-choose-us');
    if (!section) return;

    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // 0. Viewport & tab visibility playback control for all 4 cards
    const playListeners = new Set();
    let inView = !window.IntersectionObserver;
    let isPlaying = !prefersReduced && inView && !document.hidden;
    section.setAttribute('data-why-playing', String(isPlaying));

    function updatePlayingState() {
      const next = !prefersReduced && inView && !document.hidden;
      if (next === isPlaying) return;
      isPlaying = next;
      section.setAttribute('data-why-playing', String(isPlaying));
      playListeners.forEach((fn) => fn(isPlaying));
    }

    if (window.IntersectionObserver && !prefersReduced) {
      const sectionIo = new IntersectionObserver(
        (entries) => {
          inView = entries.some((e) => e.isIntersecting);
          updatePlayingState();
        },
        { threshold: 0.1 }
      );
      sectionIo.observe(section);
    }

    if (!prefersReduced) {
      document.addEventListener('visibilitychange', updatePlayingState);
    }

    // 1. Inject Card 3 dashed road and transfer beam + keep aligned on resize
    const pixelStage = section.querySelector('.rs-why-pixel-stage');
    const compare = section.querySelector('.rs-why-compare');
    const checkBadge = compare ? compare.querySelector('.rs-why-check-badge') : null;
    if (compare && checkBadge) {
      const legacyOrigin = compare.querySelector('.rs-why-transfer-origin');
      if (legacyOrigin) legacyOrigin.remove();

      let roadSvg = compare.querySelector('.rs-why-compare-road-svg');
      if (!roadSvg) {
        roadSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        roadSvg.setAttribute('class', 'rs-why-compare-road-svg');
        roadSvg.setAttribute('aria-hidden', 'true');
        const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        line.setAttribute('stroke', 'rgba(255, 255, 255, 0.28)');
        line.setAttribute('stroke-width', '1.25');
        line.setAttribute('stroke-dasharray', '4 4');
        roadSvg.appendChild(line);
        compare.insertBefore(roadSvg, compare.firstChild);
      }

      if (!compare.querySelector('.rs-why-transfer-beam')) {
        const beam = document.createElement('span');
        beam.className = 'rs-why-transfer-beam';
        beam.setAttribute('aria-hidden', 'true');
        compare.insertBefore(beam, checkBadge);
      }

      const figmaCard = compare.querySelector('.rs-why-mock-figma');
      const liveCard = compare.querySelector('.rs-why-mock-live');
      const roadLine = roadSvg.querySelector('line');

      const measureCompareRoad = () => {
        if (!figmaCard || !liveCard || !roadLine) return;
        const cRect = compare.getBoundingClientRect();
        const fRect = figmaCard.getBoundingClientRect();
        const lRect = liveCard.getBoundingClientRect();
        if (!cRect.width || !fRect.width || !lRect.width) return;

        const isHorizontal = lRect.left > fRect.right + 8;
        if (isHorizontal) {
          const midY = (fRect.top + fRect.bottom) / 2 - cRect.top;
          const xDashStart = fRect.right - cRect.left + 1.5;
          const xOrigin = fRect.right - cRect.left + 3;
          const xEnd = lRect.left - cRect.left - 1;
          const len = Math.max(12, xEnd - xOrigin);

          roadLine.setAttribute('x1', xDashStart.toFixed(1));
          roadLine.setAttribute('y1', midY.toFixed(1));
          roadLine.setAttribute('x2', xEnd.toFixed(1));
          roadLine.setAttribute('y2', midY.toFixed(1));

          compare.style.setProperty('--rs-road-x1', `${xOrigin.toFixed(1)}px`);
          compare.style.setProperty('--rs-road-y1', `${midY.toFixed(1)}px`);
          compare.style.setProperty('--rs-road-len', `${len.toFixed(1)}px`);

          if (pixelStage) {
            const sRect = pixelStage.getBoundingClientRect();
            if (sRect.width && sRect.height) {
              const gTop = Math.max(14, fRect.top - sRect.top - 22);
              const gBottom = Math.min(sRect.height - 26, fRect.bottom - sRect.top + 14);
              const gLeft = Math.max(16, fRect.left - sRect.left - 24);
              const gRight = Math.min(sRect.width - 16, lRect.right - sRect.left + 24);
              pixelStage.style.setProperty('--rs-px-top', `${gTop.toFixed(1)}px`);
              pixelStage.style.setProperty('--rs-px-bottom', `${gBottom.toFixed(1)}px`);
              pixelStage.style.setProperty('--rs-px-left', `${gLeft.toFixed(1)}px`);
              pixelStage.style.setProperty('--rs-px-right', `${gRight.toFixed(1)}px`);
              pixelStage.setAttribute('data-rs-grid-ready', 'true');
            }
          }
        } else {
          const midX = (fRect.left + fRect.right) / 2 - cRect.left;
          const yDashStart = fRect.bottom - cRect.top + 1.5;
          const yOrigin = fRect.bottom - cRect.top + 3;
          const yEnd = lRect.top - cRect.top - 1;
          const len = Math.max(12, yEnd - yOrigin);

          roadLine.setAttribute('x1', midX.toFixed(1));
          roadLine.setAttribute('y1', yDashStart.toFixed(1));
          roadLine.setAttribute('x2', midX.toFixed(1));
          roadLine.setAttribute('y2', yEnd.toFixed(1));

          compare.style.setProperty('--rs-road-x1', `${midX.toFixed(1)}px`);
          compare.style.setProperty('--rs-road-y1', `${yOrigin.toFixed(1)}px`);
          compare.style.setProperty('--rs-road-len', `${len.toFixed(1)}px`);
          if (pixelStage) {
            pixelStage.removeAttribute('data-rs-grid-ready');
          }
        }
      };

      measureCompareRoad();
      window.addEventListener('resize', measureCompareRoad, { passive: true });
      if (window.ResizeObserver) {
        const cro = new ResizeObserver(measureCompareRoad);
        cro.observe(compare);
        if (pixelStage) cro.observe(pixelStage);
      }
    }

    // 2. Build endless upward scroll loop for AI-assisted checklist while keeping interactive toggle sync
    const aiPanel = section.querySelector('.rs-why-ai-panel');
    if (aiPanel && aiPanel.dataset.rsLoopInit !== '1') {
      aiPanel.dataset.rsLoopInit = '1';
      const origRows = Array.from(aiPanel.querySelectorAll('.rs-why-toggle-row'));
      if (origRows.length > 0) {
        const viewport = document.createElement('div');
        viewport.className = 'rs-why-ai-viewport';
        const track = document.createElement('div');
        track.className = 'rs-why-ai-track';

        const groupA = document.createElement('div');
        groupA.className = 'rs-why-ai-group';
        origRows.forEach((btn, idx) => {
          btn.dataset.rsToggleIdx = String(idx);
          groupA.appendChild(btn);
        });

        const groupB = document.createElement('div');
        groupB.className = 'rs-why-ai-group';
        groupB.setAttribute('aria-hidden', 'true');
        origRows.forEach((btn, idx) => {
          const copy = btn.cloneNode(true);
          copy.dataset.rsToggleIdx = String(idx);
          copy.setAttribute('tabindex', '-1');
          groupB.appendChild(copy);
        });

        track.appendChild(groupA);
        track.appendChild(groupB);
        viewport.appendChild(track);
        aiPanel.appendChild(viewport);
      }
    }

    // Keep original and cloned toggle rows synchronized on click
    const allToggles = Array.from(section.querySelectorAll('.rs-why-toggle-row'));
    allToggles.forEach((btn) => {
      if (btn.dataset.rsToggleBound === '1') return;
      btn.dataset.rsToggleBound = '1';
      btn.addEventListener('click', () => {
        const nextChecked = !(btn.getAttribute('aria-checked') === 'true');
        const idx = btn.dataset.rsToggleIdx;
        if (idx !== undefined) {
          section
            .querySelectorAll(`.rs-why-toggle-row[data-rs-toggle-idx="${idx}"]`)
            .forEach((peer) => peer.setAttribute('aria-checked', String(nextChecked)));
        } else {
          btn.setAttribute('aria-checked', String(nextChecked));
        }
      });
    });

    // 3. Card 1: Performance & SEO — 4.6s Figma Make continuous cycle (95 -> 61 -> 95)
    const arc = section.querySelector('.rs-why-gauge-arc');
    const numEl = section.querySelector('.rs-why-gauge-num');
    if (arc && numEl) {
      const TARGET = 95;
      const DIP = 61;
      const CYCLE_MS = 4600;
      const CIRC = 2 * Math.PI * 60; // r=60 -> 376.99

      arc.style.transition = 'none';
      arc.style.strokeDasharray = String(CIRC.toFixed(2));

      function renderGaugeScore(score) {
        const offset = CIRC * (1 - score / 100);
        arc.style.strokeDashoffset = String(offset.toFixed(2));
        numEl.textContent = String(Math.round(score));
      }

      function easeInOutQuad(t) {
        return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      }

      if (prefersReduced) {
        renderGaugeScore(TARGET);
      } else {
        let gaugeRaf = 0;
        let elapsedMs = 0;
        let lastStamp = 0;
        let lastShown = -1;

        function tickGauge(now) {
          gaugeRaf = 0;
          if (!isPlaying) return;
          if (lastStamp) {
            elapsedMs = (elapsedMs + Math.min(64, now - lastStamp)) % CYCLE_MS;
          }
          lastStamp = now;

          const u = elapsedMs / CYCLE_MS;
          let score = TARGET;
          if (u < 0.3) {
            score = TARGET - (TARGET - DIP) * easeInOutQuad(u / 0.3);
          } else if (u < 0.79) {
            score = DIP + (TARGET - DIP) * easeInOutQuad((u - 0.3) / 0.49);
          }

          const offset = CIRC * (1 - score / 100);
          arc.style.strokeDashoffset = String(offset.toFixed(2));
          const rounded = Math.round(score);
          if (rounded !== lastShown) {
            lastShown = rounded;
            numEl.textContent = String(rounded);
          }

          gaugeRaf = window.requestAnimationFrame(tickGauge);
        }

        function syncGaugePlayback(playing) {
          if (playing) {
            if (!gaugeRaf) {
              lastStamp = performance.now();
              gaugeRaf = window.requestAnimationFrame(tickGauge);
            }
          } else if (gaugeRaf) {
            window.cancelAnimationFrame(gaugeRaf);
            gaugeRaf = 0;
            lastStamp = 0;
          }
        }

        renderGaugeScore(TARGET);
        playListeners.add(syncGaugePlayback);
        if (isPlaying) syncGaugePlayback(true);
      }
    }

    initScalableArchPulse(section, {
      isPlaying: () => isPlaying,
      onPlayChange: (fn) => playListeners.add(fn)
    });
  }

  // ---------- 14b. Scalable Architecture: 3.8s Signal-to-API-to-Core-to-Ring Cycle ----------
  function initScalableArchPulse(section, playback) {
    const stage = section.querySelector('.rs-why-arch-stage');
    const core = stage ? stage.querySelector('.rs-why-arch-core') : null;
    if (!stage || !core || stage.dataset.rsPulseInit === '1') return;
    stage.dataset.rsPulseInit = '1';

    const canvas = document.createElement('canvas');
    canvas.className = 'rs-why-arch-pulse-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    stage.insertBefore(canvas, stage.firstChild);

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const apiPill = stage.querySelector('.rs-why-api-pill');
    const busEl = stage.querySelector('.rs-why-arch-bus');
    const nodes = Array.from(stage.querySelectorAll('.rs-why-arch-node'));
    const dots = nodes.map((n) => n.querySelector('.rs-why-arch-dot'));
    const radarRingEls = Array.from(stage.querySelectorAll('.rs-why-radar-ring')).sort((a, b) => {
      const ra = parseInt((a.className.match(/ring-(\d)/) || [])[1] || '0', 10);
      const rb = parseInt((b.className.match(/ring-(\d)/) || [])[1] || '0', 10);
      return ra - rb;
    });

    // Keep Dashboard bars static clean strokes (zero animation)
    const dashSvg = nodes[3] ? nodes[3].querySelector('.rs-why-arch-icon svg') : null;
    if (dashSvg && !dashSvg.querySelector('.rs-dash-bar')) {
      dashSvg.innerHTML =
        '<path class="rs-dash-bar" d="M6 19V11"/>' +
        '<path class="rs-dash-bar" d="M12 19V6"/>' +
        '<path class="rs-dash-bar" d="M18 19v-5"/>';
    }

    let w = 0;
    let h = 0;
    let dpr = 1;
    let cx = 0;
    let cy = 0;
    let busY = 0;
    let apiX = 0;
    let dotCoords = [
      { x: 0, y: 0 },
      { x: 0, y: 0 },
      { x: 0, y: 0 },
      { x: 0, y: 0 }
    ];
    let busPaths = [];
    let ringRadii = [39, 65, 110, 165, 234];

    // Build rounded-corner orthogonal polyline lookup table matching Figma's M x 112 V 120 Q x 128 ... H 450
    function buildRoundedPath(pts, cornerR) {
      if (!pts.length) return { sample: () => ({ x: cx, y: cy }), len: 1 };
      const out = [pts[0]];
      for (let i = 1; i < pts.length - 1; i++) {
        const prev = pts[i - 1];
        const curr = pts[i];
        const next = pts[i + 1];
        const v1x = curr.x - prev.x;
        const v1y = curr.y - prev.y;
        const v2x = next.x - curr.x;
        const v2y = next.y - curr.y;
        const len1 = Math.hypot(v1x, v1y);
        const len2 = Math.hypot(v2x, v2y);
        if (len1 < 1 || len2 < 1) {
          out.push(curr);
          continue;
        }
        const r = Math.min(cornerR, len1 * 0.45, len2 * 0.45);
        const pIn = { x: curr.x - (v1x / len1) * r, y: curr.y - (v1y / len1) * r };
        const pOut = { x: curr.x + (v2x / len2) * r, y: curr.y + (v2y / len2) * r };
        const steps = 6;
        for (let s = 0; s <= steps; s++) {
          const t = s / steps;
          const mt = 1 - t;
          out.push({
            x: mt * mt * pIn.x + 2 * mt * t * curr.x + t * t * pOut.x,
            y: mt * mt * pIn.y + 2 * mt * t * curr.y + t * t * pOut.y
          });
        }
      }
      out.push(pts[pts.length - 1]);

      const cum = [0];
      let total = 0;
      for (let i = 1; i < out.length; i++) {
        total += Math.hypot(out[i].x - out[i - 1].x, out[i].y - out[i - 1].y);
        cum.push(total);
      }

      return {
        len: Math.max(1, total),
        sample(tNorm) {
          const target = Math.max(0, Math.min(1, tNorm)) * total;
          for (let i = 1; i < cum.length; i++) {
            if (cum[i] >= target) {
              const segLen = Math.max(0.0001, cum[i] - cum[i - 1]);
              const f = (target - cum[i - 1]) / segLen;
              return {
                x: out[i - 1].x + (out[i].x - out[i - 1].x) * f,
                y: out[i - 1].y + (out[i].y - out[i - 1].y) * f
              };
            }
          }
          return out[out.length - 1];
        }
      };
    }

    function measure() {
      const sRect = stage.getBoundingClientRect();
      const cRect = core.getBoundingClientRect();
      if (!sRect.width || !sRect.height) return;
      w = Math.ceil(sRect.width);
      h = Math.ceil(sRect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);

      cx = cRect.width ? cRect.left - sRect.left + cRect.width / 2 : w / 2;
      cy = cRect.height ? cRect.top - sRect.top + cRect.height / 2 : h - 75;

      if (apiPill) {
        const pRect = apiPill.getBoundingClientRect();
        apiX = pRect.left - sRect.left + pRect.width / 2;
      } else {
        apiX = cx;
      }

      if (busEl) {
        const bRect = busEl.getBoundingClientRect();
        busY = bRect.top - sRect.top + bRect.height * 0.5;
      } else {
        busY = cy - 62;
      }

      dotCoords = dots.map((dot, idx) => {
        if (dot) {
          const dRect = dot.getBoundingClientRect();
          if (dRect.width) {
            return {
              x: dRect.left - sRect.left + dRect.width / 2,
              y: dRect.top - sRect.top + dRect.height / 2
            };
          }
        }
        return {
          x: w * (0.2 + idx * 0.2),
          y: busY - 14
        };
      });

      busPaths = dotCoords.map((pt) => {
        const pts =
          Math.abs(pt.x - apiX) < 3
            ? [
                { x: pt.x, y: pt.y },
                { x: apiX, y: busY }
              ]
            : [
                { x: pt.x, y: pt.y },
                { x: pt.x, y: busY },
                { x: apiX, y: busY }
              ];
        return buildRoundedPath(pts, 0);
      });

      if (radarRingEls.length) {
        ringRadii = radarRingEls.map((el, idx) => {
          const rRect = el.getBoundingClientRect();
          return rRect.width ? rRect.width / 2 : [39, 65, 110, 165, 234][idx];
        });
      }
    }

    function easeInOutQuad(t) {
      return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
    }

    function drawStaticArchTracks() {
      ctx.save();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
      ctx.lineWidth = 1.25;
      ctx.lineCap = 'butt';
      ctx.setLineDash([4, 4]);

      const snap = (v) => Math.round(v) + 0.5;
      const by = snap(busY);
      const ax = snap(apiX);

      if (dotCoords.length === 4) {
        const x0 = snap(dotCoords[0].x);
        const y0 = dotCoords[0].y + 3.5;
        const x1 = snap(dotCoords[1].x);
        const y1 = dotCoords[1].y + 3.5;
        const x2 = snap(dotCoords[2].x);
        const y2 = dotCoords[2].y + 3.5;
        const x3 = snap(dotCoords[3].x);
        const y3 = dotCoords[3].y + 3.5;

        // Sharp 90-degree vertical drops from Web app & Dashboard dots into horizontal dashed bus
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.lineTo(x0, by);
        ctx.lineTo(x3, by);
        ctx.lineTo(x3, y3);
        ctx.stroke();

        // Sharp vertical dashed drop from Mobile dot
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x1, by);
        ctx.stroke();

        // Sharp vertical dashed drop from AI agents dot
        ctx.beginPath();
        ctx.moveTo(x2, y2);
        ctx.lineTo(x2, by);
        ctx.stroke();
      }

      // Vertical dashed stem from center of bus straight through API pill into center Core
      ctx.beginPath();
      ctx.moveTo(ax, by);
      ctx.lineTo(ax, cy);
      ctx.stroke();
      ctx.restore();
    }

    // Pure solid #377aff circular dot matching Figma Make's bg-primary size-[6px]/size-[7px] (no white core)
    function drawSignalDot(x, y, radius, alpha) {
      if (alpha <= 0.01) return;
      ctx.fillStyle = `rgba(55, 122, 255, ${Math.min(1, alpha).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fill();
    }

    const CYCLE_MS = 3800;
    let elapsedMs = 0;
    let lastStamp = 0;
    let rafId = 0;

    function drawFrame(now) {
      rafId = 0;
      if (!w || !h) measure();
      if (!w || !h) return;

      const playing = !prefersReduced && (!playback || playback.isPlaying());
      if (playing && lastStamp) {
        const dtMs = Math.min(64, now - lastStamp);
        elapsedMs += dtMs;
      }
      lastStamp = now;

      const u = (elapsedMs % CYCLE_MS) / CYCLE_MS;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      drawStaticArchTracks();

      if (prefersReduced) return;

      // 1. Phase 1 (0.00 -> 0.32): 4 clean 6px #377aff signals travel down from dots along bus to center
      if (u <= 0.32) {
        const p1 = easeInOutQuad(Math.min(1, u / 0.32));
        let alpha = 0.78;
        if (u < 0.07) {
          alpha = 0.78 * (u / 0.07);
        } else if (u > 0.27) {
          alpha = 0.78 * Math.max(0, 1 - (u - 0.27) / 0.05);
        }
        for (let i = 0; i < busPaths.length; i++) {
          const head = busPaths[i].sample(p1);
          drawSignalDot(head.x, head.y, 3.0, alpha);
        }
      }

      // 2. Phase 2 (0.31 -> 0.56): 1 merged 7px #377aff signal travels vertically through API stem into core
      if (u >= 0.31 && u <= 0.56) {
        const p2 = easeInOutQuad(Math.min(1, (u - 0.31) / 0.25));
        let alpha = 0.8;
        if (u < 0.33) {
          alpha = 0.8 * ((u - 0.31) / 0.02);
        } else if (u > 0.51) {
          alpha = 0.8 * Math.max(0, 1 - (u - 0.51) / 0.05);
        }
        const sy = busY + (cy - busY) * p2;
        drawSignalDot(apiX, sy, 3.5, alpha);
      }

      // 3. Phase 3 (0.56 -> 0.76 + stagger): 5 concentric #377aff radar rings pulse (0.13s stagger)
      const STAGGER = 0.13 / 3.8; // 0.0342
      const RING_DUR = 0.2;
      for (let k = 0; k < ringRadii.length; k++) {
        const rStart = 0.56 + k * STAGGER;
        if (u < rStart || u > rStart + RING_DUR) continue;
        const rp = (u - rStart) / RING_DUR;
        const tri = rp <= 0.4 ? rp / 0.4 : Math.max(0, 1 - (rp - 0.4) / 0.6);
        const alpha = 0.43 * tri;
        if (alpha <= 0.005) continue;

        ctx.strokeStyle = `rgba(55, 122, 255, ${alpha.toFixed(3)})`;
        ctx.lineWidth = 1.15;
        ctx.beginPath();
        ctx.arc(cx, cy, ringRadii[k], 0, Math.PI * 2);
        ctx.stroke();
      }

      if (playing) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    }

    function syncArchPlayback(playing) {
      if (prefersReduced) {
        measure();
        drawFrame(performance.now());
        return;
      }
      if (playing) {
        if (!rafId) {
          lastStamp = performance.now();
          rafId = window.requestAnimationFrame(drawFrame);
        }
      } else {
        if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
          lastStamp = 0;
        }
        drawFrame(performance.now());
      }
    }

    function handleResize() {
      measure();
      if (!rafId) {
        drawFrame(performance.now());
      }
    }

    measure();
    window.addEventListener('resize', handleResize, { passive: true });
    if (window.ResizeObserver) {
      const ro = new ResizeObserver(handleResize);
      ro.observe(stage);
    }

    if (playback && playback.onPlayChange) {
      playback.onPlayChange(syncArchPlayback);
      syncArchPlayback(playback.isPlaying());
    } else {
      syncArchPlayback(true);
    }
  }

  // ---------- 15. Fivro-Style Button Roll & Diagonal Arrow Swap ----------
  const RS_ARROW_SVG_PATH =
    'M18 6L6 18M18 16V6H8';

  function createArrowSwapStage() {
    const stage = document.createElement('span');
    stage.className = 'rs-arrow-swap-stage';
    stage.setAttribute('aria-hidden', 'true');
    stage.innerHTML =
      `<svg class="rs-arrow-swap-icon rs-arrow-swap-icon--out" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="${RS_ARROW_SVG_PATH}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>` +
      `<svg class="rs-arrow-swap-icon rs-arrow-swap-icon--in" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="${RS_ARROW_SVG_PATH}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    return stage;
  }

  function enhanceArrowBox(el) {
    const arrowImg = el.querySelector('img[src*="3a08ff8fa49761e1.svg"], img[src*="51c6d7fe1cee71d7.svg"]');
    if (!arrowImg) return false;
    const box = arrowImg.parentElement;
    if (!box || box.classList.contains('rs-arrow-swap')) return false;
    box.classList.add('rs-arrow-swap');
    arrowImg.replaceWith(createArrowSwapStage());
    return true;
  }

  function wrapFirstTextNodeForRoll(el) {
    const wrapNode = (parent, node) => {
      const raw = node.nodeValue || '';
      const trimmed = raw.trim();
      if (!trimmed) return false;
      // Preserve single-character icon controls like "←", "→", "×"
      if (trimmed.length <= 2 && !/[a-zA-Z0-9]/.test(trimmed)) return false;
      const roll = document.createElement('span');
      roll.className = 'rs-roll-text';
      const main = document.createElement('span');
      main.className = 'rs-roll-line rs-roll-line--main';
      main.textContent = trimmed;
      const clone = document.createElement('span');
      clone.className = 'rs-roll-line rs-roll-line--clone';
      clone.setAttribute('aria-hidden', 'true');
      clone.textContent = trimmed;
      roll.appendChild(main);
      roll.appendChild(clone);
      parent.replaceChild(roll, node);
      return true;
    };

    for (let i = 0; i < el.childNodes.length; i++) {
      const node = el.childNodes[i];
      if (node.nodeType === 3 && wrapNode(el, node)) return true;
    }

    // Fallback for links/buttons whose label sits inside a plain child <span> (e.g. footer social links)
    for (let i = 0; i < el.children.length; i++) {
      const child = el.children[i];
      if (child.tagName !== 'SPAN') continue;
      if (child.classList.contains('rs-arrow-swap') || child.classList.contains('rs-roll-text')) continue;
      if (child.children.length !== 0) continue;
      const txtNode = child.firstChild;
      if (txtNode && txtNode.nodeType === 3 && wrapNode(child, txtNode)) return true;
    }
    return false;
  }

  function isPlainTextNavOrFooterLink(el) {
    if (!el) return false;
    if (el.closest('.rs-nav-dropdown-menu') || el.closest('.rs-mob-drawer')) return false;
    if (el.closest('header nav')) {
      return el.tagName === 'A';
    }
    if (el.closest('footer')) {
      // Keep CTA button ("Book a Discovery Call" with arrow) as a rolling button; all other footer links/legal buttons get underline
      if (el.querySelector('img[src*="3a08ff8fa49761e1.svg"], .rs-arrow-swap')) return false;
      return true;
    }
    return false;
  }

  function applyUnderlineToTextLink(el) {
    if (!el || el.dataset.rsUnderlineInit === '1') return false;

    // All nav, footer, dropdown, and social text links slide consistently from left to right
    const dirClass = 'rs-underline-left';

    // Wrap label text cleanly in .rs-underline-label without duplicating or flipping
    let wrapped = false;
    for (let i = 0; i < el.children.length; i++) {
      const child = el.children[i];
      if (child.tagName === 'SPAN' && child.children.length === 0 && (child.textContent || '').trim()) {
        child.classList.add('rs-underline-label');
        wrapped = true;
        break;
      }
    }
    if (!wrapped) {
      for (let i = 0; i < el.childNodes.length; i++) {
        const node = el.childNodes[i];
        if (node.nodeType !== 3) continue;
        const trimmed = (node.nodeValue || '').trim();
        if (!trimmed) continue;
        const labelSpan = document.createElement('span');
        labelSpan.className = 'rs-underline-label';
        labelSpan.textContent = trimmed;
        el.replaceChild(labelSpan, node);
        wrapped = true;
        break;
      }
    }
    if (!wrapped) return false;

    el.dataset.rsUnderlineInit = '1';
    el.classList.add('rs-underline-link', dirClass);
    return true;
  }

  function shouldEnhanceControl(el) {
    if (!el || el.dataset.rsRollInit === '1' || el.dataset.rsUnderlineInit === '1') return false;
    if (el.classList.contains('sr-only')) return false;
    if (el.classList.contains('rs-brand-lockup')) return false;
    if (el.classList.contains('rs-split-handle')) return false;
    if (el.classList.contains('rs-why-toggle-row')) return false;
    if (el.classList.contains('rs-pj-media')) return false;
    if (el.classList.contains('rs-pj-filter-btn')) return false;
    if (el.classList.contains('rs-pj-ind-trigger')) return false;
    if (el.classList.contains('rs-pj-ind-option')) return false;
    if (el.classList.contains('rs-ct-privacy-btn')) return false;
    if (el.classList.contains('rs-nav-dropdown-trigger')) return false;
    if (el.closest('.rs-nav-dropdown-menu')) return false;
    if (el.classList.contains('rs-ab-member-connect')) return false;
    if (el.closest('#services')) return false;
    if (el.querySelector('img:not([src*="3a08ff8fa49761e1.svg"]):not([src*="51c6d7fe1cee71d7.svg"])')) return false;
    if (el.closest('#faq, .rs-faq, .rs-sv-faq, .rs-ct-faq') && el.tagName === 'BUTTON' && el.hasAttribute('aria-expanded')) {
      return false;
    }
    // Skip buttons whose text changes dynamically on click
    const ariaControls = el.getAttribute('aria-controls') || '';
    if (ariaControls === 'mobile-navigation') return false;
    const label = (el.textContent || '').replace(/\s+/g, ' ').trim();
    if (!label || label.length > 48) return false;
    if (
      label === 'Pause logos' ||
      label === 'Play logos' ||
      label === 'Pause reviews' ||
      label === 'Play reviews' ||
      label === 'Menu' ||
      label === 'Close'
    ) {
      return false;
    }
    // Skip multi-line FAQ accordion buttons anywhere
    if (el.tagName === 'BUTTON' && el.classList.contains('w-full') && el.classList.contains('justify-between')) {
      return false;
    }
    return true;
  }

  function enhanceButtonsIn(root) {
    if (!root || !root.querySelectorAll) return;
    const controls = root.querySelectorAll('a[href], button');
    controls.forEach((el) => {
      if (el.classList.contains('sr-only') || el.classList.contains('rs-brand-lockup')) return;

      // Exact Fivro Studio dual-layer vertical text roll hover for desktop header nav links & Service trigger
      if (
        el.closest('header nav.rs-header-nav') &&
        !el.closest('.rs-nav-dropdown-menu') &&
        (el.tagName === 'A' || el.classList.contains('rs-nav-dropdown-trigger'))
      ) {
        if (el.dataset.rsRollInit !== '1' && wrapFirstTextNodeForRoll(el)) {
          el.dataset.rsRollInit = '1';
          el.classList.add('rs-roll-btn');
        }
        return;
      }

      if (isPlainTextNavOrFooterLink(el)) {
        applyUnderlineToTextLink(el);
        return;
      }
      if (!shouldEnhanceControl(el)) return;
      const hasArrow = enhanceArrowBox(el);
      const hasRoll = wrapFirstTextNodeForRoll(el);
      if (hasArrow || hasRoll) {
        el.dataset.rsRollInit = '1';
        el.classList.add('rs-roll-btn');
      }
    });
  }

  function initFivroButtons() {
    enhanceButtonsIn(document);
  }

  // ---------- 16. Comparison Table — Fixed Highlight on RanSovie Column Only ----------
  function initComparisonTable() {
    document.querySelectorAll('.rs-compare-table').forEach((table) => {
      if (table.dataset.rsCompareInit === '1') return;
      table.dataset.rsCompareInit = '1';

      const rows = Array.from(table.querySelectorAll('tr'));
      const headerRow = table.querySelector('thead tr');
      if (!rows.length || !headerRow) return;

      const headerCells = Array.from(headerRow.children);
      let activeCol = headerCells.findIndex((th) => th.classList.contains('bg-accent'));
      if (activeCol < 0) activeCol = 1;

      rows.forEach((row) => {
        Array.from(row.children).forEach((cell, colIdx) => {
          cell.classList.toggle('is-compare-col-active', colIdx === activeCol);
          cell.classList.remove('is-compare-col-selectable', 'is-compare-col-hover');
          cell.removeAttribute('tabindex');
          cell.removeAttribute('role');
          cell.removeAttribute('aria-pressed');
        });
      });

      // Build responsive 2-column mobile comparison with Freelancers | Agencies toggle
      const wrap = table.closest('.rs-compare-wrap');
      if (!wrap || wrap.nextElementSibling?.classList.contains('rs-cmp-mobile')) return;

      const bodyRows = Array.from(table.querySelectorAll('tbody tr')).map((tr) => {
        const cells = Array.from(tr.children);
        const feature = (cells[0]?.textContent || '').trim();
        const brandHtml = cells[1]?.innerHTML || '';
        const freeHtml = cells[2]?.innerHTML || '';
        const agencyHtml = cells[3]?.innerHTML || '';
        return { feature, brandHtml, freeHtml, agencyHtml };
      });

      if (!bodyRows.length) return;

      const mobileBox = document.createElement('div');
      mobileBox.className = 'rs-cmp-mobile';

      const renderRows = (target) => {
        const label = target === 'agencies' ? 'Agencies' : 'Freelancers';
        const rowsHtml = bodyRows
          .map(
            (r) =>
              `<div class="rs-cmp-m-group">` +
              `<div class="rs-cmp-m-feature">${r.feature}</div>` +
              `<div class="rs-cmp-m-pair">` +
              `<div class="rs-cmp-m-cell rs-cmp-m-cell--brand">${r.brandHtml}</div>` +
              `<div class="rs-cmp-m-cell rs-cmp-m-cell--other">${target === 'agencies' ? r.agencyHtml : r.freeHtml}</div>` +
              `</div>` +
              `</div>`
          )
          .join('');

        return (
          `<div class="rs-cmp-m-tabs" role="tablist" aria-label="Compare RanSovie against">` +
          `<button type="button" role="tab" class="rs-cmp-m-tab${target === 'freelancers' ? ' is-active' : ''}" aria-selected="${target === 'freelancers'}" data-cmp-tab="freelancers">Freelancers</button>` +
          `<button type="button" role="tab" class="rs-cmp-m-tab${target === 'agencies' ? ' is-active' : ''}" aria-selected="${target === 'agencies'}" data-cmp-tab="agencies">Agencies</button>` +
          `</div>` +
          `<div class="rs-cmp-m-table">` +
          `<div class="rs-cmp-m-head">` +
          `<div class="rs-cmp-m-hcell rs-cmp-m-hcell--brand">RanSovie</div>` +
          `<div class="rs-cmp-m-hcell rs-cmp-m-hcell--other">${label}</div>` +
          `</div>` +
          `<div class="rs-cmp-m-body">${rowsHtml}</div>` +
          `</div>`
        );
      };

      let activeTab = 'freelancers';
      mobileBox.innerHTML = renderRows(activeTab);

      mobileBox.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-cmp-tab]');
        if (!btn) return;
        const next = btn.getAttribute('data-cmp-tab');
        if (!next || next === activeTab) return;
        activeTab = next;
        mobileBox.innerHTML = renderRows(activeTab);
        const body = mobileBox.querySelector('.rs-cmp-m-body');
        if (body) body.classList.add('is-switching');
      });

      wrap.insertAdjacentElement('afterend', mobileBox);
    });
  }

  // ---------- 12. Localized WebGL Bubble-Ripple on Exact Figma Dot-Wave Image ----------
  function initDotWaveBubbles() {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const waveImgs = Array.from(document.querySelectorAll('img[src*="17bd935e97520feb.webp"]'));
    if (!waveImgs.length) return;

    const VERT_SRC = `
      attribute vec2 aPos;
      void main() {
        gl_Position = vec4(aPos, 0.0, 1.0);
      }
    `;

    // Renders the exact original Figma PNG (-90deg CCW rotated with object-fit: cover)
    // and applies localized radial ripple displacement strictly around recent cursor points
    // so only the bubbles near the pointer move while the overall background stays 100% locked.
    const FRAG_SRC = `
      precision mediump float;
      uniform sampler2D uTex;
      uniform vec2 uRes;
      uniform vec4 uImgRect;
      uniform vec2 uTexAspect;
      uniform float uTime;
      uniform float uDpr;
      uniform vec4 uRipples[6];
      uniform vec2 uVel[6];

      void main() {
        // Screen pixel relative to wrapper top-left
        vec2 px = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);

        // Localized bubble displacement strictly near the cursor trail points
        vec2 offset = vec2(0.0);
        float glowBoost = 0.0;
        for (int i = 0; i < 6; i++) {
          vec4 r = uRipples[i];
          if (r.w <= 0.001) continue;
          vec2 d = px - r.xy;
          float dist = length(d);
          float rad = r.z;
          if (dist < rad && dist > 0.5 * uDpr) {
            float t = 1.0 - dist / rad;
            float env = t * t * r.w;
            vec2 dir = d / dist;
            // Smooth concentric bubble ripple + subtle cursor-direction drag (DPR-normalized)
            float wave = sin((dist / uDpr) * 0.075 - uTime * 7.0) * 6.5 * uDpr * env;
            vec2 push = dir * (13.0 * uDpr * env + wave);
            vec2 drag = uVel[i] * (0.65 * env);
            offset -= (push + drag);
            glowBoost += env * 0.14;
          }
        }

        // Map displaced pixel back into the exact rotated (-90deg CCW) image rectangle
        vec2 q = px + offset;
        vec2 boxUV = (q - uImgRect.xy) / max(uImgRect.zw, vec2(1.0));

        if (boxUV.x < 0.0 || boxUV.x > 1.0 || boxUV.y < 0.0 || boxUV.y > 1.0) {
          gl_FragColor = vec4(0.0);
          return;
        }

        // Undo CSS rotate(-90deg): screen (bx, by) -> unrotated CSS box (1 - by, bx)
        vec2 uv = vec2(1.0 - boxUV.y, boxUV.x);

        // Exact object-fit: cover math matching browser rendering
        float ratio = uTexAspect.x / max(uTexAspect.y, 0.0001);
        if (ratio > 1.0) {
          uv.x = (uv.x - 0.5) / ratio + 0.5;
        } else {
          uv.y = (uv.y - 0.5) * ratio + 0.5;
        }

        if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) {
          gl_FragColor = vec4(0.0);
          return;
        }

        vec4 col = texture2D(uTex, uv);
        // Subtle specular sheen only on ripples touched by the mouse
        float lum = dot(col.rgb, vec3(0.299, 0.587, 0.114));
        vec3 rgb = col.rgb * (1.0 + glowBoost * smoothstep(0.04, 0.35, lum));
        gl_FragColor = vec4(rgb * col.a, col.a);
      }
    `;

    function compileShader(gl, type, src) {
      const sh = gl.createShader(type);
      if (!sh) return null;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
        gl.deleteShader(sh);
        return null;
      }
      return sh;
    }

    function attachWebGLRipple(img) {
      const wrapper = img.closest('div[aria-hidden="true"]');
      const host = wrapper ? wrapper.parentElement : null;
      if (!wrapper || !host) return;
      if (wrapper.querySelector('.rs-dotwave-canvas')) return;

      const canvas = document.createElement('canvas');
      canvas.className = 'rs-dotwave-canvas';
      canvas.setAttribute('aria-hidden', 'true');

      let gl = null;
      try {
        gl =
          canvas.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false }) ||
          canvas.getContext('experimental-webgl', { alpha: true, premultipliedAlpha: true, antialias: false });
      } catch {
        gl = null;
      }
      if (!gl) return;

      const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC);
      const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
      if (!vs || !fs) return;

      const prog = gl.createProgram();
      if (!prog) return;
      gl.attachShader(prog, vs);
      gl.attachShader(prog, fs);
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;

      const quad = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, quad);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

      const aPos = gl.getAttribLocation(prog, 'aPos');
      gl.useProgram(prog);
      gl.enableVertexAttribArray(aPos);
      gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

      const tex = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      try {
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      } catch {
        return;
      }

      const uRes = gl.getUniformLocation(prog, 'uRes');
      const uImgRect = gl.getUniformLocation(prog, 'uImgRect');
      const uTexAspect = gl.getUniformLocation(prog, 'uTexAspect');
      const uTime = gl.getUniformLocation(prog, 'uTime');
      const uDpr = gl.getUniformLocation(prog, 'uDpr');
      const uRipples = gl.getUniformLocation(prog, 'uRipples');
      const uVel = gl.getUniformLocation(prog, 'uVel');

      const MAX_RIPPLES = 6;
      const ripples = new Float32Array(MAX_RIPPLES * 4);
      const vels = new Float32Array(MAX_RIPPLES * 2);
      let nextSlot = 0;

      let dpr = 1;
      let width = 1;
      let height = 1;
      let imgX = 0;
      let imgY = 0;
      let imgW = 1;
      let imgH = 1;
      let baseOpacity = 0.14;
      let boxAspect = 0.5787;
      const texAspect = img.naturalWidth && img.naturalHeight ? img.naturalWidth / img.naturalHeight : 0.5787;

      let raf = 0;
      let startTime = performance.now();
      let lastPointerMove = 0;
      let prevX = -9999;
      let prevY = -9999;
      let smoothedX = 0;
      let smoothedY = 0;
      let liveCursor = false;

      function measure() {
        const wRect = wrapper.getBoundingClientRect();
        const iRect = img.getBoundingClientRect();
        width = Math.max(1, Math.round(wRect.width));
        height = Math.max(1, Math.round(wRect.height));
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        gl.viewport(0, 0, canvas.width, canvas.height);

        imgX = (iRect.left - wRect.left) * dpr;
        imgY = (iRect.top - wRect.top) * dpr;
        imgW = Math.max(1, iRect.width * dpr);
        imgH = Math.max(1, iRect.height * dpr);

        const cssW = parseFloat(window.getComputedStyle(img).width) || img.offsetWidth || 1;
        const cssH = parseFloat(window.getComputedStyle(img).height) || img.offsetHeight || 1;
        boxAspect = cssW / Math.max(1, cssH);

        // Read opacity from original computed style before hiding source element,
        // with strict fallback to exact Figma values (0.14 Hero, 0.34 CTA)
        const isCta = Boolean(img.closest('div:has(> div > #contact)'));
        const expectedOpacity = isCta ? 0.34 : 0.14;
        if (!img.classList.contains('rs-dotwave-source-hidden')) {
          const parsed = parseFloat(window.getComputedStyle(img).opacity);
          if (!Number.isNaN(parsed) && parsed > 0 && parsed < 0.99) {
            baseOpacity = parsed;
          } else {
            baseOpacity = expectedOpacity;
          }
        }
        canvas.style.opacity = String(baseOpacity);
      }

      function render(now) {
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.useProgram(prog);
        gl.uniform2f(uRes, canvas.width, canvas.height);
        gl.uniform4f(uImgRect, imgX, imgY, imgW, imgH);
        gl.uniform2f(uTexAspect, boxAspect, texAspect);
        gl.uniform1f(uTime, (now - startTime) * 0.001);
        gl.uniform1f(uDpr, dpr);
        gl.uniform4fv(uRipples, ripples);
        gl.uniform2fv(uVel, vels);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      }

      function tick(now) {
        let active = false;
        for (let i = 0; i < MAX_RIPPLES; i++) {
          const idx = i * 4;
          const vIdx = i * 2;
          if (ripples[idx + 3] > 0.004) {
            ripples[idx + 3] *= 0.935;
            ripples[idx + 2] += 1.45 * dpr;
            vels[vIdx] *= 0.9;
            vels[vIdx + 1] *= 0.9;
            active = true;
          } else {
            ripples[idx + 3] = 0;
            vels[vIdx] = 0;
            vels[vIdx + 1] = 0;
          }
        }
        render(now);
        if (active) {
          raf = window.requestAnimationFrame(tick);
        } else {
          raf = 0;
        }
      }

      function kick() {
        if (!raf) raf = window.requestAnimationFrame(tick);
      }

      function spawnRipple(x, y, vx, vy, radiusCss, strength) {
        const idx = nextSlot * 4;
        const vIdx = nextSlot * 2;
        ripples[idx] = x * dpr;
        ripples[idx + 1] = y * dpr;
        ripples[idx + 2] = radiusCss * dpr;
        ripples[idx + 3] = strength;
        vels[vIdx] = vx * dpr;
        vels[vIdx + 1] = vy * dpr;
        nextSlot = (nextSlot + 1) % MAX_RIPPLES;
        kick();
      }

      wrapper.appendChild(canvas);
      canvas.addEventListener(
        'webglcontextlost',
        (ev) => {
          ev.preventDefault();
          img.classList.remove('rs-dotwave-source-hidden');
          canvas.style.display = 'none';
        },
        false
      );
      measure();
      render(performance.now());
      img.classList.add('rs-dotwave-source-hidden');

      const triggerDotWaveAt = (clientX, clientY, forceBurst = false) => {
        const wRect = wrapper.getBoundingClientRect();
        const x = clientX - wRect.left;
        const y = clientY - wRect.top;
        if (x < -40 || y < -40 || x > wRect.width + 40 || y > wRect.height + 40) return;
        const now = performance.now();

        if (!liveCursor || prevX < -9000) {
          smoothedX = x;
          smoothedY = y;
          prevX = x;
          prevY = y;
          liveCursor = true;
        }

        smoothedX += (x - smoothedX) * 0.45;
        smoothedY += (y - smoothedY) * 0.45;
        const vx = Math.max(-22, Math.min(22, smoothedX - prevX));
        const vy = Math.max(-22, Math.min(22, smoothedY - prevY));
        prevX = smoothedX;
        prevY = smoothedY;

        if (forceBurst || now - lastPointerMove > 34) {
          const radiusCss = wRect.width < 640 ? 132 : 185;
          spawnRipple(smoothedX, smoothedY, vx, vy, radiusCss, forceBurst ? 1.05 : 0.95);
          lastPointerMove = now;
        }
      };

      const resetDotWavePointer = () => {
        liveCursor = false;
        prevX = -9999;
        prevY = -9999;
      };

      host.addEventListener(
        'pointermove',
        (e) => {
          triggerDotWaveAt(e.clientX, e.clientY, false);
        },
        { passive: true }
      );
      host.addEventListener(
        'pointerdown',
        (e) => {
          if (e.pointerType === 'touch' || e.pointerType === 'pen') {
            triggerDotWaveAt(e.clientX, e.clientY, true);
          }
        },
        { passive: true }
      );
      host.addEventListener(
        'touchstart',
        (e) => {
          const t = e.touches && e.touches[0];
          if (t) triggerDotWaveAt(t.clientX, t.clientY, true);
        },
        { passive: true }
      );
      host.addEventListener(
        'touchmove',
        (e) => {
          const t = e.touches && e.touches[0];
          if (t) triggerDotWaveAt(t.clientX, t.clientY, false);
        },
        { passive: true }
      );

      host.addEventListener('pointerleave', resetDotWavePointer, { passive: true });
      host.addEventListener('pointerup', (e) => {
        if (e.pointerType === 'touch' || e.pointerType === 'pen') resetDotWavePointer();
      }, { passive: true });
      host.addEventListener('pointercancel', resetDotWavePointer, { passive: true });
      host.addEventListener('touchend', resetDotWavePointer, { passive: true });
      host.addEventListener('touchcancel', resetDotWavePointer, { passive: true });

      let resizeTimer = 0;
      const scheduleMeasure = () => {
        window.clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(() => {
          measure();
          render(performance.now());
        }, 120);
      };
      window.addEventListener('resize', scheduleMeasure, { passive: true });
      window.addEventListener('load', scheduleMeasure, { once: true });
      if (typeof window.ResizeObserver === 'function') {
        const ro = new window.ResizeObserver(scheduleMeasure);
        ro.observe(wrapper);
      }
    }

    waveImgs.forEach((img) => {
      if (img.complete && img.naturalWidth > 0) {
        attachWebGLRipple(img);
      } else {
        img.addEventListener('load', () => attachWebGLRipple(img), { once: true });
      }
    });
  }

  // ---------- 13. Lenis-Style Smooth Momentum Scroll (Usarion Match: lerp 0.075, wheelMultiplier 0.8) ----------
  function initSmoothScroll() {
    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const LERP = 0.075;
    const WHEEL_MULTIPLIER = 0.8;

    let currentY = window.scrollY || window.pageYOffset || 0;
    let targetY = currentY;
    let rafId = 0;
    let lastTime = 0;
    let isAnimating = false;
    let lastProgrammaticY = currentY;

    const html = document.documentElement;
    html.classList.add('rs-lenis');

    function maxScrollY() {
      return Math.max(0, Math.max(document.documentElement.scrollHeight, document.body.scrollHeight) - window.innerHeight);
    }

    function clampY(y) {
      return Math.max(0, Math.min(maxScrollY(), y));
    }

    function hasScrollableAncestor(el, deltaY) {
      let node = el;
      while (node && node !== document.body && node !== document.documentElement) {
        if (node.nodeType === 1) {
          if (node.hasAttribute('data-lenis-prevent') || node.hasAttribute('data-lenis-prevent-wheel')) {
            return true;
          }
          const tag = node.tagName;
          if (tag === 'DIALOG' && node.hasAttribute('open')) {
            return node.scrollHeight > node.clientHeight + 1;
          }
          if (tag === 'TEXTAREA' || tag === 'SELECT') {
            if (node.scrollHeight > node.clientHeight + 1) return true;
          }
          const style = window.getComputedStyle(node);
          const ov = style.overflowY;
          if ((ov === 'auto' || ov === 'scroll' || ov === 'overlay') && node.scrollHeight > node.clientHeight + 1) {
            const atTop = node.scrollTop <= 0;
            const atBottom = node.scrollTop + node.clientHeight >= node.scrollHeight - 1;
            if ((deltaY < 0 && !atTop) || (deltaY > 0 && !atBottom)) {
              return true;
            }
          }
        }
        node = node.parentElement;
      }
      return false;
    }

    function step(now) {
      if (!lastTime) lastTime = now;
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) * 0.001));
      lastTime = now;

      const diff = targetY - currentY;
      const alpha = 1 - Math.pow(1 - LERP, dt * 60);
      currentY += diff * alpha;

      if (Math.abs(targetY - currentY) < 0.35) {
        currentY = Math.round(targetY);
        lastProgrammaticY = currentY;
        window.scrollTo({ top: currentY, behavior: 'instant' });
        rafId = 0;
        lastTime = 0;
        isAnimating = false;
        return;
      }

      lastProgrammaticY = currentY;
      window.scrollTo({ top: currentY, behavior: 'instant' });
      rafId = window.requestAnimationFrame(step);
    }

    function kick() {
      if (!isAnimating) {
        isAnimating = true;
        lastTime = 0;
        rafId = window.requestAnimationFrame(step);
      }
    }

    function normalizeDeltaY(e) {
      if (e.deltaMode === 1) return e.deltaY * 16;
      if (e.deltaMode === 2) return e.deltaY * window.innerHeight;
      return e.deltaY;
    }

    window.addEventListener(
      'wheel',
      (e) => {
        if (e.defaultPrevented || e.ctrlKey || e.metaKey) return;
        if (document.querySelector('dialog[open]')) return;
        if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;

        const delta = normalizeDeltaY(e);
        if (!delta) return;

        if (hasScrollableAncestor(e.target, delta)) return;

        e.preventDefault();
        if (!isAnimating) {
          const liveY = window.scrollY || window.pageYOffset || 0;
          currentY = liveY;
          targetY = liveY;
        }
        targetY = clampY(targetY + delta * WHEEL_MULTIPLIER);
        kick();
      },
      { passive: false }
    );

    // Sync cleanly when user scrolls via native scrollbar, keyboard, or history jump
    window.addEventListener(
      'scroll',
      () => {
        const liveY = window.scrollY || window.pageYOffset || 0;
        if (!isAnimating) {
          currentY = liveY;
          targetY = liveY;
          lastProgrammaticY = liveY;
          return;
        }
        if (Math.abs(liveY - lastProgrammaticY) > 6) {
          if (rafId) {
            window.cancelAnimationFrame(rafId);
            rafId = 0;
          }
          isAnimating = false;
          lastTime = 0;
          currentY = liveY;
          targetY = liveY;
          lastProgrammaticY = liveY;
        }
      },
      { passive: true }
    );

    window.addEventListener(
      'resize',
      () => {
        const clamped = clampY(targetY);
        if (clamped !== targetY) {
          targetY = clamped;
          currentY = Math.min(currentY, clamped);
        }
      },
      { passive: true }
    );

    // Smoothly scroll in-page anchor links using the same momentum curve
    document.addEventListener('click', (e) => {
      const link = e.target && e.target.closest ? e.target.closest('a[href^="#"]') : null;
      if (!link) return;
      const href = link.getAttribute('href');
      if (!href || href === '#') return;
      const id = href.slice(1);
      const targetEl = document.getElementById(id);
      if (!targetEl) return;

      e.preventDefault();
      const liveY = window.scrollY || window.pageYOffset || 0;
      if (!isAnimating) {
        currentY = liveY;
        targetY = liveY;
      }
      const topOffset = id === 'home' ? 0 : targetEl.getBoundingClientRect().top + liveY - 88;
      targetY = clampY(topOffset);
      if (window.history && window.history.pushState) {
        window.history.pushState(null, '', href);
      }
      kick();
    });

    // Respect initial URL hash on page load without fighting the engine
    window.addEventListener('hashchange', () => {
      const liveY = window.scrollY || window.pageYOffset || 0;
      currentY = liveY;
      targetY = liveY;
      lastProgrammaticY = liveY;
    });

    window.__rsLenis = {
      scrollTo(y) {
        const liveY = window.scrollY || window.pageYOffset || 0;
        if (!isAnimating) currentY = liveY;
        targetY = clampY(y);
        kick();
      }
    };
  }

  // ---------- 14. Scroll Visibility Guard (Keep sections visible with zero blank voids) ----------
  function initScrollReveals() {
    // Sections stay immediately rendered (opacity: 1) so no blank gap opens during scrolling
    // and sticky containers inside #process or #about are never disrupted by ancestor transforms.
    document.querySelectorAll('.rs-reveal').forEach((el) => {
      el.classList.add('is-inview', 'is-settled');
    });
  }

  // ---------- 15. Project Cards — Single-click/tap opens immediately on desktop & mobile ----------
  function initProjectDoubleClick() {
    document.querySelectorAll('[data-live-url]').forEach((el) => {
      if (el.dataset.rsLiveBound === '1') return;
      el.dataset.rsLiveBound = '1';

      const openLive = () => {
        const url = (el.getAttribute('data-live-url') || '').trim();
        if (!/^https:\/\//i.test(url)) return;
        const a = document.createElement('a');
        a.href = url;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        document.body.appendChild(a);
        a.click();
        a.remove();
      };

      el.addEventListener('click', (e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.detail === 0) return;
        if (el.tagName !== 'A') {
          e.preventDefault();
          openLive();
        }
      });

      el.addEventListener('keydown', (e) => {
        if (e.key === ' ') {
          e.preventDefault();
          openLive();
        } else if (e.key === 'Enter' && el.tagName !== 'A') {
          e.preventDefault();
          openLive();
        }
      });
    });
  }

  // ---------- 16. Touch Feedback Mirroring Desktop Hover Animations ----------
  function initTouchFeedback() {
    const selector = '.rs-roll-btn, .rs-svc-tab, .rs-plan-card button, [data-live-url], .rs-ab-member, .rs-cmp-m-tab, .rs-split-handle';
    const timers = new WeakMap();

    const activate = (el) => {
      const prev = timers.get(el);
      if (prev) window.clearTimeout(prev);
      el.classList.add('is-touch-active');
    };
    const deactivate = (el) => {
      const prev = timers.get(el);
      if (prev) window.clearTimeout(prev);
      const id = window.setTimeout(() => {
        el.classList.remove('is-touch-active');
      }, 280);
      timers.set(el, id);
    };

    document.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'touch' && e.pointerType !== 'pen') return;
      const el = e.target && e.target.closest ? e.target.closest(selector) : null;
      if (el) activate(el);
    }, { passive: true });

    const release = (e) => {
      if (e.pointerType !== 'touch' && e.pointerType !== 'pen') return;
      const el = e.target && e.target.closest ? e.target.closest(selector) : null;
      if (el) deactivate(el);
      document.querySelectorAll('.is-touch-active').forEach((node) => {
        if (node !== el) deactivate(node);
      });
    };

    document.addEventListener('pointerup', release, { passive: true });
    document.addEventListener('pointercancel', release, { passive: true });
  }

  function initLegalTocScrollSpy() {
    const toc = document.querySelector('.rs-legal-toc');
    if (!toc || toc.dataset.rsSpyInit === '1') return;
    toc.dataset.rsSpyInit = '1';

    const links = Array.from(toc.querySelectorAll('a[href^="#"]'));
    const items = links
      .map((link) => {
        const id = (link.getAttribute('href') || '').slice(1);
        const section = id ? document.getElementById(id) : null;
        return section ? { id, link, section } : null;
      })
      .filter(Boolean);

    if (!items.length) return;

    let currentId = '';
    let clickLockUntil = 0;

    function setActive(id) {
      if (!id || currentId === id) return;
      currentId = id;
      items.forEach((item) => {
        const active = item.id === id;
        item.link.classList.toggle('is-active', active);
        if (active) {
          item.link.setAttribute('aria-current', 'location');
        } else {
          item.link.removeAttribute('aria-current');
        }
      });
    }

    function updateActive() {
      if (Date.now() < clickLockUntil) return;
      const vh = window.innerHeight || 800;
      const triggerY = Math.min(200, Math.max(128, vh * 0.24));
      let nextId = items[0].id;

      for (let i = 0; i < items.length; i++) {
        const rect = items[i].section.getBoundingClientRect();
        if (rect.top <= triggerY) {
          nextId = items[i].id;
        } else {
          break;
        }
      }

      // Highlight final section when user reaches bottom of the document
      const lastItem = items[items.length - 1];
      const docBottom = Math.max(document.documentElement.scrollHeight, document.body.scrollHeight);
      if ((window.scrollY || window.pageYOffset || 0) + vh >= docBottom - 40) {
        nextId = lastItem.id;
      }

      setActive(nextId);
    }

    let rafId = 0;
    function onScroll() {
      if (!rafId) {
        rafId = window.requestAnimationFrame(() => {
          rafId = 0;
          updateActive();
        });
      }
    }

    items.forEach((item) => {
      item.link.addEventListener('click', (e) => {
        e.preventDefault();
        clickLockUntil = Date.now() + 700;
        setActive(item.id);
        const targetTop = Math.max(0, item.section.getBoundingClientRect().top + (window.scrollY || window.pageYOffset || 0) - 116);
        window.scrollTo({ top: targetTop, behavior: 'smooth' });
        if (window.history && window.history.replaceState) {
          window.history.replaceState(null, '', '#' + item.id);
        }
      });
    });

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    const initialHash = window.location.hash ? window.location.hash.slice(1) : '';
    const hasHashMatch = initialHash && items.some((it) => it.id === initialHash);
    if (hasHashMatch) {
      setActive(initialHash);
    } else {
      updateActive();
    }
  }

  function init() {
    initSmoothScroll();
    initFloatingHeader();
    initHeroPreview();
    initHeroLiveCoding();
    initLogoMarquee();
    initAboutTransition();
    initServicesShowcase();
    initStatsCounter();
    initWhyBento();
    initComparisonTable();
    initPricingToggle();
    initVoicesMarquee();
    initHeaderDropdown();
    initFaq();
    initSignupForm();
    initDialogTriggers();
    initMobileNav();
    initFivroButtons();
    initDotWaveBubbles();
    initScrollReveals();
    initProjectDoubleClick();
    initTouchFeedback();
    initLegalTocScrollSpy();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
