(() => {
  'use strict';

  const SERVICES = [
    {
      name: 'Brand Design',
      kicker: 'LOGO, IDENTITY AND PRINT',
      desc: 'A name people recognise and a look your own team can keep up. Custom logos, stationery, colour systems and visual guidelines — you get the master files, not just a picture of a logo.',
      chips: ['Naming', 'Logo & mark', 'Type & colour', 'Brand guidelines'],
      lead: '4 to 6 weeks',
      shape: 'swatch',
      c1: '#030712',
      c2: '#135be2',
      c3: '#0b2559'
    },
    {
      name: 'Web development',
      kicker: 'WEBSITES AND WEB PLATFORMS',
      desc: 'Fast, accessible websites and scalable web applications, built around what your customers need to do — engineered for speed, SEO and effortless growth.',
      chips: ['Custom frontends', 'Full-stack apps', 'SEO & speed', 'CMS setup'],
      lead: '4 to 8 weeks',
      shape: 'web',
      c1: '#020617',
      c2: '#1d4ed8',
      c3: '#0d3b66'
    },
    {
      name: 'AI automation',
      kicker: 'SMARTER WORKFLOWS',
      desc: 'Connect tools and automate repetitive tasks while keeping your team in control of important decisions — intelligent pipelines that save hours every week.',
      chips: ['Workflow pipelines', 'AI agents', 'CRM sync', 'Human-in-the-loop'],
      lead: '3 to 6 weeks',
      shape: 'ai',
      c1: '#05070f',
      c2: '#135be2',
      c3: '#1e2f66'
    },
    {
      name: 'App development',
      kicker: 'PRODUCT ENGINEERING',
      desc: 'Take your product from prototype to a dependable mobile or cross-platform application your team can maintain, ship and grow reliably.',
      chips: ['iOS & Android', 'Interactive UI', 'Cloud sync', 'Store launch'],
      lead: '8 to 14 weeks',
      shape: 'phone',
      c1: '#030712',
      c2: '#2563eb',
      c3: '#0f2942'
    },
    {
      name: 'Motion graphics',
      kicker: 'STORIES IN MOTION',
      desc: 'Give your product demos, launches and brand stories a clear visual rhythm — sharp kinetic typography, UI reels and smooth launch films.',
      chips: ['Product demos', 'UI motion', 'Launch reels', 'Micro-interactions'],
      lead: '2 to 5 weeks',
      shape: 'motion',
      c1: '#04060d',
      c2: '#1d4ed8',
      c3: '#172554'
    },
    {
      name: 'UI/UX design',
      kicker: 'RESEARCH, PROTOTYPES AND SYSTEMS',
      desc: 'Turn customer research into clear flows, testable Figma prototypes and a reusable design system your engineers love building from.',
      chips: ['User flows', 'Figma prototypes', 'Design systems', 'Usability testing'],
      lead: '3 to 6 weeks',
      shape: 'uiux',
      c1: '#030712',
      c2: '#3b82f6',
      c3: '#0c2461'
    },
    {
      name: 'API integration',
      kicker: 'CONNECTED SYSTEMS',
      desc: 'Make payments, CRMs, webhooks and internal tools work together reliably in real time — without brittle glue code or manual steps.',
      chips: ['Payment gateways', 'REST & webhooks', 'CRM & ERP', 'Auth & security'],
      lead: '2 to 6 weeks',
      shape: 'api',
      c1: '#020617',
      c2: '#135be2',
      c3: '#0b3d52'
    }
  ];

  const TWO_PI = Math.PI * 2;
  const clamp01 = (v) => Math.max(0, Math.min(1, v));
  const STAGGER = 0.34;
  const SCATTER = 1.4;
  const MORPH_DAMP = 11.0;

  // ---------- 3D Geometry Builder ----------
  function makeMesh() {
    return { p: [], n: [], t: [], w: [] };
  }

  function pushTri(m, a, b, c, tone, wave = 0.25) {
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2];
    const vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
    let nx = uy * vz - uz * vy;
    let ny = uz * vx - ux * vz;
    let nz = ux * vy - uy * vx;
    const len = Math.hypot(nx, ny, nz) || 1;
    nx /= len; ny /= len; nz /= len;
    for (const pt of [a, b, c]) {
      m.p.push(pt[0], pt[1], pt[2]);
      m.n.push(nx, ny, nz);
      m.t.push(tone);
      m.w.push(wave);
    }
  }

  function pushQuad(m, a, b, c, d, tone, wave = 0.25) {
    pushTri(m, a, b, c, tone, wave);
    pushTri(m, a, c, d, tone, wave);
  }

  function addBox(m, x0, y0, z0, x1, y1, z1, tone = 0.85, wave = 0.25) {
    const p000 = [x0, y0, z0], p100 = [x1, y0, z0], p110 = [x1, y1, z0], p010 = [x0, y1, z0];
    const p001 = [x0, y0, z1], p101 = [x1, y0, z1], p111 = [x1, y1, z1], p011 = [x0, y1, z1];
    pushQuad(m, p001, p101, p111, p011, tone, wave); // front
    pushQuad(m, p100, p000, p010, p110, tone * 0.9, wave); // back
    pushQuad(m, p011, p111, p110, p010, tone * 1.0, wave); // top
    pushQuad(m, p000, p100, p101, p001, tone * 0.7, wave); // bottom
    pushQuad(m, p101, p100, p110, p111, tone * 0.85, wave); // right
    pushQuad(m, p000, p001, p011, p010, tone * 0.85, wave); // left
  }

  function addCyl(m, r0, r1, y0, y1, seg = 20, tone = 0.85, wave = 0.25) {
    for (let i = 0; i < seg; i++) {
      const a0 = (i / seg) * TWO_PI;
      const a1 = ((i + 1) / seg) * TWO_PI;
      const c0 = Math.cos(a0), s0 = Math.sin(a0);
      const c1 = Math.cos(a1), s1 = Math.sin(a1);
      pushQuad(
        m,
        [r0 * c0, y0, r0 * s0],
        [r0 * c1, y0, r0 * s1],
        [r1 * c1, y1, r1 * s1],
        [r1 * c0, y1, r1 * s0],
        tone,
        wave
      );
      if (r1 > 0.001) pushTri(m, [0, y1, 0], [r1 * c1, y1, r1 * s1], [r1 * c0, y1, r1 * s0], tone * 0.95, wave);
      if (r0 > 0.001) pushTri(m, [0, y0, 0], [r0 * c0, y0, r0 * s0], [r0 * c1, y0, r0 * s1], tone * 0.75, wave);
    }
  }

  function addTorus(m, R, r, segU = 36, segV = 10, tone = 0.8, wave = 0.35) {
    const pt = (u, v) => {
      const au = (u / segU) * TWO_PI;
      const av = (v / segV) * TWO_PI;
      const cr = R + r * Math.cos(av);
      return [cr * Math.cos(au), r * Math.sin(av), cr * Math.sin(au)];
    };
    for (let u = 0; u < segU; u++) {
      for (let v = 0; v < segV; v++) {
        pushQuad(m, pt(u, v), pt(u + 1, v), pt(u + 1, v + 1), pt(u, v + 1), tone, wave);
      }
    }
  }

  function addSphere(m, cx, cy, cz, rad, segU = 18, segV = 10, tone = 0.9, wave = 0.3) {
    const pt = (u, v) => {
      const phi = (u / segU) * TWO_PI;
      const th = (v / segV) * Math.PI;
      return [
        cx + rad * Math.sin(th) * Math.cos(phi),
        cy + rad * Math.cos(th),
        cz + rad * Math.sin(th) * Math.sin(phi)
      ];
    };
    for (let u = 0; u < segU; u++) {
      for (let v = 0; v < segV; v++) {
        pushQuad(m, pt(u, v), pt(u + 1, v), pt(u + 1, v + 1), pt(u, v + 1), tone, wave);
      }
    }
  }

  function transformSlice(m, startTriVert, axis, angle, tx = 0, ty = 0, tz = 0) {
    const ca = Math.cos(angle), sa = Math.sin(angle);
    for (let i = startTriVert; i < m.p.length; i += 3) {
      let x = m.p[i], y = m.p[i + 1], z = m.p[i + 2];
      let nx = m.n[i], ny = m.n[i + 1], nz = m.n[i + 2];
      if (axis === 'x') {
        const y2 = y * ca - z * sa, z2 = y * sa + z * ca; y = y2; z = z2;
        const ny2 = ny * ca - nz * sa, nz2 = ny * sa + nz * ca; ny = ny2; nz = nz2;
      } else if (axis === 'y') {
        const x2 = x * ca + z * sa, z2 = -x * sa + z * ca; x = x2; z = z2;
        const nx2 = nx * ca + nz * sa, nz2 = -nx * sa + nz * ca; nx = nx2; nz = nz2;
      } else if (axis === 'z') {
        const x2 = x * ca - y * sa, y2 = x * sa + y * ca; x = x2; y = y2;
        const nx2 = nx * ca - ny * sa, ny2 = nx * sa + ny * ca; nx = nx2; ny = ny2;
      }
      m.p[i] = x + tx; m.p[i + 1] = y + ty; m.p[i + 2] = z + tz;
      m.n[i] = nx; m.n[i + 1] = ny; m.n[i + 2] = nz;
    }
  }

  function addTube(m, a, b, rad = 0.025, seg = 8, tone = 0.65, wave = 0.4) {
    const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2];
    const len = Math.hypot(dx, dy, dz) || 1;
    const start = m.p.length;
    addCyl(m, rad, rad, 0, len, seg, tone, wave);
    // Align +Y cylinder along (dx, dy, dz)
    const dirX = dx / len, dirY = dy / len, dirZ = dz / len;
    const rotZ = -Math.atan2(dirX, dirY);
    const flatXY = Math.hypot(dirX, dirY);
    const rotX = Math.atan2(dirZ, flatXY);
    transformSlice(m, start, 'x', rotX, 0, 0, 0);
    transformSlice(m, start, 'z', rotZ, a[0], a[1], a[2]);
  }

  function buildShapes() {
    // 1. Brand Design — Fanned Swatch Deck (exact iconic rhythm)
    const swatch = makeMesh();
    const angles = [-0.76, -0.38, 0, 0.38, 0.76];
    angles.forEach((ang, idx) => {
      const start = swatch.p.length;
      const z = (idx - 2) * 0.055;
      addBox(swatch, -0.15, -0.12, z - 0.012, 0.15, 1.24, z + 0.012, 0.92, 0.32);
      addBox(swatch, -0.12, 0.56, z + 0.012, 0.12, 1.12, z + 0.036, [0.22, 0.42, 0.3, 0.48, 0.36][idx], 0.32);
      addBox(swatch, -0.15, -0.12, z - 0.02, -0.125, 1.24, z + 0.02, 0.18, 0.32);
      addBox(swatch, 0.125, -0.12, z - 0.02, 0.15, 1.24, z + 0.02, 0.18, 0.32);
      addBox(swatch, -0.15, 1.21, z - 0.02, 0.15, 1.24, z + 0.02, 0.18, 0.32);
      transformSlice(swatch, start, 'z', ang);
    });
    const pinStart = swatch.p.length;
    addCyl(swatch, 0.075, 0.075, -0.18, 0.18, 16, 0.65, 0.15);
    transformSlice(swatch, pinStart, 'x', Math.PI / 2);
    transformSlice(swatch, 0, 'y', 0, 0, -0.58, 0);

    // 2. Web development — 3D Browser Window with Layout Grid & Code Bars
    const web = makeMesh();
    // Outer frame
    addBox(web, -0.82, -0.56, -0.055, 0.82, 0.56, 0.055, 0.25, 0.25);
    // Top browser bar
    addBox(web, -0.8, 0.36, 0.055, 0.8, 0.52, 0.095, 0.88, 0.28);
    // Traffic light dots
    for (let i = 0; i < 3; i++) {
      const s = web.p.length;
      addCyl(web, 0.036, 0.036, 0, 0.032, 10, 0.95, 0.25);
      transformSlice(web, s, 'x', Math.PI / 2, -0.66 + i * 0.11, 0.44, 0.095);
    }
    // URL address pill
    addBox(web, -0.28, 0.4, 0.095, 0.62, 0.48, 0.125, 0.42, 0.3);
    // Left sidebar
    addBox(web, -0.74, -0.48, 0.055, -0.42, 0.28, 0.09, 0.5, 0.3);
    // Hero banner card
    addBox(web, -0.34, -0.04, 0.055, 0.74, 0.28, 0.11, 0.92, 0.35);
    // 3 bottom grid cards
    for (let i = 0; i < 3; i++) {
      const x0 = -0.34 + i * 0.375;
      addBox(web, x0, -0.48, 0.055, x0 + 0.32, -0.14, 0.105, 0.68, 0.38);
    }
    // Floating code accent bars in front
    addBox(web, -0.66, 0.08, 0.11, -0.48, 0.14, 0.135, 0.95, 0.5);
    addBox(web, -0.66, -0.06, 0.11, -0.52, 0.0, 0.135, 0.75, 0.5);
    addBox(web, -0.66, -0.2, 0.11, -0.46, -0.14, 0.135, 0.85, 0.5);

    // 3. AI automation — Neural Core with Dual Orbital Rings & Connected Nodes
    const ai = makeMesh();
    addSphere(ai, 0, 0, 0, 0.34, 22, 14, 0.95, 0.42);
    const r1 = ai.p.length;
    addTorus(ai, 0.72, 0.032, 42, 10, 0.82, 0.48);
    transformSlice(ai, r1, 'x', 0.48);
    transformSlice(ai, r1, 'z', 0.35);
    const r2 = ai.p.length;
    addTorus(ai, 0.86, 0.026, 42, 10, 0.68, 0.55);
    transformSlice(ai, r2, 'x', -0.62);
    transformSlice(ai, r2, 'z', -0.45);
    const satNodes = [
      [0.72, 0.35, 0.25],
      [-0.75, -0.28, 0.3],
      [0.25, 0.78, -0.2],
      [-0.32, -0.74, -0.25],
      [0.45, -0.42, 0.62],
      [-0.48, 0.45, -0.55]
    ];
    satNodes.forEach(([x, y, z]) => {
      addSphere(ai, x, y, z, 0.11, 14, 8, 0.95, 0.55);
      addTube(ai, [0, 0, 0], [x, y, z], 0.018, 6, 0.42, 0.4);
    });

    // 4. App development — 3D Smartphone with Screen Tiles & Floating Layer
    const phone = makeMesh();
    // Chassis
    addBox(phone, -0.42, -0.78, -0.065, 0.42, 0.78, 0.065, 0.72, 0.22);
    // Side bevel rims
    addBox(phone, -0.45, -0.74, -0.04, -0.42, 0.74, 0.04, 0.9, 0.2);
    addBox(phone, 0.42, -0.74, -0.04, 0.45, 0.74, 0.04, 0.9, 0.2);
    // Dynamic island notch
    addBox(phone, -0.14, 0.62, 0.065, 0.14, 0.7, 0.1, 0.16, 0.2);
    // Featured screen hero card
    addBox(phone, -0.32, 0.18, 0.065, 0.32, 0.52, 0.115, 0.96, 0.38);
    // App icon 2x2 grid
    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < 2; c++) {
        const x0 = -0.31 + c * 0.34;
        const y0 = -0.12 - r * 0.28;
        addBox(phone, x0, y0 - 0.2, 0.065, x0 + 0.27, y0, 0.105, 0.64 + (r + c) * 0.08, 0.35);
      }
    }
    // Bottom dock bar
    addBox(phone, -0.28, -0.7, 0.065, 0.28, -0.63, 0.1, 0.92, 0.3);
    // Rear camera bump
    addBox(phone, -0.34, 0.36, -0.12, -0.06, 0.66, -0.065, 0.85, 0.2);
    transformSlice(phone, 0, 'y', -0.22);

    // 5. Motion graphics — Cinema Frame with Extruded Play Triangle & Timeline
    const motion = makeMesh();
    // Outer frame rails
    addBox(motion, -0.82, 0.48, -0.06, 0.82, 0.58, 0.06, 0.55, 0.28);
    addBox(motion, -0.82, -0.34, -0.06, 0.82, -0.24, 0.06, 0.55, 0.28);
    addBox(motion, -0.82, -0.24, -0.06, -0.72, 0.48, 0.06, 0.55, 0.28);
    addBox(motion, 0.72, -0.24, -0.06, 0.82, 0.48, 0.06, 0.55, 0.28);
    // Extruded Play Triangle (center)
    const pA = [-0.24, -0.14, 0.12], pB = [-0.24, 0.38, 0.12], pC = [0.3, 0.12, 0.12];
    const bA = [-0.24, -0.14, -0.08], bB = [-0.24, 0.38, -0.08], bC = [0.3, 0.12, -0.08];
    pushTri(motion, pA, pC, pB, 1.0, 0.42);
    pushTri(motion, bA, bB, bC, 0.82, 0.42);
    pushQuad(motion, pA, bA, bB, pB, 0.88, 0.4);
    pushQuad(motion, pB, bB, bC, pC, 0.92, 0.4);
    pushQuad(motion, pC, bC, bA, pA, 0.78, 0.4);
    // Timeline tracks below frame
    addBox(motion, -0.82, -0.5, -0.03, 0.82, -0.44, 0.03, 0.42, 0.35);
    addBox(motion, -0.62, -0.64, -0.03, 0.26, -0.58, 0.03, 0.82, 0.45);
    addBox(motion, -0.15, -0.78, -0.03, 0.72, -0.72, 0.03, 0.68, 0.45);
    // Playhead cursor line
    addBox(motion, -0.04, -0.82, 0.05, 0.02, -0.36, 0.09, 1.0, 0.52);

    // 6. UI/UX design — 3 Layered Floating Artboard Planes
    const uiux = makeMesh();
    const layers = [
      { z: -0.26, tone: 0.45 },
      { z: 0.0, tone: 0.72 },
      { z: 0.26, tone: 0.98 }
    ];
    layers.forEach((L, idx) => {
      const s = uiux.p.length;
      const w = 0.64 - idx * 0.05;
      const h = 0.46 - idx * 0.03;
      addBox(uiux, -w, -h, L.z - 0.018, w, h, L.z + 0.018, L.tone * 0.5, 0.32);
      // Raised UI modules on each artboard
      addBox(uiux, -w + 0.08, h - 0.16, L.z + 0.018, w - 0.08, h - 0.06, L.z + 0.045, L.tone, 0.38);
      if (idx === 1) {
        addBox(uiux, -w + 0.08, -h + 0.08, L.z + 0.018, -0.04, h - 0.22, L.z + 0.045, 0.82, 0.42);
        addBox(uiux, 0.04, -h + 0.08, L.z + 0.018, w - 0.08, h - 0.22, L.z + 0.045, 0.65, 0.42);
      } else if (idx === 2) {
        addBox(uiux, -w + 0.08, -0.02, L.z + 0.018, w - 0.08, 0.14, L.z + 0.052, 1.0, 0.48);
        addSphere(uiux, -0.22, -0.22, L.z + 0.05, 0.085, 14, 8, 1.0, 0.5);
        addSphere(uiux, 0.0, -0.22, L.z + 0.05, 0.085, 14, 8, 0.82, 0.5);
        addSphere(uiux, 0.22, -0.22, L.z + 0.05, 0.085, 14, 8, 0.72, 0.5);
      }
      transformSlice(uiux, s, 'x', -0.26);
      transformSlice(uiux, s, 'y', 0.38);
    });

    // 7. API integration — Central Hub Connected to 6 Endpoint Nodes
    const api = makeMesh();
    // Central hub prism
    addCyl(api, 0.32, 0.32, -0.18, 0.18, 6, 0.98, 0.3);
    addCyl(api, 0.16, 0.16, -0.24, 0.24, 12, 0.65, 0.25);
    // Outer ring
    const ar = api.p.length;
    addTorus(api, 0.78, 0.022, 42, 8, 0.45, 0.45);
    transformSlice(api, ar, 'x', Math.PI / 2);
    // 6 endpoint cubes connected by data tubes
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * TWO_PI;
      const dist = 0.78;
      const x = Math.cos(a) * dist;
      const y = Math.sin(a * 2) * 0.26;
      const z = Math.sin(a) * dist;
      const s = api.p.length;
      addBox(api, -0.12, -0.12, -0.12, 0.12, 0.12, 0.12, 0.9, 0.48);
      transformSlice(api, s, 'y', a, x, y, z);
      addTube(api, [Math.cos(a) * 0.28, 0, Math.sin(a) * 0.28], [x, y, z], 0.024, 8, 0.72, 0.44);
    }
    transformSlice(api, 0, 'x', 0.32);

    return { swatch, web, ai, phone, motion, uiux, api };
  }

  function sampleMesh(mesh, count, rand) {
    const triCount = mesh.p.length / 9;
    const cdf = new Float32Array(triCount);
    let total = 0;
    for (let i = 0; i < triCount; i++) {
      const o = i * 9;
      const ax = mesh.p[o + 3] - mesh.p[o], ay = mesh.p[o + 4] - mesh.p[o + 1], az = mesh.p[o + 5] - mesh.p[o + 2];
      const bx = mesh.p[o + 6] - mesh.p[o], by = mesh.p[o + 7] - mesh.p[o + 1], bz = mesh.p[o + 8] - mesh.p[o + 2];
      const area = Math.hypot(ay * bz - az * by, az * bx - ax * bz, ax * by - ay * bx) * 0.5;
      total += area * (1 + 2.1 * (1 - mesh.t[i * 3]));
      cdf[i] = total;
    }

    const pos = new Float32Array(count * 3);
    const nrm = new Float32Array(count * 3);
    const ton = new Float32Array(count);
    const wav = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      const pick = rand() * total;
      let lo = 0, hi = triCount - 1;
      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (cdf[mid] < pick) lo = mid + 1;
        else hi = mid;
      }
      let u = rand(), v = rand();
      if (u + v > 1) { u = 1 - u; v = 1 - v; }
      const o = lo * 9, g = lo * 3;
      for (let k = 0; k < 3; k++) {
        pos[i * 3 + k] = mesh.p[o + k] + (mesh.p[o + 3 + k] - mesh.p[o + k]) * u + (mesh.p[o + 6 + k] - mesh.p[o + k]) * v;
        nrm[i * 3 + k] = mesh.n[o + k];
      }
      ton[i] = mesh.t[g];
      wav[i] = mesh.w[g] * (1 - u - v) + mesh.w[g + 1] * u + mesh.w[g + 2] * v;
    }

    // Sort bottom-to-top + angle so morph transitions ripple in a clean vertical swirl wave
    const orderKey = (i) =>
      Math.floor((pos[i * 3 + 1] + 1.2) * 11) +
      ((Math.atan2(pos[i * 3 + 2], pos[i * 3]) + Math.PI) / TWO_PI) * 0.999;
    const idx = Array.from({ length: count }, (_, i) => i).sort((a, b) => orderKey(a) - orderKey(b));

    const P = new Float32Array(count * 3);
    const N = new Float32Array(count * 3);
    const T = new Float32Array(count);
    const W = new Float32Array(count);
    idx.forEach((src, dst) => {
      for (let k = 0; k < 3; k++) {
        P[dst * 3 + k] = pos[src * 3 + k];
        N[dst * 3 + k] = nrm[src * 3 + k];
      }
      T[dst] = ton[src];
      W[dst] = wav[src];
    });
    return { P, N, T, W };
  }

  function eulerMat3(ry, rx, rz) {
    const cy = Math.cos(ry), sy = Math.sin(ry);
    const cx = Math.cos(rx), sx = Math.sin(rx);
    const cz = Math.cos(rz), sz = Math.sin(rz);
    const Ry = [cy, 0, -sy, 0, 1, 0, sy, 0, cy];
    const Rx = [1, 0, 0, 0, cx, sx, 0, -sx, cx];
    const Rz = [cz, sz, 0, -sz, cz, 0, 0, 0, 1];
    const mul = (a, b) => {
      const r = new Array(9);
      for (let row = 0; row < 3; row++) {
        for (let col = 0; col < 3; col++) {
          r[row * 3 + col] =
            a[col] * b[row * 3] +
            a[3 + col] * b[row * 3 + 1] +
            a[6 + col] * b[row * 3 + 2];
        }
      }
      return r;
    };
    return mul(Rz, mul(Rx, Ry));
  }

  function makeMeshGradient(svc) {
    const pos = (v) => ((v + 35) / 1.7).toFixed(1) + '%';
    const sz = (v) => (v / 1.7).toFixed(1) + '%';
    return `radial-gradient(${sz(72)} ${sz(92)} at ${pos(14)} ${pos(18)}, ${svc.c1}, transparent 72%), radial-gradient(${sz(68)} ${sz(84)} at ${pos(92)} ${pos(76)}, ${svc.c2}, transparent 74%), radial-gradient(${sz(78)} ${sz(78)} at ${pos(48)} ${pos(108)}, ${svc.c3}, transparent 72%), #030712`;
  }

  function buildGrainUrl() {
    const c = document.createElement('canvas');
    c.width = c.height = 128;
    const ctx = c.getContext('2d');
    if (!ctx) return '';
    const img = ctx.createImageData(128, 128);
    for (let i = 0; i < img.data.length; i += 4) {
      const v = Math.random() * 255;
      img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
      img.data[i + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
    return `url(${c.toDataURL('image/png')})`;
  }

  function compileProgram(gl, vSrc, fSrc) {
    const makeShader = (type, src) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
        gl.deleteShader(s);
        return null;
      }
      return s;
    };
    const vs = makeShader(gl.VERTEX_SHADER, vSrc);
    const fs = makeShader(gl.FRAGMENT_SHADER, fSrc);
    if (!vs || !fs) return null;
    const p = gl.createProgram();
    gl.attachShader(p, vs);
    gl.attachShader(p, fs);
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
      gl.deleteProgram(p);
      return null;
    }
    const u = {};
    const n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
    for (let i = 0; i < n; i++) {
      const info = gl.getActiveUniform(p, i);
      u[info.name] = gl.getUniformLocation(p, info.name);
    }
    return { p, u };
  }

  const VERT_SRC = `#version 300 es
in vec3 a_p0; in vec3 a_p1;
in vec3 a_n0; in vec3 a_n1;
in float a_t0; in float a_t1;
in float a_w0; in float a_w1;
in vec3 a_r;

uniform float u_m, u_s, u_asp, u_time, u_dpr, u_size, u_wave, u_sc, u_stg, u_hov;
uniform mat3 u_rot;
uniform vec3 u_tr[16];
uniform vec4 u_rip;

out float v_a;
out float v_b;
out float v_glow;

vec3 wave(vec3 q, float w) {
  float ph = q.x * 4.2 - u_time * 3.2;
  q.z += sin(ph) * 0.13 * w * u_wave;
  return q;
}

void main() {
  float del = clamp((1.1 - a_p0.y) / 2.2, 0.0, 1.0) * u_stg + a_r.x * 0.12;
  float st = clamp((u_m - del) / (0.88 - u_stg), 0.0, 1.0);
  st = st * st * st * (st * (st * 6.0 - 15.0) + 10.0);

  vec3 p = mix(wave(a_p0, a_w0), wave(a_p1, a_w1), st);

  // Morph swirl & gentle outward breath
  float arc = sin(st * 3.14159);
  float ang = arc * (0.95 + a_r.y * 0.5);
  float ca = cos(ang), sa = sin(ang);
  p.xz = vec2(ca * p.x - sa * p.z, sa * p.x + ca * p.z);
  p += normalize(p + 1e-4) * arc * 0.14 * u_sc + (a_r - 0.5) * arc * 0.16 * u_sc;
  p += (a_r.zxy - 0.5) * 0.02 * sin(u_time * 1.3 + a_r.y * 40.0);

  // Hover scatter & floating sparks
  float hs = clamp(u_hov * 1.4 - a_r.y * 0.4, 0.0, 1.0);
  hs = hs * hs * (3.0 - 2.0 * hs);
  vec3 dir = normalize(a_r - 0.5 + vec3(1e-3, 2e-3, 3e-3));
  vec3 drift = vec3(
    sin(u_time * 0.31 + a_r.x * 21.0),
    cos(u_time * 0.27 + a_r.y * 17.0),
    sin(u_time * 0.23 + a_r.z * 23.0)
  ) * 0.035;
  float sa2 = hs * (a_r.x - 0.5) * 0.3;
  float cs = cos(sa2), sn = sin(sa2);
  p.xz = vec2(cs * p.x - sn * p.z, sn * p.x + cs * p.z);
  float far = step(0.85, a_r.z);
  p += (dir * mix(0.012 + a_r.z * 0.045, 0.16 + (a_r.z - 0.85) * 2.0, far) + drift * 0.5) * hs;

  vec3 n = normalize(mix(a_n0, a_n1, st) + 1e-4);
  float tone = mix(a_t0, a_t1, st);
  vec3 v = u_rot * (p * u_s);
  vec3 nn = normalize(u_rot * n);
  float zc = 4.2 - v.z;
  vec2 ndc = vec2(v.x * 3.2 / u_asp, v.y * 3.2) / zc;

  // Pointer wake (capped push so no ugly giant hole forms)
  vec2 disp = vec2(0.0);
  float glow = 0.0;
  for (int k = 0; k < 16; k++) {
    vec3 tp = u_tr[k];
    if (tp.z <= 0.001) continue;
    vec2 d = (ndc - tp.xy) * vec2(u_asp, 1.0);
    float dl = length(d);
    float f = exp(-dl * dl / 0.02) * tp.z;
    disp += d / max(dl, 1e-4) * f * 0.085;
    glow = max(glow, exp(-dl * dl / 0.03) * tp.z);
  }
  float dm = length(disp);
  disp *= 0.085 / max(0.085, dm);
  disp *= 1.0 - hs;
  glow *= 1.0 - hs;

  // Click / tap expanding ripple ring
  if (u_rip.w > 0.5) {
    vec2 d = (ndc - u_rip.xy) * vec2(u_asp, 1.0);
    float dl = length(d);
    float band = exp(-pow((dl - u_rip.z * 1.1) / 0.09, 2.0)) * exp(-u_rip.z * 1.5);
    disp += d / max(dl, 1e-4) * band * 0.12;
    glow = max(glow, band * 1.25);
  }

  ndc += disp / vec2(u_asp, 1.0);
  gl_Position = vec4(ndc, 0.0, 1.0);

  float lit = 0.3 + 0.7 * abs(dot(nn, normalize(vec3(-0.5, 0.6, 0.7)))) + pow(1.0 - abs(nn.z), 2.0) * 0.6;
  float blur = clamp(abs(v.z - 0.15) * 1.3, 0.0, 1.0);
  gl_PointSize = u_size * u_dpr * (1.0 + blur * 2.35 + glow * 0.7) * (4.2 / zc);

  v_a = clamp((0.52 + 0.7 * lit * (0.5 + 0.5 * tone)) * (1.0 - blur * 0.55) + glow * 0.48, 0.0, 1.0);
  v_a *= mix(1.0, 0.6 + 0.4 * sin(u_time * 2.3 + a_r.x * 31.0), hs);
  v_b = blur;
  v_glow = clamp(glow, 0.0, 1.0);
}`;

  const FRAG_SRC = `#version 300 es
precision highp float;
in float v_a;
in float v_b;
in float v_glow;
out vec4 o;
void main() {
  float r = length(gl_PointCoord - 0.5) * 2.0;
  float a = (1.0 - smoothstep(mix(0.45, 0.0, v_b), 1.0, r)) * v_a;
  // Crisp white dots with subtle RanSovie blue-ice highlight on ripple/wake
  vec3 col = mix(vec3(0.95, 0.97, 1.0), vec3(0.48, 0.72, 1.0), v_glow * 0.65);
  o = vec4(col * a, a);
}`;

  function initServicesShowcase() {
    const section = document.getElementById('services');
    if (!section) return;
    const headingRow = section.children[0];
    const trackWrap = section.children[1];
    if (!trackWrap) return;
    const sticky = trackWrap.firstElementChild;
    if (!sticky) return;

    const gridWrap = sticky.firstElementChild;
    const btnGroup = sticky.querySelector('[role="group"][aria-label="Choose a service"]');
    const article = sticky.querySelector('#service-detail');
    const tile = article ? article.querySelector('[class*="cursor-grab"]') : null;
    const detailCol = tile ? tile.nextElementSibling : null;
    const arrowsGroup = sticky.querySelector('[role="group"][aria-label="Browse services"]');
    const runway = trackWrap.children[1];
    if (!btnGroup || !article || !tile || !detailCol) return;

    // Move the heading row into the sticky frame so the entire showcase locks in view while scrolling
    if (headingRow && headingRow !== trackWrap && headingRow.parentElement === section) {
      sticky.insertBefore(headingRow, sticky.firstChild);
    }
    section.classList.add('rs-svc-section');
    sticky.classList.add('rs-svc-sticky-frame');
    if (gridWrap) gridWrap.classList.add('rs-svc-grid');
    article.classList.add('rs-svc-card');

    const total = SERVICES.length;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const mqSticky = window.matchMedia(
      '(min-height: 480px) and (prefers-reduced-motion: no-preference)'
    );

    // Stretch desktop scroll runway smoothly for all 7 services
    if (runway) runway.classList.add('rs-svc-runway');

    // ---------- 1. Upgrade Left 7 Buttons with Blue Fill-Wipe Dual-Layer Text ----------
    const buttons = Array.from(btnGroup.querySelectorAll('button'));
    btnGroup.classList.add('rs-svc-tabs');
    buttons.forEach((btn, idx) => {
      const label = SERVICES[idx]?.name || (btn.textContent || '').trim();
      btn.className = 'rs-svc-tab font-action font-medium text-[16px] lg:text-[18px]';
      btn.innerHTML =
        `<i class="rs-svc-fill" aria-hidden="true"></i>` +
        `<span class="rs-svc-t">${label}</span>` +
        `<span class="rs-svc-t2" aria-hidden="true">${label}</span>`;
    });

    // Remove Previous/Next arrow buttons completely
    if (arrowsGroup) arrowsGroup.remove();

    // ---------- 2. Upgrade Left Particle Tile (Dual Mesh Gradient + Grain + Vignette + WebGL2 Canvas) ----------
    tile.classList.add('rs-svc-tile');
    const oldSvg = tile.querySelector('img');
    if (oldSvg) oldSvg.classList.add('rs-svc-fallback-svg');
    const oldGlow = tile.querySelector('span[aria-hidden="true"]');
    if (oldGlow) oldGlow.remove();

    const meshA = document.createElement('div');
    meshA.className = 'rs-svc-mesh';
    meshA.style.background = makeMeshGradient(SERVICES[0]);
    meshA.style.opacity = '1';

    const meshB = document.createElement('div');
    meshB.className = 'rs-svc-mesh';
    meshB.style.opacity = '0';

    const grain = document.createElement('div');
    grain.className = 'rs-svc-grain';
    const grainUrl = buildGrainUrl();
    if (grainUrl) grain.style.backgroundImage = grainUrl;

    const shade = document.createElement('div');
    shade.className = 'rs-svc-shade';

    const canvas = document.createElement('canvas');
    canvas.className = 'rs-svc-canvas';
    canvas.setAttribute('aria-hidden', 'true');

    tile.insertBefore(canvas, tile.firstChild);
    tile.insertBefore(shade, canvas);
    tile.insertBefore(grain, shade);
    tile.insertBefore(meshB, grain);
    tile.insertBefore(meshA, meshB);

    const oldTopCounter = tile.querySelector('span.text-\\[\\#7da4ff\\]');
    if (oldTopCounter) oldTopCounter.remove();
    const tileBottomKicker = tile.querySelector('p.relative.z-10');

    // ---------- 3. Upgrade Right Text Panel with Staggered Exit/Enter + Chips ----------
    detailCol.className = 'rs-svc-detail';
    const sw = document.createElement('div');
    sw.className = 'rs-svc-sw';
    detailCol.innerHTML = '';
    detailCol.appendChild(sw);

    function renderText(idx) {
      const svc = SERVICES[idx];
      const pad = String(idx + 1).padStart(2, '0');
      const chipsHtml = svc.chips
        .map((chip, ci) => `<li class="rs-svc-si" style="--i:${4 + ci}">${chip}</li>`)
        .join('');
      sw.innerHTML =
        `<span class="rs-svc-tg rs-svc-si font-display" style="--i:0">${pad} / 0${total}</span>` +
        `<h3 class="font-display font-medium text-[clamp(36px,3.8vw,54px)] leading-[1.08] tracking-[-0.03em] text-white rs-svc-nm rs-svc-si" style="--i:1">${svc.name}</h3>` +
        `<p class="text-[#b8b8b8] rs-svc-ds rs-svc-si" style="--i:2">${svc.desc}</p>` +
        `<ul class="rs-svc-cp">${chipsHtml}</ul>`;
      if (tileBottomKicker) tileBottomKicker.textContent = svc.kicker;
    }

    let currentIdx = 0;
    let meshToggle = 0;
    let swapTimer = 0;
    let targetMorph = 0;
    let lastWipeVal = -1;
    let glLive = false;

    const fillEls = buttons.map((btn) => btn.querySelector('.rs-svc-fill'));
    const t2Els = buttons.map((btn) => btn.querySelector('.rs-svc-t2'));

    // Smooth 1:1 continuous blue fill-wipe synchronized with scroll & 3D morph
    function applyButtonWipe(pos) {
      if (Math.abs(pos - lastWipeVal) < 0.0005) return;
      lastWipeVal = pos;
      const clampedPos = Math.max(0, Math.min(total - 1, pos));
      const fromIdx = Math.min(total - 1, Math.floor(clampedPos));
      const toIdx = Math.min(total - 1, fromIdx + 1);
      const frac = fromIdx >= total - 1 ? 0 : clampedPos - fromIdx;

      for (let i = 0; i < total; i++) {
        const fill = fillEls[i];
        const t2 = t2Els[i];
        if (!fill || !t2) continue;
        let clip;
        if (i === fromIdx && toIdx !== fromIdx) {
          // Leaves smoothly to the right as user scrolls down
          const leftPct = (frac * 100).toFixed(2);
          clip = frac >= 0.998 ? 'inset(0 0 0 100% round 6px)' : `inset(0 0 0 ${leftPct}% round 6px)`;
        } else if (i === toIdx && toIdx !== fromIdx) {
          // Enters smoothly from the left in exact lockstep
          const rightPct = ((1 - frac) * 100).toFixed(2);
          clip = frac <= 0.002 ? 'inset(0 100% 0 0 round 6px)' : `inset(0 ${rightPct}% 0 0 round 6px)`;
        } else if (i === fromIdx) {
          clip = 'inset(0 0 0 0 round 6px)';
        } else {
          clip = 'inset(0 100% 0 0 round 6px)';
        }
        fill.style.clipPath = clip;
        t2.style.clipPath = clip;
      }
    }

    function setActiveService(nextIdx, useScrollTarget = false) {
      const clamped = Math.max(0, Math.min(total - 1, nextIdx));
      buttons.forEach((btn, i) => btn.setAttribute('aria-pressed', String(i === clamped)));
      if (useScrollTarget) {
        targetMorph = clamped;
        if (!glLive || reduced) applyButtonWipe(clamped);
      }
      if (clamped === currentIdx) return;
      currentIdx = clamped;

      // On narrow mobile screens, keep the active tab scrolled smoothly into view
      if (window.innerWidth < 1024 && buttons[clamped]) {
        const activeBtn = buttons[clamped];
        const bLeft = activeBtn.offsetLeft;
        const bRight = bLeft + activeBtn.offsetWidth;
        const vLeft = btnGroup.scrollLeft;
        const vRight = vLeft + btnGroup.clientWidth;
        if (bLeft < vLeft + 12 || bRight > vRight - 12) {
          btnGroup.scrollTo({
            left: Math.max(0, bLeft - (btnGroup.clientWidth - activeBtn.offsetWidth) / 2),
            behavior: reduced ? 'auto' : 'smooth'
          });
        }
      }

      // Crossfade gradient mesh
      const showEl = meshToggle ? meshA : meshB;
      const hideEl = meshToggle ? meshB : meshA;
      showEl.style.background = makeMeshGradient(SERVICES[clamped]);
      showEl.style.opacity = '1';
      hideEl.style.opacity = '0';
      meshToggle = 1 - meshToggle;

      // Staggered text exit then enter
      if (swapTimer) clearTimeout(swapTimer);
      if (reduced) {
        renderText(clamped);
      } else {
        sw.classList.add('rs-svc-out');
        swapTimer = window.setTimeout(() => {
          renderText(clamped);
          sw.classList.remove('rs-svc-out');
        }, 160);
      }
    }

    function jumpToService(idx, syncScroll = true) {
      const clamped = Math.max(0, Math.min(total - 1, idx));
      setActiveService(clamped, true);
      if (syncScroll && mqSticky.matches) {
        const stickyTop = parseFloat(getComputedStyle(sticky).top) || 0;
        const range = trackWrap.offsetHeight - sticky.offsetHeight;
        if (range > 0) {
          const trackStart = trackWrap.getBoundingClientRect().top + window.scrollY - stickyTop;
          const targetY = trackStart + (range / (total - 1)) * clamped;
          window.scrollTo({ top: targetY, behavior: 'smooth' });
        }
      }
    }

    buttons.forEach((btn, i) => btn.addEventListener('click', () => jumpToService(i, true)));

    // Expose hook so header dropdown & footer links select the service cleanly
    window.__rsSelectService = (idx) => jumpToService(idx, false);

    // Initialize first render
    renderText(0);
    applyButtonWipe(0);

    // ---------- 4. Continuous 1:1 Scroll-Linked Morph & Fill-Wipe ----------
    let scrollRaf = 0;
    function updateFromScroll() {
      scrollRaf = 0;
      if (!mqSticky.matches) return;
      const r = trackWrap.getBoundingClientRect();
      const stickyTop = parseFloat(getComputedStyle(sticky).top) || 0;
      const range = Math.max(1, r.height - sticky.offsetHeight);
      const rawOffset = stickyTop - r.top;
      const prog = clamp01(rawOffset / range);

      targetMorph = prog * (total - 1);
      if (!glLive || reduced) {
        applyButtonWipe(targetMorph);
      }
      const active = Math.round(targetMorph);
      if (active !== currentIdx) setActiveService(active, false);
    }

    function onScroll() {
      if (!scrollRaf) scrollRaf = requestAnimationFrame(updateFromScroll);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    updateFromScroll();

    // ---------- 5. WebGL2 3D Dot-Particle Renderer ----------
    const gl = canvas.getContext('webgl2', {
      antialias: true,
      alpha: true,
      premultipliedAlpha: true
    });
    if (!gl) return; // Falls back cleanly to existing crisp SVG inside mesh gradient

    const prog = compileProgram(gl, VERT_SRC, FRAG_SRC);
    if (!prog) return;
    glLive = true;

    // Hide static fallback SVG once WebGL2 is live
    if (oldSvg) oldSvg.style.opacity = '0';

    const count = window.innerWidth <= 760 ? 3400 : 4200;
    let seed = 1234567;
    const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

    const randBufData = new Float32Array(count * 3);
    for (let i = 0; i < count * 3; i++) randBufData[i] = rand();

    const meshes = buildShapes();
    const makeBuf = (arr) => {
      const b = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, b);
      gl.bufferData(gl.ARRAY_BUFFER, arr, gl.STATIC_DRAW);
      return b;
    };

    const sampledCache = {};
    const shapeBuffers = SERVICES.map((svc) => {
      const s = sampledCache[svc.shape] || (sampledCache[svc.shape] = sampleMesh(meshes[svc.shape], count, rand));
      return {
        P: makeBuf(s.P),
        N: makeBuf(s.N),
        T: makeBuf(s.T),
        W: makeBuf(s.W),
        rawP: s.P
      };
    });

    const probePoints = shapeBuffers.map((sb) => {
      const pts = [];
      const step = Math.max(1, Math.floor(count / 320));
      for (let i = 0; i < count; i += step) {
        pts.push(sb.rawP[i * 3], sb.rawP[i * 3 + 1], sb.rawP[i * 3 + 2]);
      }
      return pts;
    });

    const randBuf = makeBuf(randBufData);
    const vao = gl.createVertexArray();
    let boundKey = '';

    const bindAttr = (buf, name, size) => {
      const loc = gl.getAttribLocation(prog.p, name);
      if (loc < 0) return;
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0);
    };

    const bindPair = (a, b) => {
      const key = `${a}:${b}`;
      if (key === boundKey) return;
      boundKey = key;
      gl.bindVertexArray(vao);
      bindAttr(shapeBuffers[a].P, 'a_p0', 3);
      bindAttr(shapeBuffers[b].P, 'a_p1', 3);
      bindAttr(shapeBuffers[a].N, 'a_n0', 3);
      bindAttr(shapeBuffers[b].N, 'a_n1', 3);
      bindAttr(shapeBuffers[a].T, 'a_t0', 1);
      bindAttr(shapeBuffers[b].T, 'a_t1', 1);
      bindAttr(shapeBuffers[a].W, 'a_w0', 1);
      bindAttr(shapeBuffers[b].W, 'a_w1', 1);
      bindAttr(randBuf, 'a_r', 3);
    };

    let w = 0, h = 0, dpr = 1;
    function resizeCanvas() {
      const rect = tile.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(w * dpr));
      canvas.height = Math.max(1, Math.round(h * dpr));
    }
    resizeCanvas();
    if (window.ResizeObserver) new ResizeObserver(resizeCanvas).observe(tile);

    let isInView = true;
    if (window.IntersectionObserver) {
      new IntersectionObserver(
        (entries) => { isInView = entries[0]?.isIntersecting ?? true; },
        { rootMargin: '120px' }
      ).observe(tile);
    }

    // Interaction state (drag, hover scatter, wake trail, ripple ring, scroll spin)
    let ptrX = -9999, ptrY = -9999;
    let dragging = false, dragX = 0, dragY = 0, downX = 0, downY = 0;
    let rotY = 0.25, rotX = -0.18, rotZ = 0, velY = 0;
    let lastRotMat = eulerMat3(rotY, rotX, rotZ);
    let hoverSmooth = 0;
    let morphX = 0;
    let objScale = 0.85;
    let lastScrollY = window.scrollY, spinDir = 1, scrollVel = 0;
    let lastGradTx = '';

    const trail = [];
    let head = null;
    let hx = 0, hy = 0, lx = 0, ly = 0, speedSmooth = 0;
    const trFlat = new Float32Array(48);
    const ripple = { x: 0, y: 0, age: 9, on: 0 };

    const toNdc = (cx, cy) => {
      const r = tile.getBoundingClientRect();
      return [((cx - r.left) / r.width) * 2 - 1, -(((cy - r.top) / r.height) * 2 - 1)];
    };

    let touchActive = false, touchDecided = false, touchMode = 'none', touchFadeTimer = 0;

    const onPtrMove = (e) => {
      if (e.pointerType === 'touch') {
        if (!touchActive) return;
        const totalDx = e.clientX - downX;
        const totalDy = e.clientY - downY;
        if (!touchDecided && Math.hypot(totalDx, totalDy) > 6) {
          touchDecided = true;
          touchMode = Math.abs(totalDx) >= Math.abs(totalDy) * 0.85 ? 'drag' : 'scroll';
        }
        ptrX = e.clientX;
        ptrY = e.clientY;
        if (touchMode === 'drag') {
          const dx = e.clientX - dragX;
          const dy = e.clientY - dragY;
          dragX = e.clientX;
          dragY = e.clientY;
          rotY += dx * 0.014;
          rotX = Math.max(-1.1, Math.min(0.7, rotX + dy * 0.007));
          velY = velY * 0.5 + dx * 0.014 * 60 * 0.5;
        }
        return;
      }
      ptrX = e.clientX;
      ptrY = e.clientY;
      if (dragging) {
        const dx = e.clientX - dragX;
        const dy = e.clientY - dragY;
        dragX = e.clientX;
        dragY = e.clientY;
        rotY += dx * 0.012;
        rotX = Math.max(-1.1, Math.min(0.7, rotX + dy * 0.006));
        velY = velY * 0.5 + dx * 0.012 * 60 * 0.5;
      }
    };

    const onPtrDown = (e) => {
      if (e.target.closest('button')) return;
      downX = e.clientX;
      downY = e.clientY;
      dragX = e.clientX;
      dragY = e.clientY;
      ptrX = e.clientX;
      ptrY = e.clientY;
      if (touchFadeTimer) { clearTimeout(touchFadeTimer); touchFadeTimer = 0; }
      if (e.pointerType === 'touch') {
        touchActive = true;
        touchDecided = false;
        touchMode = 'none';
        velY = 0;
        // Immediate ripple & scatter burst under the finger on touch
        if (!reduced) {
          const [rx, ry] = toNdc(e.clientX, e.clientY);
          ripple.x = rx;
          ripple.y = ry;
          ripple.age = 0;
          ripple.on = 1;
        }
      } else {
        dragging = true;
        velY = 0;
        tile.style.cursor = 'grabbing';
        try { tile.setPointerCapture(e.pointerId); } catch {}
      }
    };

    const onPtrUp = (e) => {
      if (e.target.closest('button')) return;
      if (e.pointerType === 'touch') {
        touchActive = false;
        touchDecided = false;
        touchMode = 'none';
        // Keep finger trail glowing briefly before fading out
        touchFadeTimer = window.setTimeout(() => {
          ptrX = -9999;
          ptrY = -9999;
        }, 420);
      } else if (dragging) {
        dragging = false;
        tile.style.cursor = 'grab';
      }
      if (e.pointerType !== 'touch' && Math.hypot(e.clientX - downX, e.clientY - downY) < 8 && !reduced) {
        const [rx, ry] = toNdc(e.clientX, e.clientY);
        ripple.x = rx;
        ripple.y = ry;
        ripple.age = 0;
        ripple.on = 1;
      }
    };

    window.addEventListener('pointermove', onPtrMove, { passive: true });
    tile.addEventListener('pointerdown', onPtrDown, { passive: true });
    tile.addEventListener('pointerup', onPtrUp, { passive: true });
    tile.addEventListener('pointercancel', onPtrUp, { passive: true });

    let lastNow = performance.now();
    const startNow = lastNow;
    let rafId = 0;

    function frame(now) {
      rafId = requestAnimationFrame(frame);
      const dt = Math.min(0.05, (now - lastNow) / 1000);
      lastNow = now;
      if (!isInView || !w || !h) return;

      const t = reduced ? 0 : (now - startNow) / 1000;
      const rect = tile.getBoundingClientRect();
      const inside =
        ptrX >= rect.left && ptrX <= rect.right &&
        ptrY >= rect.top && ptrY <= rect.bottom;
      const asp = w / Math.max(1, h);

      // Proximity check for scatter/sparks hover
      let hit = 0;
      if (inside && !dragging && !reduced && lastRotMat) {
        const [mx, my] = toNdc(ptrX, ptrY);
        const pts = probePoints[Math.max(0, Math.min(total - 1, Math.round(morphX)))];
        const thresh = hoverSmooth > 0.3 ? 0.11 : 0.065;
        for (let i = 0; i < pts.length; i += 3) {
          const sx = pts[i] * objScale, sy = pts[i + 1] * objScale, sz = pts[i + 2] * objScale;
          const vx = lastRotMat[0] * sx + lastRotMat[3] * sy + lastRotMat[6] * sz;
          const vy = lastRotMat[1] * sx + lastRotMat[4] * sy + lastRotMat[7] * sz;
          const zc = 4.2 - (lastRotMat[2] * sx + lastRotMat[5] * sy + lastRotMat[8] * sz);
          if (Math.hypot((vx * 3.2 / asp / zc - mx) * asp, vy * 3.2 / zc - my) < thresh) {
            hit = 1;
            break;
          }
        }
      }
      hoverSmooth += (hit - hoverSmooth) * (1 - Math.exp(-dt * (hit > hoverSmooth ? 1.15 : 0.9)));

      // 16-point cursor wake trail
      if (inside && !reduced) {
        const [mx, my] = toNdc(ptrX, ptrY);
        if (!head) {
          hx = mx; hy = my; lx = mx; ly = my; speedSmooth = 0;
          head = { x: mx, y: my, s: 0 };
        }
        const px = hx, py = hy;
        const kLerp = 1 - Math.exp(-dt * 14);
        hx += (mx - hx) * kLerp;
        hy += (my - hy) * kLerp;
        const sp = Math.hypot((hx - px) * asp, hy - py) / Math.max(dt, 0.001);
        speedSmooth += (sp - speedSmooth) * (1 - Math.exp(-dt * 8));
        head.x = hx; head.y = hy;
        head.s += (Math.min(1, 0.32 + speedSmooth * 0.3) - head.s) * (1 - Math.exp(-dt * 5));
        if (Math.hypot((hx - lx) * asp, hy - ly) > 0.1 && trail.length < 15) {
          trail.push({ x: hx, y: hy, s: head.s });
          lx = hx; ly = hy;
        }
      } else if (head) {
        head.s *= Math.exp(-dt * 3);
        if (head.s < 0.01) head = null;
      }

      for (const p of trail) p.s *= Math.exp(-dt * 2.4);
      while (trail.length && trail[0].s < 0.01) trail.shift();
      for (let i = 0; i < 16; i++) {
        const tp = i < trail.length ? trail[i] : i === trail.length ? head : null;
        trFlat[i * 3] = tp ? tp.x : 0;
        trFlat[i * 3 + 1] = tp ? tp.y : 0;
        trFlat[i * 3 + 2] = tp ? tp.s : 0;
      }

      // Ripple decay
      if (ripple.on) {
        ripple.age += dt;
        if (ripple.age > 2.0) ripple.on = 0;
      }

      // Scroll velocity boosts rotation speed and sets direction
      const sy = window.scrollY;
      const dScroll = sy - lastScrollY;
      lastScrollY = sy;
      if (Math.abs(dScroll) > 0.5) spinDir = dScroll > 0 ? 1 : -1;
      scrollVel += (Math.min(1, Math.abs(dScroll) / Math.max(dt, 0.001) / 1500) - scrollVel) * (1 - Math.exp(-dt * 3));
      const autoSpin = reduced ? 0 : spinDir * (0.36 + scrollVel * 2.2);

      if (!dragging) {
        rotY += (velY + autoSpin) * dt;
        velY *= Math.exp(-dt * 1.4);
        let tx = -0.18, tz = 0;
        if (inside) {
          tx += ((ptrY - (rect.top + h / 2)) / h) * 0.35;
          tz = -((ptrX - (rect.left + w / 2)) / w) * 0.18;
        }
        rotX += (tx - rotX) * (1 - Math.exp(-dt * 2.5));
        rotZ += (tz - rotZ) * (1 - Math.exp(-dt * 4));
      }

      // Smooth damped interpolation shared by both button fill-wipe and 3D particle morph
      morphX += (targetMorph - morphX) * (1 - Math.exp(-dt * MORPH_DAMP));
      if (Math.abs(targetMorph - morphX) < 1e-4) morphX = targetMorph;
      applyButtonWipe(morphX);

      // Subtle drift/rotate/scale of dual gradient mesh layers
      if (!reduced) {
        const gtx = `translate3d(${(Math.sin(morphX * 1.7) * 4).toFixed(2)}%, ${(Math.cos(morphX * 1.3) * 3.5 - 3.5).toFixed(2)}%, 0) rotate(${(morphX * 36).toFixed(2)}deg) scale(${(1 + Math.sin(morphX * 2.1) * 0.06).toFixed(3)})`;
        if (gtx !== lastGradTx) {
          lastGradTx = gtx;
          meshA.style.transform = gtx;
          meshB.style.transform = gtx;
        }
      }

      const idxA = Math.min(total - 1, Math.floor(morphX + 1e-6));
      const idxB = Math.min(total - 1, idxA + 1);
      const frac = idxA >= total - 1 ? 0 : morphX - idxA;

      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(prog.p);
      bindPair(idxA, idxB);

      const u = prog.u;
      objScale = 0.96 * Math.min(1.18, (h / Math.max(1, w)) * 1.42);
      gl.uniform1f(u.u_m, frac);
      gl.uniform1f(u.u_s, objScale);
      gl.uniform1f(u.u_sc, SCATTER);
      gl.uniform1f(u.u_stg, STAGGER);
      gl.uniform1f(u.u_hov, reduced ? 0 : hoverSmooth);
      gl.uniform1f(u.u_asp, asp);
      gl.uniform1f(u.u_time, t);
      gl.uniform1f(u.u_dpr, dpr);
      gl.uniform1f(u.u_size, 2.45);
      gl.uniform1f(u.u_wave, reduced ? 0.35 : 1.0);

      let extraSpin = clamp01((morphX - Math.floor(morphX) - 0.2) / 0.6);
      extraSpin = extraSpin * extraSpin * extraSpin * (extraSpin * (extraSpin * 6 - 15) + 10);
      lastRotMat = eulerMat3(rotY + extraSpin * TWO_PI, rotX + Math.sin(t * 0.6) * 0.05, rotZ);

      gl.uniformMatrix3fv(u.u_rot, false, lastRotMat);
      gl.uniform3fv(u['u_tr[0]'] || u.u_tr, trFlat);
      gl.uniform4f(u.u_rip, ripple.x, ripple.y, ripple.age, ripple.on);

      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.drawArrays(gl.POINTS, 0, count);
    }

    rafId = requestAnimationFrame(frame);
    void rafId;
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initServicesShowcase);
  } else {
    initServicesShowcase();
  }
})();
