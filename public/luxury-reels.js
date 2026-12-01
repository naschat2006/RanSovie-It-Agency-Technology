/**
 * RanSovie Atelier Pure-Visual Depth Parade Engine (v5)
 * - ZERO text clutter inside card artwork (headings & descriptions already live outside).
 * - Multi-design background depth parade drifting softly behind a crisp foreground stage.
 * - Foreground designs enter smoothly from the right, stand steady in center for inspection,
 *   then glide calmly out to the left while the next distinct design steps into place.
 * - Distinct bespoke visual engines & photography per card (zero side-by-side clones).
 */
(function () {
  'use strict';

  var SCENE_DURATION_MS = 5200;

  /* ------------------------------------------------------------------
   * 1. Pure-Visual Depth Parade & Right -> Stand -> Left Stage CSS
   * ------------------------------------------------------------------ */
  if (!document.getElementById('rs-luxury-reel-styles')) {
    var styleEl = document.createElement('style');
    styleEl.id = 'rs-luxury-reel-styles';
    styleEl.textContent = [
      '@keyframes rsBgParadeDrift { 0% { transform: translate3d(0%, 0, 0); } 100% { transform: translate3d(-50%, 0, 0); } }',
      '@keyframes rsSlowBreath { 0% { transform: scale(1); } 100% { transform: scale(1.04); } }',
      '@keyframes rsDrawSettle { from { stroke-dashoffset: 280; } to { stroke-dashoffset: 0; } }',
      '@keyframes rsKnobGlide { 0%, 100% { transform: translateX(0px); } 50% { transform: translateX(62px); } }',

      '.rs-reel-stage { position: relative; width: 100%; height: 100%; overflow: hidden; user-select: none; background: #ECEFF4; }',
      '.rs-reel-stage.is-modal { background: #E9ECF2; }',

      /* Background Multi-Design Parade Layer (designs subtly moving behind foreground stage) */
      '.rs-bg-parade { position: absolute; inset: 14px 0; overflow: hidden; opacity: 0.44; filter: saturate(0.85); pointer-events: none; z-index: 1; display: flex; align-items: center; }',
      '.rs-reel-stage.is-modal .rs-bg-parade { inset: 18px 0 102px 0; opacity: 0.36; }',
      '.rs-bg-parade-track { display: flex; align-items: center; gap: 14px; width: max-content; animation: rsBgParadeDrift 22s linear infinite; will-change: transform; }',
      '.rs-bg-parade-tile { width: 132px; height: 176px; border-radius: 8px; overflow: hidden; border: 1px solid rgba(15, 23, 42, 0.14); background: #FFFFFF; box-shadow: 0 10px 24px -12px rgba(11, 21, 40, 0.25); transform: scale(0.9); flex-shrink: 0; }',
      '.rs-reel-stage.is-modal .rs-bg-parade-tile { width: 196px; height: 268px; }',
      '.rs-bg-parade-tile img { width: 100%; height: 100%; object-fit: cover; display: block; }',

      /* Foreground Showcase Slides: Enter from Right -> Stand Center -> Exit Left */
      '.rs-reel-slide { position: absolute; inset: 10px; border-radius: 9px; overflow: hidden; opacity: 0; transform: translate3d(106%, 0, 0) scale(0.92); transition: none; pointer-events: none; z-index: 2; box-shadow: 0 18px 36px -14px rgba(11, 21, 40, 0.28); border: 1px solid rgba(255, 255, 255, 0.72); background: #FFFFFF; will-change: transform, opacity; }',
      '.rs-reel-stage.is-modal .rs-reel-slide { inset: 16px 20px 104px 20px; border-radius: 11px; }',
      '.rs-reel-slide.is-active { opacity: 1; transform: translate3d(0, 0, 0) scale(1); transition: transform 0.96s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.68s ease; z-index: 4; }',
      '.rs-reel-slide.is-leaving { opacity: 0; transform: translate3d(-106%, 0, 0) scale(0.92); transition: transform 0.96s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.68s ease; z-index: 3; }',

      '.rs-calm-photo { animation: rsSlowBreath 14s ease-in-out infinite alternate; will-change: transform; }',
      '.rs-svg-trace { stroke-dasharray: 280; stroke-dashoffset: 280; }',
      '.rs-reel-slide.is-active .rs-svg-trace { animation: rsDrawSettle 1.3s cubic-bezier(0.22, 1, 0.36, 1) 0.22s forwards; }',
      '.rs-knob-glide { animation: rsKnobGlide 4.2s ease-in-out infinite; }',

      '.rs-blueprint-grid { background-color: #F7F5EE; background-image: linear-gradient(to right, rgba(15, 23, 42, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(15, 23, 42, 0.05) 1px, transparent 1px); background-size: 18px 18px; }',

      /* Modal Scene Switcher Dock (All copy sits cleanly outside the pure artwork) */
      '.rs-modal-dock { position: absolute; left: 0; right: 0; bottom: 0; z-index: 12; background: #FFFFFF; border-top: 1px solid #E2E8F0; padding: 12px 18px 14px 18px; }',
      '.rs-modal-tab-btn { position: relative; text-align: left; padding: 6px 8px; border-radius: 6px; border: 1px solid #E2E8F0; background: #F8FAFC; color: #334155; font-size: 10.5px; font-weight: 700; transition: all 0.22s cubic-bezier(0.16, 1, 0.3, 1); cursor: pointer; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }',
      '.rs-modal-tab-btn:hover { background: #F1F5F9; border-color: #94A3B8; color: #0B1222; }',
      '.rs-modal-tab-btn.is-active { background: #0B1528; color: #FFFFFF; border-color: #0B1528; box-shadow: 0 6px 14px -8px rgba(11,21,40,0.45); }',

      '@media (prefers-reduced-motion: reduce) {',
      '  .rs-bg-parade-track, .rs-calm-photo, .rs-svg-trace, .rs-knob-glide { animation: none !important; stroke-dashoffset: 0 !important; }',
      '  .rs-reel-slide { transition: none !important; }',
      '}'
    ].join('\n');
    document.head.appendChild(styleEl);
  }

  /* ------------------------------------------------------------------
   * 2. Accent Palettes Per Discipline (Visual Geometry Accents Only)
   * ------------------------------------------------------------------ */
  var ACCENTS = {
    brand:     { primary: '#B45309', tint: '#D4AF37', soft: '#FEF3C7' },
    web:       { primary: '#1D4ED8', tint: '#3B82F6', soft: '#DBEAFE' },
    marketing: { primary: '#047857', tint: '#10B981', soft: '#D1FAE5' },
    ai:        { primary: '#0E7490', tint: '#06B6D4', soft: '#CFFAFE' },
    motion:    { primary: '#3730A3', tint: '#6366F1', soft: '#E0E7FF' }
  };

  /* ------------------------------------------------------------------
   * 3. Curated Luxury Studio Photography Library
   * ------------------------------------------------------------------ */
  var PHOTOS = {
    moodboard:   '/images/brand_strategy_moodboard_1796135577389.jpg',
    crest:       '/images/brand_monogram_crest_1796135578556.jpg',
    specimen:    '/images/brand_type_specimen_1796135578242.jpg',
    unboxing:    '/images/luxury_unboxing_suite_1796135578952.jpg',
    fintechApp:  '/images/luxury_fintech_mobile_ui_1796135576971.jpg',
    webShowcase: '/images/agency_web_dashboard_ui_1796135580960.jpg',
    uiux:        '/images/hero_design_uiux_1788153499618.jpg',
    sketch:      '/images/brand_sketch_grid_1796062646738.jpg',
    foil:        '/images/brand_foil_stationery_1796062647122.jpg',
    packaging:   '/images/brand_packaging_box_1796062647315.jpg',
    guidelines:  '/images/brand_guidelines_book_1796062648376.jpg',
    blueprint:   '/images/web_arch_blueprint_1796128121389.jpg',
    webdev:      '/images/hero_web_dev_1788153516769.jpg',
    tech:        '/images/hero_agency_tech_1788153476741.jpg',
    growth:      '/images/marketing_growth_studio_1796128121904.jpg',
    ads:         '/images/hero_growth_ads_1788153532291.jpg',
    aiStudio:    '/images/ai_workflow_studio_1796128122804.jpg',
    aiBot:       '/images/agency_ai_bot_1788767714190.jpg',
    cinema:      '/images/motion_cinema_studio_1796128122528.jpg',
    motion3d:    '/images/motion_reel_showcase_1796128122471.jpg'
  };

  /* ------------------------------------------------------------------
   * 4. 7 Pure-Visual Architectural Composition Engines (ZERO Text)
   * ------------------------------------------------------------------ */
  var uidCounter = 0;

  function renderVisual(kind, cfg, accent, isModal) {
    var a = accent.primary;
    var tint = accent.tint;
    var soft = accent.soft;
    var gradId = 'rsVGrad_' + (++uidCounter);

    switch (kind) {

      /* 1. Full-Bleed Clean Studio Artwork + Subtle Corner Viewfinder Brackets */
      case 'fullBleedFrame':
        return '<div class="w-full h-full relative overflow-hidden bg-[#101828]">' +
          '<img src="' + cfg.img + '" alt="" class="rs-calm-photo w-full h-full object-cover object-center block" />' +
          '<div class="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-black/10 pointer-events-none"></div>' +
          '<span class="absolute top-2.5 left-2.5 w-3.5 h-3.5 border-t-2 border-l-2 pointer-events-none" style="border-color:' + tint + '"></span>' +
          '<span class="absolute top-2.5 right-2.5 w-3.5 h-3.5 border-t-2 border-r-2 pointer-events-none" style="border-color:' + tint + '"></span>' +
          '<span class="absolute bottom-2.5 left-2.5 w-3.5 h-3.5 border-b-2 border-l-2 pointer-events-none" style="border-color:' + tint + '"></span>' +
          '<span class="absolute bottom-2.5 right-2.5 w-3.5 h-3.5 border-b-2 border-r-2 pointer-events-none" style="border-color:' + tint + '"></span>' +
        '</div>';

      /* 2. Architectural Drafting Blueprint (Photo Left + Precision Geometry SVG Right) */
      case 'blueprintDraft':
        return '<div class="rs-blueprint-grid w-full h-full grid grid-cols-12 overflow-hidden">' +
          '<div class="col-span-7 relative h-full overflow-hidden bg-slate-200">' +
            '<img src="' + cfg.img + '" alt="" class="w-full h-full object-cover object-center block" />' +
          '</div>' +
          '<div class="col-span-5 relative h-full border-l border-slate-300/80 flex items-center justify-center p-2.5 bg-[#FAF8F2]">' +
            '<svg viewBox="0 0 120 120" class="w-full max-w-[126px] h-auto" fill="none">' +
              '<rect x="12" y="12" width="96" height="96" stroke="#CBD5E1" stroke-width="1" stroke-dasharray="3 3"/>' +
              '<line x1="60" y1="6" x2="60" y2="114" stroke="#CBD5E1" stroke-width="0.9"/>' +
              '<line x1="6" y1="60" x2="114" y2="60" stroke="#CBD5E1" stroke-width="0.9"/>' +
              '<circle cx="60" cy="60" r="38" stroke="' + a + '" stroke-width="1.8" class="rs-svg-trace"/>' +
              '<circle cx="60" cy="60" r="22" stroke="#0B1528" stroke-width="1.3" class="rs-svg-trace"/>' +
              '<polygon points="60,26 92,84 28,84" stroke="' + tint + '" stroke-width="1.7" fill="' + soft + '" fill-opacity="0.48" class="rs-svg-trace"/>' +
            '</svg>' +
          '</div>' +
        '</div>';

      /* 3. Pure Architectural Pigment & Material Columns (Top Inset Strip + Proportional Color Columns) */
      case 'materialColumns':
        return '<div class="w-full h-full flex flex-col gap-2 ' + (isModal ? 'p-4' : 'p-2.5') + ' bg-[#F6F5F1]">' +
          '<div class="' + (isModal ? 'h-24' : 'h-14') + ' w-full rounded-[6px] overflow-hidden border border-slate-200/90 shrink-0 bg-slate-100">' +
            '<img src="' + cfg.img + '" alt="" class="w-full h-full object-cover object-center block" />' +
          '</div>' +
          '<div class="grid grid-cols-4 ' + (isModal ? 'gap-3' : 'gap-2') + ' flex-1 min-h-0">' +
            cfg.colors.map(function (hex, idx) {
              var borderCol = (hex.toUpperCase() === '#FFFFFF' || hex.toUpperCase() === '#F7F5EE') ? 'border-slate-300' : 'border-black/10';
              return '<div class="rounded-[7px] border ' + borderCol + ' relative overflow-hidden shadow-xs" style="background:' + hex + ';">' +
                '<div class="absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-white/15 to-transparent pointer-events-none"></div>' +
                '<span class="absolute bottom-2 right-2 w-2.5 h-2.5 rounded-full border border-white/40" style="background:' + (idx === 2 ? '#FFFFFF' : tint) + '; opacity: 0.72;"></span>' +
              '</div>';
            }).join('') +
          '</div>' +
        '</div>';

      /* 4. Dual Split Studio Composition (Two Contrasting High-Res Visuals Side by Side) */
      case 'splitDuoFrame':
        return '<div class="w-full h-full grid grid-cols-12 gap-1 bg-white p-1">' +
          '<div class="col-span-7 h-full rounded-[6px] overflow-hidden bg-slate-100">' +
            '<img src="' + cfg.leftImg + '" alt="" class="rs-calm-photo w-full h-full object-cover object-center block" />' +
          '</div>' +
          '<div class="col-span-5 h-full rounded-[6px] overflow-hidden bg-slate-100">' +
            '<img src="' + cfg.rightImg + '" alt="" class="w-full h-full object-cover object-center block" />' +
          '</div>' +
        '</div>';

      /* 5. Layered Depth Mockup Pair (Clean Browser Window Frame + Elevated Inset Frame — Zero Chrome Text) */
      case 'layeredDeviceCards':
        return '<div class="w-full h-full relative overflow-hidden ' + (isModal ? 'p-4' : 'p-2.5') + ' bg-[#E9EDF4]">' +
          '<div class="w-[84%] h-[88%] rounded-[8px] overflow-hidden border border-slate-300/80 bg-white shadow-[0_14px_30px_-14px_rgba(11,21,40,0.22)] flex flex-col">' +
            '<div class="px-2.5 py-1.5 bg-[#F8FAFC] border-b border-slate-200/80 flex items-center gap-1 shrink-0">' +
              '<span class="w-1.5 h-1.5 rounded-full bg-rose-400"></span>' +
              '<span class="w-1.5 h-1.5 rounded-full bg-amber-400"></span>' +
              '<span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>' +
            '</div>' +
            '<div class="flex-1 min-h-0 overflow-hidden bg-slate-100">' +
              '<img src="' + cfg.img + '" alt="" class="w-full h-full object-cover object-center block" />' +
            '</div>' +
          '</div>' +
          '<div class="absolute right-2.5 bottom-2.5 w-[44%] h-[58%] rounded-[8px] overflow-hidden border-2 border-white shadow-[0_18px_36px_-12px_rgba(11,21,40,0.38)] bg-[#0B1528]">' +
            '<img src="' + cfg.insetImg + '" alt="" class="w-full h-full object-cover object-center block" />' +
          '</div>' +
        '</div>';

      /* 6. Symmetrical 3-Plane Perspective Fan (Hero Center Showcase + Flanked Angled Planes) */
      case 'triptychPlanes':
        return '<div class="w-full h-full relative overflow-hidden ' + (isModal ? 'p-4' : 'p-2.5') + ' flex items-center justify-center bg-[#E8ECF3]">' +
          '<div class="absolute left-2 w-[38%] h-[80%] rounded-[8px] overflow-hidden border border-slate-300/80 bg-white shadow-md -rotate-3">' +
            '<img src="' + cfg.leftImg + '" alt="" class="w-full h-full object-cover block" />' +
          '</div>' +
          '<div class="absolute right-2 w-[38%] h-[80%] rounded-[8px] overflow-hidden border border-slate-300/80 bg-white shadow-md rotate-3">' +
            '<img src="' + cfg.rightImg + '" alt="" class="w-full h-full object-cover block" />' +
          '</div>' +
          '<div class="relative z-10 w-[56%] h-[94%] rounded-[9px] overflow-hidden border-2 border-white bg-[#0B1528] shadow-[0_22px_40px_-14px_rgba(11,21,40,0.42)]">' +
            '<img src="' + cfg.centerImg + '" alt="" class="rs-calm-photo w-full h-full object-cover object-center block" />' +
          '</div>' +
        '</div>';

      /* 7. Pure Visual Motion Curve / Waveform Stage (Zero Words/Numbers — Only Visual Studio Frame + Live Easing Curve) */
      case 'motionWaveCanvas':
        return '<div class="w-full h-full grid grid-rows-12 gap-2 ' + (isModal ? 'p-4' : 'p-2.5') + ' bg-[#0B1528]">' +
          '<div class="row-span-7 rounded-[7px] overflow-hidden border border-white/15 relative bg-black">' +
            '<img src="' + cfg.img + '" alt="" class="rs-calm-photo w-full h-full object-cover object-center block" />' +
            '<div class="absolute inset-0 bg-gradient-to-t from-[#0B1528]/55 via-transparent to-transparent pointer-events-none"></div>' +
          '</div>' +
          '<div class="row-span-5 rounded-[7px] border border-white/10 bg-[#111C32] relative overflow-hidden p-2 flex flex-col justify-between">' +
            '<svg viewBox="0 0 240 54" class="w-full h-full" preserveAspectRatio="none" fill="none">' +
              '<defs><linearGradient id="' + gradId + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="' + tint + '" stop-opacity="0.35"/><stop offset="100%" stop-color="' + tint + '" stop-opacity="0"/></linearGradient></defs>' +
              '<line x1="0" y1="18" x2="240" y2="18" stroke="rgba(255,255,255,0.08)" stroke-width="1"/>' +
              '<line x1="0" y1="36" x2="240" y2="36" stroke="rgba(255,255,255,0.08)" stroke-width="1"/>' +
              '<path d="M6 48 C 52 46, 86 12, 128 24 C 166 35, 198 8, 234 10 L 234 52 L 6 52 Z" fill="url(#' + gradId + ')"/>' +
              '<path d="M6 48 C 52 46, 86 12, 128 24 C 166 35, 198 8, 234 10" stroke="' + tint + '" stroke-width="2.4" stroke-linecap="round" class="rs-svg-trace"/>' +
              '<rect x="124" y="20" width="7" height="7" transform="rotate(45 127.5 23.5)" fill="#D4AF37"/>' +
              '<circle cx="234" cy="10" r="3.5" fill="#FFFFFF"/>' +
            '</svg>' +
          '</div>' +
        '</div>';

      default:
        return '';
    }
  }

  /* ------------------------------------------------------------------
   * 5. All 130 Curated Pure-Visual Scenes (5 Distinct Cards Per Service)
   * ------------------------------------------------------------------ */
  var DATA = {
    brand: [
      /* Step 01: Strategy & Brief */
      [
        { en: 'Editorial Moodboard Study', kind: 'fullBleedFrame', cfg: { img: PHOTOS.moodboard } },
        { en: 'Material & Texture Swatches', kind: 'materialColumns', cfg: { img: PHOTOS.moodboard, colors: ['#0B1528', '#D4AF37', '#F7F5EE', '#334155'] } },
        { en: 'Category Positioning Split', kind: 'splitDuoFrame', cfg: { leftImg: PHOTOS.moodboard, rightImg: PHOTOS.uiux } },
        { en: 'Creative Direction Presentation', kind: 'layeredDeviceCards', cfg: { img: PHOTOS.webShowcase, insetImg: PHOTOS.moodboard } },
        { en: 'Moodboard & Strategy Trio', kind: 'triptychPlanes', cfg: { leftImg: PHOTOS.uiux, rightImg: PHOTOS.specimen, centerImg: PHOTOS.moodboard } }
      ],
      /* Step 02: Sketch & Vector */
      [
        { en: 'Golden Ratio Construction Grid', kind: 'blueprintDraft', cfg: { img: PHOTOS.crest } },
        { en: 'Hand Sketch Paper Studies', kind: 'fullBleedFrame', cfg: { img: PHOTOS.sketch } },
        { en: 'Mark Lockup Perspective Trio', kind: 'triptychPlanes', cfg: { leftImg: PHOTOS.sketch, rightImg: PHOTOS.foil, centerImg: PHOTOS.crest } },
        { en: 'Embossed Crest & Pencil Split', kind: 'splitDuoFrame', cfg: { leftImg: PHOTOS.sketch, rightImg: PHOTOS.crest } },
        { en: 'Scalable Vector Workbench', kind: 'layeredDeviceCards', cfg: { img: PHOTOS.crest, insetImg: PHOTOS.sketch } }
      ],
      /* Step 03: Color & Typography */
      [
        { en: '60-30-10 Pigment Columns', kind: 'materialColumns', cfg: { img: PHOTOS.specimen, colors: ['#FFFFFF', '#0B1528', '#D4AF37', '#475569'] } },
        { en: 'Typography Specimen Spread', kind: 'fullBleedFrame', cfg: { img: PHOTOS.specimen } },
        { en: 'Foil Ink & Type Pairing', kind: 'splitDuoFrame', cfg: { leftImg: PHOTOS.specimen, rightImg: PHOTOS.foil } },
        { en: 'Design Token Screen Sync', kind: 'layeredDeviceCards', cfg: { img: PHOTOS.specimen, insetImg: PHOTOS.webShowcase } },
        { en: 'Optical Contrast Curve', kind: 'motionWaveCanvas', cfg: { img: PHOTOS.foil } }
      ],
      /* Step 04: Print & Packaging */
      [
        { en: 'Unboxing Suite & Stationery', kind: 'splitDuoFrame', cfg: { leftImg: PHOTOS.unboxing, rightImg: PHOTOS.foil } },
        { en: 'Magnetic Box Hero Staging', kind: 'fullBleedFrame', cfg: { img: PHOTOS.unboxing } },
        { en: 'Die-Line Structural Grid', kind: 'blueprintDraft', cfg: { img: PHOTOS.packaging } },
        { en: '3-Piece Packaging Trio', kind: 'triptychPlanes', cfg: { leftImg: PHOTOS.foil, rightImg: PHOTOS.packaging, centerImg: PHOTOS.unboxing } },
        { en: 'Metallic Press Palette', kind: 'materialColumns', cfg: { img: PHOTOS.foil, colors: ['#0B1528', '#C89D28', '#1E293B', '#FAF8F2'] } }
      ],
      /* Step 05: Brand Guidelines */
      [
        { en: 'Brand Bible Digital & Print', kind: 'layeredDeviceCards', cfg: { img: PHOTOS.guidelines, insetImg: PHOTOS.crest } },
        { en: 'Hardcover Visual Manual', kind: 'fullBleedFrame', cfg: { img: PHOTOS.guidelines } },
        { en: 'Clearspace Rule Grid', kind: 'blueprintDraft', cfg: { img: PHOTOS.guidelines } },
        { en: 'Manual & Digital Rollout Trio', kind: 'triptychPlanes', cfg: { leftImg: PHOTOS.unboxing, rightImg: PHOTOS.webShowcase, centerImg: PHOTOS.guidelines } },
        { en: 'Master Archive Spread', kind: 'splitDuoFrame', cfg: { leftImg: PHOTOS.guidelines, rightImg: PHOTOS.specimen } }
      ]
    ],

    web: [
      /* Step 01: System Architecture */
      [
        { en: 'Cloud Platform Topology', kind: 'layeredDeviceCards', cfg: { img: PHOTOS.webShowcase, insetImg: PHOTOS.blueprint } },
        { en: 'System Drafting Grid', kind: 'blueprintDraft', cfg: { img: PHOTOS.blueprint } },
        { en: 'Full-Stack Studio View', kind: 'fullBleedFrame', cfg: { img: PHOTOS.blueprint } },
        { en: 'Server & Database Pairing', kind: 'splitDuoFrame', cfg: { leftImg: PHOTOS.blueprint, rightImg: PHOTOS.tech } },
        { en: 'Multi-Tier Architecture Trio', kind: 'triptychPlanes', cfg: { leftImg: PHOTOS.tech, rightImg: PHOTOS.webdev, centerImg: PHOTOS.blueprint } }
      ],
      /* Step 02: UI System & Prototype */
      [
        { en: 'Desktop & Mobile UI Trio', kind: 'triptychPlanes', cfg: { leftImg: PHOTOS.uiux, rightImg: PHOTOS.fintechApp, centerImg: PHOTOS.webShowcase } },
        { en: 'FinTech Mobile App Screen', kind: 'fullBleedFrame', cfg: { img: PHOTOS.fintechApp } },
        { en: 'UI Surface Color Palette', kind: 'materialColumns', cfg: { img: PHOTOS.uiux, colors: ['#FFFFFF', '#0B1528', '#1D4ED8', '#D4AF37'] } },
        { en: 'Responsive Breakpoint Grid', kind: 'blueprintDraft', cfg: { img: PHOTOS.uiux } },
        { en: 'Figma Component Split', kind: 'splitDuoFrame', cfg: { leftImg: PHOTOS.uiux, rightImg: PHOTOS.webShowcase } }
      ],
      /* Step 03: Frontend Engineering */
      [
        { en: 'Production React Environment', kind: 'fullBleedFrame', cfg: { img: PHOTOS.webdev } },
        { en: 'Render Speed Telemetry', kind: 'motionWaveCanvas', cfg: { img: PHOTOS.webdev } },
        { en: 'SSR App & Mobile Preview', kind: 'layeredDeviceCards', cfg: { img: PHOTOS.webShowcase, insetImg: PHOTOS.webdev } },
        { en: 'Clean Frontend Stack Split', kind: 'splitDuoFrame', cfg: { leftImg: PHOTOS.webdev, rightImg: PHOTOS.fintechApp } },
        { en: 'Cross-Viewport Device Fan', kind: 'triptychPlanes', cfg: { leftImg: PHOTOS.fintechApp, rightImg: PHOTOS.webdev, centerImg: PHOTOS.webShowcase } }
      ],
      /* Step 04: Backend & APIs */
      [
        { en: 'Server Core & API Telemetry', kind: 'motionWaveCanvas', cfg: { img: PHOTOS.tech } },
        { en: 'Database & Gateway Split', kind: 'splitDuoFrame', cfg: { leftImg: PHOTOS.tech, rightImg: PHOTOS.blueprint } },
        { en: 'Webhook & Payment Console', kind: 'layeredDeviceCards', cfg: { img: PHOTOS.tech, insetImg: PHOTOS.fintechApp } },
        { en: 'Cloud Engineering Cluster', kind: 'fullBleedFrame', cfg: { img: PHOTOS.tech } },
        { en: 'API Infrastructure Grid', kind: 'blueprintDraft', cfg: { img: PHOTOS.tech } }
      ],
      /* Step 05: Speed & Security */
      [
        { en: 'Audit Score & SSL Monoliths', kind: 'materialColumns', cfg: { img: PHOTOS.tech, colors: ['#047857', '#1D4ED8', '#0B1528', '#D4AF37'] } },
        { en: 'Security Perimeter Grid', kind: 'blueprintDraft', cfg: { img: PHOTOS.blueprint } },
        { en: 'Hardened Edge Showcase', kind: 'fullBleedFrame', cfg: { img: PHOTOS.webShowcase } },
        { en: 'Protection & Speed Curve', kind: 'motionWaveCanvas', cfg: { img: PHOTOS.blueprint } },
        { en: 'WAF & App Security Trio', kind: 'triptychPlanes', cfg: { leftImg: PHOTOS.tech, rightImg: PHOTOS.webdev, centerImg: PHOTOS.webShowcase } }
      ],
      /* Step 06: Cloud CI/CD & Care */
      [
        { en: 'Deployment Pipeline Split', kind: 'splitDuoFrame', cfg: { leftImg: PHOTOS.tech, rightImg: PHOTOS.webShowcase } },
        { en: 'Zero-Downtime Operations', kind: 'fullBleedFrame', cfg: { img: PHOTOS.tech } },
        { en: '365-Day Uptime Waveform', kind: 'motionWaveCanvas', cfg: { img: PHOTOS.webShowcase } },
        { en: 'Docker Release Mockup', kind: 'layeredDeviceCards', cfg: { img: PHOTOS.blueprint, insetImg: PHOTOS.tech } },
        { en: 'Production Cloud Suite', kind: 'triptychPlanes', cfg: { leftImg: PHOTOS.blueprint, rightImg: PHOTOS.webdev, centerImg: PHOTOS.tech } }
      ]
    ],

    marketing: [
      /* Step 01: Market & Funnel Audit */
      [
        { en: 'Growth Analytics Studio', kind: 'fullBleedFrame', cfg: { img: PHOTOS.growth } },
        { en: 'Unit Profit Scale Columns', kind: 'materialColumns', cfg: { img: PHOTOS.growth, colors: ['#334155', '#047857', '#10B981', '#D4AF37'] } },
        { en: 'Funnel Conversion Trajectory', kind: 'motionWaveCanvas', cfg: { img: PHOTOS.growth } },
        { en: 'Audit & Creative Pairing', kind: 'splitDuoFrame', cfg: { leftImg: PHOTOS.growth, rightImg: PHOTOS.ads } },
        { en: 'Live Funnel Workbench', kind: 'layeredDeviceCards', cfg: { img: PHOTOS.webShowcase, insetImg: PHOTOS.growth } }
      ],
      /* Step 02: Technical & On-Page SEO */
      [
        { en: 'Organic Search Growth Curve', kind: 'motionWaveCanvas', cfg: { img: PHOTOS.webdev } },
        { en: 'Search Schema Blueprint', kind: 'blueprintDraft', cfg: { img: PHOTOS.webdev } },
        { en: 'SEO Infrastructure Split', kind: 'splitDuoFrame', cfg: { leftImg: PHOTOS.growth, rightImg: PHOTOS.webShowcase } },
        { en: 'Editorial Content Authority', kind: 'fullBleedFrame', cfg: { img: PHOTOS.webShowcase } },
        { en: 'Search Performance Fan', kind: 'triptychPlanes', cfg: { leftImg: PHOTOS.webdev, rightImg: PHOTOS.growth, centerImg: PHOTOS.webShowcase } }
      ],
      /* Step 03: Meta & Google Paid Ads */
      [
        { en: 'Multi-Channel Ad Formats', kind: 'triptychPlanes', cfg: { leftImg: PHOTOS.ads, rightImg: PHOTOS.motion3d, centerImg: PHOTOS.fintechApp } },
        { en: 'ROAS Scaling Progression', kind: 'materialColumns', cfg: { img: PHOTOS.ads, colors: ['#334155', '#1D4ED8', '#047857', '#D4AF37'] } },
        { en: 'Paid Creative Studio', kind: 'fullBleedFrame', cfg: { img: PHOTOS.ads } },
        { en: 'Ad Video & Mobile Split', kind: 'splitDuoFrame', cfg: { leftImg: PHOTOS.ads, rightImg: PHOTOS.motion3d } },
        { en: 'Campaign Scaling Curve', kind: 'motionWaveCanvas', cfg: { img: PHOTOS.ads } }
      ],
      /* Step 04: Server-Side CAPI Tracking */
      [
        { en: 'Attribution Telemetry Split', kind: 'splitDuoFrame', cfg: { leftImg: PHOTOS.tech, rightImg: PHOTOS.growth } },
        { en: 'Signal Match Curve', kind: 'motionWaveCanvas', cfg: { img: PHOTOS.tech } },
        { en: 'First-Party CNAME Spec', kind: 'blueprintDraft', cfg: { img: PHOTOS.blueprint } },
        { en: 'Looker Attribution Console', kind: 'layeredDeviceCards', cfg: { img: PHOTOS.growth, insetImg: PHOTOS.tech } },
        { en: 'Server Tracking Operations', kind: 'fullBleedFrame', cfg: { img: PHOTOS.tech } }
      ],
      /* Step 05: CRO & Funnel Scaling */
      [
        { en: 'Order Value Escalation', kind: 'materialColumns', cfg: { img: PHOTOS.unboxing, colors: ['#334155', '#047857', '#10B981', '#D4AF37'] } },
        { en: 'Frictionless Checkout Pair', kind: 'layeredDeviceCards', cfg: { img: PHOTOS.fintechApp, insetImg: PHOTOS.unboxing } },
        { en: 'Post-Purchase Retention', kind: 'fullBleedFrame', cfg: { img: PHOTOS.unboxing } },
        { en: 'Lander & Funnel Split', kind: 'splitDuoFrame', cfg: { leftImg: PHOTOS.fintechApp, rightImg: PHOTOS.growth } },
        { en: 'Revenue LTV Curve', kind: 'motionWaveCanvas', cfg: { img: PHOTOS.unboxing } }
      ]
    ],

    ai: [
      /* Step 01: Process Audit & Map */
      [
        { en: 'AI Workflow Studio Desk', kind: 'fullBleedFrame', cfg: { img: PHOTOS.aiStudio } },
        { en: 'Operational Bandwidth Curve', kind: 'motionWaveCanvas', cfg: { img: PHOTOS.aiStudio } },
        { en: 'Automation Mapping Grid', kind: 'blueprintDraft', cfg: { img: PHOTOS.blueprint } },
        { en: 'Ops & Platform Split', kind: 'splitDuoFrame', cfg: { leftImg: PHOTOS.aiStudio, rightImg: PHOTOS.webShowcase } },
        { en: 'Pipeline Control Workbench', kind: 'layeredDeviceCards', cfg: { img: PHOTOS.aiStudio, insetImg: PHOTOS.webShowcase } }
      ],
      /* Step 02: n8n Workflow Design */
      [
        { en: 'Node Canvas Architecture', kind: 'layeredDeviceCards', cfg: { img: PHOTOS.aiStudio, insetImg: PHOTOS.blueprint } },
        { en: 'Multi-App Sync Columns', kind: 'materialColumns', cfg: { img: PHOTOS.aiStudio, colors: ['#0E7490', '#0B1528', '#047857', '#1D4ED8'] } },
        { en: 'Server Infrastructure Split', kind: 'splitDuoFrame', cfg: { leftImg: PHOTOS.tech, rightImg: PHOTOS.aiStudio } },
        { en: 'Orchestration Waveform', kind: 'motionWaveCanvas', cfg: { img: PHOTOS.tech } },
        { en: 'Private Cloud Cluster', kind: 'fullBleedFrame', cfg: { img: PHOTOS.tech } }
      ],
      /* Step 03: Custom AI Agents */
      [
        { en: 'Omnichannel Agent Trio', kind: 'triptychPlanes', cfg: { leftImg: PHOTOS.aiStudio, rightImg: PHOTOS.fintechApp, centerImg: PHOTOS.aiBot } },
        { en: 'Private Vector Recall Grid', kind: 'blueprintDraft', cfg: { img: PHOTOS.aiBot } },
        { en: 'Pipeline Booking Velocity', kind: 'motionWaveCanvas', cfg: { img: PHOTOS.aiBot } },
        { en: 'Conversational AI Concierge', kind: 'fullBleedFrame', cfg: { img: PHOTOS.aiBot } },
        { en: 'RAG Grounding Split', kind: 'splitDuoFrame', cfg: { leftImg: PHOTOS.aiBot, rightImg: PHOTOS.aiStudio } }
      ],
      /* Step 04: CRM & WhatsApp Sync */
      [
        { en: 'WhatsApp & CRM Pipeline Split', kind: 'splitDuoFrame', cfg: { leftImg: PHOTOS.aiBot, rightImg: PHOTOS.fintechApp } },
        { en: 'Deal Recovery Curve', kind: 'motionWaveCanvas', cfg: { img: PHOTOS.fintechApp } },
        { en: 'Unified CRM Workbench', kind: 'layeredDeviceCards', cfg: { img: PHOTOS.fintechApp, insetImg: PHOTOS.aiBot } },
        { en: 'Omnichannel Messaging Trio', kind: 'triptychPlanes', cfg: { leftImg: PHOTOS.aiStudio, rightImg: PHOTOS.growth, centerImg: PHOTOS.fintechApp } },
        { en: 'Automated Lead Routing', kind: 'fullBleedFrame', cfg: { img: PHOTOS.growth } }
      ],
      /* Step 05: Guardrails & Monitoring */
      [
        { en: 'Guardrail Scope Topology', kind: 'blueprintDraft', cfg: { img: PHOTOS.tech } },
        { en: 'Governance SLA Benchmarks', kind: 'materialColumns', cfg: { img: PHOTOS.tech, colors: ['#0B1528', '#0E7490', '#047857', '#D4AF37'] } },
        { en: 'Privacy & Audit Split', kind: 'splitDuoFrame', cfg: { leftImg: PHOTOS.aiStudio, rightImg: PHOTOS.blueprint } },
        { en: 'Token Guard Telemetry', kind: 'motionWaveCanvas', cfg: { img: PHOTOS.blueprint } },
        { en: 'Enterprise AI Control Room', kind: 'fullBleedFrame', cfg: { img: PHOTOS.blueprint } }
      ]
    ],

    motion: [
      /* Step 01: Script & Storyboard */
      [
        { en: 'Cinema Storyboard Studio', kind: 'fullBleedFrame', cfg: { img: PHOTOS.cinema } },
        { en: 'Lookbook Lighting Palette', kind: 'materialColumns', cfg: { img: PHOTOS.motion3d, colors: ['#0B1528', '#3730A3', '#B45309', '#F8FAFC'] } },
        { en: 'Storyboard & Render Split', kind: 'splitDuoFrame', cfg: { leftImg: PHOTOS.cinema, rightImg: PHOTOS.motion3d } },
        { en: 'Pre-Production Styleframes', kind: 'layeredDeviceCards', cfg: { img: PHOTOS.cinema, insetImg: PHOTOS.motion3d } },
        { en: 'Audience Retention Curve', kind: 'motionWaveCanvas', cfg: { img: PHOTOS.cinema } }
      ],
      /* Step 02: Asset & 3D Prep */
      [
        { en: '3D Rigging & Camera Depth Grid', kind: 'blueprintDraft', cfg: { img: PHOTOS.motion3d } },
        { en: 'Raytraced Studio Geometry', kind: 'fullBleedFrame', cfg: { img: PHOTOS.motion3d } },
        { en: '3D Metal & Crest Relief', kind: 'splitDuoFrame', cfg: { leftImg: PHOTOS.motion3d, rightImg: PHOTOS.crest } },
        { en: 'Multi-Plane Staging Pair', kind: 'layeredDeviceCards', cfg: { img: PHOTOS.motion3d, insetImg: PHOTOS.fintechApp } },
        { en: 'Asset Layer Perspective Trio', kind: 'triptychPlanes', cfg: { leftImg: PHOTOS.crest, rightImg: PHOTOS.cinema, centerImg: PHOTOS.motion3d } }
      ],
      /* Step 03: Keyframe Animation */
      [
        { en: '60fps Dynamic Motion Trio', kind: 'triptychPlanes', cfg: { leftImg: PHOTOS.cinema, rightImg: PHOTOS.webShowcase, centerImg: PHOTOS.motion3d } },
        { en: 'Bezier Speed Graph Curve', kind: 'motionWaveCanvas', cfg: { img: PHOTOS.motion3d } },
        { en: 'Kinetic Typography Workbench', kind: 'layeredDeviceCards', cfg: { img: PHOTOS.cinema, insetImg: PHOTOS.unboxing } },
        { en: 'Signature Logo & 3D Split', kind: 'splitDuoFrame', cfg: { leftImg: PHOTOS.motion3d, rightImg: PHOTOS.unboxing } },
        { en: 'After Effects Frame Suite', kind: 'fullBleedFrame', cfg: { img: PHOTOS.uiux } }
      ],
      /* Step 04: Sound & Color Grading */
      [
        { en: 'DaVinci Rec.709 Color Palette', kind: 'materialColumns', cfg: { img: PHOTOS.cinema, colors: ['#0B1528', '#3730A3', '#B45309', '#FAF8F2'] } },
        { en: 'Cinema Sound & Grade Suite', kind: 'fullBleedFrame', cfg: { img: PHOTOS.cinema } },
        { en: 'Broadcast Audio Waveform', kind: 'motionWaveCanvas', cfg: { img: PHOTOS.cinema } },
        { en: 'Color LUT & Scope Grid', kind: 'blueprintDraft', cfg: { img: PHOTOS.cinema } },
        { en: 'Post-Production Trio', kind: 'triptychPlanes', cfg: { leftImg: PHOTOS.ads, rightImg: PHOTOS.motion3d, centerImg: PHOTOS.cinema } }
      ],
      /* Step 05: 4K Export & Lottie JSON */
      [
        { en: '4K Masters & Mobile Cuts Split', kind: 'splitDuoFrame', cfg: { leftImg: PHOTOS.motion3d, rightImg: PHOTOS.fintechApp } },
        { en: 'Multi-Aspect Delivery Pair', kind: 'layeredDeviceCards', cfg: { img: PHOTOS.webShowcase, insetImg: PHOTOS.fintechApp } },
        { en: '16:9, 9:16 & Lottie Vector Fan', kind: 'triptychPlanes', cfg: { leftImg: PHOTOS.cinema, rightImg: PHOTOS.fintechApp, centerImg: PHOTOS.motion3d } },
        { en: 'Bitrate & Frame Pacing Curve', kind: 'motionWaveCanvas', cfg: { img: PHOTOS.motion3d } },
        { en: 'Final Ultra-HD Master View', kind: 'fullBleedFrame', cfg: { img: PHOTOS.webShowcase } }
      ]
    ]
  };

  /* ------------------------------------------------------------------
   * 6. Helper: Extract Background Parade Images for a Card
   * ------------------------------------------------------------------ */
  function collectCardPhotos(scenes) {
    var imgs = [];
    scenes.forEach(function (sc) {
      var c = sc.cfg || {};
      [c.img, c.centerImg, c.leftImg, c.rightImg, c.insetImg].forEach(function (src) {
        if (src && imgs.indexOf(src) === -1) imgs.push(src);
      });
    });
    return imgs;
  }

  /* ------------------------------------------------------------------
   * 7. Detect Active Page Discipline
   * ------------------------------------------------------------------ */
  function detectServiceKey() {
    var attr = document.body.getAttribute('data-rs-service');
    if (attr && DATA[attr]) return attr;
    var p = (window.location.pathname || '').toLowerCase();
    if (p.indexOf('graphic') !== -1) return 'brand';
    if (p.indexOf('web') !== -1) return 'web';
    if (p.indexOf('marketing') !== -1) return 'marketing';
    if (p.indexOf('ai') !== -1) return 'ai';
    if (p.indexOf('motion') !== -1) return 'motion';
    return 'brand';
  }

  /* ------------------------------------------------------------------
   * 8. Stage Builder (Background Parade + Right -> Stand -> Left Slides)
   * ------------------------------------------------------------------ */
  function createReelStage(container, serviceKey, cardIdx, options) {
    var scenes = (DATA[serviceKey] && DATA[serviceKey][cardIdx]) || [];
    if (!scenes.length) return null;
    var accent = ACCENTS[serviceKey] || ACCENTS.brand;
    var isModal = !!(options && options.isModal);
    var activeScene = (options && typeof options.startIndex === 'number') ? (options.startIndex % scenes.length) : 0;

    container.innerHTML = '';
    var stage = document.createElement('div');
    stage.className = 'rs-reel-stage' + (isModal ? ' is-modal' : '');

    /* Background Depth Parade (designs gently moving in behind) */
    var paradePhotos = collectCardPhotos(scenes);
    if (paradePhotos.length) {
      var paradeWrap = document.createElement('div');
      paradeWrap.className = 'rs-bg-parade';
      var paradeTrack = document.createElement('div');
      paradeTrack.className = 'rs-bg-parade-track';
      paradeTrack.style.animationDuration = (20 + (cardIdx % 3) * 4) + 's';
      /* Duplicate list once for seamless infinite background parade */
      var repeated = paradePhotos.concat(paradePhotos);
      repeated.forEach(function (src) {
        var tile = document.createElement('div');
        tile.className = 'rs-bg-parade-tile';
        tile.innerHTML = '<img src="' + src + '" alt="" loading="lazy" />';
        paradeTrack.appendChild(tile);
      });
      paradeWrap.appendChild(paradeTrack);
      stage.appendChild(paradeWrap);
    }

    /* Foreground Slide Stack */
    var slideEls = [];
    scenes.forEach(function (scene, sIdx) {
      var slide = document.createElement('div');
      slide.className = 'rs-reel-slide' + (sIdx === activeScene ? ' is-active' : '');
      slide.innerHTML = renderVisual(scene.kind, scene.cfg, accent, isModal);
      stage.appendChild(slide);
      slideEls.push(slide);
    });

    /* Modal Scene Switcher Dock (Clean external controls; artwork itself stays text-free) */
    var dockTitle = null;
    var tabBtns = [];
    if (isModal) {
      var dock = document.createElement('div');
      dock.className = 'rs-modal-dock';

      var topRow = document.createElement('div');
      topRow.className = 'flex items-center justify-between gap-3 mb-2';
      dockTitle = document.createElement('div');
      dockTitle.className = 'font-display font-extrabold text-sm sm:text-base text-[#0B1222] truncate';
      topRow.appendChild(dockTitle);
      dock.appendChild(topRow);

      var tabGrid = document.createElement('div');
      tabGrid.className = 'grid grid-cols-5 gap-1.5';
      scenes.forEach(function (scene, sIdx) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'rs-modal-tab-btn';
        btn.addEventListener('click', function () {
          goTo(sIdx, true);
        });
        tabGrid.appendChild(btn);
        tabBtns.push(btn);
      });
      dock.appendChild(tabGrid);
      stage.appendChild(dock);
    }

    container.appendChild(stage);

    var timerId = null;
    var leaveCleanupTimers = [];

    function syncDock() {
      if (!isModal) return;
      var current = scenes[activeScene];
      if (dockTitle) dockTitle.textContent = current.en;
      tabBtns.forEach(function (btn, i) {
        var label = scenes[i].en;
        btn.textContent = label;
        btn.title = label;
        btn.classList.toggle('is-active', i === activeScene);
      });
    }

    function transitionTo(nextIdx) {
      var prevIdx = activeScene;
      nextIdx = ((nextIdx % scenes.length) + scenes.length) % scenes.length;
      if (prevIdx === nextIdx) return;

      var prevSlide = slideEls[prevIdx];
      var nextSlide = slideEls[nextIdx];

      /* Stage nextSlide quietly on the right before sliding in */
      nextSlide.classList.remove('is-leaving', 'is-active');
      void nextSlide.offsetWidth;

      /* Send prevSlide smoothly left, bring nextSlide smoothly in from right to stand */
      prevSlide.classList.remove('is-active');
      prevSlide.classList.add('is-leaving');
      nextSlide.classList.add('is-active');

      activeScene = nextIdx;
      syncDock();

      var cleanupId = setTimeout(function () {
        prevSlide.classList.remove('is-leaving');
      }, 1020);
      leaveCleanupTimers.push(cleanupId);
    }

    function scheduleNext(delayMs) {
      if (timerId) clearTimeout(timerId);
      timerId = setTimeout(function () {
        transitionTo((activeScene + 1) % scenes.length);
        if (options && typeof options.onSceneChange === 'function') {
          options.onSceneChange(activeScene);
        }
        scheduleNext(SCENE_DURATION_MS);
      }, delayMs);
    }

    function goTo(idx, resetTimer) {
      transitionTo(idx);
      if (options && typeof options.onSceneChange === 'function') {
        options.onSceneChange(activeScene);
      }
      if (resetTimer) {
        scheduleNext(SCENE_DURATION_MS);
      }
    }

    syncDock();
    var initialDelay = (options && typeof options.initialDelayMs === 'number') ? options.initialDelayMs : SCENE_DURATION_MS;
    scheduleNext(initialDelay);

    return {
      getActive: function () { return activeScene; },
      goTo: function (i) { goTo(i, true); },
      refreshLang: syncDock,
      destroy: function () {
        if (timerId) clearTimeout(timerId);
        leaveCleanupTimers.forEach(clearTimeout);
        leaveCleanupTimers = [];
        container.innerHTML = '';
      }
    };
  }

  /* ------------------------------------------------------------------
   * 9. Auto-Mount on Service Cards & Expose Modal API
   * ------------------------------------------------------------------ */
  var serviceKey = detectServiceKey();
  var cardControllers = [];
  var modalController = null;

  function initCardReels() {
    var visuals = Array.from(document.querySelectorAll('.rs-sticker-card .rs-sticker-visual'));
    visuals.forEach(function (vis, idx) {
      if (!DATA[serviceKey] || !DATA[serviceKey][idx]) return;
      vis.setAttribute('data-reel-mounted', '1');
      var staggerDelay = 2800 + (idx * 650);
      var ctrl = createReelStage(vis, serviceKey, idx, {
        isModal: false,
        startIndex: 0,
        initialDelayMs: staggerDelay
      });
      if (ctrl) cardControllers[idx] = ctrl;
    });
  }

  window.RanSovieLuxuryReels = {
    mountModalReel: function (mountEl, cardIdx) {
      if (!mountEl) return;
      if (modalController) {
        modalController.destroy();
        modalController = null;
      }
      var startAt = cardControllers[cardIdx] ? cardControllers[cardIdx].getActive() : 0;
      modalController = createReelStage(mountEl, serviceKey, cardIdx, {
        isModal: true,
        startIndex: startAt,
        initialDelayMs: SCENE_DURATION_MS
      });
    },
    destroyModalReel: function () {
      if (modalController) {
        modalController.destroy();
        modalController = null;
      }
    },
    refreshAllLang: function () {
      cardControllers.forEach(function (c) { if (c) c.refreshLang(); });
      if (modalController) modalController.refreshLang();
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCardReels);
  } else {
    initCardReels();
  }
})();
