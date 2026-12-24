import express from 'express';
import session from 'express-session';
import helmet from 'helmet';
import path from 'path';
import dotenv from 'dotenv';
import { initDatabase, getAsync } from './src/server/db';
import { publicRouter } from './src/server/routes/public';
import { adminRouter } from './src/server/routes/admin';

dotenv.config();

const app = express();
app.set('trust proxy', 1);
const PORT = Number(process.env.PORT) || 3000;

// Security Middleware (adjusted helmet for CDN script/style inclusion in templates)
app.use(
  helmet({
    contentSecurityPolicy: false,
    crossOriginEmbedderPolicy: false,
    crossOriginOpenerPolicy: false,
    crossOriginResourcePolicy: false,
    frameguard: false
  })
);

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Session Middleware
app.use(
  session({
    secret: process.env.SESSION_SECRET || 'ransovie_secret_key_2025',
    resave: false,
    saveUninitialized: false,
    cookie: {
      secure: false, // set true in production with HTTPS
      httpOnly: true,
      maxAge: 24 * 60 * 60 * 1000 // 24 hours
    }
  })
);

// View Engine
import expressLayouts from 'express-ejs-layouts';
app.use(expressLayouts);
app.set('view engine', 'ejs');
app.set('views', path.join(process.cwd(), 'views'));
app.set('layout', 'public/layout'); // Default layout for public routes

// Static Files (revalidating HTML/JS immediately on reload)
const staticOpts = {
  setHeaders: (res: express.Response, filePath: string) => {
    if (/\.(html|js|css)$/i.test(filePath)) {
      res.setHeader('Cache-Control', 'no-cache, must-revalidate');
    }
  }
};
app.use(express.static(path.join(process.cwd()), staticOpts));
app.use(express.static(path.join(process.cwd(), 'public'), staticOpts));

// Admin Security Header: X-Robots-Tag noindex, nofollow on all admin routes
app.use('/rsadminn', (req, res, next) => {
  res.setHeader('X-Robots-Tag', 'noindex, nofollow');
  next();
});

import fs from 'fs';

// Pixabay Real Media Proxy & Curated Agency Pack (PIXABAY_API_KEY strictly server-side)
const PIXABAY_CACHE_DIR = path.join(process.cwd(), '.pixabay-cache');
try {
  fs.mkdirSync(PIXABAY_CACHE_DIR, { recursive: true });
} catch {}

interface MediaAssetEntry {
  token: string;
  kind: 'photo' | 'video';
  remoteUrl: string;
  fallbackPath: string;
  mime: string;
}

const pixabayCache = new Map<string, { expiresAt: number; payload: unknown }>();
let pixabayPackCache: { expiresAt: number; payload: unknown } | null = null;
const mediaAssetRegistry = new Map<string, MediaAssetEntry>();
const mediaMemoryBuffers = new Map<string, { buf: Buffer; mime: string }>();
const mediaInflightDownloads = new Map<string, Promise<string | null>>();

function registerMediaAsset(
  token: string,
  kind: 'photo' | 'video',
  remoteUrl: string,
  fallbackRelPath = 'public/images/web_arch_blueprint_1796128121389.jpg'
): string {
  const safeToken = token.replace(/[^a-zA-Z0-9_-]/g, '_');
  mediaAssetRegistry.set(safeToken, {
    token: safeToken,
    kind,
    remoteUrl,
    fallbackPath: path.join(process.cwd(), fallbackRelPath),
    mime: kind === 'video' ? 'video/mp4' : 'image/jpeg'
  });
  return kind === 'video' ? `/api/media/pxv/${safeToken}` : `/api/media/px/${safeToken}`;
}

const GLOBAL_DL_CONCURRENCY = 3;
let activeDownloads = 0;
const downloadWaiters: Array<() => void> = [];

async function withDownloadSlot<T>(fn: () => Promise<T>): Promise<T> {
  if (activeDownloads >= GLOBAL_DL_CONCURRENCY) {
    await new Promise<void>((resolve) => downloadWaiters.push(resolve));
  }
  activeDownloads++;
  try {
    return await fn();
  } finally {
    activeDownloads--;
    const next = downloadWaiters.shift();
    if (next) next();
  }
}

async function ensureCachedAssetOnDisk(entry: MediaAssetEntry): Promise<string | null> {
  const ext = entry.kind === 'video' ? 'mp4' : 'jpg';
  const diskPath = path.join(PIXABAY_CACHE_DIR, `${entry.token}.${ext}`);
  try {
    const stat = fs.statSync(diskPath);
    if (stat.isFile() && stat.size > 1024) {
      return diskPath;
    }
  } catch {}

  const existing = mediaInflightDownloads.get(entry.token);
  if (existing) return existing;

  const task = withDownloadSlot(async (): Promise<string | null> => {
    for (let attempt = 0; attempt < 3; attempt++) {
      try {
        if (attempt > 0) await new Promise((r) => setTimeout(r, 450 * attempt));
        const resp = await fetch(entry.remoteUrl, {
          headers: { 'Accept': entry.kind === 'video' ? 'video/mp4,*/*' : 'image/*,*/*' }
        });
        if (resp.status === 429) {
          await new Promise((r) => setTimeout(r, 800 + attempt * 600));
          continue;
        }
        if (!resp.ok) continue;
        const ct = (resp.headers.get('content-type') || '').toLowerCase();
        if (entry.kind === 'photo' && !ct.startsWith('image/')) continue;
        if (entry.kind === 'video' && !ct.startsWith('video/') && ct !== 'binary/octet-stream' && ct !== 'application/octet-stream') continue;
        const arr = await resp.arrayBuffer();
        const buf = Buffer.from(arr);
        if (buf.byteLength < 1024) continue;
        fs.writeFileSync(diskPath, buf);
        if (entry.kind === 'photo') {
          mediaMemoryBuffers.set(entry.token, { buf, mime: ct || 'image/jpeg' });
        }
        return diskPath;
      } catch {}
    }
    return null;
  }).finally(() => {
    mediaInflightDownloads.delete(entry.token);
  });

  mediaInflightDownloads.set(entry.token, task);
  return task;
}

function warmMediaAssetsInBackground(tokens: string[]) {
  tokens.forEach((tok) => {
    const entry = mediaAssetRegistry.get(tok);
    if (entry) {
      ensureCachedAssetOnDisk(entry).catch(() => null);
    }
  });
}

app.get('/api/media/px/:token', async (req, res) => {
  const safeToken = String(req.params.token || '').replace(/[^a-zA-Z0-9_-]/g, '_');
  const mem = mediaMemoryBuffers.get(safeToken);
  if (mem) {
    res.setHeader('Content-Type', mem.mime);
    res.setHeader('Cache-Control', 'public, max-age=86400');
    return res.send(mem.buf);
  }
  const diskPath = path.join(PIXABAY_CACHE_DIR, `${safeToken}.jpg`);
  try {
    const stat = fs.statSync(diskPath);
    if (stat.isFile() && stat.size > 1024) {
      res.setHeader('Cache-Control', 'public, max-age=86400');
      return res.sendFile(diskPath);
    }
  } catch {}

  const entry = mediaAssetRegistry.get(safeToken);
  if (entry) {
    const downloaded = await ensureCachedAssetOnDisk(entry);
    if (downloaded) {
      res.setHeader('Cache-Control', 'public, max-age=86400');
      return res.sendFile(downloaded);
    }
    if (entry.fallbackPath && fs.existsSync(entry.fallbackPath)) {
      res.setHeader('Cache-Control', 'public, max-age=300');
      return res.sendFile(entry.fallbackPath);
    }
  }
  return res.sendFile(path.join(process.cwd(), 'public/images/web_arch_blueprint_1796128121389.jpg'));
});

app.get('/api/media/pxv/:token', async (req, res) => {
  const safeToken = String(req.params.token || '').replace(/[^a-zA-Z0-9_-]/g, '_');
  const diskPath = path.join(PIXABAY_CACHE_DIR, `${safeToken}.mp4`);
  try {
    const stat = fs.statSync(diskPath);
    if (stat.isFile() && stat.size > 1024) {
      res.setHeader('Cache-Control', 'public, max-age=86400');
      return res.sendFile(diskPath);
    }
  } catch {}

  const entry = mediaAssetRegistry.get(safeToken);
  if (entry) {
    const downloaded = await ensureCachedAssetOnDisk(entry);
    if (downloaded) {
      res.setHeader('Cache-Control', 'public, max-age=86400');
      return res.sendFile(downloaded);
    }
  }
  return res.status(404).end();
});

interface PixabayPackSpecItem {
  key: string;
  query: string;
  legacyPath?: string;
}

const PIXABAY_PHOTO_SPECS: PixabayPackSpecItem[] = [
  { key: 'moodboard',   query: 'creative studio color palette swatch desk',   legacyPath: '/images/brand_strategy_moodboard_1796135577389.jpg' },
  { key: 'crest',       query: 'geometric emblem graphic vector art',         legacyPath: '/images/brand_monogram_crest_1796135578556.jpg' },
  { key: 'specimen',    query: 'typography editorial magazine spread',        legacyPath: '/images/brand_type_specimen_1796135578242.jpg' },
  { key: 'unboxing',    query: 'minimalist business card stationery flatlay', legacyPath: '/images/luxury_unboxing_suite_1796135578952.jpg' },
  { key: 'sketch',      query: 'graphic designer stylus tablet workspace',    legacyPath: '/images/brand_sketch_grid_1796062646738.jpg' },
  { key: 'foil',        query: 'print studio pantone color swatch book',      legacyPath: '/images/brand_foil_stationery_1796062647122.jpg' },
  { key: 'packaging',   query: 'kraft paper box minimal studio mockup',       legacyPath: '/images/brand_packaging_box_1796062647315.jpg' },
  { key: 'guidelines',  query: 'editorial brand manual book flatlay',         legacyPath: '/images/brand_guidelines_book_1796062648376.jpg' },
  { key: 'blueprint',   query: 'modern glass architecture office',            legacyPath: '/images/web_arch_blueprint_1796128121389.jpg' },
  { key: 'webdev',      query: 'software developer coding dark monitor',       legacyPath: '/images/hero_web_dev_1788153516769.jpg' },
  { key: 'uiux',        query: 'designer tablet minimal desk workspace',      legacyPath: '/images/hero_design_uiux_1788153499618.jpg' },
  { key: 'webShowcase', query: 'minimalist laptop workspace coffee',          legacyPath: '/images/agency_web_dashboard_ui_1796135580960.jpg' },
  { key: 'fintechApp',  query: 'smartphone minimal dark hand lifestyle',      legacyPath: '/images/luxury_fintech_mobile_ui_1796135576971.jpg' },
  { key: 'tech',        query: 'data center server room modern',              legacyPath: '/images/hero_agency_tech_1788153476741.jpg' },
  { key: 'growth',      query: 'modern executive boardroom meeting',          legacyPath: '/images/marketing_growth_studio_1796128121904.jpg' },
  { key: 'ads',         query: 'creative studio team brainstorming',          legacyPath: '/images/hero_growth_ads_1788153532291.jpg' },
  { key: 'aiStudio',    query: 'robotics engineering laboratory tech',        legacyPath: '/images/ai_workflow_studio_1796128122804.jpg' },
  { key: 'aiBot',       query: 'futuristic minimal architecture light',       legacyPath: '/images/agency_ai_bot_1788767714190.jpg' },
  { key: 'cinema',      query: 'cinema camera film production set',           legacyPath: '/images/motion_cinema_studio_1796128122528.jpg' },
  { key: 'motion3d',    query: 'studio camera lens lighting',                 legacyPath: '/images/motion_reel_showcase_1796128122471.jpg' },
  { key: 'restaurant',  query: 'fine dining luxury restaurant',               legacyPath: '/images/ar_raiyan_restaurant_1795348917719.jpg' },
  { key: 'hospital',    query: 'modern luxury clinic hospital lobby' },
  { key: 'ecommerce',   query: 'luxury boutique fashion retail interior' }
];

const PIXABAY_WEB_STEP_SPECS: Array<{ key: string; query: string; fallback: string }> = [
  { key: 'arch',     query: 'architect blueprint planning table office',        fallback: 'public/images/web_arch_blueprint_1796128121389.jpg' },
  { key: 'uiproto',  query: 'ui designer laptop tablet workspace',             fallback: 'public/images/hero_design_uiux_1788153499618.jpg' },
  { key: 'frontend', query: 'programming code laptop keyboard screen',         fallback: 'public/images/hero_web_dev_1788153516769.jpg' },
  { key: 'backend',  query: 'server rack network hardware datacenter',         fallback: 'public/images/hero_agency_tech_1788153476741.jpg' },
  { key: 'security', query: 'cybersecurity optical fiber technology monitor',  fallback: 'public/images/ai_workflow_studio_1796128122804.jpg' },
  { key: 'cloudops', query: 'software engineering team office monitor',        fallback: 'public/images/agency_web_dashboard_ui_1796135580960.jpg' }
];

const PIXABAY_BRAND_STEP_SPECS: Array<{ key: string; query: string; fallback: string }> = [
  { key: 'strategy',   query: 'creative studio moodboard color swatches',       fallback: 'public/images/brand_strategy_moodboard_1796135577389.jpg' },
  { key: 'vector',     query: 'graphic designer drawing tablet stylus screen',  fallback: 'public/images/brand_sketch_grid_1796062646738.jpg' },
  { key: 'typography', query: 'typography print magazine editorial layout',     fallback: 'public/images/brand_type_specimen_1796135578242.jpg' },
  { key: 'print',      query: 'minimalist stationery paper card studio',        fallback: 'public/images/brand_foil_stationery_1796062647122.jpg' },
  { key: 'guidelines', query: 'graphic design portfolio book workspace',        fallback: 'public/images/brand_guidelines_book_1796062648376.jpg' }
];

const PIXABAY_MARKETING_STEP_SPECS: Array<{ key: string; query: string; fallback: string }> = [
  { key: 'audit',   query: 'analytics dashboard charts strategy office',       fallback: 'public/images/marketing_growth_studio_1796128121904.jpg' },
  { key: 'seo',     query: 'search engine laptop data analysis desk',         fallback: 'public/images/hero_growth_ads_1788153532291.jpg' },
  { key: 'paidads', query: 'social media marketing team campaign monitor',     fallback: 'public/images/marketing_growth_studio_1796128121904.jpg' },
  { key: 'capi',    query: 'server data network tracking screen',             fallback: 'public/images/hero_agency_tech_1788153476741.jpg' },
  { key: 'cro',     query: 'ecommerce conversion growth laptop team',         fallback: 'public/images/agency_web_dashboard_ui_1796135580960.jpg' }
];

const PIXABAY_AI_STEP_SPECS: Array<{ key: string; query: string; fallback: string }> = [
  { key: 'audit',      query: 'business workflow strategy whiteboard team office', fallback: 'public/images/ai_workflow_studio_1796128122804.jpg' },
  { key: 'n8n',        query: 'network server rack automation cables datacenter',  fallback: 'public/images/hero_agency_tech_1788153476741.jpg' },
  { key: 'agents',     query: 'artificial intelligence robotics engineer computer', fallback: 'public/images/agency_ai_bot_1788767714190.jpg' },
  { key: 'crmsync',    query: 'customer support smartphone CRM laptop desk',       fallback: 'public/images/agency_web_dashboard_ui_1796135580960.jpg' },
  { key: 'guardrails', query: 'cybersecurity operations monitor screen dark',       fallback: 'public/images/web_arch_blueprint_1796128121389.jpg' }
];

const PIXABAY_VIDEO_SPECS = [
  { key: 'web',       query: 'programming code developer screen' },
  { key: 'cloud',     query: 'server network technology lights' },
  { key: 'motion',    query: 'film studio camera production' },
  { key: 'brand',     query: 'graphic designer drawing creative studio' },
  { key: 'marketing', query: 'business analytics dashboard chart marketing' },
  { key: 'ai',        query: 'technology circuit data abstract' }
];

async function fetchPixabayPhotos(apiKey: string, query: string, perPage = 10) {
  const url = `https://pixabay.com/api/?key=${encodeURIComponent(apiKey)}&q=${encodeURIComponent(query)}&image_type=photo&orientation=horizontal&per_page=${perPage}&safesearch=true&order=popular`;
  const resp = await fetch(url);
  if (!resp.ok) return [];
  const data = (await resp.json()) as { hits?: Array<{ id: number; webformatURL?: string; largeImageURL?: string }> };
  return Array.isArray(data.hits) ? data.hits : [];
}

async function fetchPixabayVideos(apiKey: string, query: string, perPage = 4) {
  const url = `https://pixabay.com/api/videos/?key=${encodeURIComponent(apiKey)}&q=${encodeURIComponent(query)}&per_page=${perPage}&safesearch=true&order=popular`;
  const resp = await fetch(url);
  if (!resp.ok) return [];
  const data = (await resp.json()) as { hits?: Array<{ id: number; videos?: { medium?: { url?: string }; small?: { url?: string } } }> };
  return Array.isArray(data.hits) ? data.hits : [];
}

let pixabayPackInflight: Promise<unknown> | null = null;

async function buildOrGetPixabayPack(): Promise<unknown | null> {
  const apiKey = (process.env.PIXABAY_API_KEY || '').trim();
  if (!apiKey) return null;
  if (pixabayPackCache && pixabayPackCache.expiresAt > Date.now()) {
    return pixabayPackCache.payload;
  }
  if (pixabayPackInflight) return pixabayPackInflight;

  pixabayPackInflight = (async () => {
    try {
    const usedIds = new Set<number>();
    const photos: Record<string, string> = {};
    const thumbs: Record<string, string> = {};
    const legacyMap: Record<string, string> = {};
    const videos: Record<string, string> = {};
    const webSteps: string[][] = [];
    const brandSteps: string[][] = [];
    const marketingSteps: string[][] = [];
    const aiSteps: string[][] = [];
    const tokensToWarm: string[] = [];

    const [photoResults, webStepResults, brandStepResults, marketingStepResults, aiStepResults, videoResults] = await Promise.all([
      Promise.allSettled(PIXABAY_PHOTO_SPECS.map((spec) => fetchPixabayPhotos(apiKey, spec.query, 8))),
      Promise.allSettled(PIXABAY_WEB_STEP_SPECS.map((spec) => fetchPixabayPhotos(apiKey, spec.query, 10))),
      Promise.allSettled(PIXABAY_BRAND_STEP_SPECS.map((spec) => fetchPixabayPhotos(apiKey, spec.query, 10))),
      Promise.allSettled(PIXABAY_MARKETING_STEP_SPECS.map((spec) => fetchPixabayPhotos(apiKey, spec.query, 10))),
      Promise.allSettled(PIXABAY_AI_STEP_SPECS.map((spec) => fetchPixabayPhotos(apiKey, spec.query, 10))),
      Promise.allSettled(PIXABAY_VIDEO_SPECS.map((vSpec) => fetchPixabayVideos(apiKey, vSpec.query, 4)))
    ]);

    PIXABAY_PHOTO_SPECS.forEach((spec, idx) => {
      const outcome = photoResults[idx];
      const hits = outcome.status === 'fulfilled' ? outcome.value : [];
      const uniqueHit = hits.find((h) => !usedIds.has(h.id)) || hits[0];
      if (uniqueHit) {
        usedIds.add(uniqueHit.id);
        const remoteFull = uniqueHit.largeImageURL || uniqueHit.webformatURL || '';
        const fallbackRel = spec.legacyPath ? `public${spec.legacyPath}` : 'public/images/web_arch_blueprint_1796128121389.jpg';
        if (remoteFull) {
          const tok = `p_${uniqueHit.id}_${spec.key}`;
          const localUrl = registerMediaAsset(tok, 'photo', remoteFull, fallbackRel);
          tokensToWarm.push(tok);
          photos[spec.key] = localUrl;
          thumbs[spec.key] = localUrl;
          if (spec.legacyPath) legacyMap[spec.legacyPath] = localUrl;
        }
      }
    });

    const webUsedIds = new Set<number>();
    PIXABAY_WEB_STEP_SPECS.forEach((spec, idx) => {
      const outcome = webStepResults[idx];
      const hits = outcome.status === 'fulfilled' ? outcome.value : [];
      const stepUrls: string[] = [];
      for (const h of hits) {
        if (stepUrls.length >= 3) break;
        if (webUsedIds.has(h.id)) continue;
        const u = h.largeImageURL || h.webformatURL || '';
        if (u) {
          webUsedIds.add(h.id);
          const tok = `ws_${spec.key}_${h.id}`;
          const localUrl = registerMediaAsset(tok, 'photo', u, spec.fallback);
          tokensToWarm.push(tok);
          stepUrls.push(localUrl);
        }
      }
      if (stepUrls.length === 0 && hits[0]) {
        const u = hits[0].largeImageURL || hits[0].webformatURL || '';
        if (u) {
          const tok = `ws_${spec.key}_${hits[0].id}`;
          const localUrl = registerMediaAsset(tok, 'photo', u, spec.fallback);
          tokensToWarm.push(tok);
          stepUrls.push(localUrl);
        }
      }
      webSteps.push(stepUrls);
    });

    const brandUsedIds = new Set<number>();
    PIXABAY_BRAND_STEP_SPECS.forEach((spec, idx) => {
      const outcome = brandStepResults[idx];
      const hits = outcome.status === 'fulfilled' ? outcome.value : [];
      const stepUrls: string[] = [];
      for (const h of hits) {
        if (stepUrls.length >= 3) break;
        if (brandUsedIds.has(h.id)) continue;
        const u = h.largeImageURL || h.webformatURL || '';
        if (u) {
          brandUsedIds.add(h.id);
          const tok = `bs_${spec.key}_${h.id}`;
          const localUrl = registerMediaAsset(tok, 'photo', u, spec.fallback);
          tokensToWarm.push(tok);
          stepUrls.push(localUrl);
        }
      }
      if (stepUrls.length === 0 && hits[0]) {
        const u = hits[0].largeImageURL || hits[0].webformatURL || '';
        if (u) {
          const tok = `bs_${spec.key}_${hits[0].id}`;
          const localUrl = registerMediaAsset(tok, 'photo', u, spec.fallback);
          tokensToWarm.push(tok);
          stepUrls.push(localUrl);
        }
      }
      brandSteps.push(stepUrls);
    });

    const marketingUsedIds = new Set<number>();
    PIXABAY_MARKETING_STEP_SPECS.forEach((spec, idx) => {
      const outcome = marketingStepResults[idx];
      const hits = outcome.status === 'fulfilled' ? outcome.value : [];
      const stepUrls: string[] = [];
      for (const h of hits) {
        if (stepUrls.length >= 3) break;
        if (marketingUsedIds.has(h.id)) continue;
        const u = h.largeImageURL || h.webformatURL || '';
        if (u) {
          marketingUsedIds.add(h.id);
          const tok = `ms_${spec.key}_${h.id}`;
          const localUrl = registerMediaAsset(tok, 'photo', u, spec.fallback);
          tokensToWarm.push(tok);
          stepUrls.push(localUrl);
        }
      }
      if (stepUrls.length === 0 && hits[0]) {
        const u = hits[0].largeImageURL || hits[0].webformatURL || '';
        if (u) {
          const tok = `ms_${spec.key}_${hits[0].id}`;
          const localUrl = registerMediaAsset(tok, 'photo', u, spec.fallback);
          tokensToWarm.push(tok);
          stepUrls.push(localUrl);
        }
      }
      marketingSteps.push(stepUrls);
    });

    const aiUsedIds = new Set<number>();
    PIXABAY_AI_STEP_SPECS.forEach((spec, idx) => {
      const outcome = aiStepResults[idx];
      const hits = outcome.status === 'fulfilled' ? outcome.value : [];
      const stepUrls: string[] = [];
      for (const h of hits) {
        if (stepUrls.length >= 3) break;
        if (aiUsedIds.has(h.id)) continue;
        const u = h.largeImageURL || h.webformatURL || '';
        if (u) {
          aiUsedIds.add(h.id);
          const tok = `as_${spec.key}_${h.id}`;
          const localUrl = registerMediaAsset(tok, 'photo', u, spec.fallback);
          tokensToWarm.push(tok);
          stepUrls.push(localUrl);
        }
      }
      if (stepUrls.length === 0 && hits[0]) {
        const u = hits[0].largeImageURL || hits[0].webformatURL || '';
        if (u) {
          const tok = `as_${spec.key}_${hits[0].id}`;
          const localUrl = registerMediaAsset(tok, 'photo', u, spec.fallback);
          tokensToWarm.push(tok);
          stepUrls.push(localUrl);
        }
      }
      aiSteps.push(stepUrls);
    });

    PIXABAY_VIDEO_SPECS.forEach((vSpec, idx) => {
      const outcome = videoResults[idx];
      const hits = outcome.status === 'fulfilled' ? outcome.value : [];
      const vHit = hits[0];
      const vRemote = vHit?.videos?.medium?.url || vHit?.videos?.small?.url || '';
      if (vRemote && vHit) {
        const tok = `v_${vSpec.key}_${vHit.id}`;
        const localVUrl = registerMediaAsset(tok, 'video', vRemote);
        tokensToWarm.push(tok);
        videos[vSpec.key] = localVUrl;
      }
    });

    warmMediaAssetsInBackground(tokensToWarm);

      const payload = {
        source: 'pixabay',
        generatedAt: Date.now(),
        photos,
        thumbs,
        legacyMap,
        webSteps,
        brandSteps,
        marketingSteps,
        aiSteps,
        videos
      };
      pixabayPackCache = { expiresAt: Date.now() + 6 * 60 * 60 * 1000, payload };
      return payload;
    } catch (err) {
      console.error('Pixabay pack build error:', err);
      return null;
    }
  })().finally(() => {
    pixabayPackInflight = null;
  });

  return pixabayPackInflight;
}

app.get('/api/media/pixabay-pack', async (_req, res) => {
  const apiKey = (process.env.PIXABAY_API_KEY || '').trim();
  if (!apiKey) {
    return res.status(503).json({ error: 'PIXABAY_API_KEY not configured on server' });
  }
  const payload = await buildOrGetPixabayPack();
  if (!payload) {
    return res.status(502).json({ error: 'Failed to build Pixabay media pack' });
  }
  return res.json(payload);
});

app.get('/api/media/pixabay', async (req, res) => {
  const apiKey = (process.env.PIXABAY_API_KEY || '').trim();
  if (!apiKey) {
    return res.status(503).json({ error: 'PIXABAY_API_KEY not configured on server' });
  }
  const q = String(req.query.q || 'software developer office workspace').trim().slice(0, 100);
  const type = req.query.type === 'video' ? 'video' : 'photo';
  const perPage = Math.min(20, Math.max(3, Number(req.query.per_page || 6) || 6));
  const orientation = req.query.orientation === 'vertical' ? 'vertical' : 'horizontal';
  const cacheKey = `${type}|${orientation}|${perPage}|${q.toLowerCase()}`;

  const cached = pixabayCache.get(cacheKey);
  if (cached && cached.expiresAt > Date.now()) {
    return res.json(cached.payload);
  }

  try {
    const endpoint = type === 'video'
      ? `https://pixabay.com/api/videos/?key=${encodeURIComponent(apiKey)}&q=${encodeURIComponent(q)}&per_page=${perPage}&safesearch=true&order=popular`
      : `https://pixabay.com/api/?key=${encodeURIComponent(apiKey)}&q=${encodeURIComponent(q)}&image_type=photo&orientation=${orientation}&per_page=${perPage}&safesearch=true&order=popular`;

    const upstream = await fetch(endpoint);
    if (!upstream.ok) {
      return res.status(upstream.status).json({ error: `Pixabay upstream returned ${upstream.status}` });
    }
    const data = await upstream.json();
    pixabayCache.set(cacheKey, { expiresAt: Date.now() + 30 * 60 * 1000, payload: data });
    return res.json(data);
  } catch (err) {
    console.error('Pixabay fetch error:', err);
    return res.status(502).json({ error: 'Failed to reach Pixabay API' });
  }
});

// Routes
app.use('/rsadminn', adminRouter);
app.use('/', publicRouter);

// 404 Fallback
app.use(async (req, res) => {
  const lang = (req.query.lang as string) === 'bn' ? 'bn' : 'en';
  const settingsRow = await getAsync(`SELECT key, value_en, value_bn FROM settings`);
  res.status(404).render('public/404', {
    lang,
    settings: {},
    currentPath: req.path
  });
});

// Initialize database & start server
initDatabase()
  .then(() => {
    const server = app.listen(PORT, '0.0.0.0', () => {
      console.log(`RanSovie IT Agency platform running at http://localhost:${PORT}`);
      // Pre-warm Pixabay pack & disk image cache asynchronously on boot
      setTimeout(() => {
        buildOrGetPixabayPack().catch(() => null);
      }, 250);
    });

    server.on('error', (err) => {
      console.error('Server failed to start:', err);
      process.exit(1);
    });

    const shutdown = () => {
      server.close(() => process.exit(0));
      setTimeout(() => process.exit(0), 2000).unref();
    };
    process.on('SIGTERM', shutdown);
    process.on('SIGINT', shutdown);
  })
  .catch(err => {
    console.error('Failed to initialize database:', err);
    process.exit(1);
  });
