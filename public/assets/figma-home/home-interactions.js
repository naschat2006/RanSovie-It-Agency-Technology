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
    ['Home', '#home'],
    ['Service', '#services'],
    ['About', '#about'],
    ['Project', '#projects'],
    ['Blog', '#studio-notes']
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

  // ---------- 3. About Section Scroll Color Transition ----------
  function initAboutTransition() {
    const about = document.getElementById('about');
    if (!about || !window.IntersectionObserver) return;
    const span = about.querySelector('#about-heading span');
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        const active = entry.isIntersecting;
        about.classList.toggle('bg-white', active);
        about.classList.toggle('bg-[#edf2fa]', !active);
        if (span) {
          span.classList.toggle('text-[#4e5868]', active);
          span.classList.toggle('text-[#626b78]', !active);
        }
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

    // Attach plan label to each pricing CTA button
    articles.forEach((article, i) => {
      const plan = PLANS[i];
      if (!plan) return;
      const cta = article.querySelector('button');
      if (cta) {
        cta.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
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
      });
    }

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
          label === 'Blog'
            ? `<button type="button" data-mobile-blog class="min-h-11 text-left hover:text-[#a5bfff]">${label}</button>`
            : `<a href="${href}" class="flex min-h-11 items-center hover:text-[#a5bfff]">${label}</a>`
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
    let inView = false;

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

    function resetAllToZero() {
      items.forEach((el) => {
        const prevRaf = rafIds.get(el);
        if (prevRaf) {
          window.cancelAnimationFrame(prevRaf);
          rafIds.delete(el);
        }
        el.textContent = formatValue(0, el);
        el.setAttribute('data-current-value', '0');
      });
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
      items.forEach((el, idx) => {
        const target = getTarget(el);
        animateEl(el, 0, target, 1500, idx * 80);
      });
    }

    // Start at 0 so every entry visibly counts from 0
    if (!prefersReduced) {
      resetAllToZero();
    }

    if (window.IntersectionObserver && !prefersReduced) {
      const io = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (!entry) return;
          if (entry.isIntersecting) {
            if (!inView) {
              inView = true;
              triggerCountAll();
            }
          } else if (inView) {
            inView = false;
            resetAllToZero();
          }
        },
        { threshold: 0.15 }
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
        if (inView || prefersReduced) {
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

  function init() {
    initHeroPreview();
    initHeroLiveCoding();
    initLogoMarquee();
    initAboutTransition();
    initServicesShowcase();
    initStatsCounter();
    initPricingToggle();
    initVoicesMarquee();
    initHeaderDropdown();
    initFaq();
    initSignupForm();
    initDialogTriggers();
    initMobileNav();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
