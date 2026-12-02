/**
 * RanSovie Atelier Single-Conductor & 8-Service Exclusive Engine (v13)
 * - Single-Card Conductor Rule: On any page, ONLY ONE card actively runs its 3D choreography
 *   and spotlights at a time while all sibling cards remain calm and still (no competing motion).
 *   Hover/focus immediately hands focus to that card; otherwise the conductor rotates smoothly.
 * - 8 Exclusive Service Architectures (Zero Reuse Across the 8 Services):
 *     1. brand     -> globe3d        (3D Spinning Sphere + Editorial/Compass/Foil/Swatch/DieLine)
 *     2. web       -> tunnelWarp     (Infinite Perspective Z-Tunnel + Code/ERD/Mesh/Shield/CICD)
 *     3. marketing -> radarRipple    (Concentric Analytics Ripple + Funnel/ROAS/Growth/Attribution)
 *     4. ai        -> helixTower     (3D Double-Helix Pipeline + Neural Node Graph/RAG/Agents)
 *     5. motion    -> saturnDiagonal (Tilted Saturn Cinema Orbit + Color Wheels/Keyframes/3D Rig)
 *     6. app       -> coverflowArc   (3D Curved Mobile Coverflow + Device/Biometric/Push/Sync UI)
 *     7. uiux      -> artboardGrid   (Figma Canvas Pan & Snap + Bezier Pen/Tokens/Prototype/Contrast)
 *     8. api       -> gatewayBridge  (Bi-Directional Webhook Stream + Payment Gateways/Payload/ERP)
 * - Expanded Modal Viewer: Multi-layered live design studio with calm ambient gallery backdrop
 *   and zero bare-photo slides; switches strictly manually via bottom planning tabs.
 */
(function () {
  'use strict';

  var HOLD_MIN_MS = 3800;
  var HOLD_MAX_MS = 5000;

  var SERVICE_CHOREOGRAPHY = {
    brand:     'globe3d',
    web:       'tunnelWarp',
    marketing: 'radarRipple',
    ai:        'helixTower',
    motion:    'saturnDiagonal',
    app:       'coverflowArc',
    uiux:      'artboardGrid',
    api:       'gatewayBridge'
  };

  /* ------------------------------------------------------------------
   * 1. Stage CSS (Single Conductor Highlight + 8 Exclusive 3D Modes + Modal)
   * ------------------------------------------------------------------ */
  if (!document.getElementById('rs-luxury-reel-styles')) {
    var styleEl = document.createElement('style');
    styleEl.id = 'rs-luxury-reel-styles';
    styleEl.textContent = [
      '@keyframes rsSlowBreath { 0% { transform: scale(1); } 100% { transform: scale(1.06); } }',
      '@keyframes rsDrawSettle { 0% { stroke-dashoffset: 340; } 100% { stroke-dashoffset: 0; } }',
      '@keyframes rsLiveSheen { 0% { transform: translateX(-140%) skewX(-18deg); } 52%, 100% { transform: translateX(250%) skewX(-18deg); } }',
      '@keyframes rsPulseDot { 0%, 100% { transform: scale(0.88); opacity: 0.72; } 50% { transform: scale(1.26); opacity: 1; } }',
      '@keyframes rsSpinSlow { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }',
      '@keyframes rsSpinReverse { from { transform: rotate(360deg); } to { transform: rotate(0deg); } }',
      '@keyframes rsBarEqualizer { 0%, 100% { transform: scaleY(0.52); } 50% { transform: scaleY(1); } }',
      '@keyframes rsKeyframeSlide { 0%, 100% { transform: translateX(0px); } 50% { transform: translateX(48px); } }',
      '@keyframes rsSwatchBreath { 0%, 100% { transform: translateY(0px) rotate(var(--sw-rot, 0deg)); } 50% { transform: translateY(-4px) rotate(var(--sw-rot, 0deg)); } }',
      '@keyframes rsCodeLinePulse { 0%, 100% { opacity: 0.48; transform: scaleX(0.84); } 50% { opacity: 1; transform: scaleX(1); } }',
      '@keyframes rsConveyorStep { 0%, 100% { opacity: 0.45; transform: scale(0.92); } 50% { opacity: 1; transform: scale(1.12); } }',
      '@keyframes rsRadarPing { 0% { transform: scale(0.42); opacity: 0.72; } 100% { transform: scale(1.38); opacity: 0; } }',

      '.rs-reel-stage {',
      '  position: relative; width: 100%; height: 100%; overflow: hidden; user-select: none;',
      '  perspective: 540px;',
      '  transition: background 0.78s cubic-bezier(0.22, 1, 0.36, 1);',
      '}',

      /* Background Layer for Active Card Choreography & Calm Modal Ambient */
      '.rs-bg-orbit-layer {',
      '  position: absolute; inset: 0; pointer-events: none; z-index: 2; overflow: hidden;',
      '  transform-style: preserve-3d;',
      '  transition: opacity 0.6s ease;',
      '}',
      '.rs-reel-stage.is-idle .rs-bg-orbit-layer { opacity: 0.18; }',
      '.rs-reel-stage.is-conductor .rs-bg-orbit-layer { opacity: 1; }',
      '.rs-reel-stage.is-modal .rs-bg-orbit-layer { opacity: 0.36; }',

      '.rs-bg-orbit-thumb {',
      '  position: absolute; left: 50%; top: 50%;',
      '  overflow: hidden; background: #FFFFFF;',
      '  border-width: 1.5px; border-style: solid;',
      '  box-shadow: 0 10px 22px -10px rgba(11, 21, 40, 0.32);',
      '  transition: border-color 0.6s ease;',
      '  will-change: transform, opacity;',
      '}',
      '.rs-bg-orbit-thumb.shape-sq { width: 42px; height: 42px; margin-left: -21px; margin-top: -21px; border-radius: 7px; }',
      '.rs-bg-orbit-thumb.shape-wide { width: 48px; height: 34px; margin-left: -24px; margin-top: -17px; border-radius: 6px; }',
      '.rs-bg-orbit-thumb.shape-tall { width: 34px; height: 44px; margin-left: -17px; margin-top: -22px; border-radius: 6px; }',

      '.rs-stage-guide {',
      '  position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%);',
      '  pointer-events: none; z-index: 1; transition: opacity 0.55s ease;',
      '}',
      '.rs-reel-stage.is-idle .rs-stage-guide { opacity: 0.16; }',
      '.rs-reel-stage.is-conductor .rs-stage-guide { opacity: 0.62; }',

      /* Pause Internal Vector/CSS Animations on Idle Cards So Only ONE Card Runs */
      '.rs-reel-stage.is-idle * { animation-play-state: paused !important; }',

      /* Foreground Spotlight Slide */
      '.rs-reel-stage:not(.is-modal) .rs-reel-slide {',
      '  position: absolute; left: 50%; top: 50%;',
      '  width: 118px; height: 118px;',
      '  margin-left: -59px; margin-top: -59px;',
      '  border-radius: 10px; overflow: hidden; pointer-events: none;',
      '  opacity: 0; z-index: 12;',
      '  border-width: 2px; border-style: solid;',
      '  transform: scale(0.35) translate3d(0, 14px, -90px);',
      '  transition: transform 0.85s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.52s ease;',
      '  will-change: transform, opacity;',
      '}',
      '.rs-reel-stage.is-idle:not(.is-modal) .rs-reel-slide.is-spotlight {',
      '  opacity: 0.94;',
      '  transform: scale(1.06) translate3d(0, 0, 0);',
      '  z-index: 20;',
      '}',
      '.rs-reel-stage.is-conductor:not(.is-modal) .rs-reel-slide.is-spotlight {',
      '  opacity: 1;',
      '  transform: scale(1.12) translate3d(0, 0, 0);',
      '  z-index: 28;',
      '}',
      '.rs-reel-stage:not(.is-modal) .rs-reel-slide.is-leaving {',
      '  opacity: 0;',
      '  transform: scale(0.28) translate3d(0, -18px, -110px);',
      '  z-index: 14;',
      '}',

      /* Real-Time Light Sweep Only On Active Running Conductor Card */
      '.rs-reel-stage.is-conductor:not(.is-modal) .rs-reel-slide.is-spotlight::after {',
      '  content: ""; position: absolute; inset: -30% auto -30% -65%; width: 44%;',
      '  background: linear-gradient(108deg, transparent 15%, rgba(255,255,255,0.28) 50%, transparent 85%);',
      '  animation: rsLiveSheen 3.6s ease-in-out infinite; pointer-events: none; z-index: 18;',
      '}',

      /* Modal Stage: Crisp Multi-Layer Design View (Manual Tab Switch Only) */
      '.rs-reel-stage.is-modal .rs-reel-slide {',
      '  position: absolute; inset: 24px 28px 104px 28px;',
      '  border-radius: 12px; overflow: hidden; display: none; z-index: 12;',
      '  border-width: 2px; border-style: solid;',
      '}',
      '.rs-reel-stage.is-modal .rs-reel-slide.is-active { display: block; }',

      '.rs-calm-photo { animation: rsSlowBreath 9s ease-in-out infinite alternate; will-change: transform; }',
      '.rs-svg-trace { stroke-dasharray: 340; stroke-dashoffset: 340; }',
      '.rs-reel-slide.is-spotlight .rs-svg-trace, .rs-reel-slide.is-active .rs-svg-trace { animation: rsDrawSettle 1.15s cubic-bezier(0.22, 1, 0.36, 1) 0.08s forwards; }',
      '.rs-live-dot { animation: rsPulseDot 1.75s ease-in-out infinite; }',
      '.rs-spin-slow { animation: rsSpinSlow 16s linear infinite; transform-origin: center; }',
      '.rs-spin-rev { animation: rsSpinReverse 12s linear infinite; transform-origin: center; }',
      '.rs-bar-eq { animation: rsBarEqualizer 2.1s ease-in-out infinite; transform-origin: bottom; }',
      '.rs-kf-slide { animation: rsKeyframeSlide 2.8s ease-in-out infinite; }',
      '.rs-sw-breath { animation: rsSwatchBreath 3.4s ease-in-out infinite; }',
      '.rs-code-pulse { animation: rsCodeLinePulse 2.4s ease-in-out infinite; transform-origin: left; }',
      '.rs-conveyor-node { animation: rsConveyorStep 2.4s ease-in-out infinite; }',
      '.rs-radar-ping { animation: rsRadarPing 2.8s ease-out infinite; transform-origin: center; }',

      /* Modal Scene Switcher Dock */
      '.rs-modal-dock { position: absolute; left: 0; right: 0; bottom: 0; z-index: 20; background: #FFFFFF; border-top: 1px solid #E2E8F0; padding: 12px 18px 14px 18px; }',
      '.rs-modal-tabs-row { display: flex; flex-wrap: nowrap; align-items: stretch; gap: 6px; }',
      '.rs-modal-tab-btn { flex: 1 1 auto; min-width: 0; text-align: center; padding: 7px 8px; border-radius: 7px; border: 1px solid #E2E8F0; background: #F8FAFC; color: #334155; font-size: 11px; font-weight: 700; transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease; cursor: pointer; white-space: nowrap; }',
      '.rs-modal-tab-btn:hover { background: #F1F5F9; border-color: #94A3B8; color: #0B1222; }',
      '.rs-modal-tab-btn.is-active { color: #FFFFFF; box-shadow: 0 6px 14px -8px rgba(11,21,40,0.45); }',

      '@media (prefers-reduced-motion: reduce) {',
      '  .rs-calm-photo, .rs-svg-trace, .rs-live-dot, .rs-spin-slow, .rs-spin-rev, .rs-bar-eq, .rs-kf-slide, .rs-sw-breath, .rs-code-pulse, .rs-conveyor-node, .rs-radar-ping { animation: none !important; stroke-dashoffset: 0 !important; }',
      '  .rs-reel-slide, .rs-reel-stage { transition: none !important; }',
      '}'
    ].join('\n');
    document.head.appendChild(styleEl);
  }

  /* ------------------------------------------------------------------
   * 2. 12 Clean High-Craft Studio Color Palettes
   * ------------------------------------------------------------------ */
  var PALETTES = {
    cobaltSlate: {
      stageBg: 'radial-gradient(circle at 50% 42%, #EEF4FF 0%, #DCE7FE 70%, #C6D8FA 100%)',
      surface: '#0F1C36', surfaceAlt: '#192D54',
      primary: '#2563EB', secondary: '#60A5FA', soft: '#DBEAFE',
      frameBorder: '#2563EB', frameGlow: 'rgba(37, 99, 235, 0.34)',
      thumbBorder: '#3B82F6', stepInk: '#1D4ED8'
    },
    emeraldMist: {
      stageBg: 'radial-gradient(circle at 50% 42%, #ECFDF5 0%, #D1FAE5 70%, #A7F3D0 100%)',
      surface: '#0A2920', surfaceAlt: '#124234',
      primary: '#059669', secondary: '#34D399', soft: '#D1FAE5',
      frameBorder: '#059669', frameGlow: 'rgba(5, 150, 105, 0.32)',
      thumbBorder: '#10B981', stepInk: '#047857'
    },
    champagneIvory: {
      stageBg: 'radial-gradient(circle at 50% 42%, #FFFDF7 0%, #F5ECDA 70%, #E8D9BC 100%)',
      surface: '#1F1810', surfaceAlt: '#332719',
      primary: '#B45309', secondary: '#D4AF37', soft: '#FEF3C7',
      frameBorder: '#B45309', frameGlow: 'rgba(180, 83, 9, 0.30)',
      thumbBorder: '#D4AF37', stepInk: '#92400E'
    },
    midnightSapphire: {
      stageBg: 'radial-gradient(circle at 50% 42%, #172B52 0%, #0E1B36 70%, #091226 100%)',
      surface: '#0B162C', surfaceAlt: '#162A52',
      primary: '#3B82F6', secondary: '#38BDF8', soft: '#E0F2FE',
      frameBorder: '#38BDF8', frameGlow: 'rgba(56, 189, 248, 0.38)',
      thumbBorder: '#60A5FA', stepInk: '#1D4ED8'
    },
    arcticCyan: {
      stageBg: 'radial-gradient(circle at 50% 42%, #ECFEFF 0%, #CFFAFE 70%, #A5F3FC 100%)',
      surface: '#0B2B36', surfaceAlt: '#134252',
      primary: '#0891B2', secondary: '#22D3EE', soft: '#CFFAFE',
      frameBorder: '#0E7490', frameGlow: 'rgba(8, 145, 178, 0.32)',
      thumbBorder: '#06B6D4', stepInk: '#0E7490'
    },
    lavenderQuartz: {
      stageBg: 'radial-gradient(circle at 50% 42%, #F6F3FF 0%, #E9E2FE 70%, #D5C8FC 100%)',
      surface: '#1E1538', surfaceAlt: '#312359',
      primary: '#7C3AED', secondary: '#A78BFA', soft: '#EDE9FE',
      frameBorder: '#6D28D9', frameGlow: 'rgba(109, 40, 217, 0.30)',
      thumbBorder: '#8B5CF6', stepInk: '#6D28D9'
    },
    roseAlabaster: {
      stageBg: 'radial-gradient(circle at 50% 42%, #FFF1F3 0%, #FFE0E5 70%, #FEC5CF 100%)',
      surface: '#2B1118', surfaceAlt: '#471B27',
      primary: '#E11D48', secondary: '#FB7185', soft: '#FFE4E6',
      frameBorder: '#BE123C', frameGlow: 'rgba(190, 18, 60, 0.30)',
      thumbBorder: '#F43F5E', stepInk: '#BE123C'
    },
    indigoAurora: {
      stageBg: 'radial-gradient(circle at 50% 42%, #21225A 0%, #15163D 70%, #0E0E29 100%)',
      surface: '#141538', surfaceAlt: '#242663',
      primary: '#6366F1', secondary: '#A5B4FC', soft: '#E0E7FF',
      frameBorder: '#818CF8', frameGlow: 'rgba(99, 102, 241, 0.40)',
      thumbBorder: '#818CF8', stepInk: '#4338CA'
    },
    terracottaClay: {
      stageBg: 'radial-gradient(circle at 50% 42%, #FFF5EE 0%, #FDE3D1 70%, #F8CBB0 100%)',
      surface: '#291711', surfaceAlt: '#42251B',
      primary: '#C2410C', secondary: '#FB923C', soft: '#FFEDD5',
      frameBorder: '#C2410C', frameGlow: 'rgba(194, 65, 12, 0.30)',
      thumbBorder: '#EA580C', stepInk: '#C2410C'
    },
    obsidianGold: {
      stageBg: 'radial-gradient(circle at 50% 42%, #1E2433 0%, #121722 70%, #0B0F17 100%)',
      surface: '#111622', surfaceAlt: '#1F283D',
      primary: '#D97706', secondary: '#FBBF24', soft: '#FEF3C7',
      frameBorder: '#F59E0B', frameGlow: 'rgba(245, 158, 11, 0.38)',
      thumbBorder: '#FBBF24', stepInk: '#B45309'
    },
    tealDeep: {
      stageBg: 'radial-gradient(circle at 50% 42%, #11343D 0%, #0B2128 70%, #07151A 100%)',
      surface: '#0B2229', surfaceAlt: '#143B47',
      primary: '#0D9488', secondary: '#2DD4BF', soft: '#CCFBF1',
      frameBorder: '#2DD4BF', frameGlow: 'rgba(45, 212, 191, 0.38)',
      thumbBorder: '#14B8A6', stepInk: '#0F766E'
    },
    porcelainGraphite: {
      stageBg: 'radial-gradient(circle at 50% 42%, #F8FAFC 0%, #E2E8F0 70%, #CBD5E1 100%)',
      surface: '#0F172A', surfaceAlt: '#1E293B',
      primary: '#0284C7', secondary: '#38BDF8', soft: '#E0F2FE',
      frameBorder: '#0284C7', frameGlow: 'rgba(2, 132, 199, 0.28)',
      thumbBorder: '#0EA5E9', stepInk: '#0369A1'
    }
  };

  /* ------------------------------------------------------------------
   * 3. Verified Domain-Strict Photography Library (All 8 Services)
   * ------------------------------------------------------------------ */
  var PHOTOS = {
    moodboard:   '/images/brand_strategy_moodboard_1796135577389.jpg',
    crest:       '/images/brand_monogram_crest_1796135578556.jpg',
    specimen:    '/images/brand_type_specimen_1796135578242.jpg',
    unboxing:    '/images/luxury_unboxing_suite_1796135578952.jpg',
    sketch:      '/images/brand_sketch_grid_1796062646738.jpg',
    foil:        '/images/brand_foil_stationery_1796062647122.jpg',
    packaging:   '/images/brand_packaging_box_1796062647315.jpg',
    guidelines:  '/images/brand_guidelines_book_1796062648376.jpg',
    blueprint:   '/images/web_arch_blueprint_1796128121389.jpg',
    webdev:      '/images/hero_web_dev_1788153516769.jpg',
    uiux:        '/images/hero_design_uiux_1788153499618.jpg',
    webShowcase: '/images/agency_web_dashboard_ui_1796135580960.jpg',
    fintechApp:  '/images/luxury_fintech_mobile_ui_1796135576971.jpg',
    tech:        '/images/hero_agency_tech_1788153476741.jpg',
    growth:      '/images/marketing_growth_studio_1796128121904.jpg',
    ads:         '/images/hero_growth_ads_1788153532291.jpg',
    aiStudio:    '/images/ai_workflow_studio_1796128122804.jpg',
    aiBot:       '/images/agency_ai_bot_1788767714190.jpg',
    cinema:      '/images/motion_cinema_studio_1796128122528.jpg',
    motion3d:    '/images/motion_reel_showcase_1796128122471.jpg'
  };

  var GALLERIES = {
    brand:     [PHOTOS.moodboard, PHOTOS.sketch, PHOTOS.crest, PHOTOS.specimen, PHOTOS.foil, PHOTOS.packaging, PHOTOS.unboxing, PHOTOS.guidelines, PHOTOS.sketch, PHOTOS.foil, PHOTOS.crest, PHOTOS.unboxing, PHOTOS.moodboard, PHOTOS.packaging],
    web:       [PHOTOS.blueprint, PHOTOS.webdev, PHOTOS.uiux, PHOTOS.fintechApp, PHOTOS.webShowcase, PHOTOS.tech, PHOTOS.webdev, PHOTOS.blueprint, PHOTOS.uiux, PHOTOS.fintechApp, PHOTOS.tech, PHOTOS.webShowcase, PHOTOS.blueprint, PHOTOS.webdev],
    marketing: [PHOTOS.growth, PHOTOS.ads, PHOTOS.fintechApp, PHOTOS.webShowcase, PHOTOS.growth, PHOTOS.ads, PHOTOS.tech, PHOTOS.growth, PHOTOS.ads, PHOTOS.fintechApp, PHOTOS.webShowcase, PHOTOS.ads, PHOTOS.growth, PHOTOS.tech],
    ai:        [PHOTOS.aiStudio, PHOTOS.aiBot, PHOTOS.blueprint, PHOTOS.tech, PHOTOS.aiStudio, PHOTOS.aiBot, PHOTOS.webdev, PHOTOS.aiStudio, PHOTOS.blueprint, PHOTOS.aiBot, PHOTOS.tech, PHOTOS.aiStudio, PHOTOS.aiBot, PHOTOS.webdev],
    motion:    [PHOTOS.cinema, PHOTOS.motion3d, PHOTOS.cinema, PHOTOS.motion3d, PHOTOS.uiux, PHOTOS.cinema, PHOTOS.motion3d, PHOTOS.cinema, PHOTOS.motion3d, PHOTOS.uiux, PHOTOS.cinema, PHOTOS.motion3d, PHOTOS.cinema, PHOTOS.motion3d],
    app:       [PHOTOS.fintechApp, PHOTOS.uiux, PHOTOS.webShowcase, PHOTOS.fintechApp, PHOTOS.blueprint, PHOTOS.uiux, PHOTOS.fintechApp, PHOTOS.webdev, PHOTOS.fintechApp, PHOTOS.uiux, PHOTOS.tech, PHOTOS.fintechApp],
    uiux:      [PHOTOS.uiux, PHOTOS.webShowcase, PHOTOS.fintechApp, PHOTOS.uiux, PHOTOS.webShowcase, PHOTOS.fintechApp, PHOTOS.uiux, PHOTOS.webShowcase, PHOTOS.fintechApp, PHOTOS.uiux, PHOTOS.webShowcase, PHOTOS.fintechApp],
    api:       [PHOTOS.blueprint, PHOTOS.tech, PHOTOS.webdev, PHOTOS.fintechApp, PHOTOS.blueprint, PHOTOS.tech, PHOTOS.webdev, PHOTOS.blueprint, PHOTOS.tech, PHOTOS.webdev, PHOTOS.fintechApp, PHOTOS.blueprint]
  };

  /* ------------------------------------------------------------------
   * 4. Exclusive Pure-Visual Studio Reels (Zero Text, Zero Bare Photos)
   * ------------------------------------------------------------------ */
  var uidCounter = 0;

  function renderVisual(kind, cfg, pal) {
    var p = pal.primary;
    var s = pal.secondary;
    var soft = pal.soft;
    var surf = pal.surface;
    var surfAlt = pal.surfaceAlt;
    var uid = 'rsV_' + (++uidCounter);

    switch (kind) {
      case 'editorialMagazineSpread':
        return '<div class="w-full h-full relative overflow-hidden p-2 flex gap-2" style="background:' + surf + ';">' +
          '<div class="w-[54%] h-full rounded-[6px] overflow-hidden relative shadow-md" style="border:1px solid ' + p + '55;">' +
            '<img src="' + cfg.leftImg + '" alt="" referrerpolicy="no-referrer" class="rs-calm-photo w-full h-full object-cover object-center block" />' +
            '<span class="absolute top-0 left-2.5 w-3 h-7 rounded-b-[2px]" style="background:' + p + ';"></span>' +
          '</div>' +
          '<div class="flex-1 h-full rounded-[6px] p-1.5 flex flex-col gap-1.5 justify-between" style="background:' + surfAlt + ';">' +
            '<div class="h-[60%] rounded-[4px] overflow-hidden"><img src="' + cfg.rightImg + '" alt="" referrerpolicy="no-referrer" class="w-full h-full object-cover block" /></div>' +
            '<div class="space-y-1.5"><div class="h-1.5 w-full rounded-full rs-code-pulse" style="background:' + s + ';"></div><div class="h-1.5 w-3/4 rounded-full" style="background:' + soft + '55;"></div></div>' +
          '</div>' +
        '</div>';

      case 'goldenCompassVector':
        return '<div class="w-full h-full grid grid-cols-12 overflow-hidden" style="background:' + surf + ';">' +
          '<div class="col-span-5 relative h-full overflow-hidden"><img src="' + cfg.img + '" alt="" referrerpolicy="no-referrer" class="rs-calm-photo w-full h-full object-cover block" /></div>' +
          '<div class="col-span-7 relative h-full flex items-center justify-center p-1.5" style="background:' + surfAlt + '; border-left:1px solid ' + p + '44;">' +
            '<svg viewBox="0 0 120 120" class="w-full h-full max-w-[190px]" fill="none">' +
              '<line x1="60" y1="6" x2="60" y2="114" stroke="' + s + '" stroke-opacity="0.28" stroke-width="1"/>' +
              '<line x1="6" y1="60" x2="114" y2="60" stroke="' + s + '" stroke-opacity="0.28" stroke-width="1"/>' +
              '<circle cx="60" cy="60" r="44" stroke="' + s + '" stroke-opacity="0.45" stroke-width="1" stroke-dasharray="4 4" class="rs-spin-slow"/>' +
              '<circle cx="60" cy="60" r="32" stroke="' + p + '" stroke-width="2.4" class="rs-svg-trace"/>' +
              '<polygon points="60,20 96,86 24,86" stroke="' + s + '" stroke-width="1.8" fill="' + p + '" fill-opacity="0.24" class="rs-svg-trace"/>' +
              '<circle cx="60" cy="60" r="9" fill="' + s + '" class="rs-live-dot"/>' +
            '</svg>' +
          '</div>' +
        '</div>';

      case 'chromaticSwatchFan':
        return '<div class="w-full h-full flex flex-col gap-1.5 p-2 overflow-hidden" style="background:' + surf + ';">' +
          '<div class="h-[46%] w-full rounded-[5px] overflow-hidden shrink-0" style="border:1px solid ' + s + '44;"><img src="' + cfg.img + '" alt="" referrerpolicy="no-referrer" class="rs-calm-photo w-full h-full object-cover block" /></div>' +
          '<div class="flex-1 flex items-end justify-center gap-1.5 pb-0.5">' +
            cfg.colors.map(function (hex, idx) {
              var deg = (idx - 1.5) * 6;
              return '<div class="rs-sw-breath flex-1 h-[92%] rounded-[5px] border border-white/30 shadow-md relative overflow-hidden" style="background:' + hex + '; --sw-rot:' + deg + 'deg; animation-delay:' + (idx * 0.25) + 's;"><span class="absolute top-1.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-white/80"></span></div>';
            }).join('') +
          '</div>' +
        '</div>';

      case 'diagonalSplitDiptych':
        return '<div class="w-full h-full relative overflow-hidden" style="background:' + surf + ';">' +
          '<img src="' + cfg.rightImg + '" alt="" referrerpolicy="no-referrer" class="rs-calm-photo absolute inset-0 w-full h-full object-cover block" />' +
          '<div class="absolute inset-0" style="clip-path: polygon(0 0, 68% 0, 38% 100%, 0 100%);"><img src="' + cfg.leftImg + '" alt="" referrerpolicy="no-referrer" class="w-full h-full object-cover block" /></div>' +
          '<svg viewBox="0 0 100 100" preserveAspectRatio="none" class="absolute inset-0 w-full h-full pointer-events-none"><line x1="68" y1="0" x2="38" y2="100" stroke="' + s + '" stroke-width="2.4" /><line x1="68" y1="0" x2="38" y2="100" stroke="' + p + '" stroke-width="1" stroke-dasharray="4 3" /></svg>' +
        '</div>';

      case 'deviceViewportMockup':
        return '<div class="w-full h-full relative overflow-hidden p-2 flex flex-col justify-between" style="background:' + surf + ';">' +
          '<div class="w-[84%] h-[78%] rounded-[6px] overflow-hidden flex flex-col shadow-lg" style="background:' + surfAlt + '; border:1px solid ' + s + '55;">' +
            '<div class="h-3.5 px-2 flex items-center gap-1 shrink-0" style="background:' + p + '33;"><span class="w-1.5 h-1.5 rounded-full" style="background:' + s + ';"></span><span class="w-1.5 h-1.5 rounded-full bg-white/60"></span><span class="w-6 h-1 rounded-full ml-auto" style="background:' + s + '99;"></span></div>' +
            '<div class="flex-1 overflow-hidden"><img src="' + cfg.leftImg + '" alt="" referrerpolicy="no-referrer" class="rs-calm-photo w-full h-full object-cover block" /></div>' +
          '</div>' +
          '<div class="absolute right-2 bottom-2 w-[38%] h-[64%] rounded-[7px] overflow-hidden shadow-2xl" style="border:2px solid ' + s + '; background:' + surf + ';"><img src="' + cfg.rightImg + '" alt="" referrerpolicy="no-referrer" class="w-full h-full object-cover block" /><span class="rs-live-dot absolute top-1.5 right-1.5 w-2 h-2 rounded-full" style="background:' + s + ';"></span></div>' +
        '</div>';

      case 'swissBentoMosaic':
        return '<div class="w-full h-full grid grid-cols-12 grid-rows-12 gap-1.5 p-2" style="background:' + surf + ';">' +
          '<div class="col-span-7 row-span-7 rounded-[5px] overflow-hidden"><img src="' + cfg.img + '" alt="" referrerpolicy="no-referrer" class="rs-calm-photo w-full h-full object-cover block" /></div>' +
          '<div class="col-span-5 row-span-7 rounded-[5px] flex items-center justify-center p-2" style="background:' + p + ';"><svg viewBox="0 0 60 60" class="w-full h-full max-w-[54px]" fill="none"><circle cx="30" cy="30" r="22" stroke="' + soft + '" stroke-width="2" stroke-dasharray="5 3" class="rs-spin-slow"/><circle cx="30" cy="30" r="10" fill="' + soft + '" class="rs-live-dot"/></svg></div>' +
          '<div class="col-span-5 row-span-5 rounded-[5px] flex items-center justify-center p-1.5" style="background:' + s + ';"><svg viewBox="0 0 80 30" class="w-full h-full" fill="none"><path d="M4 22 Q 22 4, 40 16 T 76 8" stroke="' + surf + '" stroke-width="3" stroke-linecap="round" class="rs-svg-trace"/></svg></div>' +
          '<div class="col-span-7 row-span-5 rounded-[5px] overflow-hidden"><img src="' + cfg.insetImg + '" alt="" referrerpolicy="no-referrer" class="w-full h-full object-cover block" /></div>' +
        '</div>';

      case 'packagingDielineBox':
        return '<div class="w-full h-full relative overflow-hidden p-2.5 flex items-center justify-center" style="background:' + surf + ';">' +
          '<svg viewBox="0 0 120 120" class="absolute inset-0 w-full h-full pointer-events-none" fill="none"><rect x="10" y="10" width="100" height="100" rx="4" stroke="' + s + '" stroke-width="1.2" stroke-dasharray="5 3" class="rs-svg-trace"/><path d="M6 18 L18 18 L18 6 M102 6 L102 18 L114 18 M6 102 L18 102 L18 114 M102 114 L102 102 L114 102" stroke="' + p + '" stroke-width="1.5"/></svg>' +
          '<div class="relative z-10 w-[76%] h-[76%] rounded-[6px] overflow-hidden shadow-xl flex" style="border:1.5px solid ' + s + ';"><div class="w-[74%] h-full overflow-hidden"><img src="' + cfg.img + '" alt="" referrerpolicy="no-referrer" class="rs-calm-photo w-full h-full object-cover block" /></div><div class="flex-1 h-full overflow-hidden" style="border-left:1.5px solid ' + p + ';"><img src="' + cfg.insetImg + '" alt="" referrerpolicy="no-referrer" class="w-full h-full object-cover block" /></div></div>' +
        '</div>';

      case 'neuralNodeGraph':
        return '<div class="w-full h-full relative overflow-hidden flex flex-col justify-between p-2" style="background:' + surf + ';">' +
          '<div class="h-[46%] w-full rounded-[5px] overflow-hidden relative" style="border:1px solid ' + p + '66;"><img src="' + cfg.img + '" alt="" referrerpolicy="no-referrer" class="rs-calm-photo w-full h-full object-cover block" /></div>' +
          '<div class="flex-1 rounded-[5px] mt-1.5 relative overflow-hidden" style="background:' + surfAlt + '; border:1px solid ' + s + '33;">' +
            '<svg viewBox="0 0 140 60" class="w-full h-full" fill="none">' +
              '<path d="M16 30 C 42 8, 56 50, 74 30 C 92 10, 106 48, 124 24" stroke="' + s + '" stroke-width="2" class="rs-svg-trace"/>' +
              '<circle cx="16" cy="30" r="5" fill="' + p + '" stroke="' + soft + '" stroke-width="1.5"/>' +
              '<circle cx="74" cy="30" r="6" fill="' + s + '" stroke="' + surf + '" stroke-width="1.5"/>' +
              '<circle cx="124" cy="24" r="5" fill="' + p + '" stroke="' + soft + '" stroke-width="1.5"/>' +
              '<circle r="3.4" fill="#FFFFFF"><animateMotion dur="2.5s" repeatCount="indefinite" path="M16 30 C 42 8, 56 50, 74 30 C 92 10, 106 48, 124 24"/></circle>' +
            '</svg>' +
          '</div>' +
        '</div>';

      case 'cinemaColorWheel':
        return '<div class="w-full h-full flex flex-col gap-1.5 p-2 overflow-hidden" style="background:' + surf + ';">' +
          '<div class="h-[54%] w-full rounded-[5px] overflow-hidden relative bg-black" style="border:1px solid ' + s + '44;"><img src="' + cfg.img + '" alt="" referrerpolicy="no-referrer" class="rs-calm-photo w-full h-full object-cover block" /><div class="absolute inset-x-0 top-0 h-1 bg-black/75"></div><div class="absolute inset-x-0 bottom-0 h-1 bg-black/75"></div></div>' +
          '<div class="flex-1 rounded-[5px] grid grid-cols-3 gap-1.5 p-1.5 items-center" style="background:' + surfAlt + ';">' +
            [p, s, soft].map(function (col, i) {
              return '<svg viewBox="0 0 40 40" class="w-full h-full max-h-[44px] mx-auto" fill="none"><circle cx="20" cy="20" r="14" stroke="' + col + '" stroke-width="2.5" stroke-dasharray="16 6" class="' + (i === 1 ? 'rs-spin-rev' : 'rs-spin-slow') + '"/><circle cx="' + (18 + i * 2) + '" cy="' + (21 - i) + '" r="3.2" fill="' + col + '"/></svg>';
            }).join('') +
          '</div>' +
        '</div>';

      case 'layeredPassportFolio':
        return '<div class="w-full h-full relative overflow-hidden flex items-center justify-center p-2" style="background:' + surf + ';">' +
          '<div class="absolute left-2 w-[38%] h-[72%] rounded-[6px] overflow-hidden shadow-md -rotate-8" style="border:1.5px solid ' + p + ';"><img src="' + cfg.leftImg + '" alt="" referrerpolicy="no-referrer" class="w-full h-full object-cover block" /></div>' +
          '<div class="absolute right-2 w-[38%] h-[72%] rounded-[6px] overflow-hidden shadow-md rotate-8" style="border:1.5px solid ' + s + ';"><img src="' + cfg.rightImg + '" alt="" referrerpolicy="no-referrer" class="w-full h-full object-cover block" /></div>' +
          '<div class="relative z-10 w-[62%] h-[84%] rounded-[7px] overflow-hidden shadow-2xl" style="border:2px solid ' + s + '; background:' + surfAlt + ';"><img src="' + cfg.centerImg + '" alt="" referrerpolicy="no-referrer" class="rs-calm-photo w-full h-full object-cover block" /></div>' +
        '</div>';

      case 'bezierCurveCraft':
        return '<div class="w-full h-full relative overflow-hidden p-2 flex flex-col gap-1.5" style="background:' + surf + ';">' +
          '<div class="h-[48%] w-full rounded-[5px] overflow-hidden relative z-10" style="border:1px solid ' + p + '66;"><img src="' + cfg.img + '" alt="" referrerpolicy="no-referrer" class="rs-calm-photo w-full h-full object-cover block" /></div>' +
          '<div class="flex-1 relative z-10 flex items-center justify-center rounded-[5px]" style="background:' + surfAlt + ';">' +
            '<svg viewBox="0 0 120 50" class="w-full h-full" fill="none"><line x1="20" y1="40" x2="54" y2="10" stroke="' + soft + '" stroke-opacity="0.45" stroke-width="1"/><line x1="66" y1="40" x2="100" y2="10" stroke="' + soft + '" stroke-opacity="0.45" stroke-width="1"/><path d="M16 38 C 44 6, 76 44, 104 12" stroke="' + s + '" stroke-width="2.4" stroke-linecap="round" class="rs-svg-trace"/><rect x="13" y="35" width="6" height="6" fill="' + p + '" stroke="#FFFFFF" stroke-width="1"/><rect x="101" y="9" width="6" height="6" fill="' + p + '" stroke="#FFFFFF" stroke-width="1"/><circle cx="54" cy="10" r="2.8" fill="' + s + '" class="rs-live-dot"/><circle cx="66" cy="40" r="2.8" fill="' + s + '" class="rs-live-dot"/></svg>' +
          '</div>' +
        '</div>';

      case 'radialSignalRadar':
        return '<div class="w-full h-full grid grid-cols-12 gap-1.5 p-2 overflow-hidden" style="background:' + surf + ';">' +
          '<div class="col-span-6 h-full rounded-[5px] overflow-hidden" style="border:1px solid ' + p + '55;"><img src="' + cfg.img + '" alt="" referrerpolicy="no-referrer" class="rs-calm-photo w-full h-full object-cover block" /></div>' +
          '<div class="col-span-6 h-full rounded-[5px] flex flex-col justify-between p-1.5" style="background:' + surfAlt + ';">' +
            '<svg viewBox="0 0 60 60" class="w-full h-[58%]" fill="none"><circle cx="30" cy="30" r="24" stroke="' + s + '" stroke-opacity="0.28" stroke-width="1"/><circle cx="30" cy="30" r="15" stroke="' + p + '" stroke-opacity="0.6" stroke-width="1.4" stroke-dasharray="8 4" class="rs-spin-slow"/><circle cx="30" cy="30" r="5" fill="' + s + '" class="rs-live-dot"/></svg>' +
            '<div class="h-[34%] flex items-end gap-1">' +
              [0.5, 0.85, 0.65, 1, 0.78].map(function (h, i) {
                return '<span class="rs-bar-eq flex-1 rounded-t-[2px]" style="height:' + Math.round(h * 100) + '%; background:' + (i % 2 === 0 ? p : s) + '; animation-delay:' + (i * 0.18) + 's;"></span>';
              }).join('') +
            '</div>' +
          '</div>' +
        '</div>';

      case 'serverMeshStack':
        return '<div class="w-full h-full relative overflow-hidden p-2 flex flex-col justify-between" style="background:' + surf + ';">' +
          '<div class="h-[54%] rounded-[5px] overflow-hidden shadow-md" style="border:1px solid ' + s + '66;"><img src="' + cfg.img + '" alt="" referrerpolicy="no-referrer" class="rs-calm-photo w-full h-full object-cover block" /></div>' +
          '<div class="flex-1 flex flex-col justify-center gap-1.5 mt-1.5">' +
            [p, s, p].map(function (col, i) {
              return '<div class="h-3 rounded-[4px] flex items-center justify-between px-2 shadow-sm" style="background:' + surfAlt + '; border:1px solid ' + col + '88; width:' + (100 - i * 8) + '%; margin:0 auto;"><span class="w-5 h-1 rounded-full" style="background:' + col + ';"></span><span class="rs-live-dot w-2 h-2 rounded-full" style="background:' + s + '; animation-delay:' + (i * 0.3) + 's;"></span></div>';
            }).join('') +
          '</div>' +
        '</div>';

      case 'kineticWaveDock':
        return '<div class="w-full h-full grid grid-rows-12 gap-1.5 p-2 overflow-hidden" style="background:' + surf + ';">' +
          '<div class="row-span-7 grid grid-cols-2 gap-1.5"><div class="rounded-[5px] overflow-hidden"><img src="' + cfg.leftImg + '" alt="" referrerpolicy="no-referrer" class="rs-calm-photo w-full h-full object-cover block" /></div><div class="rounded-[5px] overflow-hidden"><img src="' + cfg.rightImg + '" alt="" referrerpolicy="no-referrer" class="w-full h-full object-cover block" /></div></div>' +
          '<div class="row-span-5 rounded-[5px] p-1.5 flex flex-col justify-between" style="background:' + surfAlt + ';">' +
            '<svg viewBox="0 0 120 34" class="w-full h-[68%]" preserveAspectRatio="none" fill="none"><defs><linearGradient id="' + uid + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="' + s + '" stop-opacity="0.45"/><stop offset="100%" stop-color="' + s + '" stop-opacity="0"/></linearGradient></defs><path d="M2 30 C 34 28, 52 8, 76 16 C 94 22, 106 4, 118 6 L 118 33 L 2 33 Z" fill="url(#' + uid + ')"/><path d="M2 30 C 34 28, 52 8, 76 16 C 94 22, 106 4, 118 6" stroke="' + s + '" stroke-width="2.2" stroke-linecap="round" class="rs-svg-trace"/></svg>' +
            '<div class="h-1.5 rounded-full relative overflow-hidden" style="background:' + surf + ';"><span class="rs-kf-slide absolute top-0 left-1 w-3.5 h-1.5 rounded-full" style="background:' + p + ';"></span></div>' +
          '</div>' +
        '</div>';

      case 'draftingBoardSpec':
        return '<div class="w-full h-full relative overflow-hidden p-2 flex flex-col justify-between" style="background:' + surf + ';">' +
          '<div class="h-[62%] rounded-[6px] overflow-hidden relative" style="border:1.5px solid ' + p + '88;">' +
            '<img src="' + cfg.img + '" alt="" referrerpolicy="no-referrer" class="rs-calm-photo w-full h-full object-cover block" />' +
            '<svg viewBox="0 0 100 60" class="absolute inset-0 w-full h-full pointer-events-none" fill="none"><path d="M8 14 L8 6 L16 6 M84 6 L92 6 L92 14 M8 46 L8 54 L16 54 M84 54 L92 54 L92 46" stroke="' + s + '" stroke-width="2"/><circle cx="50" cy="30" r="16" stroke="' + s + '" stroke-dasharray="3 3" stroke-width="1.2" class="rs-spin-slow"/></svg>' +
          '</div>' +
          '<div class="flex-1 rounded-[5px] mt-1.5 p-1.5 flex items-center justify-between gap-2" style="background:' + surfAlt + ';">' +
            '<div class="flex gap-1.5 flex-1"><span class="h-2 flex-1 rounded-full rs-code-pulse" style="background:' + p + ';"></span><span class="h-2 w-8 rounded-full" style="background:' + s + ';"></span></div>' +
            '<span class="w-2.5 h-2.5 rounded-full rs-live-dot" style="background:' + s + ';"></span>' +
          '</div>' +
        '</div>';

      case 'codeBuildReel':
        return '<div class="w-full h-full grid grid-cols-12 gap-1.5 p-2 overflow-hidden" style="background:' + surf + ';">' +
          '<div class="col-span-6 h-full rounded-[5px] p-2 flex flex-col justify-between" style="background:' + surfAlt + '; border:1px solid ' + p + '55;">' +
            '<div class="flex items-center gap-1"><span class="w-2 h-2 rounded-full" style="background:' + p + ';"></span><span class="w-2 h-2 rounded-full" style="background:' + s + ';"></span></div>' +
            '<div class="space-y-1.5">' +
              [0.85, 0.62, 0.94, 0.48, 0.78].map(function (wPct, i) {
                return '<div class="rs-code-pulse h-1.5 rounded-full" style="width:' + Math.round(wPct * 100) + '%; background:' + (i % 2 === 0 ? s : soft) + '; animation-delay:' + (i * 0.22) + 's;"></div>';
              }).join('') +
            '</div>' +
            '<span class="h-1.5 w-5 rounded-full rs-live-dot" style="background:' + s + ';"></span>' +
          '</div>' +
          '<div class="col-span-6 h-full rounded-[5px] overflow-hidden" style="border:1px solid ' + s + '55;"><img src="' + cfg.img + '" alt="" referrerpolicy="no-referrer" class="rs-calm-photo w-full h-full object-cover block" /></div>' +
        '</div>';

      case 'dbErdFlow':
        return '<div class="w-full h-full flex flex-col justify-between gap-1.5 p-2 overflow-hidden" style="background:' + surf + ';">' +
          '<div class="h-[46%] rounded-[5px] overflow-hidden" style="border:1px solid ' + p + '55;"><img src="' + cfg.img + '" alt="" referrerpolicy="no-referrer" class="rs-calm-photo w-full h-full object-cover block" /></div>' +
          '<div class="flex-1 rounded-[5px] p-1.5 relative overflow-hidden" style="background:' + surfAlt + ';">' +
            '<svg viewBox="0 0 130 56" class="w-full h-full" fill="none">' +
              '<rect x="6" y="10" width="30" height="36" rx="4" fill="' + surf + '" stroke="' + s + '" stroke-width="1.4"/>' +
              '<rect x="50" y="6" width="30" height="44" rx="4" fill="' + surf + '" stroke="' + p + '" stroke-width="1.6"/>' +
              '<rect x="94" y="14" width="30" height="28" rx="4" fill="' + surf + '" stroke="' + s + '" stroke-width="1.4"/>' +
              '<path d="M36 28 H 50 M 80 28 H 94" stroke="' + s + '" stroke-width="1.8" class="rs-svg-trace"/>' +
              '<circle r="3" fill="#FFFFFF"><animateMotion dur="2s" repeatCount="indefinite" path="M36 28 H 94"/></circle>' +
            '</svg>' +
          '</div>' +
        '</div>';

      case 'lighthouseSecurityShield':
        return '<div class="w-full h-full grid grid-cols-12 gap-1.5 p-2 overflow-hidden" style="background:' + surf + ';">' +
          '<div class="col-span-6 h-full rounded-[5px] flex items-center justify-center p-1.5" style="background:' + surfAlt + '; border:1px solid ' + p + '55;">' +
            '<svg viewBox="0 0 64 64" class="w-full h-full max-w-[68px]" fill="none">' +
              '<circle cx="32" cy="32" r="24" stroke="' + surf + '" stroke-width="5"/>' +
              '<circle cx="32" cy="32" r="24" stroke="' + s + '" stroke-width="5" stroke-dasharray="136 16" stroke-linecap="round" class="rs-svg-trace"/>' +
              '<path d="M24 32 L30 38 L42 26" stroke="' + soft + '" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' +
            '</svg>' +
          '</div>' +
          '<div class="col-span-6 h-full rounded-[5px] overflow-hidden" style="border:1px solid ' + s + '55;"><img src="' + cfg.img + '" alt="" referrerpolicy="no-referrer" class="rs-calm-photo w-full h-full object-cover block" /></div>' +
        '</div>';

      case 'cicdConveyorReel':
        return '<div class="w-full h-full flex flex-col justify-between gap-1.5 p-2 overflow-hidden" style="background:' + surf + ';">' +
          '<div class="h-[54%] rounded-[5px] overflow-hidden" style="border:1px solid ' + p + '55;"><img src="' + cfg.img + '" alt="" referrerpolicy="no-referrer" class="rs-calm-photo w-full h-full object-cover block" /></div>' +
          '<div class="flex-1 rounded-[5px] px-2 flex items-center justify-between gap-1.5 relative" style="background:' + surfAlt + ';">' +
            [p, s, p, s].map(function (col, idx) {
              return '<span class="rs-conveyor-node w-5 h-5 rounded-[4px] flex items-center justify-center shrink-0" style="background:' + col + '; animation-delay:' + (idx * 0.45) + 's;"><span class="w-2 h-2 rounded-full bg-white"></span></span>' +
                (idx < 3 ? '<span class="h-[2px] flex-1 rounded-full" style="background:' + s + '55;"></span>' : '');
            }).join('') +
          '</div>' +
        '</div>';

      case 'webhookBridgePair':
        return '<div class="w-full h-full flex flex-col justify-between gap-1.5 p-2 overflow-hidden" style="background:' + surf + ';">' +
          '<div class="h-[48%] grid grid-cols-2 gap-1.5"><div class="rounded-[5px] overflow-hidden"><img src="' + cfg.leftImg + '" alt="" referrerpolicy="no-referrer" class="rs-calm-photo w-full h-full object-cover block" /></div><div class="rounded-[5px] overflow-hidden"><img src="' + cfg.rightImg + '" alt="" referrerpolicy="no-referrer" class="w-full h-full object-cover block" /></div></div>' +
          '<div class="flex-1 rounded-[5px] relative overflow-hidden p-1.5" style="background:' + surfAlt + ';">' +
            '<svg viewBox="0 0 130 44" class="w-full h-full" fill="none">' +
              '<rect x="8" y="8" width="24" height="28" rx="5" fill="' + p + '"/><rect x="98" y="8" width="24" height="28" rx="5" fill="' + s + '"/>' +
              '<line x1="32" y1="16" x2="98" y2="16" stroke="' + soft + '" stroke-width="1.5" stroke-dasharray="3 3"/>' +
              '<line x1="98" y1="28" x2="32" y2="28" stroke="' + s + '" stroke-width="1.5"/>' +
              '<circle r="3" fill="#FFFFFF"><animateMotion dur="1.9s" repeatCount="indefinite" path="M32 16 L98 16"/></circle>' +
              '<circle r="3" fill="' + s + '"><animateMotion dur="2.2s" repeatCount="indefinite" path="M98 28 L32 28"/></circle>' +
            '</svg>' +
          '</div>' +
        '</div>';

      default:
        return '';
    }
  }

  /* ------------------------------------------------------------------
   * 5. 8 Services × 5/6 Cards × 5 Plans Matrix (Zero Repeats)
   * ------------------------------------------------------------------ */
  var DATA = {
    brand: [
      [
        { en: 'Moodboard',     pal: 'champagneIvory',  kind: 'editorialMagazineSpread', cfg: { leftImg: PHOTOS.moodboard, rightImg: PHOTOS.specimen } },
        { en: 'Palette Plan',  pal: 'emeraldMist',     kind: 'chromaticSwatchFan',      cfg: { img: PHOTOS.moodboard, colors: ['#0B1528', '#D4AF37', '#059669', '#FEF3C7'] } },
        { en: 'Positioning',   pal: 'cobaltSlate',     kind: 'diagonalSplitDiptych',    cfg: { leftImg: PHOTOS.moodboard, rightImg: PHOTOS.crest } },
        { en: 'Brand Audit',   pal: 'roseAlabaster',   kind: 'swissBentoMosaic',        cfg: { img: PHOTOS.sketch, insetImg: PHOTOS.moodboard } },
        { en: 'Brief Trio',    pal: 'obsidianGold',    kind: 'layeredPassportFolio',    cfg: { leftImg: PHOTOS.moodboard, rightImg: PHOTOS.specimen, centerImg: PHOTOS.crest } }
      ],
      [
        { en: 'Golden Grid',   pal: 'cobaltSlate',     kind: 'goldenCompassVector',     cfg: { img: PHOTOS.crest } },
        { en: 'Bezier Pen',    pal: 'terracottaClay',  kind: 'bezierCurveCraft',        cfg: { img: PHOTOS.sketch } },
        { en: 'Pencil Sketch', pal: 'champagneIvory',  kind: 'draftingBoardSpec',       cfg: { img: PHOTOS.sketch } },
        { en: 'Logo Lockup',   pal: 'lavenderQuartz',  kind: 'layeredPassportFolio',    cfg: { leftImg: PHOTOS.sketch, rightImg: PHOTOS.crest, centerImg: PHOTOS.sketch } },
        { en: 'Vector Draft',  pal: 'emeraldMist',     kind: 'diagonalSplitDiptych',    cfg: { leftImg: PHOTOS.sketch, rightImg: PHOTOS.crest } }
      ],
      [
        { en: '60-30-10 Ink',  pal: 'emeraldMist',     kind: 'chromaticSwatchFan',      cfg: { img: PHOTOS.specimen, colors: ['#FFFFFF', '#0B1528', '#D4AF37', '#10B981'] } },
        { en: 'Type Spread',   pal: 'lavenderQuartz',  kind: 'editorialMagazineSpread', cfg: { leftImg: PHOTOS.specimen, rightImg: PHOTOS.guidelines } },
        { en: 'Contrast Curve',pal: 'roseAlabaster',   kind: 'kineticWaveDock',         cfg: { leftImg: PHOTOS.specimen, rightImg: PHOTOS.moodboard } },
        { en: 'Font Grid',     pal: 'arcticCyan',      kind: 'swissBentoMosaic',        cfg: { img: PHOTOS.specimen, insetImg: PHOTOS.foil } },
        { en: 'Type Reticle',  pal: 'obsidianGold',    kind: 'draftingBoardSpec',       cfg: { img: PHOTOS.specimen } }
      ],
      [
        { en: 'Die-Line Box',  pal: 'terracottaClay',  kind: 'packagingDielineBox',     cfg: { img: PHOTOS.unboxing, insetImg: PHOTOS.foil } },
        { en: 'Unboxing Fan',  pal: 'obsidianGold',    kind: 'layeredPassportFolio',    cfg: { leftImg: PHOTOS.foil, rightImg: PHOTOS.packaging, centerImg: PHOTOS.unboxing } },
        { en: 'Foil Ink Plan', pal: 'lavenderQuartz',  kind: 'chromaticSwatchFan',      cfg: { img: PHOTOS.foil, colors: ['#0B1528', '#C89D28', '#7E22CE', '#FAF8F2'] } },
        { en: 'Print Slice',   pal: 'cobaltSlate',     kind: 'diagonalSplitDiptych',    cfg: { leftImg: PHOTOS.foil, rightImg: PHOTOS.packaging } },
        { en: 'Press Proof',   pal: 'emeraldMist',     kind: 'draftingBoardSpec',       cfg: { img: PHOTOS.packaging } }
      ],
      [
        { en: 'Brand Bible',   pal: 'lavenderQuartz',  kind: 'swissBentoMosaic',        cfg: { img: PHOTOS.guidelines, insetImg: PHOTOS.crest } },
        { en: 'Manual Spread', pal: 'champagneIvory',  kind: 'editorialMagazineSpread', cfg: { leftImg: PHOTOS.guidelines, rightImg: PHOTOS.specimen } },
        { en: 'Clearspace',    pal: 'cobaltSlate',     kind: 'goldenCompassVector',     cfg: { img: PHOTOS.guidelines } },
        { en: 'Rollout Trio',  pal: 'roseAlabaster',   kind: 'layeredPassportFolio',    cfg: { leftImg: PHOTOS.foil, rightImg: PHOTOS.unboxing, centerImg: PHOTOS.guidelines } },
        { en: 'Master Rules',  pal: 'obsidianGold',    kind: 'chromaticSwatchFan',      cfg: { img: PHOTOS.guidelines, colors: ['#0B1528', '#D4AF37', '#FFFFFF', '#E11D48'] } }
      ]
    ],

    web: [
      [
        { en: 'ERD Schema',    pal: 'cobaltSlate',       kind: 'dbErdFlow',               cfg: { img: PHOTOS.blueprint } },
        { en: 'Cloud Nodes',   pal: 'emeraldMist',       kind: 'neuralNodeGraph',         cfg: { img: PHOTOS.blueprint } },
        { en: 'Server Mesh',   pal: 'indigoAurora',      kind: 'serverMeshStack',         cfg: { img: PHOTOS.webdev } },
        { en: 'Code Blueprint',pal: 'arcticCyan',        kind: 'codeBuildReel',           cfg: { img: PHOTOS.blueprint } },
        { en: 'System Split',  pal: 'porcelainGraphite', kind: 'diagonalSplitDiptych',    cfg: { leftImg: PHOTOS.blueprint, rightImg: PHOTOS.tech } }
      ],
      [
        { en: 'UI Viewports',  pal: 'midnightSapphire',  kind: 'deviceViewportMockup',    cfg: { leftImg: PHOTOS.uiux, rightImg: PHOTOS.fintechApp } },
        { en: 'Design System', pal: 'lavenderQuartz',    kind: 'swissBentoMosaic',        cfg: { img: PHOTOS.uiux, insetImg: PHOTOS.webShowcase } },
        { en: 'Mobile Flow',   pal: 'emeraldMist',       kind: 'draftingBoardSpec',       cfg: { img: PHOTOS.fintechApp } },
        { en: 'Screen Trio',   pal: 'cobaltSlate',       kind: 'layeredPassportFolio',    cfg: { leftImg: PHOTOS.uiux, rightImg: PHOTOS.fintechApp, centerImg: PHOTOS.webShowcase } },
        { en: 'Grid Wireframe',pal: 'terracottaClay',    kind: 'goldenCompassVector',     cfg: { img: PHOTOS.uiux } }
      ],
      [
        { en: 'React Build',   pal: 'porcelainGraphite', kind: 'codeBuildReel',           cfg: { img: PHOTOS.webdev } },
        { en: 'DOM Curve',     pal: 'cobaltSlate',       kind: 'bezierCurveCraft',        cfg: { img: PHOTOS.webdev } },
        { en: 'Responsive UI', pal: 'emeraldMist',       kind: 'deviceViewportMockup',    cfg: { leftImg: PHOTOS.webShowcase, rightImg: PHOTOS.fintechApp } },
        { en: 'App Slice',     pal: 'indigoAurora',      kind: 'diagonalSplitDiptych',    cfg: { leftImg: PHOTOS.webdev, rightImg: PHOTOS.uiux } },
        { en: 'Bundle Speed',  pal: 'arcticCyan',        kind: 'kineticWaveDock',         cfg: { leftImg: PHOTOS.webdev, rightImg: PHOTOS.webShowcase } }
      ],
      [
        { en: 'API Packets',   pal: 'tealDeep',          kind: 'neuralNodeGraph',         cfg: { img: PHOTOS.tech } },
        { en: 'DB Relations',  pal: 'cobaltSlate',       kind: 'dbErdFlow',               cfg: { img: PHOTOS.blueprint } },
        { en: 'Mesh Layers',   pal: 'midnightSapphire',  kind: 'serverMeshStack',         cfg: { img: PHOTOS.tech } },
        { en: 'Auth Load',     pal: 'roseAlabaster',     kind: 'radialSignalRadar',       cfg: { img: PHOTOS.webdev } },
        { en: 'REST Code',     pal: 'champagneIvory',    kind: 'codeBuildReel',           cfg: { img: PHOTOS.tech } }
      ],
      [
        { en: '99 PageSpeed',  pal: 'emeraldMist',       kind: 'lighthouseSecurityShield',cfg: { img: PHOTOS.webdev } },
        { en: 'Threat Radar',  pal: 'roseAlabaster',     kind: 'radialSignalRadar',       cfg: { img: PHOTOS.tech } },
        { en: 'Edge Caching',  pal: 'cobaltSlate',       kind: 'kineticWaveDock',         cfg: { leftImg: PHOTOS.blueprint, rightImg: PHOTOS.webdev } },
        { en: 'OWASP Bento',   pal: 'obsidianGold',      kind: 'swissBentoMosaic',        cfg: { img: PHOTOS.tech, insetImg: PHOTOS.fintechApp } },
        { en: 'TLS Audit',     pal: 'arcticCyan',        kind: 'draftingBoardSpec',       cfg: { img: PHOTOS.webdev } }
      ],
      [
        { en: 'CI/CD Runner',  pal: 'indigoAurora',      kind: 'cicdConveyorReel',        cfg: { img: PHOTOS.blueprint } },
        { en: 'Docker Stack',  pal: 'tealDeep',          kind: 'serverMeshStack',         cfg: { img: PHOTOS.tech } },
        { en: 'Deploy Pipe',   pal: 'emeraldMist',       kind: 'neuralNodeGraph',         cfg: { img: PHOTOS.webdev } },
        { en: 'Uptime Gauge',  pal: 'cobaltSlate',       kind: 'lighthouseSecurityShield',cfg: { img: PHOTOS.tech } },
        { en: 'Repo Release',  pal: 'champagneIvory',    kind: 'codeBuildReel',           cfg: { img: PHOTOS.blueprint } }
      ]
    ],

    marketing: [
      [
        { en: 'Funnel Audit',  pal: 'emeraldMist',     kind: 'radialSignalRadar',       cfg: { img: PHOTOS.growth } },
        { en: 'Profit Split',  pal: 'champagneIvory',  kind: 'chromaticSwatchFan',      cfg: { img: PHOTOS.growth, colors: ['#334155', '#047857', '#10B981', '#D4AF37'] } },
        { en: 'Growth Slope',  pal: 'cobaltSlate',     kind: 'kineticWaveDock',         cfg: { leftImg: PHOTOS.growth, rightImg: PHOTOS.ads } },
        { en: 'Ad Bento',      pal: 'roseAlabaster',   kind: 'swissBentoMosaic',        cfg: { img: PHOTOS.ads, insetImg: PHOTOS.growth } },
        { en: 'Audit Reticle', pal: 'terracottaClay',  kind: 'draftingBoardSpec',       cfg: { img: PHOTOS.growth } }
      ],
      [
        { en: 'Schema Map',    pal: 'cobaltSlate',     kind: 'goldenCompassVector',     cfg: { img: PHOTOS.growth } },
        { en: 'Search Curve',  pal: 'emeraldMist',     kind: 'bezierCurveCraft',        cfg: { img: PHOTOS.ads } },
        { en: 'SEO Layout',    pal: 'lavenderQuartz',  kind: 'deviceViewportMockup',    cfg: { leftImg: PHOTOS.growth, rightImg: PHOTOS.webShowcase } },
        { en: 'Rank Trio',     pal: 'obsidianGold',    kind: 'layeredPassportFolio',    cfg: { leftImg: PHOTOS.growth, rightImg: PHOTOS.ads, centerImg: PHOTOS.webShowcase } },
        { en: 'Content Slice', pal: 'arcticCyan',      kind: 'diagonalSplitDiptych',    cfg: { leftImg: PHOTOS.webShowcase, rightImg: PHOTOS.growth } }
      ],
      [
        { en: 'ROAS Stack',    pal: 'roseAlabaster',   kind: 'chromaticSwatchFan',      cfg: { img: PHOTOS.ads, colors: ['#334155', '#1D4ED8', '#047857', '#D4AF37'] } },
        { en: 'Ad Formats',    pal: 'indigoAurora',    kind: 'layeredPassportFolio',    cfg: { leftImg: PHOTOS.ads, rightImg: PHOTOS.growth, centerImg: PHOTOS.fintechApp } },
        { en: 'Scale Radar',   pal: 'emeraldMist',     kind: 'radialSignalRadar',       cfg: { img: PHOTOS.ads } },
        { en: 'Paid Funnel',   pal: 'obsidianGold',    kind: 'kineticWaveDock',         cfg: { leftImg: PHOTOS.ads, rightImg: PHOTOS.growth } },
        { en: 'Ad Specs',      pal: 'champagneIvory',  kind: 'draftingBoardSpec',       cfg: { img: PHOTOS.ads } }
      ],
      [
        { en: 'Server Track',  pal: 'arcticCyan',      kind: 'neuralNodeGraph',         cfg: { img: PHOTOS.growth } },
        { en: 'Signal Curve',  pal: 'indigoAurora',    kind: 'kineticWaveDock',         cfg: { leftImg: PHOTOS.tech, rightImg: PHOTOS.growth } },
        { en: 'CNAME Setup',   pal: 'emeraldMist',     kind: 'cicdConveyorReel',        cfg: { img: PHOTOS.growth } },
        { en: 'Looker Nodes',  pal: 'cobaltSlate',     kind: 'serverMeshStack',         cfg: { img: PHOTOS.ads } },
        { en: 'CAPI Bento',    pal: 'terracottaClay',  kind: 'swissBentoMosaic',        cfg: { img: PHOTOS.tech, insetImg: PHOTOS.growth } }
      ],
      [
        { en: 'Checkout CRO',  pal: 'lavenderQuartz',  kind: 'deviceViewportMockup',    cfg: { leftImg: PHOTOS.webShowcase, rightImg: PHOTOS.fintechApp } },
        { en: 'AOV Lift',      pal: 'emeraldMist',     kind: 'chromaticSwatchFan',      cfg: { img: PHOTOS.growth, colors: ['#334155', '#047857', '#10B981', '#D4AF37'] } },
        { en: 'Page Slice',    pal: 'terracottaClay',  kind: 'diagonalSplitDiptych',    cfg: { leftImg: PHOTOS.fintechApp, rightImg: PHOTOS.growth } },
        { en: 'LTV Curve',     pal: 'obsidianGold',    kind: 'bezierCurveCraft',        cfg: { img: PHOTOS.ads } },
        { en: 'CRO Speed',     pal: 'roseAlabaster',   kind: 'lighthouseSecurityShield',cfg: { img: PHOTOS.fintechApp } }
      ]
    ],

    ai: [
      [
        { en: 'Ops Desk',      pal: 'arcticCyan',      kind: 'swissBentoMosaic',        cfg: { img: PHOTOS.aiStudio, insetImg: PHOTOS.blueprint } },
        { en: 'Latency Gain',  pal: 'cobaltSlate',     kind: 'kineticWaveDock',         cfg: { leftImg: PHOTOS.aiStudio, rightImg: PHOTOS.tech } },
        { en: 'Logic Map',     pal: 'emeraldMist',     kind: 'neuralNodeGraph',         cfg: { img: PHOTOS.aiStudio } },
        { en: 'Flow Slice',    pal: 'terracottaClay',  kind: 'diagonalSplitDiptych',    cfg: { leftImg: PHOTOS.aiStudio, rightImg: PHOTOS.aiBot } },
        { en: 'Audit Deck',    pal: 'lavenderQuartz',  kind: 'serverMeshStack',         cfg: { img: PHOTOS.aiStudio } }
      ],
      [
        { en: 'Node Tiers',    pal: 'emeraldMist',     kind: 'chromaticSwatchFan',      cfg: { img: PHOTOS.aiStudio, colors: ['#0E7490', '#0B1528', '#047857', '#1D4ED8'] } },
        { en: 'n8n Canvas',    pal: 'indigoAurora',    kind: 'neuralNodeGraph',         cfg: { img: PHOTOS.aiStudio } },
        { en: 'Server Stack',  pal: 'obsidianGold',    kind: 'serverMeshStack',         cfg: { img: PHOTOS.blueprint } },
        { en: 'Task Radar',    pal: 'roseAlabaster',   kind: 'radialSignalRadar',       cfg: { img: PHOTOS.aiStudio } },
        { en: 'Private Host',  pal: 'cobaltSlate',     kind: 'cicdConveyorReel',        cfg: { img: PHOTOS.tech } }
      ],
      [
        { en: 'Agent Trio',    pal: 'lavenderQuartz',  kind: 'layeredPassportFolio',    cfg: { leftImg: PHOTOS.aiStudio, rightImg: PHOTOS.tech, centerImg: PHOTOS.aiBot } },
        { en: 'RAG Index',     pal: 'cobaltSlate',     kind: 'goldenCompassVector',     cfg: { img: PHOTOS.aiBot } },
        { en: 'Reply Curve',   pal: 'emeraldMist',     kind: 'bezierCurveCraft',        cfg: { img: PHOTOS.aiBot } },
        { en: 'Bot Screen',    pal: 'terracottaClay',  kind: 'deviceViewportMockup',    cfg: { leftImg: PHOTOS.aiStudio, rightImg: PHOTOS.aiBot } },
        { en: 'Knowledge',     pal: 'arcticCyan',      kind: 'editorialMagazineSpread', cfg: { leftImg: PHOTOS.aiBot, rightImg: PHOTOS.aiStudio } }
      ],
      [
        { en: 'WA + CRM',      pal: 'roseAlabaster',   kind: 'deviceViewportMockup',    cfg: { leftImg: PHOTOS.aiStudio, rightImg: PHOTOS.aiBot } },
        { en: 'Lead Flow',     pal: 'emeraldMist',     kind: 'neuralNodeGraph',         cfg: { img: PHOTOS.aiBot } },
        { en: 'CRM Bento',     pal: 'obsidianGold',    kind: 'swissBentoMosaic',        cfg: { img: PHOTOS.aiStudio, insetImg: PHOTOS.aiBot } },
        { en: 'Channel Trio',  pal: 'indigoAurora',    kind: 'layeredPassportFolio',    cfg: { leftImg: PHOTOS.aiStudio, rightImg: PHOTOS.blueprint, centerImg: PHOTOS.aiBot } },
        { en: 'Auto Route',    pal: 'tealDeep',        kind: 'radialSignalRadar',       cfg: { img: PHOTOS.aiStudio } }
      ],
      [
        { en: 'Guardrails',    pal: 'terracottaClay',  kind: 'lighthouseSecurityShield',cfg: { img: PHOTOS.aiStudio } },
        { en: 'SLA Swatches',  pal: 'cobaltSlate',     kind: 'chromaticSwatchFan',      cfg: { img: PHOTOS.tech, colors: ['#0B1528', '#0E7490', '#047857', '#D4AF37'] } },
        { en: 'Key Isolation', pal: 'lavenderQuartz',  kind: 'serverMeshStack',         cfg: { img: PHOTOS.aiStudio } },
        { en: 'Token Usage',   pal: 'arcticCyan',      kind: 'kineticWaveDock',         cfg: { leftImg: PHOTOS.blueprint, rightImg: PHOTOS.aiStudio } },
        { en: 'Bot Spec',      pal: 'roseAlabaster',   kind: 'draftingBoardSpec',       cfg: { img: PHOTOS.aiBot } }
      ]
    ],

    motion: [
      [
        { en: 'Storyboard',    pal: 'indigoAurora',    kind: 'cinemaColorWheel',        cfg: { img: PHOTOS.cinema } },
        { en: 'Color Look',    pal: 'obsidianGold',    kind: 'chromaticSwatchFan',      cfg: { img: PHOTOS.motion3d, colors: ['#0B1528', '#3730A3', '#B45309', '#F8FAFC'] } },
        { en: 'Script Split',  pal: 'roseAlabaster',   kind: 'diagonalSplitDiptych',    cfg: { leftImg: PHOTOS.cinema, rightImg: PHOTOS.motion3d } },
        { en: 'Styleframes',   pal: 'emeraldMist',     kind: 'swissBentoMosaic',        cfg: { img: PHOTOS.cinema, insetImg: PHOTOS.motion3d } },
        { en: 'Hook Curve',    pal: 'cobaltSlate',     kind: 'kineticWaveDock',         cfg: { leftImg: PHOTOS.cinema, rightImg: PHOTOS.motion3d } }
      ],
      [
        { en: '3D Rig Grid',   pal: 'cobaltSlate',     kind: 'goldenCompassVector',     cfg: { img: PHOTOS.motion3d } },
        { en: 'Render Slice',  pal: 'terracottaClay',  kind: 'diagonalSplitDiptych',    cfg: { leftImg: PHOTOS.motion3d, rightImg: PHOTOS.cinema } },
        { en: 'Scene Stack',   pal: 'lavenderQuartz',  kind: 'serverMeshStack',         cfg: { img: PHOTOS.motion3d } },
        { en: 'Depth Trio',    pal: 'arcticCyan',      kind: 'layeredPassportFolio',    cfg: { leftImg: PHOTOS.cinema, rightImg: PHOTOS.uiux, centerImg: PHOTOS.motion3d } },
        { en: '3D Aperture',   pal: 'obsidianGold',    kind: 'apertureFocusFrame',      cfg: { img: PHOTOS.motion3d } }
      ],
      [
        { en: 'Keyframe Trio', pal: 'roseAlabaster',   kind: 'layeredPassportFolio',    cfg: { leftImg: PHOTOS.cinema, rightImg: PHOTOS.uiux, centerImg: PHOTOS.motion3d } },
        { en: 'Speed Graph',   pal: 'indigoAurora',    kind: 'bezierCurveCraft',        cfg: { img: PHOTOS.motion3d } },
        { en: 'Kinetic View',  pal: 'emeraldMist',     kind: 'kineticWaveDock',         cfg: { leftImg: PHOTOS.cinema, rightImg: PHOTOS.motion3d } },
        { en: 'UI Motion',     pal: 'terracottaClay',  kind: 'deviceViewportMockup',    cfg: { leftImg: PHOTOS.cinema, rightImg: PHOTOS.uiux } },
        { en: 'Cut Bento',     pal: 'cobaltSlate',     kind: 'swissBentoMosaic',        cfg: { img: PHOTOS.motion3d, insetImg: PHOTOS.cinema } }
      ],
      [
        { en: 'Color Wheels',  pal: 'obsidianGold',    kind: 'cinemaColorWheel',        cfg: { img: PHOTOS.cinema } },
        { en: 'Color LUT',     pal: 'lavenderQuartz',  kind: 'chromaticSwatchFan',      cfg: { img: PHOTOS.cinema, colors: ['#0B1528', '#3730A3', '#B45309', '#FAF8F2'] } },
        { en: 'Audio Wave',    pal: 'emeraldMist',     kind: 'kineticWaveDock',         cfg: { leftImg: PHOTOS.cinema, rightImg: PHOTOS.motion3d } },
        { en: 'Post Trio',     pal: 'roseAlabaster',   kind: 'layeredPassportFolio',    cfg: { leftImg: PHOTOS.motion3d, rightImg: PHOTOS.uiux, centerImg: PHOTOS.cinema } },
        { en: 'Grade Spec',    pal: 'champagneIvory',  kind: 'draftingBoardSpec',       cfg: { img: PHOTOS.cinema } }
      ],
      [
        { en: '4K Screens',    pal: 'emeraldMist',     kind: 'deviceViewportMockup',    cfg: { leftImg: PHOTOS.motion3d, rightImg: PHOTOS.uiux } },
        { en: 'Render Pipe',   pal: 'obsidianGold',    kind: 'cicdConveyorReel',        cfg: { img: PHOTOS.cinema } },
        { en: 'Aspect Trio',   pal: 'cobaltSlate',     kind: 'layeredPassportFolio',    cfg: { leftImg: PHOTOS.cinema, rightImg: PHOTOS.uiux, centerImg: PHOTOS.motion3d } },
        { en: 'Bitrate Radar', pal: 'lavenderQuartz',  kind: 'radialSignalRadar',       cfg: { img: PHOTOS.motion3d } },
        { en: 'Master Curve',  pal: 'arcticCyan',      kind: 'bezierCurveCraft',        cfg: { img: PHOTOS.cinema } }
      ]
    ],

    app: [
      [
        { en: 'App Flow',      pal: 'roseAlabaster',   kind: 'deviceViewportMockup',    cfg: { leftImg: PHOTOS.uiux, rightImg: PHOTOS.fintechApp } },
        { en: 'UX Matrix',     pal: 'cobaltSlate',     kind: 'swissBentoMosaic',        cfg: { img: PHOTOS.fintechApp, insetImg: PHOTOS.uiux } },
        { en: 'Screen Fan',    pal: 'lavenderQuartz',  kind: 'layeredPassportFolio',    cfg: { leftImg: PHOTOS.uiux, rightImg: PHOTOS.webShowcase, centerImg: PHOTOS.fintechApp } },
        { en: 'Color UI',      pal: 'champagneIvory',  kind: 'chromaticSwatchFan',      cfg: { img: PHOTOS.fintechApp, colors: ['#E11D48', '#0B1528', '#F8FAFC', '#D4AF37'] } },
        { en: 'Gestures',      pal: 'emeraldMist',     kind: 'bezierCurveCraft',        cfg: { img: PHOTOS.fintechApp } }
      ],
      [
        { en: 'Native Code',   pal: 'cobaltSlate',     kind: 'codeBuildReel',           cfg: { img: PHOTOS.fintechApp } },
        { en: 'State Tree',    pal: 'emeraldMist',     kind: 'dbErdFlow',               cfg: { img: PHOTOS.blueprint } },
        { en: 'Dual Build',    pal: 'indigoAurora',    kind: 'diagonalSplitDiptych',    cfg: { leftImg: PHOTOS.fintechApp, rightImg: PHOTOS.webdev } },
        { en: 'App Stack',     pal: 'arcticCyan',      kind: 'serverMeshStack',         cfg: { img: PHOTOS.fintechApp } },
        { en: 'FPS Spec',      pal: 'terracottaClay',  kind: 'kineticWaveDock',         cfg: { leftImg: PHOTOS.fintechApp, rightImg: PHOTOS.uiux } }
      ],
      [
        { en: 'Biometric',     pal: 'emeraldMist',     kind: 'lighthouseSecurityShield',cfg: { img: PHOTOS.fintechApp } },
        { en: 'Offline Cache', pal: 'tealDeep',        kind: 'neuralNodeGraph',         cfg: { img: PHOTOS.blueprint } },
        { en: 'Auth Ring',     pal: 'roseAlabaster',   kind: 'radialSignalRadar',       cfg: { img: PHOTOS.fintechApp } },
        { en: 'Sync Pipe',     pal: 'cobaltSlate',     kind: 'webhookBridgePair',       cfg: { leftImg: PHOTOS.fintechApp, rightImg: PHOTOS.tech } },
        { en: 'Key Vault',     pal: 'obsidianGold',    kind: 'draftingBoardSpec',       cfg: { img: PHOTOS.fintechApp } }
      ],
      [
        { en: 'Push Telemetry',pal: 'lavenderQuartz',  kind: 'radialSignalRadar',       cfg: { img: PHOTOS.fintechApp } },
        { en: 'Live Socket',   pal: 'arcticCyan',      kind: 'webhookBridgePair',       cfg: { leftImg: PHOTOS.uiux, rightImg: PHOTOS.fintechApp } },
        { en: 'Crash Monitor', pal: 'roseAlabaster',   kind: 'codeBuildReel',           cfg: { img: PHOTOS.tech } },
        { en: 'Session Curve', pal: 'emeraldMist',     kind: 'kineticWaveDock',         cfg: { leftImg: PHOTOS.fintechApp, rightImg: PHOTOS.webShowcase } },
        { en: 'Alert Bento',   pal: 'cobaltSlate',     kind: 'swissBentoMosaic',        cfg: { img: PHOTOS.fintechApp, insetImg: PHOTOS.blueprint } }
      ],
      [
        { en: 'Store Release', pal: 'indigoAurora',    kind: 'cicdConveyorReel',        cfg: { img: PHOTOS.fintechApp } },
        { en: 'OTA Update',    pal: 'emeraldMist',     kind: 'serverMeshStack',         cfg: { img: PHOTOS.fintechApp } },
        { en: 'Store Preview', pal: 'roseAlabaster',   kind: 'layeredPassportFolio',    cfg: { leftImg: PHOTOS.uiux, rightImg: PHOTOS.webShowcase, centerImg: PHOTOS.fintechApp } },
        { en: 'App QA',        pal: 'cobaltSlate',     kind: 'lighthouseSecurityShield',cfg: { img: PHOTOS.uiux } },
        { en: 'Mobile Kit',    pal: 'champagneIvory',  kind: 'editorialMagazineSpread', cfg: { leftImg: PHOTOS.fintechApp, rightImg: PHOTOS.uiux } }
      ]
    ],

    uiux: [
      [
        { en: 'UX Research',   pal: 'lavenderQuartz',  kind: 'editorialMagazineSpread', cfg: { leftImg: PHOTOS.uiux, rightImg: PHOTOS.webShowcase } },
        { en: 'Journey Map',   pal: 'cobaltSlate',     kind: 'neuralNodeGraph',         cfg: { img: PHOTOS.uiux } },
        { en: 'Persona Split', pal: 'terracottaClay',  kind: 'diagonalSplitDiptych',    cfg: { leftImg: PHOTOS.uiux, rightImg: PHOTOS.fintechApp } },
        { en: 'Flow Bento',    pal: 'emeraldMist',     kind: 'swissBentoMosaic',        cfg: { img: PHOTOS.uiux, insetImg: PHOTOS.webShowcase } },
        { en: 'UX Spec',       pal: 'champagneIvory',  kind: 'draftingBoardSpec',       cfg: { img: PHOTOS.uiux } }
      ],
      [
        { en: 'Wireframe Grid',pal: 'cobaltSlate',     kind: 'goldenCompassVector',     cfg: { img: PHOTOS.uiux } },
        { en: 'Auto Layout',   pal: 'arcticCyan',      kind: 'deviceViewportMockup',    cfg: { leftImg: PHOTOS.uiux, rightImg: PHOTOS.fintechApp } },
        { en: 'Vector Curves', pal: 'lavenderQuartz',  kind: 'bezierCurveCraft',        cfg: { img: PHOTOS.uiux } },
        { en: 'Screen Stack',  pal: 'obsidianGold',    kind: 'layeredPassportFolio',    cfg: { leftImg: PHOTOS.uiux, rightImg: PHOTOS.fintechApp, centerImg: PHOTOS.webShowcase } },
        { en: 'Grid Matrix',   pal: 'emeraldMist',     kind: 'swissBentoMosaic',        cfg: { img: PHOTOS.webShowcase, insetImg: PHOTOS.uiux } }
      ],
      [
        { en: 'Design Tokens', pal: 'emeraldMist',     kind: 'chromaticSwatchFan',      cfg: { img: PHOTOS.uiux, colors: ['#7C3AED', '#0B1528', '#38BDF8', '#F8FAFC'] } },
        { en: 'Type Hierarchy',pal: 'lavenderQuartz',  kind: 'editorialMagazineSpread', cfg: { leftImg: PHOTOS.uiux, rightImg: PHOTOS.fintechApp } },
        { en: 'Color Swatches',pal: 'obsidianGold',    kind: 'chromaticSwatchFan',      cfg: { img: PHOTOS.webShowcase, colors: ['#0B1528', '#D4AF37', '#7C3AED', '#FFFFFF'] } },
        { en: 'UI Variables',  pal: 'cobaltSlate',     kind: 'codeBuildReel',           cfg: { img: PHOTOS.uiux } },
        { en: 'Component Spec',pal: 'roseAlabaster',   kind: 'draftingBoardSpec',       cfg: { img: PHOTOS.webShowcase } }
      ],
      [
        { en: 'Prototype Links',pal:'indigoAurora',    kind: 'neuralNodeGraph',         cfg: { img: PHOTOS.uiux } },
        { en: 'Motion Curves', pal: 'emeraldMist',     kind: 'kineticWaveDock',         cfg: { leftImg: PHOTOS.uiux, rightImg: PHOTOS.fintechApp } },
        { en: 'Micro States',  pal: 'lavenderQuartz',  kind: 'bezierCurveCraft',        cfg: { img: PHOTOS.fintechApp } },
        { en: 'Interactive Flow',pal:'terracottaClay', kind: 'deviceViewportMockup',    cfg: { leftImg: PHOTOS.webShowcase, rightImg: PHOTOS.fintechApp } },
        { en: 'Proto Trio',    pal: 'cobaltSlate',     kind: 'layeredPassportFolio',    cfg: { leftImg: PHOTOS.uiux, rightImg: PHOTOS.fintechApp, centerImg: PHOTOS.webShowcase } }
      ],
      [
        { en: 'WCAG Contrast', pal: 'emeraldMist',     kind: 'lighthouseSecurityShield',cfg: { img: PHOTOS.uiux } },
        { en: 'Token JSON',    pal: 'cobaltSlate',     kind: 'codeBuildReel',           cfg: { img: PHOTOS.webShowcase } },
        { en: 'Dev Handoff',   pal: 'lavenderQuartz',  kind: 'cicdConveyorReel',        cfg: { img: PHOTOS.uiux } },
        { en: 'QA Sweep',      pal: 'arcticCyan',      kind: 'radialSignalRadar',       cfg: { img: PHOTOS.uiux } },
        { en: 'Master UI Kit', pal: 'champagneIvory',  kind: 'packagingDielineBox',     cfg: { img: PHOTOS.uiux, insetImg: PHOTOS.fintechApp } }
      ]
    ],

    api: [
      [
        { en: 'API Contracts', pal: 'cobaltSlate',     kind: 'codeBuildReel',           cfg: { img: PHOTOS.blueprint } },
        { en: 'Endpoint Map',  pal: 'arcticCyan',      kind: 'neuralNodeGraph',         cfg: { img: PHOTOS.blueprint } },
        { en: 'Schema Split',  pal: 'indigoAurora',    kind: 'diagonalSplitDiptych',    cfg: { leftImg: PHOTOS.blueprint, rightImg: PHOTOS.tech } },
        { en: 'OAuth Flow',    pal: 'emeraldMist',     kind: 'webhookBridgePair',       cfg: { leftImg: PHOTOS.blueprint, rightImg: PHOTOS.webdev } },
        { en: 'Auth Shield',   pal: 'obsidianGold',    kind: 'lighthouseSecurityShield',cfg: { img: PHOTOS.tech } }
      ],
      [
        { en: 'Payment Rails', pal: 'emeraldMist',     kind: 'webhookBridgePair',       cfg: { leftImg: PHOTOS.fintechApp, rightImg: PHOTOS.blueprint } },
        { en: 'Stripe & bKash',pal: 'cobaltSlate',     kind: 'chromaticSwatchFan',      cfg: { img: PHOTOS.fintechApp, colors: ['#2563EB', '#E2136E', '#059669', '#0B1528'] } },
        { en: 'Checkout Pipe', pal: 'tealDeep',        kind: 'cicdConveyorReel',        cfg: { img: PHOTOS.fintechApp } },
        { en: 'Ledger Sync',   pal: 'indigoAurora',    kind: 'dbErdFlow',               cfg: { img: PHOTOS.blueprint } },
        { en: 'Pay Telemetry', pal: 'champagneIvory',  kind: 'radialSignalRadar',       cfg: { img: PHOTOS.fintechApp } }
      ],
      [
        { en: 'Webhook Queue', pal: 'arcticCyan',      kind: 'neuralNodeGraph',         cfg: { img: PHOTOS.tech } },
        { en: 'Retry Bus',     pal: 'terracottaClay',  kind: 'webhookBridgePair',       cfg: { leftImg: PHOTOS.tech, rightImg: PHOTOS.blueprint } },
        { en: 'Event Stream',  pal: 'cobaltSlate',     kind: 'kineticWaveDock',         cfg: { leftImg: PHOTOS.blueprint, rightImg: PHOTOS.tech } },
        { en: 'Worker Nodes',  pal: 'emeraldMist',     kind: 'serverMeshStack',         cfg: { img: PHOTOS.webdev } },
        { en: 'JSON Signer',   pal: 'lavenderQuartz',  kind: 'codeBuildReel',           cfg: { img: PHOTOS.blueprint } }
      ],
      [
        { en: 'ERP Sync Mesh', pal: 'indigoAurora',    kind: 'dbErdFlow',               cfg: { img: PHOTOS.tech } },
        { en: 'Courier APIs',  pal: 'emeraldMist',     kind: 'webhookBridgePair',       cfg: { leftImg: PHOTOS.webdev, rightImg: PHOTOS.blueprint } },
        { en: 'Data Map',      pal: 'cobaltSlate',     kind: 'swissBentoMosaic',        cfg: { img: PHOTOS.blueprint, insetImg: PHOTOS.tech } },
        { en: 'Rate Bridge',   pal: 'roseAlabaster',   kind: 'radialSignalRadar',       cfg: { img: PHOTOS.tech } },
        { en: 'Dispatch Spec', pal: 'champagneIvory',  kind: 'draftingBoardSpec',       cfg: { img: PHOTOS.tech } }
      ],
      [
        { en: '99.9% SLA',     pal: 'emeraldMist',     kind: 'lighthouseSecurityShield',cfg: { img: PHOTOS.tech } },
        { en: 'Health Radar',  pal: 'cobaltSlate',     kind: 'radialSignalRadar',       cfg: { img: PHOTOS.blueprint } },
        { en: 'Deploy Guard',  pal: 'arcticCyan',      kind: 'cicdConveyorReel',        cfg: { img: PHOTOS.tech } },
        { en: 'Cluster Layers',pal: 'tealDeep',        kind: 'serverMeshStack',         cfg: { img: PHOTOS.blueprint } },
        { en: 'Audit Spec',    pal: 'obsidianGold',    kind: 'codeBuildReel',           cfg: { img: PHOTOS.webdev } }
      ]
    ]
  };

  /* ------------------------------------------------------------------
   * 6. Detect Active Service Page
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
    if (p.indexOf('app-dev') !== -1 || p.indexOf('app') !== -1) return 'app';
    if (p.indexOf('ui-ux') !== -1 || p.indexOf('figma') !== -1) return 'uiux';
    if (p.indexOf('api') !== -1) return 'api';
    return 'brand';
  }

  /* ------------------------------------------------------------------
   * 7. Card Stage (Controlled by Single Page Conductor — Only 1 Runs!)
   * ------------------------------------------------------------------ */
  function createCardStage(container, serviceKey, cardIdx, onUserFocus) {
    var scenes = (DATA[serviceKey] && DATA[serviceKey][cardIdx]) || [];
    if (!scenes.length) return null;
    var gallery = GALLERIES[serviceKey] || GALLERIES.web;
    var count = scenes.length;
    var cardEl = container.closest('.rs-sticker-card');
    var stepEl = cardEl ? cardEl.querySelector('.font-mono-tabular') : null;
    var mode = SERVICE_CHOREOGRAPHY[serviceKey] || 'globe3d';

    container.innerHTML = '';
    var stage = document.createElement('div');
    stage.className = 'rs-reel-stage is-idle mode-' + mode;

    /* Exclusive Service Backdrop Guide */
    var guideSvg = '';
    if (mode === 'globe3d') {
      guideSvg = '<svg viewBox="0 0 200 200" width="190" height="190" class="rs-stage-guide" fill="none"><circle cx="100" cy="100" r="76" stroke="rgba(180,83,9,0.24)" stroke-width="1" stroke-dasharray="4 4"/><ellipse cx="100" cy="100" rx="76" ry="28" transform="rotate(-18 100 100)" stroke="rgba(180,83,9,0.28)" stroke-width="1"/><ellipse cx="100" cy="100" rx="34" ry="76" transform="rotate(-18 100 100)" stroke="rgba(180,83,9,0.18)" stroke-width="1"/></svg>';
    } else if (mode === 'tunnelWarp') {
      guideSvg = '<svg viewBox="0 0 200 200" width="212" height="212" class="rs-stage-guide" fill="none"><circle cx="100" cy="100" r="88" stroke="rgba(37,99,235,0.24)" stroke-width="1"/><circle cx="100" cy="100" r="56" stroke="rgba(37,99,235,0.24)" stroke-width="1"/><circle cx="100" cy="100" r="26" stroke="rgba(37,99,235,0.32)" stroke-width="1"/></svg>';
    } else if (mode === 'radarRipple') {
      guideSvg = '<svg viewBox="0 0 200 200" width="210" height="210" class="rs-stage-guide" fill="none"><circle cx="100" cy="100" r="78" stroke="rgba(5,150,105,0.24)" stroke-width="1.2" class="rs-radar-ping"/><circle cx="100" cy="100" r="52" stroke="rgba(5,150,105,0.26)" stroke-width="1"/></svg>';
    } else if (mode === 'saturnDiagonal') {
      guideSvg = '<svg viewBox="0 0 220 220" width="210" height="210" class="rs-stage-guide" fill="none"><ellipse cx="110" cy="110" rx="92" ry="30" transform="rotate(-28 110 110)" stroke="rgba(99,102,241,0.32)" stroke-width="1.2"/></svg>';
    } else if (mode === 'artboardGrid') {
      guideSvg = '<svg viewBox="0 0 220 220" width="210" height="210" class="rs-stage-guide" fill="none"><defs><pattern id="rsFigGrid_' + cardIdx + '" width="18" height="18" patternUnits="userSpaceOnUse"><path d="M18 0 L0 0 0 18" fill="none" stroke="rgba(124,58,237,0.16)" stroke-width="1"/></pattern></defs><rect width="220" height="220" fill="url(#rsFigGrid_' + cardIdx + ')"/></svg>';
    } else if (mode === 'gatewayBridge') {
      guideSvg = '<svg viewBox="0 0 220 220" width="210" height="210" class="rs-stage-guide" fill="none"><line x1="10" y1="64" x2="210" y2="64" stroke="rgba(2,132,199,0.24)" stroke-dasharray="4 4" stroke-width="1.2"/><line x1="10" y1="156" x2="210" y2="156" stroke="rgba(2,132,199,0.24)" stroke-dasharray="4 4" stroke-width="1.2"/></svg>';
    }
    if (guideSvg) stage.insertAdjacentHTML('beforeend', guideSvg);

    /* 12 Background Stream Items Exclusive to Service Mode */
    var orbitLayer = document.createElement('div');
    orbitLayer.className = 'rs-bg-orbit-layer';
    var bgItems = [];
    var shapeClasses = ['shape-sq', 'shape-wide', 'shape-tall'];
    var bgCount = (mode === 'tunnelWarp') ? 16 : (mode === 'coverflowArc') ? 9 : 14;

    for (var t = 0; t < bgCount; t++) {
      var imgSrc = gallery[(t + cardIdx * 2) % gallery.length];
      var thumb = document.createElement('div');
      thumb.className = 'rs-bg-orbit-thumb ' + shapeClasses[(t + cardIdx) % shapeClasses.length];
      thumb.innerHTML = '<img src="' + imgSrc + '" alt="" referrerpolicy="no-referrer" class="w-full h-full object-cover object-center block" />';
      orbitLayer.appendChild(thumb);
      bgItems.push({
        el: thumb,
        idx: t,
        total: bgCount,
        lat: (t % 3 === 0 ? -0.62 : (t % 3 === 1 ? 0.04 : 0.62)),
        lonOffset: (t / bgCount) * Math.PI * 2,
        corridorAng: (t % 8) * (Math.PI / 4) + (Math.floor(t / 8) * 0.35),
        zProg: t / bgCount,
        strand: t % 2
      });
    }
    stage.appendChild(orbitLayer);

    /* Foreground 5 Planning Spotlights */
    var activeSpotlight = 0;
    var prevSpotlight = -1;
    var slideEls = scenes.map(function (scene, idx) {
      var pal = PALETTES[scene.pal] || PALETTES.cobaltSlate;
      var el = document.createElement('div');
      el.className = 'rs-reel-slide' + (idx === 0 ? ' is-spotlight' : '');
      el.style.borderColor = pal.frameBorder;
      el.style.background = pal.surface;
      el.style.boxShadow = '0 22px 46px -12px ' + pal.frameGlow + ', 0 0 0 1px rgba(255,255,255,0.22)';
      el.innerHTML = renderVisual(scene.kind, scene.cfg, pal);
      stage.appendChild(el);
      return el;
    });

    function applyPaletteTheme(sceneIdx) {
      var scene = scenes[sceneIdx];
      var pal = PALETTES[scene.pal] || PALETTES.cobaltSlate;
      stage.style.background = pal.stageBg;
      bgItems.forEach(function (item, idx) {
        item.el.style.borderColor = (idx % 2 === 0) ? pal.thumbBorder : pal.secondary;
      });
      if (stepEl) {
        stepEl.style.color = pal.stepInk;
        stepEl.style.transition = 'color 0.55s ease';
      }
    }

    applyPaletteTheme(0);
    container.appendChild(stage);

    function pickNextOrganic() {
      var candidates = [];
      for (var i = 0; i < count; i++) {
        if (i !== activeSpotlight && i !== prevSpotlight) candidates.push(i);
      }
      if (!candidates.length) {
        for (var j = 0; j < count; j++) {
          if (j !== activeSpotlight) candidates.push(j);
        }
      }
      return candidates[Math.floor(Math.random() * candidates.length)];
    }

    function switchTo(nextIdx) {
      if (nextIdx === activeSpotlight) return;
      var outEl = slideEls[activeSpotlight];
      var inEl = slideEls[nextIdx];

      prevSpotlight = activeSpotlight;
      activeSpotlight = nextIdx;

      applyPaletteTheme(nextIdx);

      inEl.classList.remove('is-leaving', 'is-spotlight');
      void inEl.offsetWidth;

      outEl.classList.remove('is-spotlight');
      outEl.classList.add('is-leaving');
      inEl.classList.add('is-spotlight');

      setTimeout(function () {
        outEl.classList.remove('is-leaving');
      }, 900);
    }

    var isRunning = false;
    var phase = cardIdx * 1.1;

    function layoutFrame() {
      var rect = stage.getBoundingClientRect();
      var w = rect.width || 240;
      var h = rect.height || 240;
      var rx = Math.max(76, (w - 46) * 0.5);
      var ry = Math.max(72, (h - 46) * 0.5);

      if (mode === 'globe3d') {
        bgItems.forEach(function (item) {
          var lon = phase * 0.72 + item.lonOffset;
          var cosLat = Math.cos(item.lat);
          var sinLat = Math.sin(item.lat);
          var x = cosLat * Math.sin(lon) * rx * 0.96;
          var rawZ = cosLat * Math.cos(lon);
          var y = (sinLat * ry * 0.84) + (x * -0.22);
          var depth = (rawZ + 1) * 0.5;
          var scale = 0.52 + depth * 0.50;
          item.el.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,' + (rawZ * 60).toFixed(1) + 'px) rotateY(' + (Math.sin(lon) * 32).toFixed(1) + 'deg) scale(' + scale.toFixed(3) + ')';
          item.el.style.opacity = (0.42 + depth * 0.54).toFixed(2);
          item.el.style.zIndex = String(2 + Math.round(depth * 14));
        });
      } else if (mode === 'tunnelWarp') {
        bgItems.forEach(function (item) {
          var p = (item.zProg + phase * 0.34) % 1;
          var distScale = 1 - p;
          var x = Math.cos(item.corridorAng + p * 0.25) * (22 + distScale * (rx * 1.05));
          var y = Math.sin(item.corridorAng + p * 0.25) * (20 + distScale * (ry * 1.05));
          var fade = p < 0.14 ? (p / 0.14) : (p > 0.80 ? (1 - p) / 0.20 : 1);
          item.el.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0) scale(' + (0.20 + distScale * 0.92).toFixed(3) + ')';
          item.el.style.opacity = Math.max(0.05, fade * 0.90).toFixed(2);
          item.el.style.zIndex = String(2 + Math.round(distScale * 14));
        });
      } else if (mode === 'radarRipple') {
        bgItems.forEach(function (item) {
          var wave = (item.zProg + phase * 0.28) % 1;
          var ang = item.lonOffset + phase * 0.22;
          var r = 24 + wave * (rx * 0.92);
          var x = Math.cos(ang) * r;
          var y = Math.sin(ang) * (r * 0.9);
          var fade = wave < 0.2 ? (wave / 0.2) : (1 - wave);
          item.el.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0) scale(' + (0.45 + wave * 0.55).toFixed(3) + ')';
          item.el.style.opacity = Math.max(0.08, fade * 0.92).toFixed(2);
          item.el.style.zIndex = String(2 + Math.round((1 - wave) * 12));
        });
      } else if (mode === 'helixTower') {
        bgItems.forEach(function (item) {
          var prog = (item.zProg + phase * 0.26) % 1;
          var y = (0.5 - prog) * (ry * 2.1);
          var ang = prog * Math.PI * 2.4 + (item.strand * Math.PI);
          var x = Math.sin(ang) * (rx * 0.84);
          var depth = (Math.cos(ang) + 1) * 0.5;
          var fadeY = 1 - Math.pow(Math.abs(prog - 0.5) * 2, 2.5);
          item.el.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0) scale(' + (0.62 + depth * 0.38).toFixed(3) + ')';
          item.el.style.opacity = Math.max(0.10, fadeY * (0.55 + depth * 0.42)).toFixed(2);
          item.el.style.zIndex = String(2 + Math.round(depth * 14));
        });
      } else if (mode === 'saturnDiagonal') {
        var tiltCos = Math.cos(-0.48);
        var tiltSin = Math.sin(-0.48);
        bgItems.forEach(function (item) {
          var ang = phase * 0.68 + item.lonOffset;
          var lx = Math.cos(ang) * (rx * 1.02);
          var ly = Math.sin(ang) * (ry * 0.36);
          var x = lx * tiltCos - ly * tiltSin;
          var y = lx * tiltSin + ly * tiltCos;
          var depth = (Math.sin(ang) + 1) * 0.5;
          item.el.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0) rotate(' + (Math.cos(ang) * 10).toFixed(1) + 'deg) scale(' + (0.64 + depth * 0.38).toFixed(3) + ')';
          item.el.style.opacity = (0.50 + depth * 0.45).toFixed(2);
          item.el.style.zIndex = String(2 + Math.round(depth * 14));
        });
      } else if (mode === 'coverflowArc') {
        bgItems.forEach(function (item) {
          var slot = ((item.zProg + phase * 0.16) % 1) * 2 - 1;
          var x = slot * (rx * 1.15);
          var z = -Math.abs(slot) * 90;
          var rotY = -slot * 52;
          var y = Math.abs(slot) * 10 - 4;
          var scale = 0.96 - Math.abs(slot) * 0.36;
          var fade = Math.max(0.15, 1 - Math.pow(Math.abs(slot), 1.8));
          item.el.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,' + z.toFixed(1) + 'px) rotateY(' + rotY.toFixed(1) + 'deg) scale(' + scale.toFixed(3) + ')';
          item.el.style.opacity = (fade * 0.90).toFixed(2);
          item.el.style.zIndex = String(2 + Math.round((1 - Math.abs(slot)) * 12));
        });
      } else if (mode === 'artboardGrid') {
        bgItems.forEach(function (item) {
          var col = item.idx % 4;
          var row = Math.floor(item.idx / 4);
          var gx = ((col - 1.5) * 46) + Math.sin(phase * 0.55 + row) * 14;
          var gy = ((row - 1) * 52) + Math.cos(phase * 0.45 + col) * 10;
          item.el.style.transform = 'translate3d(' + gx.toFixed(1) + 'px,' + gy.toFixed(1) + 'px,0) scale(0.84)';
          item.el.style.opacity = '0.78';
          item.el.style.zIndex = '4';
        });
      } else if (mode === 'gatewayBridge') {
        bgItems.forEach(function (item) {
          var lane = (item.idx % 2 === 0) ? -1 : 1;
          var dir = lane;
          var flow = ((item.zProg + phase * 0.25 * dir + 10) % 1) * 2 - 1;
          var x = flow * (rx * 1.12);
          var y = lane * (ry * 0.58) + Math.sin(flow * 3.14) * 6;
          var fade = Math.max(0.12, 1 - Math.pow(Math.abs(flow), 2.2));
          item.el.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0) scale(0.82)';
          item.el.style.opacity = fade.toFixed(2);
          item.el.style.zIndex = '4';
        });
      }
    }

    layoutFrame();

    if (cardEl && onUserFocus) {
      cardEl.addEventListener('mouseenter', function () { onUserFocus(cardIdx); });
      cardEl.addEventListener('focusin', function () { onUserFocus(cardIdx); });
    }

    return {
      setRunning: function (flag, advanceScene) {
        isRunning = !!flag;
        stage.classList.toggle('is-conductor', isRunning);
        stage.classList.toggle('is-idle', !isRunning);
        if (isRunning && advanceScene) {
          switchTo(pickNextOrganic());
        }
      },
      stepFrame: function (dt) {
        if (!isRunning) return;
        phase += 0.00050 * dt;
        layoutFrame();
      },
      getActive: function () { return activeSpotlight; },
      goTo: function (i) { switchTo(((i % count) + count) % count); },
      refreshLang: function () {},
      destroy: function () {
        isRunning = false;
        container.innerHTML = '';
      }
    };
  }

  /* ------------------------------------------------------------------
   * 8. Expanded Modal Viewer (Live Multi-Layer Design Showcase + Manual Tabs)
   * ------------------------------------------------------------------ */
  function createModalStage(container, serviceKey, cardIdx, options) {
    var scenes = (DATA[serviceKey] && DATA[serviceKey][cardIdx]) || [];
    if (!scenes.length) return null;
    var gallery = GALLERIES[serviceKey] || GALLERIES.web;
    var activeScene = (options && typeof options.startIndex === 'number') ? (options.startIndex % scenes.length) : 0;

    container.innerHTML = '';
    var stage = document.createElement('div');
    stage.className = 'rs-reel-stage is-modal';

    /* Ambient Studio Gallery Ring Inside Modal (Behind Foreground Design) */
    var orbitLayer = document.createElement('div');
    orbitLayer.className = 'rs-bg-orbit-layer';
    var shapeClasses = ['shape-sq', 'shape-wide', 'shape-tall'];
    var modalThumbs = [];
    for (var t = 0; t < 10; t++) {
      var thumb = document.createElement('div');
      thumb.className = 'rs-bg-orbit-thumb ' + shapeClasses[t % shapeClasses.length];
      thumb.innerHTML = '<img src="' + gallery[(t + cardIdx) % gallery.length] + '" alt="" referrerpolicy="no-referrer" class="w-full h-full object-cover block" />';
      orbitLayer.appendChild(thumb);
      modalThumbs.push({ el: thumb, angOffset: (t / 10) * Math.PI * 2 });
    }
    stage.appendChild(orbitLayer);

    var slideEls = [];
    scenes.forEach(function (scene, sIdx) {
      var pal = PALETTES[scene.pal] || PALETTES.cobaltSlate;
      var slide = document.createElement('div');
      slide.className = 'rs-reel-slide' + (sIdx === activeScene ? ' is-active' : '');
      slide.style.borderColor = pal.frameBorder;
      slide.style.background = pal.surface;
      slide.style.boxShadow = '0 24px 48px -16px ' + pal.frameGlow;
      slide.innerHTML = renderVisual(scene.kind, scene.cfg, pal);
      stage.appendChild(slide);
      slideEls.push(slide);
    });

    var dock = document.createElement('div');
    dock.className = 'rs-modal-dock';

    var topRow = document.createElement('div');
    topRow.className = 'flex items-center justify-between gap-3 mb-2';
    var dockTitle = document.createElement('div');
    dockTitle.className = 'font-display font-extrabold text-sm sm:text-base text-[#0B1222] truncate';
    topRow.appendChild(dockTitle);
    dock.appendChild(topRow);

    var tabRow = document.createElement('div');
    tabRow.className = 'rs-modal-tabs-row';
    var tabBtns = [];
    scenes.forEach(function (scene, sIdx) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'rs-modal-tab-btn';
      btn.addEventListener('click', function () {
        goTo(sIdx);
      });
      tabRow.appendChild(btn);
      tabBtns.push(btn);
    });
    dock.appendChild(tabRow);
    stage.appendChild(dock);
    container.appendChild(stage);

    function syncDock() {
      var current = scenes[activeScene];
      var pal = PALETTES[current.pal] || PALETTES.cobaltSlate;
      stage.style.background = pal.stageBg;
      modalThumbs.forEach(function (item, idx) {
        item.el.style.borderColor = (idx % 2 === 0) ? pal.thumbBorder : pal.secondary;
      });
      dockTitle.textContent = current.en;
      tabBtns.forEach(function (btn, i) {
        var label = scenes[i].en;
        var active = (i === activeScene);
        btn.textContent = label;
        btn.title = label;
        btn.classList.toggle('is-active', active);
        if (active) {
          btn.style.background = pal.stepInk;
          btn.style.borderColor = pal.stepInk;
        } else {
          btn.style.background = '';
          btn.style.borderColor = '';
        }
      });
    }

    function goTo(idx) {
      activeScene = ((idx % scenes.length) + scenes.length) % scenes.length;
      slideEls.forEach(function (el, i) {
        el.classList.toggle('is-active', i === activeScene);
      });
      syncDock();
    }

    syncDock();

    var modalPhase = 0;
    var modalRaf = null;
    var lastT = performance.now();
    var destroyed = false;
    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function tickModal(now) {
      if (destroyed) return;
      var dt = Math.min(50, Math.max(8, now - lastT));
      lastT = now;
      if (!reduced && !document.hidden) modalPhase += 0.00025 * dt;
      var rect = stage.getBoundingClientRect();
      var rx = Math.max(150, (rect.width || 460) * 0.44);
      var ry = Math.max(130, ((rect.height || 440) - 96) * 0.44);
      modalThumbs.forEach(function (item) {
        var ang = modalPhase + item.angOffset;
        var x = Math.cos(ang) * rx;
        var y = Math.sin(ang) * ry - 44;
        item.el.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0) rotate(' + (Math.cos(ang) * 8).toFixed(1) + 'deg) scale(0.92)';
      });
      modalRaf = window.requestAnimationFrame(tickModal);
    }
    modalRaf = window.requestAnimationFrame(tickModal);

    return {
      getActive: function () { return activeScene; },
      goTo: function (i) { goTo(i); },
      refreshLang: syncDock,
      destroy: function () {
        destroyed = true;
        if (modalRaf) window.cancelAnimationFrame(modalRaf);
        container.innerHTML = '';
      }
    };
  }

  /* ------------------------------------------------------------------
   * 9. Single-Active-Conductor Scheduler (ONLY ONE Card Runs at a Time!)
   * ------------------------------------------------------------------ */
  var serviceKey = detectServiceKey();
  var cardControllers = [];
  var modalController = null;
  var activeConductorIdx = 0;
  var conductorSequence = [0, 3, 1, 4, 2, 5];
  var seqPos = 0;
  var nextHandoverAt = 0;
  var conductorRaf = null;
  var lastConductorTs = performance.now();

  function setConductor(targetIdx, advance) {
    if (!cardControllers[targetIdx]) return;
    activeConductorIdx = targetIdx;
    cardControllers.forEach(function (ctrl, i) {
      if (!ctrl) return;
      ctrl.setRunning(i === targetIdx, (i === targetIdx) && advance);
    });
    nextHandoverAt = performance.now() + HOLD_MIN_MS + Math.random() * (HOLD_MAX_MS - HOLD_MIN_MS);
  }

  function runConductorLoop(now) {
    var dt = Math.min(50, Math.max(8, now - lastConductorTs));
    lastConductorTs = now;
    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!reduced && !document.hidden && cardControllers.length) {
      if (now >= nextHandoverAt) {
        var validOrder = conductorSequence.filter(function (idx) { return !!cardControllers[idx]; });
        if (validOrder.length) {
          seqPos = (seqPos + 1) % validOrder.length;
          setConductor(validOrder[seqPos], true);
        }
      }
      if (cardControllers[activeConductorIdx]) {
        cardControllers[activeConductorIdx].stepFrame(dt);
      }
    }
    conductorRaf = window.requestAnimationFrame(runConductorLoop);
  }

  function initCardReels() {
    var visuals = Array.from(document.querySelectorAll('.rs-sticker-card .rs-sticker-visual'));
    visuals.forEach(function (vis, idx) {
      if (!DATA[serviceKey] || !DATA[serviceKey][idx]) return;
      vis.setAttribute('data-reel-mounted', '1');
      var ctrl = createCardStage(vis, serviceKey, idx, function (focusedIdx) {
        if (focusedIdx !== activeConductorIdx) setConductor(focusedIdx, false);
      });
      if (ctrl) cardControllers[idx] = ctrl;
    });
    if (cardControllers.length) {
      setConductor(0, false);
      lastConductorTs = performance.now();
      conductorRaf = window.requestAnimationFrame(runConductorLoop);
    }
  }

  window.RanSovieLuxuryReels = {
    mountModalReel: function (mountEl, cardIdx) {
      if (!mountEl) return;
      if (modalController) {
        modalController.destroy();
        modalController = null;
      }
      var startAt = cardControllers[cardIdx] ? cardControllers[cardIdx].getActive() : 0;
      modalController = createModalStage(mountEl, serviceKey, cardIdx, {
        startIndex: startAt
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
