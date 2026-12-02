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
    if (p.indexOf('web') !== -1) return 'web';
    if (p.indexOf('graphic') !== -1 || p.indexOf('brand') !== -1) return 'brand';
    if (p.indexOf('marketing') !== -1) return 'marketing';
    if (p.indexOf('ai') !== -1) return 'ai';
    if (p.indexOf('motion') !== -1) return 'motion';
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
        if (str) return '<span style="color:#065F46;font-weight:700;">' + str + '</span>';
        if (tag) return '<span style="color:#0369A1;font-weight:700;">' + tag + '</span>';
        if (kw) return '<span style="color:#9A3412;font-weight:700;">' + kw + '</span>';
        if (num) return '<span style="color:#B91C1C;font-weight:700;">' + num + '</span>';
        return m;
      }
    );
  }

  function injectStyles() {
    if (document.getElementById('rs-hero-workbench-styles')) return;
    var style = document.createElement('style');
    style.id = 'rs-hero-workbench-styles';
    style.textContent = [
      '/* Shared Champagne Silk Default for Non-Web Services */',
      '.rs-hero-studio{position:relative;overflow:hidden;background:linear-gradient(122deg,#FFFDF7 0%,#FCF2D4 36%,#F3DD9C 72%,#E8C96B 100%);color:#0B1222 !important;border-bottom:none !important;padding:24px 0 0 !important;display:flex;flex-direction:column;}',
      '@media(min-width:1024px){.rs-hero-studio{min-height:calc(100vh - 76px);justify-content:center;padding:34px 0 38px !important;}}',

      '/* Web Full-Screen Dynamic Logo-Color Canvas (Silky Dual-Layer Cross-Fade, Zero Glass Veil) */',
      '.rs-hero-web-dynamic{background:var(--rs-web-bg,linear-gradient(118deg,#FFFDF9 0%,#FFEBD6 30%,#FDBA74 72%,#F97316 100%)) !important;}',
      '.rs-web-bg-layer{position:absolute;inset:0;z-index:0;pointer-events:none;transition:opacity 1.05s cubic-bezier(.16,1,.3,1);will-change:opacity;}',
      '.rs-web-cursor-glow{position:absolute;width:540px;height:540px;border-radius:9999px;pointer-events:none;z-index:1;transform:translate3d(-50%,-50%,0);background:radial-gradient(circle,var(--rs-web-spot,rgba(249,115,22,0.34)) 0%,transparent 68%);transition:background .85s ease;will-change:left,top;}',
      '.rs-web-fullcanvas-ambient{display:none;}',
      '@media(min-width:1024px){.rs-web-fullcanvas-ambient{display:flex;position:absolute;inset:0;z-index:2;pointer-events:none;overflow:hidden;padding:18px 28px 14px;justify-content:space-between;align-items:flex-end;gap:32px;}}',
      '.rs-web-ambient-col{font-family:"JetBrains Mono",monospace;font-size:10.5px;line-height:1.58;color:#0B1222;opacity:0.22;white-space:pre-wrap;word-break:break-word;margin:0;}',
      '.rs-web-logo-watermark{position:absolute;right:4%;top:50%;transform:translate3d(0,-50%,0);font-size:clamp(190px,24vw,330px);line-height:1;opacity:0.10;pointer-events:none;z-index:2;transition:color .85s ease;color:var(--rs-web-brand,#EA580C);}',

      '/* Full-Screen Open Web Code + Unboxed Floating Output (Zero Jumping / Zero Glass) */',
      '.rs-web-fs-stage{position:relative;width:100%;z-index:3;padding:48px 16px 26px;display:grid;grid-template-columns:1fr;gap:22px;align-items:start;}',
      '@media(min-width:1024px){.rs-web-fs-stage{padding:50px 46px 24px 39%;grid-template-columns:1.18fr 0.82fr;gap:34px;min-height:465px;}}',
      '.rs-web-ghost-wrap{position:relative;width:100%;}',
      '.rs-web-ghost-spacer{visibility:hidden;pointer-events:none;margin:0;white-space:pre-wrap;word-break:break-word;font-family:inherit;font-size:inherit;line-height:inherit;}',
      '.rs-web-ghost-live{position:absolute;inset:0;margin:0;white-space:pre-wrap;word-break:break-word;font-family:inherit;font-size:inherit;line-height:inherit;}',
      '.rs-web-ghost-live code{font-family:inherit;font-size:inherit;line-height:inherit;}',
      '.rs-web-code-ambient{font-family:"JetBrains Mono",monospace;font-size:11px;line-height:1.54;color:#0B1222;opacity:0.44;margin-bottom:10px;}',
      '.rs-web-code-primary{font-family:"JetBrains Mono",monospace;font-size:12.8px;line-height:1.62;color:#0B1222;font-weight:600;}',
      '.rs-web-output-layer{display:flex;flex-direction:column;gap:14px;padding-top:16px;}',
      '.rs-web-output-layer .rs-fs-block{transform:none !important;transition:opacity .48s ease !important;}',

      '/* Open Floating Hero Copy */',
      '.rs-hero-studio-inner{position:relative;z-index:5;order:1;width:100%;max-width:1600px;margin:0 auto;padding:0 16px;pointer-events:none;}',
      '@media(min-width:640px){.rs-hero-studio-inner{padding:0 28px;}}',
      '@media(min-width:1024px){.rs-hero-studio-inner{padding:0 48px;}}',
      '.rs-hero-studio-inner a,.rs-hero-studio-inner button{pointer-events:auto;}',
      '.rs-hero-studio h1{color:#0B1222 !important;}',
      '.rs-hero-studio [data-srv-i18n="heroDesc"]{color:#1E293B !important;}',
      '.rs-hero-studio [data-srv-i18n="heroKicker"]{color:var(--rs-wb-kicker,#92400E) !important;font-weight:700 !important;}',
      '.rs-hero-studio [data-srv-i18n="breadcrumb"]{color:#0B1222 !important;font-weight:700 !important;}',
      '.rs-hero-studio nav[aria-label="Breadcrumb"]{color:#334155 !important;}',
      '.rs-hero-studio nav[aria-label="Breadcrumb"] a:hover{color:#0B1222 !important;}',
      '.rs-hero-studio button[data-rs-back-btn]{background:rgba(255,255,255,0.82) !important;border-color:rgba(11,18,34,0.18) !important;color:#0B1222 !important;}',
      '.rs-hero-studio button[data-rs-back-btn]:hover{border-color:#0B1222 !important;background:#FFFFFF !important;}',
      '.rs-hero-studio .rs-btn-gradient{border:1.5px solid rgba(11,18,34,0.26) !important;box-shadow:0 12px 28px -10px rgba(11,18,34,0.34) !important;}',
      '.rs-hero-studio a[href="#service-stickers-runway"]{background:rgba(255,255,255,0.74) !important;border-color:rgba(11,18,34,0.2) !important;color:#0B1222 !important;}',
      '.rs-hero-studio a[href="#service-stickers-runway"]:hover{background:rgba(255,255,255,0.95) !important;border-color:#0B1222 !important;}',

      '/* Unboxed Active Logo Trigger Top-Right (No White Card Box) */',
      '.rs-fs-active-clean{position:absolute;top:14px;right:18px;z-index:6;display:inline-flex;align-items:center;gap:9px;padding:6px 4px;background:transparent;border:none;cursor:pointer;transition:transform .2s ease;}',
      '.rs-fs-active-clean:hover{transform:translateY(-2px) scale(1.04);}',
      '@media(min-width:1024px){.rs-fs-active-clean{top:24px;right:46px;}}',

      '/* Legacy v4 classes for other 7 services until updated one-by-one */',
      '.rs-fs-backdrop{position:relative;order:2;margin-top:20px;min-height:390px;overflow:hidden;background:transparent;}',
      '@media(min-width:1024px){.rs-fs-backdrop{position:absolute;inset:0;z-index:1;margin-top:0;min-height:0;}}',
      '.rs-fs-stage{position:relative;width:100%;height:100%;z-index:2;padding:48px 16px 24px;display:flex;flex-direction:column;justify-content:center;}',
      '@media(min-width:1024px){.rs-fs-stage{padding:44px 44px 28px 42%;}}',
      '.rs-fs-active-badge{position:absolute;top:10px;right:16px;z-index:6;display:inline-flex;align-items:center;gap:8px;padding:7px 14px;border-radius:8px;background:rgba(255,255,255,0.86);border:1px solid rgba(11,18,34,0.14);backdrop-filter:blur(8px);cursor:pointer;}',
      '@media(min-width:1024px){.rs-fs-active-badge{top:22px;right:44px;}}',
      '.rs-fs-open-grid{display:grid;grid-template-columns:1fr;gap:20px;width:100%;align-items:center;}',
      '@media(min-width:768px){.rs-fs-open-grid{grid-template-columns:1fr 1.05fr;gap:26px;}}',
      '.rs-fs-open-code-wrap{padding:4px 2px;}',
      '.rs-fs-code-live{font-family:"JetBrains Mono",monospace;font-size:13px;line-height:1.72;color:#0B1222;font-weight:500;white-space:pre-wrap;word-break:break-word;}',
      '.rs-fs-cursor{display:inline-block;width:7px;height:15px;background:#0B1222;vertical-align:middle;margin-left:2px;animation:rsFsBlink .85s steps(2,start) infinite;}',
      '@keyframes rsFsBlink{to{opacity:0;}}',
      '.rs-fs-live-surface{background:rgba(255,255,255,0.84);backdrop-filter:blur(12px);border-radius:12px;padding:16px;display:flex;flex-direction:column;gap:11px;box-shadow:0 24px 52px -18px rgba(11,18,34,0.16);}',
      '.rs-fs-block{opacity:0;transform:translateY(12px);transition:opacity .42s cubic-bezier(.16,1,.3,1),transform .42s cubic-bezier(.16,1,.3,1);}',
      '.rs-fs-block.is-built{opacity:1;transform:translateY(0);}',
      '.rs-fs-nle-wrap{position:relative;display:flex;flex-direction:column;justify-content:flex-end;width:100%;min-height:360px;z-index:2;}',
      '@media(min-width:1024px){.rs-fs-nle-wrap{position:absolute;inset:0;padding-left:41%;}}',
      '.rs-fs-nle-monitor{position:relative;flex:1;min-height:200px;margin:14px 16px 10px;border-radius:10px;overflow:hidden;}',
      '@media(min-width:1024px){.rs-fs-nle-monitor{margin:66px 44px 12px 0;}}',
      '.rs-fs-nle-timeline{background:rgba(255,255,255,0.78);border-top:1px solid rgba(11,18,34,0.1);padding:12px 16px 18px;display:flex;flex-direction:column;gap:7px;position:relative;}',
      '@media(min-width:1024px){.rs-fs-nle-timeline{margin:0 44px 20px 0;border-radius:10px;padding:12px 18px;}}',
      '.rs-fs-playhead{position:absolute;top:0;bottom:0;width:2.5px;background:#DC2626;transition:left .18s linear;z-index:4;}',
      '.rs-fs-svg-draw{stroke-dasharray:680;stroke-dashoffset:680;transition:stroke-dashoffset 1.4s cubic-bezier(.22,1,.36,1);}',
      '.rs-fs-svg-draw.is-drawn{stroke-dashoffset:0;}',
      '@media(prefers-reduced-motion:reduce){.rs-fs-cursor{animation:none !important;}.rs-fs-block{opacity:1 !important;transform:none !important;transition:none !important;}.rs-fs-svg-draw{stroke-dashoffset:0 !important;transition:none !important;}.rs-web-cursor-glow{display:none !important;}}'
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
      brandColor: '#EA580C',
      kickerColor: '#9A3412',
      bgGradient: 'linear-gradient(118deg, #FFFDF9 0%, #FFEBD6 30%, #FDBA74 72%, #F97316 100%)',
      spotColor: 'rgba(234, 88, 12, 0.34)',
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
      brandColor: '#0284C7',
      kickerColor: '#075985',
      bgGradient: 'linear-gradient(118deg, #F9FCFF 0%, #E0F2FE 30%, #7DD3FC 72%, #0EA5E9 100%)',
      spotColor: 'rgba(2, 132, 199, 0.34)',
      file: 'styles/theme.css',
      ambientCode:
        ':root {\n' +
        '  --grid-cols: 12;\n' +
        '  --surface: #0B1222;\n' +
        '  --accent-gold: #E8C96B;\n' +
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
        '  color: #0B1222;\n' +
        '}\n' +
        '.cta-gold {\n' +
        '  background: linear-gradient(90deg, #D4AF37, #E8C96B);\n' +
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
      brandColor: '#CA8A04',
      kickerColor: '#854D0E',
      bgGradient: 'linear-gradient(118deg, #FFFDF7 0%, #FEF3C7 30%, #FDE047 72%, #EAB308 100%)',
      spotColor: 'rgba(234, 179, 8, 0.36)',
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
      brandColor: '#1D4ED8',
      kickerColor: '#1E3A8A',
      bgGradient: 'linear-gradient(118deg, #F8FAFC 0%, #DBEAFE 32%, #93C5FD 68%, #FDE047 100%)',
      spotColor: 'rgba(37, 99, 235, 0.32)',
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
      bgGradient: 'linear-gradient(118deg, #F7FDF9 0%, #DCFCE7 30%, #86EFAC 72%, #22C55E 100%)',
      spotColor: 'rgba(34, 197, 94, 0.34)',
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
      brandColor: '#0891B2',
      kickerColor: '#155E75',
      bgGradient: 'linear-gradient(118deg, #F5FDFF 0%, #CFFAFE 30%, #67E8F9 72%, #06B6D4 100%)',
      spotColor: 'rgba(6, 182, 212, 0.34)',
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
      '<div class="rs-web-fullcanvas-ambient" aria-hidden="true">' +
        '<div class="rs-web-ghost-wrap" style="max-width:34%;">' +
          '<pre class="rs-web-ambient-col rs-web-ghost-spacer" data-rs-el-spacer></pre>' +
          '<pre class="rs-web-ambient-col rs-web-ghost-live" data-rs-el-live></pre>' +
        '</div>' +
        '<div class="rs-web-ghost-wrap" style="max-width:34%;">' +
          '<pre class="rs-web-ambient-col rs-web-ghost-spacer" style="text-align:right;" data-rs-er-spacer></pre>' +
          '<pre class="rs-web-ambient-col rs-web-ghost-live" style="text-align:right;" data-rs-er-live></pre>' +
        '</div>' +
      '</div>' +
      '<div class="rs-web-logo-watermark" data-rs-watermark aria-hidden="true"><i class="fa-brands fa-html5"></i></div>' +
      '<div class="rs-web-fs-stage" data-rs-web-stage></div>' +
      '<button type="button" class="rs-fs-active-clean" data-rs-active-btn title="Click to switch stack">' +
        '<i data-rs-btn-icon class="fa-brands fa-html5" style="font-size:22px;"></i>' +
        '<span data-rs-btn-label style="font-size:14px;font-weight:800;color:#0B1222;letter-spacing:-0.01em;"></span>' +
      '</button>';

    heroSection.insertBefore(backdrop, heroSection.firstChild);

    var bgLayerA = backdrop.querySelector('[data-rs-bg-a]');
    var bgLayerB = backdrop.querySelector('[data-rs-bg-b]');
    var activeBgSlot = 0;
    var elSpacer = backdrop.querySelector('[data-rs-el-spacer]');
    var elLive = backdrop.querySelector('[data-rs-el-live]');
    var erSpacer = backdrop.querySelector('[data-rs-er-spacer]');
    var erLive = backdrop.querySelector('[data-rs-er-live]');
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

    function startTyping(targetEl, fullText, isHighlighted, intervalMs, targetSteps) {
      if (!targetEl) return;
      if (REDUCED_MOTION) {
        targetEl.innerHTML = isHighlighted ? highlightCodeLight(fullText) : escapeHtml(fullText);
        return;
      }
      var cursor = 0;
      var total = fullText.length;
      var step = Math.max(1, Math.ceil(total / targetSteps));
      var tid = setInterval(function () {
        cursor = Math.min(total, cursor + step);
        var slice = fullText.slice(0, cursor);
        targetEl.innerHTML = isHighlighted ? highlightCodeLight(slice) : escapeHtml(slice);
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

      // Reserve exact edge heights so zero jumping happens while typing
      elSpacer.textContent = t.edgeLeft;
      elLive.textContent = '';
      erSpacer.textContent = t.edgeRight;
      erLive.textContent = '';

      btnIcon.className = t.icon;
      btnIcon.style.color = t.brandColor;
      btnLabel.textContent = t.tool;
      watermark.innerHTML = '<i class="' + t.icon + '"></i>';

      // Invisible spacers pre-lock line heights so ZERO shifting occurs as code types
      stageEl.innerHTML =
        '<div class="rs-web-code-layer">' +
          '<div class="rs-web-ghost-wrap rs-web-code-ambient">' +
            '<pre class="rs-web-ghost-spacer">' + escapeHtml(t.ambientCode) + '</pre>' +
            '<pre class="rs-web-ghost-live" data-rs-amb-type></pre>' +
          '</div>' +
          '<div style="font-family:JetBrains Mono,monospace;font-size:11.5px;font-weight:800;color:' + t.kickerColor + ';margin-bottom:8px;">' +
            '<i class="' + t.icon + '" style="color:' + t.brandColor + ';margin-right:6px;"></i>' + escapeHtml(t.file) +
          '</div>' +
          '<div class="rs-web-ghost-wrap rs-web-code-primary">' +
            '<pre class="rs-web-ghost-spacer">' + escapeHtml(t.liveCode) + '</pre>' +
            '<pre class="rs-web-ghost-live"><code data-rs-typewriter></code><span class="rs-fs-cursor"></span></pre>' +
          '</div>' +
        '</div>' +
        '<div class="rs-web-output-layer">' +
          '<div class="rs-fs-block" data-rs-build="1" style="display:flex;align-items:center;justify-content:space-between;border-bottom:1.5px solid rgba(11,18,34,0.14);padding-bottom:8px;">' +
            '<span style="font-size:13px;font-weight:800;color:#0B1222;letter-spacing:-0.01em;">RanSovie Store</span>' +
            '<span style="font-family:JetBrains Mono,monospace;font-size:11px;font-weight:700;color:' + t.kickerColor + ';">Catalog · Cart (3)</span>' +
          '</div>' +
          '<div class="rs-fs-block" data-rs-build="2" style="padding:4px 0;">' +
            '<div style="font-family:Plus Jakarta Sans,sans-serif;font-size:20px;font-weight:800;color:#0B1222;line-height:1.18;margin-bottom:6px;">' + escapeHtml(t.siteTitle) + '</div>' +
            '<p style="font-size:12.5px;color:#1E293B;line-height:1.5;margin-bottom:12px;">' + escapeHtml(t.siteSub) + '</p>' +
            '<span style="display:inline-flex;align-items:center;gap:6px;padding:7px 14px;border-radius:7px;background:#0B1222;color:#FFFFFF;font-size:11.5px;font-weight:700;">Live Site Assembled →</span>' +
          '</div>' +
          '<div class="rs-fs-block" data-rs-build="3" style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:12px;border-top:1px solid rgba(11,18,34,0.12);padding-top:10px;">' +
            '<div><div style="font-size:10px;color:#334155;font-weight:600;">' + escapeHtml(t.metricA[0]) + '</div><div style="font-family:JetBrains Mono,monospace;font-size:15px;font-weight:800;color:#0B1222;">' + escapeHtml(t.metricA[1]) + '</div></div>' +
            '<div><div style="font-size:10px;color:#334155;font-weight:600;">' + escapeHtml(t.metricB[0]) + '</div><div style="font-family:JetBrains Mono,monospace;font-size:15px;font-weight:800;color:' + t.kickerColor + ';">' + escapeHtml(t.metricB[1]) + '</div></div>' +
            '<div><div style="font-size:10px;color:#334155;font-weight:600;">' + escapeHtml(t.metricC[0]) + '</div><div style="font-family:JetBrains Mono,monospace;font-size:15px;font-weight:800;color:#0B1222;">' + escapeHtml(t.metricC[1]) + '</div></div>' +
          '</div>' +
        '</div>';

      var ambEl = stageEl.querySelector('[data-rs-amb-type]');
      var codeEl = stageEl.querySelector('[data-rs-typewriter]');
      var blocks = Array.prototype.slice.call(stageEl.querySelectorAll('[data-rs-build]'));

      // Type ALL code layers simultaneously cleanly without layout shifts
      startTyping(ambEl, t.ambientCode, true, 32, 62);
      startTyping(codeEl, t.liveCode, true, 32, 82);
      startTyping(elLive, t.edgeLeft, false, 34, 48);
      startTyping(erLive, t.edgeRight, false, 34, 48);

      if (REDUCED_MOTION) {
        blocks.forEach(function (b) { b.classList.add('is-built'); });
        return;
      }

      blocks.forEach(function (b) {
        var n = parseInt(b.getAttribute('data-rs-build') || '1', 10);
        timers.push(setTimeout(function () { b.classList.add('is-built'); }, n * 380));
      });
    }

    function scheduleNext() {
      clearTimeout(cycleTimer);
      if (REDUCED_MOTION) return;
      cycleTimer = setTimeout(function () {
        renderWebTheme((idx + 1) % WEB_THEMES.length);
        scheduleNext();
      }, 5600);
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
   * NON-WEB SERVICES (KEPT CLEANLY ON V4.0 UNTIL CUSTOMIZED ONE-BY-ONE)
   * ------------------------------------------------------------------------ */
  var OTHER_SERVICES = {
    brand: {
      kickerColor: '#92400E', mode: 'brand-open',
      stages: [
        { tool: 'Illustrator', icon: 'fa-solid fa-bezier-curve', iconColor: '#B45309', img: '/images/brand_sketch_grid_1796062646738.jpg' },
        { tool: 'Photoshop', icon: 'fa-solid fa-wand-magic-sparkles', iconColor: '#0284C7', img: '/images/brand_foil_stationery_1796062647122.jpg' },
        { tool: 'CorelDRAW', icon: 'fa-solid fa-pen-nib', iconColor: '#15803D', img: '/images/brand_packaging_box_1796062647315.jpg' },
        { tool: 'InDesign', icon: 'fa-solid fa-book-open', iconColor: '#C2410C', img: '/images/brand_guidelines_book_1796062648376.jpg' },
        { tool: 'Figma', icon: 'fa-brands fa-figma', iconColor: '#0369A1', img: '/images/brand_type_specimen_1796135578242.jpg' }
      ]
    },
    marketing: {
      kickerColor: '#065F46', mode: 'marketing-open',
      stages: [
        { tool: 'Google Ads', icon: 'fa-brands fa-google', iconColor: '#0284C7', roasPct: 86, ctrPct: 74, convPct: 92, roasLabel: '4.6x', ctrLabel: '7.4%', convLabel: '6.8%', adTitle: 'Enterprise Web & App Engineering', adDesc: 'High-intent Search campaigns wired to Server GTM tracking.', funnel: [{ label: 'Search Impressions', val: '142,800', w: '100%', col: '#0284C7' }, { label: 'Qualified Clicks', val: '10,560', w: '72%', col: '#D97706' }, { label: 'Landing Leads', val: '1,420', w: '46%', col: '#059669' }, { label: 'Closed Revenue', val: '$48,200', w: '32%', col: '#047857' }] },
        { tool: 'Meta Ads', icon: 'fa-brands fa-meta', iconColor: '#1D4ED8', roasPct: 92, ctrPct: 80, convPct: 88, roasLabel: '5.2x', ctrLabel: '4.9%', convLabel: '5.6%', adTitle: 'Scale Storefront Sales 5.2x ROAS', adDesc: 'Advantage+ dynamic product retargeting across Meta feeds.', funnel: [{ label: 'Feed & Reels Reach', val: '284,000', w: '100%', col: '#0284C7' }, { label: 'Product Views', val: '24,100', w: '76%', col: '#D97706' }, { label: 'Initiate Checkout', val: '3,190', w: '50%', col: '#059669' }, { label: 'Verified Purchases', val: '1,180', w: '36%', col: '#047857' }] },
        { tool: 'TikTok Ads', icon: 'fa-brands fa-tiktok', iconColor: '#BE123C', roasPct: 82, ctrPct: 88, convPct: 79, roasLabel: '4.1x', ctrLabel: '6.2%', convLabel: '4.4%', adTitle: 'Watch How RanSovie Builds in 15s', adDesc: '3-second kinetic video hooks engineered for low CAC.', funnel: [{ label: 'Video Plays (3s+)', val: '410,000', w: '100%', col: '#E11D48' }, { label: 'Profile Clicks', val: '18,900', w: '68%', col: '#D97706' }, { label: 'Cart Additions', val: '2,640', w: '44%', col: '#059669' }, { label: 'Completed Orders', val: '890', w: '30%', col: '#047857' }] },
        { tool: 'Instagram', icon: 'fa-brands fa-instagram', iconColor: '#C2410C', roasPct: 89, ctrPct: 78, convPct: 85, roasLabel: '4.9x', ctrLabel: '5.5%', convLabel: '6.1%', adTitle: 'Turn Reels Viewers Into Clients', adDesc: 'Reels remarketing wired into automated DM booking.', funnel: [{ label: 'Reels Discovery', val: '195,400', w: '100%', col: '#EA580C' }, { label: 'Story & DM Taps', val: '14,200', w: '74%', col: '#D97706' }, { label: 'Booked Calls', val: '940', w: '48%', col: '#059669' }, { label: 'Signed Clients', val: '215', w: '34%', col: '#047857' }] },
        { tool: 'GA4 & SEO', icon: 'fa-solid fa-chart-line', iconColor: '#047857', roasPct: 96, ctrPct: 86, convPct: 94, roasLabel: '6.1x', ctrLabel: '8.9%', convLabel: '+186%', adTitle: 'Zero Signal Loss Server Attribution', adDesc: 'Schema.org JSON-LD + first-party GTM tracking across all devices.', funnel: [{ label: 'Organic Impressions', val: '520,000', w: '100%', col: '#0284C7' }, { label: 'Top-3 Clicks', val: '46,200', w: '82%', col: '#D97706' }, { label: 'Server GTM Events', val: '100% Tracked', w: '64%', col: '#059669' }, { label: 'Net Organic ROI', val: '+186% YoY', w: '48%', col: '#047857' }] }
      ]
    },
    ai: {
      kickerColor: '#0E7490', mode: 'ai-open',
      stages: [
        { tool: 'n8n', icon: 'fa-solid fa-diagram-project', iconColor: '#EA580C', nodes: ['Webhook Trigger', 'Validate Order', 'Postgres Upsert', 'Courier & Alert'], log: ['POST /webhook/order -> 200 OK', 'Customer synced in Postgres', 'Waybill & Slack alert sent'] },
        { tool: 'Make', icon: 'fa-solid fa-gears', iconColor: '#0284C7', nodes: ['Order Event', 'Build Invoice PDF', 'Gmail Dispatch', 'CRM Pipeline'], log: ['Rendered Invoice #RS-409.pdf', 'Delivered via verified SMTP', 'Deal stage -> Closed Won'] },
        { tool: 'OpenAI GPT', icon: 'fa-solid fa-robot', iconColor: '#047857', nodes: ['Client Query', 'Vector Search', 'GPT Reasoning', 'CRM Reply'], log: ['Intent: E-Commerce + Mobile App', 'Matched Enterprise Tier Scope', 'Bilingual reply drafted cleanly'] },
        { tool: 'Gemini', icon: 'fa-solid fa-sparkles', iconColor: '#B45309', nodes: ['Document Scan', 'Gemini Schema', 'Math Verify', 'ERP Sync'], log: ['Parsed 14 SKU line items cleanly', 'Subtotals & tax verified 100%', 'Updated Odoo inventory'] },
        { tool: 'WhatsApp API', icon: 'fa-brands fa-whatsapp', iconColor: '#15803D', nodes: ['WA Message', 'AI Concierge', 'Slot Booking', 'Instant Reply'], log: ['User: "ডেলিভারি স্ট্যাটাস কী ভাই?"', 'Bot: "অর্ডার #RS-409 আজ বিকাল ৪টায়"', 'Courier tracking link sent'] }
      ]
    },
    motion: {
      kickerColor: '#92400E', mode: 'motion-open',
      stages: [
        { tool: 'Premiere Pro', icon: 'fa-solid fa-clapperboard', iconColor: '#0284C7', timecode: '00:14:22', img: '/images/motion_reel_showcase_1796128122471.jpg', hudTitle: 'SEQUENCE 01 · COMMERCIAL EDIT', tracks: [{ name: 'V3 Title Overlay', start: '18%', width: '48%', color: '#0284C7' }, { name: 'V2 Main Hero Cut', start: '4%', width: '82%', color: '#D97706' }, { name: 'V1 B-Roll Studio', start: '12%', width: '68%', color: '#059669' }, { name: 'A1 Voice + SFX', start: '4%', width: '88%', color: '#DC2626', wave: true }] },
        { tool: 'After Effects', icon: 'fa-solid fa-film', iconColor: '#B45309', timecode: '00:08:19', img: '/images/motion_cinema_studio_1796128122528.jpg', hudTitle: 'COMP 02 · KINETIC 3D STINGER', tracks: [{ name: 'V3 Gold Light Sweep', start: '24%', width: '44%', color: '#D97706' }, { name: 'V2 3D Text Track', start: '10%', width: '74%', color: '#0284C7' }, { name: 'V1 Matte Mask Rig', start: '6%', width: '84%', color: '#059669' }, { name: 'A1 Cinema Hit', start: '20%', width: '58%', color: '#DC2626', wave: true }] },
        { tool: 'Cinema 4D', icon: 'fa-solid fa-cubes', iconColor: '#0369A1', timecode: '00:11:04', img: '/images/luxury_unboxing_suite_1796135578952.jpg', hudTitle: 'RENDER PASS · PRODUCT ORBITAL', tracks: [{ name: 'Cam01 Spline Rig', start: '8%', width: '80%', color: '#0284C7' }, { name: 'Geo Product Mesh', start: '4%', width: '88%', color: '#D97706' }, { name: 'Key + Rim Softbox', start: '14%', width: '72%', color: '#059669' }, { name: 'A1 Sub Bass Swell', start: '10%', width: '76%', color: '#DC2626', wave: true }] },
        { tool: 'DaVinci / Lumetri', icon: 'fa-solid fa-sliders', iconColor: '#047857', timecode: '00:18:45', img: '/images/motion_cinema_studio_1796128122528.jpg', hudTitle: 'COLOR SUITE · FILM LUT APPLIED', tracks: [{ name: 'Node 03 Film LUT', start: '6%', width: '86%', color: '#059669' }, { name: 'Node 02 Contrast', start: '10%', width: '80%', color: '#D97706' }, { name: 'Node 01 Exposure', start: '4%', width: '90%', color: '#0284C7' }, { name: 'A1 Master Stereo', start: '4%', width: '90%', color: '#DC2626', wave: true }] },
        { tool: 'Lottie & 4K Export', icon: 'fa-solid fa-bolt', iconColor: '#EA580C', timecode: '00:24:00', img: '/images/motion_reel_showcase_1796128122471.jpg', hudTitle: 'FINAL RENDER · READY TO SHIP', tracks: [{ name: '4K H.265 Master', start: '4%', width: '92%', color: '#059669' }, { name: '9:16 Reels Cut', start: '4%', width: '92%', color: '#0284C7' }, { name: 'Lottie Web JSON', start: '16%', width: '68%', color: '#D97706' }, { name: 'A1 Normalized -14dB', start: '4%', width: '92%', color: '#DC2626', wave: true }] }
      ]
    },
    app: {
      kickerColor: '#9F1239', mode: 'app-open',
      stages: [
        { tool: 'React Native', icon: 'fa-brands fa-react', iconColor: '#0284C7', code: '<BiometricGate\n  title="Verify Face ID"\n  onSuccess={() => {\n    syncWallet("BDT");\n    navigate("Home");\n  }}\n/>', title: 'Face ID Verified', val: '৳ 48,920', badge: 'Wallet Ready' },
        { tool: 'Flutter', icon: 'fa-solid fa-mobile-screen', iconColor: '#1D4ED8', code: 'AnimatedContainer(\n  duration: 320.ms,\n  curve: Curves.easeOut,\n  child: CourierMap(\n    eta: "18 mins"\n  )\n);', title: 'Order #RS-409', val: '18 mins away', badge: 'Live GPS' },
        { tool: 'SwiftUI', icon: 'fa-brands fa-apple', iconColor: '#0B1222', code: 'NavigationStack {\n  OrderSummary(total: 129)\n    .applePayButton(.buy)\n    .hapticFeedback(.ok)\n}', title: 'Apple Pay Express', val: '$129.00', badge: 'Touch ID OK' },
        { tool: 'Kotlin', icon: 'fa-brands fa-android', iconColor: '#15803D', code: '@Composable\nfun QuickCheckout(bdt: Int) {\n  Surface(elevation = 4.dp) {\n    PayButton("bKash Pay")\n  }\n}', title: 'bKash One-Tap', val: '৳ 2,450', badge: 'Confirmed' },
        { tool: 'Firebase', icon: 'fa-solid fa-fire', iconColor: '#D97706', code: 'onSnapshot(doc(db, "orders/409"),\n  (snap) => {\n    pushBanner(snap.data());\n  }\n);', title: 'Push Notification', val: 'Dispatched', badge: 'FCM Live' }
      ]
    },
    uiux: {
      kickerColor: '#0369A1', mode: 'uiux-open',
      stages: [
        { tool: 'Figma Frames', icon: 'fa-brands fa-figma', iconColor: '#0284C7', kind: 'frame' },
        { tool: 'Auto-Layout', icon: 'fa-solid fa-table-cells-large', iconColor: '#B45309', kind: 'autolayout' },
        { tool: 'Design Tokens', icon: 'fa-solid fa-palette', iconColor: '#047857', kind: 'tokens' },
        { tool: 'Interactive Flows', icon: 'fa-solid fa-wand-magic-sparkles', iconColor: '#C2410C', kind: 'flow' },
        { tool: 'WCAG 2.2 QA', icon: 'fa-solid fa-universal-access', iconColor: '#15803D', kind: 'wcag' }
      ]
    },
    api: {
      kickerColor: '#0369A1', mode: 'api-open',
      stages: [
        { tool: 'Stripe API', icon: 'fa-brands fa-stripe-s', iconColor: '#1D4ED8', req: 'POST /v1/payment_intents\n{\n  "amount": 24000,\n  "currency": "usd",\n  "idempotency": "rs_9021"\n}', resTitle: 'Stripe Settled', resStatus: '200 OK · 28ms', resLine: 'pi_3Q9x · $240.00 Paid' },
        { tool: 'bKash Tokenized', icon: 'fa-solid fa-wallet', iconColor: '#BE123C', req: 'POST /tokenized/checkout/execute\n{\n  "paymentID": "TR0011X",\n  "amount": "4850",\n  "merchant": "RanSovie"\n}', resTitle: 'bKash Verified', resStatus: '0000 Success', resLine: 'TrxID: 9K4M2P · ৳4,850' },
        { tool: 'SSLCommerz IPN', icon: 'fa-solid fa-shield-halved', iconColor: '#B45309', req: 'POST /validator/api\n{\n  "val_id": "SSL_88412",\n  "store_id": "ransovie_live",\n  "verify_sign": "sha256..."\n}', resTitle: 'SSLCommerz IPN', resStatus: 'VALIDATED', resLine: 'Order #RS-884 · Confirmed' },
        { tool: 'REST / GraphQL', icon: 'fa-solid fa-code-branch', iconColor: '#047857', req: 'query DashboardOrders {\n  orders(limit: 5, status: PAID) {\n    id total courierWaybill\n  }\n}', resTitle: 'GraphQL Edge', resStatus: '200 OK · 18ms', resLine: '5 records · Cache HIT' },
        { tool: 'Odoo & Courier', icon: 'fa-solid fa-truck-fast', iconColor: '#15803D', req: 'POST /api/v1/create_order\n{\n  "invoice": "RS-409",\n  "courier": "Steadfast",\n  "odoo_sku_sync": true\n}', resTitle: 'Waybill Created', resStatus: 'DISPATCHED', resLine: 'Consignment #SF-8821' }
      ]
    }
  };

  function renderRingSvgLight(pct, label, val, color) {
    var circ = 163.36;
    var targetOffset = circ - (circ * pct / 100);
    return '<div style="display:flex;flex-direction:column;align-items:center;gap:5px;background:rgba(255,255,255,0.84);border-radius:10px;padding:10px 8px;"><svg viewBox="0 0 64 64" style="width:58px;height:58px;"><circle cx="32" cy="32" r="26" fill="none" stroke="rgba(11,18,34,0.1)" stroke-width="5"/><circle cx="32" cy="32" r="26" fill="none" stroke="' + color + '" stroke-width="5" stroke-linecap="round" stroke-dasharray="' + circ + '" stroke-dashoffset="' + circ + '" transform="rotate(-90 32 32)" data-rs-ring-offset="' + targetOffset.toFixed(1) + '" style="transition:stroke-dashoffset 1.2s cubic-bezier(.16,1,.3,1);"/><text x="32" y="36" text-anchor="middle" fill="#0B1222" font-size="11.5" font-weight="800" font-family="JetBrains Mono, monospace">' + escapeHtml(val) + '</text></svg><span style="font-size:10.5px;font-weight:700;color:#334155;">' + escapeHtml(label) + '</span></div>';
  }

  function renderOtherStageHtml(mode, stage) {
    if (mode === 'brand-open') {
      return '<div class="rs-fs-open-grid"><div style="display:flex;align-items:center;justify-content:center;padding:12px;"><svg viewBox="0 0 240 165" style="width:100%;max-width:270px;"><circle cx="120" cy="82" r="60" fill="none" stroke="rgba(11,18,34,0.18)" stroke-dasharray="4 4" stroke-width="1.2"/><circle cx="120" cy="82" r="38" fill="none" stroke="rgba(146,64,14,0.42)" stroke-dasharray="2 3" stroke-width="1.4"/><path data-rs-svg-draw class="rs-fs-svg-draw" d="M68 118 L95 40 L120 90 L145 40 L172 118" fill="none" stroke="#0B1222" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/></svg></div><div class="rs-fs-live-surface" style="padding:0;overflow:hidden;"><div style="position:relative;height:225px;overflow:hidden;"><img src="' + stage.img + '" alt="Brand Atelier" style="width:100%;height:100%;object-fit:cover;display:block;transition:transform 2.8s ease-out;" data-rs-zoom-img /></div></div></div>';
    }
    if (mode === 'marketing-open') {
      var funnelHtml = stage.funnel.map(function (row, idx) {
        return '<div class="rs-fs-block" data-rs-build="' + Math.min(3, idx + 1) + '" style="display:flex;flex-direction:column;gap:4px;"><div style="display:flex;justify-content:space-between;font-size:11.5px;font-weight:700;color:#0B1222;"><span>' + escapeHtml(row.label) + '</span><span style="font-family:JetBrains Mono,monospace;color:' + row.col + ';">' + escapeHtml(row.val) + '</span></div><div style="height:8px;background:rgba(11,18,34,0.08);border-radius:99px;overflow:hidden;"><div style="height:100%;width:' + row.w + ';background:' + row.col + ';border-radius:99px;"></div></div></div>';
      }).join('');
      return '<div class="rs-fs-open-grid"><div style="display:flex;flex-direction:column;gap:12px;"><div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;">' + renderRingSvgLight(stage.roasPct, 'ROAS', stage.roasLabel, '#059669') + renderRingSvgLight(stage.ctrPct, 'CTR', stage.ctrLabel, '#0284C7') + renderRingSvgLight(stage.convPct, 'Growth', stage.convLabel, '#D97706') + '</div></div><div class="rs-fs-live-surface" style="gap:12px;">' + funnelHtml + '</div></div>';
    }
    if (mode === 'ai-open') {
      var nodesHtml = stage.nodes.map(function (n, idx) { return '<div data-rs-node="' + idx + '" style="padding:12px;border-radius:9px;background:rgba(255,255,255,0.88);"><div style="font-size:10px;font-family:JetBrains Mono,monospace;color:#0E7490;font-weight:700;">NODE 0' + (idx + 1) + '</div><div style="font-size:12.5px;font-weight:800;color:#0B1222;">' + escapeHtml(n) + '</div></div>'; }).join('');
      var logsHtml = stage.log.map(function (l, i) { return '<div class="rs-fs-block" data-rs-build="' + Math.min(3, i + 1) + '" style="padding:9px 11px;border-radius:7px;background:#F8FAFC;border-left:3px solid #0284C7;font-family:JetBrains Mono,monospace;font-size:11.5px;color:#0B1222;">' + escapeHtml(l) + '</div>'; }).join('');
      return '<div class="rs-fs-open-grid"><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">' + nodesHtml + '</div><div class="rs-fs-live-surface" style="gap:10px;">' + logsHtml + '</div></div>';
    }
    if (mode === 'motion-open') {
      var tracksHtml = stage.tracks.map(function (t) {
        return '<div style="display:flex;align-items:center;gap:10px;font-size:11px;"><span style="width:128px;color:#0B1222;font-family:JetBrains Mono,monospace;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;flex-shrink:0;">' + escapeHtml(t.name) + '</span><div style="flex:1;height:20px;background:rgba(11,18,34,0.08);border-radius:4px;position:relative;"><div style="position:absolute;top:2px;bottom:2px;left:' + t.start + ';width:' + t.width + ';background:' + t.color + ';border-radius:3px;"></div></div></div>';
      }).join('');
      return '<div class="rs-fs-nle-wrap"><div class="rs-fs-nle-monitor"><img src="' + stage.img + '" alt="NLE Program Monitor" style="width:100%;height:100%;object-fit:cover;" data-rs-zoom-img /></div><div class="rs-fs-nle-timeline">' + tracksHtml + '<div class="rs-fs-playhead" data-rs-playhead style="left:22%;"></div></div></div>';
    }
    if (mode === 'app-open') {
      return '<div class="rs-fs-open-grid"><div class="rs-fs-open-code-wrap"><pre class="rs-fs-code-live"><code data-rs-typewriter></code><span class="rs-fs-cursor"></span></pre></div><div style="display:flex;justify-content:center;"><div style="width:214px;border-radius:26px;border:3px solid #0B1222;background:#FFFFFF;padding:11px;"><div class="rs-fs-block" data-rs-build="1" style="padding:10px;border-radius:8px;background:#FFF1F2;margin-bottom:9px;"><div style="font-size:13px;font-weight:800;color:#0B1222;">' + escapeHtml(stage.title) + '</div></div><div class="rs-fs-block" data-rs-build="2" style="padding:12px;text-align:center;font-weight:800;">' + escapeHtml(stage.val) + '</div></div></div></div>';
    }
    if (mode === 'uiux-open') {
      return '<div class="rs-fs-open-grid"><div style="border:1.5px dashed #0284C7;background:rgba(255,255,255,0.92);border-radius:10px;padding:18px;"><div class="rs-fs-block" data-rs-build="1" style="font-size:14.5px;font-weight:800;margin-bottom:6px;">Enterprise Checkout Card</div><div class="rs-fs-block" data-rs-build="2" style="font-size:11.5px;color:#475569;">Auto-Layout · 16px Gap</div></div><div class="rs-fs-live-surface"><div class="rs-fs-block" data-rs-build="3" style="font-size:11.5px;color:#047857;font-weight:800;">✓ WCAG 2.2 Ready</div></div></div>';
    }
    return '<div class="rs-fs-open-grid"><div class="rs-fs-open-code-wrap"><pre class="rs-fs-code-live"><code data-rs-typewriter></code><span class="rs-fs-cursor"></span></pre></div><div class="rs-fs-live-surface"><div class="rs-fs-block" data-rs-build="2" style="padding:14px;border-radius:8px;background:#ECFDF5;"><div style="font-size:11px;font-weight:800;color:#047857;">' + escapeHtml(stage.resStatus) + '</div><div style="font-size:15px;font-weight:800;color:#0B1222;">' + escapeHtml(stage.resTitle) + '</div><div style="font-size:12px;color:#334155;font-family:JetBrains Mono,monospace;">' + escapeHtml(stage.resLine) + '</div></div></div></div>';
  }

  function mountOtherServiceStudio(heroSection, service) {
    var config = OTHER_SERVICES[service];
    if (!config) return;
    heroSection.style.setProperty('--rs-wb-kicker', config.kickerColor);
    heroSection.classList.add('rs-hero-studio');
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
      '<button type="button" class="rs-fs-active-badge" data-rs-active-badge><i data-rs-badge-icon class="fa-solid fa-code"></i><span data-rs-badge-label style="font-size:12px;font-weight:800;color:#0B1222;"></span></button>';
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
      badgeIcon.className = stage.icon;
      badgeIcon.style.color = stage.iconColor;
      badgeLabel.textContent = stage.tool;
      stageHost.innerHTML = renderOtherStageHtml(config.mode, stage);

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
    var heroSection = document.querySelector('main > section:first-of-type');
    if (!heroSection) return;
    injectStyles();
    var service = detectService();
    if (service === 'web') {
      mountWebStudio(heroSection);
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
