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
    ['Contact', '/contact.html'],
    ['Blog', '/blog.html']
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
        // Mobile toggle uses crisp full-width view per tab
        const isCode = mobileMode === 'code';
        preview.classList.toggle('rs-is-code-hidden', !isCode);
        preview.classList.toggle('rs-is-site-hidden', isCode);
        preview.style.setProperty('--rs-split', isCode ? '0%' : '100%');
        preview.style.setProperty('--rs-line-opacity', '0');
        if (shiftLayer) shiftLayer.classList.remove('-translate-x-[680px]', 'md:translate-x-0');
        if (codePre) {
          codePre.style.left = '24px';
          codePre.style.width = '612px';
        }
      }
      if (typeof syncCodeSplitLayout === 'function') syncCodeSplitLayout();
    }

    function updateScale() {
      if (!scaleLayer) return;
      const w = preview.getBoundingClientRect().width;
      const scale = w / (mq.matches ? 1360 : 680);
      scaleLayer.style.transform = `scale(${scale})`;
      applySplit(splitPct);
    }

    function setSplitFromClientX(clientX) {
      const rect = preview.getBoundingClientRect();
      if (!rect.width) return;
      const xOn1360 = ((clientX - rect.left) / rect.width) * 1360;
      const pct = ((xOn1360 - 12) / 1336) * 100;
      applySplit(pct);
    }

    let dragging = false;
    if (handle) {
      handle.addEventListener('pointerdown', (e) => {
        if (!mq.matches) return;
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
        const startY = vh * 0.85;
        const endY = vh * 0.25;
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

    // Interactive card selection — clicking any pricing card highlights it in blue
    let selectedIdx = articles.findIndex((a) => a.classList.contains('is-selected'));
    if (selectedIdx < 0) selectedIdx = Math.min(1, articles.length - 1);

    function selectPlanCard(idx) {
      selectedIdx = idx;
      articles.forEach((article, i) => {
        const active = i === selectedIdx;
        article.classList.toggle('is-selected', active);
        article.setAttribute('data-plan-active', String(active));
      });
    }

    selectPlanCard(selectedIdx);

    // Attach plan label to each pricing CTA button + click-to-select card handler
    articles.forEach((article, i) => {
      const plan = PLANS[i];
      if (!plan) return;
      article.classList.add('rs-plan-card');
      article.setAttribute('tabindex', '0');
      article.setAttribute('role', 'group');
      article.setAttribute('aria-label', `${plan.name} plan`);

      article.addEventListener('click', (e) => {
        if (e.target && e.target.closest('button')) return;
        selectPlanCard(i);
      });
      article.addEventListener('keydown', (e) => {
        if (e.target !== article) return;
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          selectPlanCard(i);
        }
      });

      const cta = article.querySelector('button');
      if (cta) {
        cta.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          selectPlanCard(i);
          const suffix = plan.cost === null ? '' : yearly ? ' · Yearly' : ' · Monthly';
          openDialog({ type: 'call', plan: `${plan.name}${suffix}` });
        });
      }
    });
  }

  // ---------- 6. Client Voices 2-Row Marquee Pause / Play ----------
  function initVoicesMarquee() {
    const marquee = document.querySelector('[data-voices-marquee]');
    const toggle = document.querySelector('[data-voices-toggle]');
    if (!marquee || !toggle) return;
    let paused = false;
    toggle.addEventListener('click', () => {
      paused = !paused;
      marquee.classList.toggle('rs-voices-paused', paused);
      toggle.textContent = paused ? 'Play reviews' : 'Pause reviews';
    });
  }

  // ---------- 6b. Header Service Dropdown & Service Jump Links ----------
  function initHeaderDropdown() {
    const dropdown = document.querySelector('.rs-nav-dropdown');
    if (dropdown) {
      const trigger = dropdown.querySelector('.rs-nav-dropdown-trigger');
      const menu = dropdown.querySelector('.rs-nav-dropdown-menu');
      if (trigger && menu) {
        const setOpen = (open) => {
          dropdown.setAttribute('data-open', String(open));
          trigger.setAttribute('aria-expanded', String(open));
          menu.hidden = !open;
        };

        trigger.addEventListener('click', (e) => {
          e.stopPropagation();
          setOpen(menu.hidden);
        });

        dropdown.addEventListener('mouseenter', () => setOpen(true));
        dropdown.addEventListener('mouseleave', () => setOpen(false));

        document.addEventListener('click', (e) => {
          if (!dropdown.contains(e.target)) setOpen(false);
        });
        document.addEventListener('keydown', (e) => {
          if (e.key === 'Escape') setOpen(false);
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

  // ---------- 7. FAQ Accordion (CSS Chevron Rotation) ----------
  function initFaq() {
    const faq = document.getElementById('faq');
    if (!faq) return;
    const buttons = Array.from(faq.querySelectorAll('h3 button'));
    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const panelId = btn.getAttribute('aria-controls');
        const expanded = btn.getAttribute('aria-expanded') === 'true';

        buttons.forEach((other) => {
          const otherId = other.getAttribute('aria-controls');
          const otherPanel = otherId ? document.getElementById(otherId) : null;
          const isThis = other === btn && !expanded;
          other.setAttribute('aria-expanded', String(isThis));
          if (otherPanel) otherPanel.hidden = !isThis;
        });

        if (panelId) {
          const panel = document.getElementById(panelId);
          if (panel) panel.hidden = expanded;
        }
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
        <img alt="Attitude Fashion DNJ project" class="w-full rounded bg-[#eaeaea]" src="${ASSET_BASE}132cbc1c2663d71d.png" />
        <p class="font-action text-[#a5bfff]">+123% checkout · E-COMMERCE · Dev. · 2026</p>
        <p class="text-neutral-300">A featured e-commerce project focused on the checkout experience.</p>`;
    } else if (state.type === 'blog') {
      body = `
        <article class="grid gap-3">
          <h3 class="font-display font-medium text-2xl leading-[1.2] tracking-[-0.04em]">Proofs by hand</h3>
          <img alt="Studio material study" class="h-[250px] w-full rounded object-cover" src="${ASSET_BASE}65dc87540e2f7018.png" />
          <p>Every brand we make starts with two colours and a long argument about them. Working through those early choices by hand gives the team something concrete to discuss before a direction gets locked in.</p>
        </article>`;
    } else if (state.type === 'privacy') {
      body = `<p>Details entered into the forms are held in the current page session, are not transmitted, and are cleared when you reload. A brief you download is saved on your device.</p>`;
    } else if (state.type === 'terms') {
      body = `<p>This site is a preview. It does not take payments, make reservations or create subscriptions. Project scope, pricing and terms would be confirmed separately before work starts.</p>`;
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
        btn.addEventListener('click', () => openDialog({ type: 'privacy' }));
      } else if (text === 'Terms & Condition') {
        btn.addEventListener('click', () => openDialog({ type: 'terms' }));
      } else if (aria === 'View Attitude Fashion DNJ case study') {
        btn.addEventListener('click', () => openDialog({ type: 'project' }));
      }
    });
  }

  // ---------- 10. Mobile Navigation Toggle ----------
  function initMobileNav() {
    const header = document.querySelector('header');
    if (!header) return;
    const toggleBtn = header.querySelector('button[aria-controls="mobile-navigation"]');
    if (!toggleBtn) return;

    let mobileNav = document.getElementById('mobile-navigation');
    if (!mobileNav) {
      mobileNav = document.createElement('nav');
      mobileNav.id = 'mobile-navigation';
      mobileNav.setAttribute('aria-label', 'Mobile navigation');
      mobileNav.className = 'grid w-full border border-neutral-700 bg-panel px-4 py-2 font-action lg:hidden';
      mobileNav.hidden = true;
      mobileNav.innerHTML =
        NAV_ITEMS.map(([label, href]) =>
          `<a href="${href}" class="flex min-h-11 items-center hover:text-[#a5bfff]">${label}</a>`
        ).join('') +
        `<button type="button" data-mobile-call class="inline-flex min-h-14 w-fit items-center justify-center rounded gap-2.5 py-1 pl-5 pr-1 text-center font-action font-medium text-[18px] leading-[1.4] transition-colors bg-accent text-white hover:bg-[#0d52d5] my-2 sm:hidden">${CALL_CTA}<span class="grid size-12 shrink-0 place-items-center bg-[#0d52d5]"><img alt="" src="${ASSET_BASE}3a08ff8fa49761e1.svg" /></span></button>`;
      header.appendChild(mobileNav);

      mobileNav.querySelectorAll('a').forEach((a) => {
        a.addEventListener('click', () => {
          mobileNav.hidden = true;
          toggleBtn.setAttribute('aria-expanded', 'false');
          toggleBtn.textContent = 'Menu';
        });
      });
      const blogBtn = mobileNav.querySelector('[data-mobile-blog]');
      if (blogBtn) {
        blogBtn.addEventListener('click', () => {
          mobileNav.hidden = true;
          toggleBtn.setAttribute('aria-expanded', 'false');
          toggleBtn.textContent = 'Menu';
          openDialog({ type: 'blog' });
        });
      }
      const callBtn = mobileNav.querySelector('[data-mobile-call]');
      if (callBtn) {
        callBtn.addEventListener('click', () => {
          mobileNav.hidden = true;
          toggleBtn.setAttribute('aria-expanded', 'false');
          toggleBtn.textContent = 'Menu';
          openDialog({ type: 'call' });
        });
      }
    }

    toggleBtn.addEventListener('click', () => {
      const open = mobileNav.hidden;
      mobileNav.hidden = !open;
      toggleBtn.setAttribute('aria-expanded', String(open));
      toggleBtn.textContent = open ? 'Close' : 'Menu';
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
    const VISIBLE_HEIGHT = 650;

    function createRow(isActive) {
      const row = document.createElement('span');
      row.className = isActive ? 'rs-code-line-row rs-code-active-line' : 'rs-code-line-row';
      code.appendChild(row);
      return row;
    }

    function updateScroll() {
      if (!activeRow) return;
      const cursorBottom = activeRow.offsetTop + activeRow.offsetHeight;
      const targetOffset = cursorBottom > VISIBLE_HEIGHT - 120 ? cursorBottom - (VISIBLE_HEIGHT - 120) : 0;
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

  // ---------- 14. Why RanSovie Bento Grid (Lighthouse 95 Ring + Endless Vertical Toggles) ----------
  function initWhyBento() {
    const section = document.getElementById('why-choose-us');
    if (!section) return;

    // 1. Build endless upward scroll loop for AI-assisted checklist while keeping interactive toggle sync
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

    // 2. Animated Lighthouse 95 ring & counter — replays BOTH on scroll down & scroll back up!
    const arc = section.querySelector('.rs-why-gauge-arc');
    const numEl = section.querySelector('.rs-why-gauge-num');
    const gaugeEl = section.querySelector('.rs-why-perf-stage') || section;
    if (arc && numEl) {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const TARGET = 95;
      const CIRC = 2 * Math.PI * 60; // r=60 -> 376.99
      const FINAL_OFFSET = CIRC * (1 - TARGET / 100);

      if (prefersReduced || !window.IntersectionObserver) {
        arc.style.strokeDashoffset = String(FINAL_OFFSET.toFixed(2));
        numEl.textContent = String(TARGET);
      } else {
        let animRaf = 0;
        let isVisible = false;

        function resetGauge() {
          if (animRaf) {
            window.cancelAnimationFrame(animRaf);
            animRaf = 0;
          }
          arc.style.transition = 'none';
          arc.style.strokeDasharray = String(CIRC.toFixed(2));
          arc.style.strokeDashoffset = String(CIRC.toFixed(2));
          numEl.textContent = '0';
          void arc.getBoundingClientRect();
        }

        function playGauge() {
          resetGauge();
          arc.style.transition = 'stroke-dashoffset 1.25s cubic-bezier(0.22, 1, 0.36, 1)';
          arc.style.strokeDashoffset = String(FINAL_OFFSET.toFixed(2));
          const start = performance.now();
          const dur = 1250;
          function tick(now) {
            const t = Math.min(1, (now - start) / dur);
            const eased = 1 - Math.pow(1 - t, 3);
            numEl.textContent = String(Math.round(TARGET * eased));
            if (t < 1 && isVisible) {
              animRaf = window.requestAnimationFrame(tick);
            } else if (isVisible) {
              numEl.textContent = String(TARGET);
              animRaf = 0;
            }
          }
          animRaf = window.requestAnimationFrame(tick);
        }

        resetGauge();
        const io = new IntersectionObserver(
          (entries) => {
            const visibleNow = entries.some((e) => e.isIntersecting);
            if (visibleNow && !isVisible) {
              isVisible = true;
              playGauge();
            } else if (!visibleNow && isVisible) {
              isVisible = false;
              resetGauge();
            }
          },
          { threshold: 0.22 }
        );
        io.observe(gaugeEl);
      }
    }

    initScalableArchPulse(section);
  }

  // ---------- 14b. Scalable Architecture Smooth Unified Radial Wave ----------
  function initScalableArchPulse(section) {
    const stage = section.querySelector('.rs-why-arch-stage');
    const core = stage ? stage.querySelector('.rs-why-arch-core') : null;
    if (!stage || !core || stage.dataset.rsPulseInit === '1') return;
    stage.dataset.rsPulseInit = '1';

    const card = stage.closest('.rs-why-card') || stage;
    const canvas = document.createElement('canvas');
    canvas.className = 'rs-why-arch-pulse-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    stage.insertBefore(canvas, stage.firstChild);

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const apiPill = stage.querySelector('.rs-why-api-pill');
    const nodes = Array.from(stage.querySelectorAll('.rs-why-arch-node'));
    const dots = nodes.map((n) => n.querySelector('.rs-why-arch-dot'));
    const iconSvgs = nodes.map((n) => n.querySelector('.rs-why-arch-icon svg'));

    // Ensure Dashboard bars are split into 3 independent animated bars
    const dashSvg = iconSvgs[3];
    if (dashSvg && !dashSvg.querySelector('.rs-dash-bar')) {
      dashSvg.innerHTML =
        '<path class="rs-dash-bar rs-dash-bar-1" d="M6 19V11"/>' +
        '<path class="rs-dash-bar rs-dash-bar-2" d="M12 19V6"/>' +
        '<path class="rs-dash-bar rs-dash-bar-3" d="M18 19v-5"/>';
    }
    const dashBars = dashSvg ? Array.from(dashSvg.querySelectorAll('.rs-dash-bar')) : [];

    let w = 0;
    let h = 0;
    let dpr = 1;
    let cx = 0;
    let cy = 0;
    let maxR = 260;
    let apiNormR = 0.28;
    let nodeNormR = [0.64, 0.52, 0.52, 0.64];
    let dotNormR = [0.54, 0.41, 0.41, 0.54];

    // Subtle deterministic monochrome micro-stars
    const stars = Array.from({ length: 20 }, (_, i) => ({
      rx: ((i * 73 + 19) % 94) / 100 + 0.03,
      ry: ((i * 41 + 11) % 86) / 100 + 0.05,
      size: i % 4 === 0 ? 1.05 : 0.72,
      phase: i * 1.17
    }));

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
      maxR = Math.max(240, Math.hypot(Math.max(cx, w - cx), cy));

      if (apiPill) {
        const pRect = apiPill.getBoundingClientRect();
        if (pRect.width) {
          const px = pRect.left - sRect.left + pRect.width / 2;
          const py = pRect.top - sRect.top + pRect.height / 2;
          apiNormR = Math.min(0.9, Math.max(0.12, Math.hypot(px - cx, py - cy) / maxR));
        }
      }

      nodes.forEach((node, idx) => {
        const iconBox = node.querySelector('.rs-why-arch-icon');
        if (iconBox) {
          const iRect = iconBox.getBoundingClientRect();
          if (iRect.width) {
            const ix = iRect.left - sRect.left + iRect.width / 2;
            const iy = iRect.top - sRect.top + iRect.height / 2;
            nodeNormR[idx] = Math.min(0.95, Math.max(0.3, Math.hypot(ix - cx, iy - cy) / maxR));
          }
        }
        const dot = dots[idx];
        if (dot) {
          const dRect = dot.getBoundingClientRect();
          if (dRect.width) {
            const dx = dRect.left - sRect.left + dRect.width / 2;
            const dy = dRect.top - sRect.top + dRect.height / 2;
            dotNormR[idx] = Math.min(0.92, Math.max(0.22, Math.hypot(dx - cx, dy - cy) / maxR));
          }
        }
      });
    }

    function easeInOutCubic(t) {
      return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }

    // Active expanding smooth radial waves from center hub
    const waves = [{ r: 0.04, amp: 0.95, speed: 0.36, mobileTriggered: false, aiTriggered: false }];
    let quiet = 0;
    let hoverBoost = 0;
    let hovering = false;
    let visible = true;
    let rafId = 0;
    let lastTime = 0;

    // Smoothed DOM pulse levels + state for Mobile vibration & AI twinkle spin
    let coreLevel = 0;
    let apiLevel = 0;
    const nodeLevels = [0, 0, 0, 0];
    const dotLevels = [0, 0, 0, 0];

    let mobileVibActive = false;
    let mobileVibP = 0;
    let aiSpinActive = false;
    let aiSpinP = 0;
    let aiBaseDeg = 0;

    function emitWave(amp, speed) {
      if (waves.length > 4) waves.shift();
      waves.push({ r: -0.02, amp, speed, mobileTriggered: false, aiTriggered: false });
    }

    function sampleWaveAt(normR, widthNorm) {
      let sum = 0;
      for (let k = 0; k < waves.length; k++) {
        const wv = waves[k];
        const diff = (normR - wv.r) / widthNorm;
        sum += wv.amp * Math.exp(-diff * diff * 2.4);
      }
      return Math.max(0, Math.min(1, sum));
    }

    function updateSynchronizedNodes(dt, tSec) {
      if (prefersReduced) {
        core.style.setProperty('--rs-core-wave', '0');
        if (apiPill) apiPill.style.setProperty('--rs-api-wave', '0');
        nodes.forEach((node, idx) => {
          node.style.setProperty('--rs-node-wave', '0');
          if (dots[idx]) dots[idx].style.setProperty('--rs-dot-wave', '0');
          if (iconSvgs[idx]) {
            iconSvgs[idx].style.setProperty('--rs-icon-scale', '1');
            iconSvgs[idx].style.setProperty('--rs-icon-rot', '0deg');
            iconSvgs[idx].style.setProperty('--rs-icon-tx', '0px');
            iconSvgs[idx].style.setProperty('--rs-icon-ty', '0px');
          }
        });
        dashBars.forEach((bar) => bar.style.setProperty('--rs-bar-scale', '1'));
        return;
      }

      const lerpRate = Math.min(1, dt * 8.5);
      const coreTarget = sampleWaveAt(0.08, 0.16);
      coreLevel += (coreTarget - coreLevel) * lerpRate;
      core.style.setProperty('--rs-core-wave', coreLevel.toFixed(3));

      if (apiPill) {
        const apiTarget = sampleWaveAt(apiNormR, 0.13);
        apiLevel += (apiTarget - apiLevel) * lerpRate;
        apiPill.style.setProperty('--rs-api-wave', apiLevel.toFixed(3));
      }

      // Trigger smooth Mobile vibration rise & AI sparkle turn when wave reaches upper nodes
      for (let k = 0; k < waves.length; k++) {
        const wv = waves[k];
        if (!wv.mobileTriggered && wv.r >= nodeNormR[1] - 0.06) {
          wv.mobileTriggered = true;
          if (!mobileVibActive) {
            mobileVibActive = true;
            mobileVibP = 0;
          }
        }
        if (!wv.aiTriggered && wv.r >= nodeNormR[2] - 0.06) {
          wv.aiTriggered = true;
          if (!aiSpinActive) {
            aiSpinActive = true;
            aiSpinP = 0;
          }
        }
      }

      let mobileRot = 0;
      let mobileTx = 0;
      let mobileTy = 0;
      let mobileScaleBoost = 0;
      if (mobileVibActive) {
        mobileVibP += dt / 0.72;
        if (mobileVibP >= 1) {
          mobileVibP = 0;
          mobileVibActive = false;
        } else {
          const env = Math.sin(Math.PI * mobileVibP);
          mobileRot = env * 9.5 * Math.sin(mobileVibP * Math.PI * 10);
          mobileTx = env * 1.45 * Math.cos(mobileVibP * Math.PI * 10);
          mobileTy = -env * 3.0;
          mobileScaleBoost = 0.16 * env;
        }
      }

      let aiDeg = aiBaseDeg;
      let aiScaleBoost = 0;
      if (aiSpinActive) {
        aiSpinP += dt / 0.92;
        if (aiSpinP >= 1) {
          aiBaseDeg = (aiBaseDeg + 90) % 360;
          aiDeg = aiBaseDeg;
          aiSpinP = 0;
          aiSpinActive = false;
        } else {
          const eased = easeInOutCubic(aiSpinP);
          aiDeg = aiBaseDeg + eased * 90;
          aiScaleBoost = 0.18 * Math.sin(Math.PI * aiSpinP);
        }
      }

      for (let idx = 0; idx < nodes.length; idx++) {
        const nTarget = sampleWaveAt(nodeNormR[idx], 0.15);
        nodeLevels[idx] += (nTarget - nodeLevels[idx]) * lerpRate;
        const nWave = nodeLevels[idx];
        nodes[idx].style.setProperty('--rs-node-wave', nWave.toFixed(3));

        if (dots[idx]) {
          const dTarget = sampleWaveAt(dotNormR[idx], 0.13);
          dotLevels[idx] += (dTarget - dotLevels[idx]) * lerpRate;
          dots[idx].style.setProperty('--rs-dot-wave', dotLevels[idx].toFixed(3));
        }

        const svg = iconSvgs[idx];
        if (!svg) continue;
        if (idx === 0) {
          // Web app monitor gentle zoom + lift
          svg.style.setProperty('--rs-icon-scale', (1 + nWave * 0.15).toFixed(3));
          svg.style.setProperty('--rs-icon-ty', `${(-nWave * 1.4).toFixed(2)}px`);
          svg.style.setProperty('--rs-icon-tx', '0px');
          svg.style.setProperty('--rs-icon-rot', '0deg');
        } else if (idx === 1) {
          // Mobile smartphone vibration shake + upward lift (no full spin)
          const mScale = 1 + Math.max(mobileScaleBoost, nWave * 0.12);
          const mTy = Math.min(mobileTy, -nWave * 1.5);
          svg.style.setProperty('--rs-icon-scale', mScale.toFixed(3));
          svg.style.setProperty('--rs-icon-rot', `${mobileRot.toFixed(2)}deg`);
          svg.style.setProperty('--rs-icon-tx', `${mobileTx.toFixed(2)}px`);
          svg.style.setProperty('--rs-icon-ty', `${mTy.toFixed(2)}px`);
        } else if (idx === 2) {
          // AI agents smooth sparkle rotation + twinkle scale
          const aScale = 1 + Math.max(aiScaleBoost, nWave * 0.18);
          svg.style.setProperty('--rs-icon-scale', aScale.toFixed(3));
          svg.style.setProperty('--rs-icon-rot', `${aiDeg.toFixed(2)}deg`);
          svg.style.setProperty('--rs-icon-tx', '0px');
        } else if (idx === 3) {
          // Dashboard container gentle scale + independent animated 3 bars
          svg.style.setProperty('--rs-icon-scale', (1 + nWave * 0.11).toFixed(3));
          svg.style.setProperty('--rs-icon-rot', '0deg');
          svg.style.setProperty('--rs-icon-tx', '0px');
          if (dashBars.length === 3) {
            const b1 = Math.max(
              0.52,
              Math.min(1.28, 0.78 + 0.18 * Math.sin(tSec * 2.7) + nWave * (0.18 * (0.5 + 0.5 * Math.sin(tSec * 5.0))))
            );
            const b2 = Math.max(
              0.54,
              Math.min(1.06, 0.80 + 0.14 * Math.sin(tSec * 2.7 + 1.9) + nWave * (0.10 * (0.5 + 0.5 * Math.sin(tSec * 5.0 + 1.9))))
            );
            const b3 = Math.max(
              0.56,
              Math.min(1.44, 0.82 + 0.22 * Math.sin(tSec * 2.7 + 3.6) + nWave * (0.24 * (0.5 + 0.5 * Math.sin(tSec * 5.0 + 3.6))))
            );
            dashBars[0].style.setProperty('--rs-bar-scale', b1.toFixed(3));
            dashBars[1].style.setProperty('--rs-bar-scale', b2.toFixed(3));
            dashBars[2].style.setProperty('--rs-bar-scale', b3.toFixed(3));
          }
        }
      }
    }

    function drawFrame(now) {
      rafId = 0;
      if (!w || !h) measure();
      if (!w || !h) return;

      const dt = lastTime ? Math.min(0.05, (now - lastTime) / 1000) : 0.016;
      lastTime = now;

      if (!prefersReduced) {
        quiet += dt;
        const interval = hovering ? 1.05 : 1.75;
        if (quiet >= interval) {
          quiet = 0;
          emitWave(hovering ? 1.15 : 0.95, hovering ? 0.44 : 0.36);
        }
        hoverBoost += ((hovering ? 1 : 0) - hoverBoost) * Math.min(1, dt * 6);
        for (let i = waves.length - 1; i >= 0; i--) {
          waves[i].r += waves[i].speed * dt;
          if (waves[i].r > 1.14) waves.splice(i, 1);
        }
      }

      const tSec = now * 0.001;
      updateSynchronizedNodes(dt, tSec);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      // 1. Subtle architectural background micro-stars
      for (let i = 0; i < stars.length; i++) {
        const st = stars[i];
        const tw = prefersReduced ? 0.2 : 0.12 + 0.15 * (0.5 + 0.5 * Math.sin(tSec * 1.2 + st.phase));
        ctx.fillStyle = `rgba(226, 232, 240, ${tw.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(st.rx * w, st.ry * h, st.size, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Clean subtle core edge halo (neutral dark center inside ring, soft brand-blue outer whisper)
      let corePulse = 0.04 + hoverBoost * 0.03;
      for (let k = 0; k < waves.length; k++) {
        const wr = waves[k].r;
        if (wr > -0.04 && wr < 0.28) {
          corePulse += waves[k].amp * 0.045 * (1 - Math.abs(wr) / 0.28);
        }
      }
      const coreGlow = ctx.createRadialGradient(cx, cy, 40, cx, cy, 108);
      coreGlow.addColorStop(0, 'rgba(19, 91, 226, 0)');
      coreGlow.addColorStop(0.35, `rgba(37, 99, 235, ${Math.min(0.14, corePulse).toFixed(3)})`);
      coreGlow.addColorStop(1, 'rgba(19, 91, 226, 0)');
      ctx.fillStyle = coreGlow;
      ctx.beginPath();
      ctx.arc(cx, cy, 108, 0, Math.PI * 2);
      ctx.fill();

      // 3. Soft feathered brand-blue light wave band (matching #60a5fa -> #2563eb -> #135be2)
      if (!prefersReduced) {
        for (let k = 0; k < waves.length; k++) {
          const wv = waves[k];
          if (wv.r <= 0.04 || wv.r >= 1.06) continue;
          const radius = wv.r * maxR;
          const innerR = Math.max(38, radius - maxR * 0.16);
          const outerR = radius + maxR * 0.085;
          const fade = Math.max(0, 1 - Math.max(0, wv.r - 0.12) * 0.85) * wv.amp;
          const bandAlpha = Math.min(0.12, fade * (0.078 + hoverBoost * 0.03));
          if (bandAlpha > 0.004 && outerR > innerR) {
            const bandGrad = ctx.createRadialGradient(cx, cy, innerR, cx, cy, outerR);
            bandGrad.addColorStop(0, 'rgba(19, 91, 226, 0)');
            bandGrad.addColorStop(0.55, `rgba(37, 99, 235, ${bandAlpha.toFixed(4)})`);
            bandGrad.addColorStop(1, 'rgba(96, 165, 250, 0)');
            ctx.fillStyle = bandGrad;
            ctx.beginPath();
            ctx.arc(cx, cy, outerR, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      // 4. Cohesive Unbox-style dense concentric LED dot-matrix wave in RanSovie brand blue
      const RINGS = 22;
      const ringGap = (maxR * 0.96) / RINGS;
      const widthNorm = 0.115;
      for (let i = 1; i <= RINGS; i++) {
        const rr = i * ringGap;
        const normR = rr / maxR;
        if (normR > 0.98 || rr < 44) continue;

        let intensity = 0;
        if (!prefersReduced) {
          for (let k = 0; k < waves.length; k++) {
            const wv = waves[k];
            const diff = (normR - wv.r) / widthNorm;
            const asym = diff > 0 ? 3.8 : 1.75;
            const fade = Math.max(0, 1 - Math.max(0, normR - 0.14) * 0.72);
            intensity += wv.amp * fade * Math.exp(-diff * diff * asym);
          }
        }

        const s = Math.max(0, Math.min(1, intensity));
        const baseAlpha = Math.max(0.025, 0.065 * (1 - normR * 0.65));
        const dotAlpha = Math.min(0.88, baseAlpha + s * (0.68 + hoverBoost * 0.16));
        const dotRadius = 0.72 + s * 0.95;

        // Smooth 3-stop RanSovie brand blue gradient: slate -> #135be2/#2563eb -> #60a5fa
        let rCol, gCol, bCol;
        if (s <= 0.5) {
          const t = s * 2;
          rCol = Math.round(120 + (37 - 120) * t);
          gCol = Math.round(135 + (99 - 135) * t);
          bCol = Math.round(160 + (235 - 160) * t);
        } else {
          const t = (s - 0.5) * 2;
          rCol = Math.round(37 + (96 - 37) * t);
          gCol = Math.round(99 + (165 - 99) * t);
          bCol = Math.round(235 + (250 - 235) * t);
        }
        ctx.fillStyle = `rgba(${rCol}, ${gCol}, ${bCol}, ${dotAlpha.toFixed(3)})`;

        const count = Math.max(20, Math.round((2 * Math.PI * rr) / 11));
        const ringOffset = (i % 2) * (Math.PI / count);
        ctx.beginPath();
        for (let j = 0; j < count; j++) {
          const ang = ringOffset + (j / count) * Math.PI * 2;
          const dx = cx + rr * Math.cos(ang);
          const dy = cy + rr * Math.sin(ang);
          if (dx < -4 || dx > w + 4 || dy < -4 || dy > h + 4) continue;
          ctx.moveTo(dx + dotRadius, dy);
          ctx.arc(dx, dy, dotRadius, 0, Math.PI * 2);
        }
        ctx.fill();
      }

      if (!prefersReduced && visible) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    }

    function startLoop() {
      if (prefersReduced) {
        measure();
        drawFrame(performance.now());
        return;
      }
      if (!rafId && visible) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(drawFrame);
      }
    }

    function stopLoop() {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    }

    measure();
    window.addEventListener('resize', measure, { passive: true });
    if (window.ResizeObserver) {
      const ro = new ResizeObserver(measure);
      ro.observe(stage);
    }

    card.addEventListener('pointerenter', () => {
      hovering = true;
      emitWave(1.15, 0.45);
    });
    card.addEventListener('pointerleave', () => {
      hovering = false;
    });
    card.addEventListener('click', () => {
      emitWave(1.25, 0.5);
    });

    if (window.IntersectionObserver && !prefersReduced) {
      const visIo = new IntersectionObserver(
        (entries) => {
          visible = entries.some((e) => e.isIntersecting);
          if (visible) startLoop();
          else stopLoop();
        },
        { threshold: 0.05 }
      );
      visIo.observe(stage);
    } else {
      startLoop();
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
    if (el.closest('header nav') || el.closest('#mobile-navigation') || el.closest('.rs-nav-dropdown-menu')) {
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
    const isFooter = Boolean(el.closest('footer'));
    const ul = el.closest('ul');
    const colBox = isFooter ? el.closest('footer > div > div') : null;
    const colHeading = colBox ? (colBox.querySelector('h2')?.textContent || '').trim().toLowerCase() : '';

    // Determine underline direction: center-out for Explore/Legal/Main Nav, left for Services/Dropdown, right for Follow us
    let dirClass = 'rs-underline-center';
    if (el.closest('.rs-nav-dropdown-menu') || colHeading === 'services') {
      dirClass = 'rs-underline-left';
    } else if (colHeading === 'follow us' || el.classList.contains('rs-social-link')) {
      dirClass = 'rs-underline-right';
    }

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
    if (el.classList.contains('rs-ct-privacy-btn')) return false;
    if (el.classList.contains('rs-nav-dropdown-trigger')) return false;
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

  // ---------- 16. Interactive Comparison Table Column Highlight ----------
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

      function applyActiveColumn(nextCol) {
        activeCol = nextCol;
        rows.forEach((row) => {
          Array.from(row.children).forEach((cell, colIdx) => {
            cell.classList.toggle('is-compare-col-active', colIdx === activeCol);
            if (row === headerRow) {
              cell.setAttribute('aria-pressed', String(colIdx === activeCol));
            }
          });
        });
      }

      function applyHoverColumn(hoverCol) {
        rows.forEach((row) => {
          Array.from(row.children).forEach((cell, colIdx) => {
            cell.classList.toggle('is-compare-col-hover', colIdx === hoverCol);
          });
        });
      }

      rows.forEach((row) => {
        Array.from(row.children).forEach((cell, colIdx) => {
          cell.classList.add('is-compare-col-selectable');
          if (row === headerRow) {
            cell.setAttribute('tabindex', '0');
            cell.setAttribute('role', 'button');
            cell.addEventListener('keydown', (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                applyActiveColumn(colIdx);
              }
            });
          }
          cell.addEventListener('click', () => applyActiveColumn(colIdx));
          cell.addEventListener('pointerenter', () => applyHoverColumn(colIdx));
        });
      });

      table.addEventListener('pointerleave', () => applyHoverColumn(-1));
      applyActiveColumn(activeCol);
    });
  }

  function init() {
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
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
