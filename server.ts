import express, { Request, Response } from 'express';
import path from 'path';
import fs from 'fs';
import { createServer as createViteServer } from 'vite';
import { INITIAL_PRODUCTS, SAMPLE_PRODUCTS } from './src/data/seedProducts.js';
import { Product, Category, ConsultationRequest, VisitorLog, DailyVisitorStat, AnalyticsSummary } from './src/types.js';
import { COMPANY_INFO } from './src/data/companyInfo.js';
import { INITIAL_REVIEWS } from './src/data/reviews.js';
import { fetchLiveFlightData } from './src/services/flightBackend.js';
import { registerAdminAuthRoutes, requireAdminAuth, isRequestAuthenticated } from './src/lib/serverAdminAuth.js';

// Persisted stores
const PRODUCTS_FILE_PATH = path.join(process.cwd(), 'stored_products.json');
const PRODUCTS_DATA_DIR_PATH = path.join(process.cwd(), 'src', 'data', 'stored_products.json');
const PRODUCTS_BACKUP_PATH = path.join(process.cwd(), 'stored_products.backup.json');
const INQUIRIES_FILE_PATH = path.join(process.cwd(), 'stored_inquiries.json');
const REVIEWS_FILE_PATH = path.join(process.cwd(), 'stored_reviews.json');
const SETTINGS_FILE_PATH = path.join(process.cwd(), 'stored_settings.json');
const ANALYTICS_FILE_PATH = path.join(process.cwd(), 'stored_analytics.json');
const UPLOADS_DIR = path.join(process.cwd(), 'public', 'uploads');

if (!fs.existsSync(UPLOADS_DIR)) {
  try {
    fs.mkdirSync(UPLOADS_DIR, { recursive: true });
  } catch (e) {
    console.warn('Could not create uploads directory:', e);
  }
}

// Explicit blocklist of all removed dummy/sample catalog items
// Legacy blocklist (only exclude genuine junk/test items)
const DELETED_LEGACY_CATALOG_IDS = new Set<string>([
  'test-123',
  'prod-danang-villa-premier-village'
]);

function isProductAllowed(p: Product): boolean {
  if (!p || !p.id) return false;
  if (DELETED_LEGACY_CATALOG_IDS.has(p.id)) return false;
  if (p.id.startsWith('prod-central-alotravel-')) return false;
  return true;
}

function cleanAloText(str?: string): string {
  if (!str || typeof str !== 'string') return str || '';
  return str
    .replace(/Alo\s*Travel/gi, '신짜오투어')
    .replace(/#ALO\s*-?\s*(\d+)/gi, '#$1')
    .replace(/\bALO\s*-\s*(\d+)/gi, '$1')
    .replace(/\bALO\b\s*-?\s*/gi, '')
    .replace(/  +/g, ' ');
}

const INITIAL_PRODUCTS_BY_ID = new Map<string, Product>(
  Array.isArray(INITIAL_PRODUCTS) ? INITIAL_PRODUCTS.map(p => [p.id, p]) : []
);

function isLegacyDaytimeItinerary(p?: Product): boolean {
  if (!p || !p.id || !INITIAL_PRODUCTS_BY_ID.has(p.id)) return false;
  if (!Array.isArray(p.itinerary) || p.itinerary.length === 0) return true;
  const d1Title = p.itinerary[0]?.title || '';
  const hasKoreanNightFlightD1 = ['저녁 출발', '심야', '늦은 밤', '야간'].some(k => d1Title.includes(k));
  if (!hasKoreanNightFlightD1) return true;
  if (p.itinerary.some(d => !d.meal)) return true;
  return false;
}

function isLegacyOrMismatchedImageUrl(url?: string, category?: string): boolean {
  if (!url || typeof url !== 'string') return true;
  const trimmed = url.trim();
  if (!trimmed || trimmed === 'VILLA_PHOTO_DATA' || trimmed === 'TEST_IMG') return true;
  if (trimmed.includes('images.unsplash.com')) return true;
  if (category === '골프투어' && (trimmed.includes('ninhbinh_trangan') || trimmed.includes('dalat_spring_lake'))) {
    return true;
  }
  return false;
}

function isLegacyGolfRate(p?: Product, seed?: Product): boolean {
  if (!p || !seed || p.category !== '골프투어') return false;
  if (!seed.description?.includes('[Baygolf')) return false;
  return !p.description?.includes('[Baygolf');
}

function sanitizeProduct(p: Product): Product {
  if (!p) return p;
  const seed = p.id ? INITIAL_PRODUCTS_BY_ID.get(p.id) : undefined;
  const img = p.imageUrl || '';
  const cleanSubs = (p.additionalImages || []).filter(sub => !isLegacyOrMismatchedImageUrl(sub, p.category));
  const cleanMain = isLegacyOrMismatchedImageUrl(img, p.category)
    ? (seed?.imageUrl || cleanSubs[0] || '')
    : img;
  const finalSubs = cleanSubs.length > 0 ? cleanSubs : (seed?.additionalImages || []);
  const needsScheduleUpgrade = Boolean(seed && isLegacyDaytimeItinerary(p));
  const needsGolfRateUpgrade = Boolean(seed && isLegacyGolfRate(p, seed));

  return {
    ...p,
    ...(needsScheduleUpgrade && seed
      ? {
          title: seed.title,
          subTitle: seed.subTitle,
          duration: seed.duration,
          description: seed.description,
          itinerary: seed.itinerary,
          highlights: seed.highlights,
          included: seed.included,
          departureCities: seed.departureCities,
          updatedAt: seed.updatedAt
        }
      : {
          title: cleanAloText(p.title),
          subTitle: p.subTitle ? cleanAloText(p.subTitle) : p.subTitle,
          description: cleanAloText(p.description),
          highlights: Array.isArray(p.highlights) ? p.highlights.map(h => cleanAloText(h)) : p.highlights
        }),
    ...(needsGolfRateUpgrade && seed
      ? {
          priceVND: seed.priceVND,
          priceKRW: seed.priceKRW,
          description: seed.description
        }
      : {}),
    travelTheme: p.travelTheme ? cleanAloText(p.travelTheme) : p.travelTheme,
    tags: Array.isArray(p.tags) ? p.tags.map(t => cleanAloText(t)) : p.tags,
    imageUrl: cleanMain,
    additionalImages: finalSubs,
    galleryImages: finalSubs
  };
}

function loadStoredProducts(): Product[] {
  let fileList: Product[] = [];
  try {
    if (fs.existsSync(PRODUCTS_FILE_PATH)) {
      const fileData = fs.readFileSync(PRODUCTS_FILE_PATH, 'utf-8');
      const parsed = JSON.parse(fileData);
      if (Array.isArray(parsed) && parsed.length > 0) {
        fileList = parsed.filter(isProductAllowed).map((p) => sanitizeProduct(p));
      }
    }
  } catch (err) {
    console.warn('[Server] Failed to read stored_products.json:', err);
  }

  // Ensure ALL INITIAL_PRODUCTS (including all 7 flagship 자유여행 and 8 AloTravel packages) are included
  const map = new Map<string, Product>();
  if (Array.isArray(INITIAL_PRODUCTS)) {
    INITIAL_PRODUCTS.forEach(p => { if (p && p.id) map.set(p.id, p); });
  }
  fileList.forEach(p => {
    if (p && p.id) {
      const existing = map.get(p.id);
      if (existing) {
        // If fileList has dummy/legacy images and seed has rich verified images, keep seed images
        const needsSeedPhoto = isLegacyOrMismatchedImageUrl(p.imageUrl, p.category);
        if (needsSeedPhoto && existing.imageUrl) {
          map.set(p.id, {
            ...existing,
            ...p,
            imageUrl: existing.imageUrl,
            additionalImages: (p.additionalImages && p.additionalImages.length > 0) ? p.additionalImages : existing.additionalImages,
            galleryImages: (p.additionalImages && p.additionalImages.length > 0) ? p.additionalImages : existing.galleryImages
          });
        } else {
          const mergedProd = { ...existing, ...p } as Product & { costBreakdown?: unknown };
          delete mergedProd.costBreakdown;
          if ((!p.priceKRW || p.priceKRW <= 0) && existing.priceKRW > 0) {
            mergedProd.priceKRW = existing.priceKRW;
            mergedProd.priceVND = existing.priceVND || 0;
          }
          map.set(p.id, mergedProd);
        }
      } else {
        const cleanProd = { ...p } as Product & { costBreakdown?: unknown };
        delete cleanProd.costBreakdown;
        map.set(p.id, cleanProd);
      }
    }
  });

  const finalProds: Product[] = Array.from(map.values())
    .filter(isProductAllowed)
    .map(rawP => {
      const p = { ...rawP } as Product & { costBreakdown?: unknown };
      delete p.costBreakdown;
      if (p.priceVND > 0) {
        p.priceKRW = Math.round(((p.priceVND / 100) * cachedRates.baseRateKRWPer100VND) / 1000) * 1000;
      }
      if (p.category !== '풀빌라' && p.category !== '골프투어') {
        return { ...p, category: '자유여행' as Category, priceKRW: p.priceKRW || 0, priceVND: p.priceVND || 0 };
      }
      if (p.id === 'prod-danang-villa-napoli-12bed' && (!p.priceVND || p.priceVND < 20000000)) {
        const vnd = 25303030;
        return { ...p, priceVND: vnd, priceKRW: Math.round(((vnd / 100) * cachedRates.baseRateKRWPer100VND) / 1000) * 1000 };
      }
      if (p.id === 'prod-danang-villa-pearl-10bed' && (!p.priceVND || p.priceVND < 18000000)) {
        const vnd = 20993266;
        return { ...p, priceVND: vnd, priceKRW: Math.round(((vnd / 100) * cachedRates.baseRateKRWPer100VND) / 1000) * 1000 };
      }
      return p;
    });
  return finalProds;
}

function saveStoredProducts(prods: Product[]) {
  try {
    const validatedProds = prods
      .filter(isProductAllowed)
      .map(rawP => {
        const p = { ...rawP } as Product & { costBreakdown?: unknown };
        delete p.costBreakdown;
        if (p.priceVND > 0) {
          p.priceKRW = Math.round(((p.priceVND / 100) * cachedRates.baseRateKRWPer100VND) / 1000) * 1000;
        }
        if (p.id === 'prod-danang-villa-napoli-12bed' && (!p.priceVND || p.priceVND < 20000000)) {
          const vnd = 25303030;
          return { ...p, priceVND: vnd, priceKRW: Math.round(((vnd / 100) * cachedRates.baseRateKRWPer100VND) / 1000) * 1000 };
        }
        if (p.id === 'prod-danang-villa-pearl-10bed' && (!p.priceVND || p.priceVND < 18000000)) {
          const vnd = 20993266;
          return { ...p, priceVND: vnd, priceKRW: Math.round(((vnd / 100) * cachedRates.baseRateKRWPer100VND) / 1000) * 1000 };
        }
        return p;
      });
    const dataStr = JSON.stringify(validatedProds, null, 2);
    fs.writeFileSync(PRODUCTS_FILE_PATH, dataStr, 'utf-8');
    try {
      fs.writeFileSync(PRODUCTS_DATA_DIR_PATH, dataStr, 'utf-8');
    } catch (dErr) {
      // Ignore if dir doesn't exist
    }
    fs.writeFileSync(PRODUCTS_BACKUP_PATH, dataStr, 'utf-8');
    console.log(`[Server] Persisted ${validatedProds.length} products to stored_products.json, src/data, & backup`);
  } catch (err) {
    console.error('[Server] Failed to save products to stored_products.json:', err);
  }
}

function loadStoredInquiries(): ConsultationRequest[] {
  try {
    if (fs.existsSync(INQUIRIES_FILE_PATH)) {
      const fileData = fs.readFileSync(INQUIRIES_FILE_PATH, 'utf-8');
      const parsed = JSON.parse(fileData);
      if (Array.isArray(parsed)) {
        return parsed;
      }
    }
  } catch (err) {
    console.warn('[Server] Failed to read stored_inquiries.json:', err);
  }
  return [];
}

function saveStoredInquiries(inqs: ConsultationRequest[]) {
  try {
    const dataStr = JSON.stringify(inqs, null, 2);
    fs.writeFileSync(INQUIRIES_FILE_PATH, dataStr, 'utf-8');
  } catch (err) {
    console.error('[Server] Failed to save inquiries:', err);
  }
}

function loadStoredReviews(): any[] {
  try {
    if (fs.existsSync(REVIEWS_FILE_PATH)) {
      const fileData = fs.readFileSync(REVIEWS_FILE_PATH, 'utf-8');
      const parsed = JSON.parse(fileData);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch (e) {
    // ignore
  }
  return INITIAL_REVIEWS;
}

function saveStoredReviews(reviews: any[]) {
  try {
    fs.writeFileSync(REVIEWS_FILE_PATH, JSON.stringify(reviews, null, 2), 'utf-8');
  } catch (e) {
    console.error('[Server] Failed to save reviews:', e);
  }
}

function loadStoredSettings(): any {
  try {
    if (fs.existsSync(SETTINGS_FILE_PATH)) {
      const fileData = fs.readFileSync(SETTINGS_FILE_PATH, 'utf-8');
      const parsed = JSON.parse(fileData);
      if (parsed && typeof parsed === 'object') return parsed;
    }
  } catch (e) {
    // ignore
  }
  return COMPANY_INFO;
}

function saveStoredSettings(settings: any) {
  try {
    fs.writeFileSync(SETTINGS_FILE_PATH, JSON.stringify(settings, null, 2), 'utf-8');
  } catch (e) {
    console.error('[Server] Failed to save settings:', e);
  }
}

interface StoredAnalytics {
  dailyStats: Record<string, DailyVisitorStat>;
  recentLogs: VisitorLog[];
  todaySessionIds: Record<string, string[]>;
  deviceCounts: { mobile: number; desktop: number; tablet: number };
  referrerCounts: Record<string, number>;
  pageViews: Record<string, number>;
  productViews: Record<string, { title: string; views: number }>;
}

function getInitialAnalytics(): StoredAnalytics {
  return {
    dailyStats: {},
    recentLogs: [],
    todaySessionIds: {},
    deviceCounts: { mobile: 0, desktop: 0, tablet: 0 },
    referrerCounts: {},
    pageViews: {},
    productViews: {}
  };
}

function loadStoredAnalytics(): StoredAnalytics {
  try {
    if (fs.existsSync(ANALYTICS_FILE_PATH)) {
      const fileData = fs.readFileSync(ANALYTICS_FILE_PATH, 'utf-8');
      const parsed = JSON.parse(fileData);
      if (parsed && typeof parsed === 'object' && parsed.dailyStats) {
        return parsed;
      }
    }
  } catch (e) {
    console.warn('[Server] Failed to read stored_analytics.json:', e);
  }
  return getInitialAnalytics();
}

function saveStoredAnalytics(data: StoredAnalytics) {
  try {
    fs.writeFileSync(ANALYTICS_FILE_PATH, JSON.stringify(data, null, 2), 'utf-8');
  } catch (e) {
    console.error('[Server] Failed to save analytics:', e);
  }
}

function getKSTDateInfo(d = new Date()): { dateStr: string; hour: number; yearMonth: string } {
  try {
    const formatter = new Intl.DateTimeFormat('ko-KR', {
      timeZone: 'Asia/Seoul',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      hour12: false
    });
    const parts = formatter.formatToParts(d);
    const y = parts.find(p => p.type === 'year')?.value || '2026';
    const m = parts.find(p => p.type === 'month')?.value || '01';
    const day = parts.find(p => p.type === 'day')?.value || '01';
    const h = parseInt(parts.find(p => p.type === 'hour')?.value || '0', 10);
    return { dateStr: `${y}-${m}-${day}`, hour: h, yearMonth: `${y}-${m}` };
  } catch (e) {
    const iso = d.toISOString();
    return { dateStr: iso.substring(0, 10), hour: d.getUTCHours(), yearMonth: iso.substring(0, 7) };
  }
}

// Live Exchange Rates Cache (하나은행·네이버 금융 매매기준율 기준)
let cachedRates = {
  USD: 1,
  KRW: 1338.19,
  VND: 26045.31,
  baseRateKRWPer100VND: 5.14,
  baseRateUSD: 1338.2,
  cashBuyRateKRWPer100VND: 5.74,
  cashBuyRateUSD: 1361.6,
  source: '하나은행·네이버 금융 고시 환율 (매매기준율 기준)'
};
let lastRateFetch = 0;

let products: Product[] = loadStoredProducts();
let inquiries: ConsultationRequest[] = loadStoredInquiries();
let reviews: any[] = loadStoredReviews();
let siteSettings: any = loadStoredSettings();
let analyticsData: StoredAnalytics = loadStoredAnalytics();
let lastDataSyncTimestamp = Date.now();

async function fetchLiveExchangeRates() {
  const now = Date.now();
  if (now - lastRateFetch < 600000 && lastRateFetch > 0) {
    return cachedRates;
  }
  try {
    const res = await fetch('https://open.er-api.com/v6/latest/USD');
    const data: any = await res.json();
    if (data && data.rates) {
      const baseKRW = data.rates.KRW || 1338.19;
      const baseVND = data.rates.VND || 26045.31;
      const base100VNDInKRW = Math.round(((baseKRW / baseVND) * 100) * 100) / 100;
      const baseUSD = Math.round(baseKRW * 10) / 10;
      // 현찰 살 때 스프레드 적용 (VND +11.8%, USD +1.75%)
      const cashBuy100VNDInKRW = Math.round(((baseKRW / baseVND) * 100 * 1.118) * 100) / 100;
      const cashBuyUSD = Math.round((baseKRW * 1.0175) * 10) / 10;

      cachedRates = {
        USD: 1,
        KRW: baseKRW,
        VND: baseVND,
        baseRateKRWPer100VND: base100VNDInKRW,
        baseRateUSD: baseUSD,
        cashBuyRateKRWPer100VND: cashBuy100VNDInKRW,
        cashBuyRateUSD: cashBuyUSD,
        source: '하나은행·네이버 금융 고시 환율 (매매기준율 기준)'
      };
      lastRateFetch = now;
    }
  } catch (err) {
    console.warn('Failed to fetch external exchange rate API, using cached rates');
  }
  return cachedRates;
}

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  app.use(express.json({ limit: '100mb' }));
  app.use(express.urlencoded({ limit: '100mb', extended: true }));

  // Serve static uploaded images and public images
  app.use('/uploads', express.static(UPLOADS_DIR));
  app.use('/images', express.static(path.join(process.cwd(), 'public/images')));

  // Register Server-Side Admin Authentication Routes (/api/admin/*)
  registerAdminAuthRoutes(app);

  // 0. Batch Upload Images (Admin only)
  app.post('/api/upload-images', requireAdminAuth, (req: Request, res: Response) => {
    try {
      const { images } = req.body;
      if (!Array.isArray(images) || images.length === 0) {
        return res.status(400).json({ success: false, error: 'No images provided' });
      }

      const savedUrls: string[] = [];
      const timestamp = Date.now();
      const resolvedUploadsDir = path.resolve(UPLOADS_DIR);

      images.forEach((item: any, idx: number) => {
        const rawData = typeof item === 'string' ? item : item.dataUrl;
        if (!rawData) return;

        if (rawData.startsWith('http://') || rawData.startsWith('https://') || rawData.startsWith('/uploads/')) {
          savedUrls.push(rawData);
          return;
        }

        const matches = rawData.match(/^data:image\/([a-zA-Z0-9\+\-\.]+);base64,(.+)$/is);
        if (!matches || matches.length < 3) {
          savedUrls.push(rawData);
          return;
        }

        let ext = matches[1].toLowerCase().replace('jpeg', 'jpg');
        if (!['jpg', 'png', 'webp', 'gif'].includes(ext)) ext = 'jpg';

        const buffer = Buffer.from(matches[2].trim(), 'base64');
        const filename = `photo_${timestamp}_${idx}_${Math.random().toString(36).substring(2, 8)}.${ext}`;
        const targetPath = path.resolve(resolvedUploadsDir, filename);
        if (!targetPath.startsWith(resolvedUploadsDir + path.sep)) {
          return;
        }

        fs.writeFileSync(targetPath, buffer);
        savedUrls.push(`/uploads/${filename}`);
      });

      res.json({
        success: true,
        count: savedUrls.length,
        urls: savedUrls
      });
    } catch (err: any) {
      console.error('[Server] Failed to upload images:', err);
      res.status(500).json({ success: false, error: '이미지 업로드 중 오류가 발생했습니다.' });
    }
  });

  // 0-B. Delete image (Admin only, strict path confinement)
  app.post('/api/delete-image', requireAdminAuth, (req: Request, res: Response) => {
    try {
      const { url } = req.body || {};
      if (url && typeof url === 'string' && url.startsWith('/uploads/')) {
        const filename = path.basename(url);
        const resolvedUploadsDir = path.resolve(UPLOADS_DIR);
        const filePath = path.resolve(resolvedUploadsDir, filename);
        if (filePath.startsWith(resolvedUploadsDir + path.sep) && fs.existsSync(filePath)) {
          fs.unlinkSync(filePath);
        }
      }
      res.json({ success: true });
    } catch (e: any) {
      res.status(500).json({ success: false, error: '이미지 삭제 중 오류가 발생했습니다.' });
    }
  });

  // 0-C. Live Exchange Rates
  app.get('/api/exchange-rates', async (req: Request, res: Response) => {
    const rates = await fetchLiveExchangeRates();
    const nowStr = new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' });
    res.json({
      success: true,
      rates,
      lastUpdated: nowStr
    });
  });

  // 0-D. Live Flight Arrival / Departure Info with Search Grounding
  app.get('/api/flights/live', async (req: Request, res: Response) => {
    try {
      const airport = ((req.query.airport as string) || 'DAD').toUpperCase();
      const type = (req.query.type === 'departure' ? 'departure' : 'arrival') as 'arrival' | 'departure';
      const refresh = req.query.refresh === 'true';

      const flightData = await fetchLiveFlightData(airport, type, refresh);
      res.setHeader('Cache-Control', 'public, max-age=60');
      res.json(flightData);
    } catch (err: any) {
      console.error('[Server] Failed to get live flight data:', err);
      res.status(500).json({ success: false, error: err.message });
    }
  });

  // 1. Get Products
  app.get('/api/products', (req: Request, res: Response) => {
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
    res.setHeader('Pragma', 'no-cache');
    res.setHeader('Expires', '0');
    products = loadStoredProducts();
    lastDataSyncTimestamp = Date.now();
    res.json({ success: true, count: products.length, products, lastUpdated: lastDataSyncTimestamp });
  });

  // 1-B. Unified Cross-Device Sync Endpoint (PC ↔ Mobile)
  app.get('/api/sync', (req: Request, res: Response) => {
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
    res.setHeader('Pragma', 'no-cache');
    res.setHeader('Expires', '0');
    products = loadStoredProducts();
    const isAdmin = isRequestAuthenticated(req);
    if (isAdmin) {
      inquiries = loadStoredInquiries();
    }
    lastDataSyncTimestamp = Date.now();
    res.json({
      success: true,
      timestamp: lastDataSyncTimestamp,
      productsCount: products.length,
      products,
      inquiriesCount: isAdmin ? inquiries.length : 0,
      inquiries: isAdmin ? inquiries : []
    });
  });

  // 2. Add Product (Admin only)
  app.post('/api/products', requireAdminAuth, (req: Request, res: Response) => {
    try {
      const newProduct: Product = {
        ...req.body,
        id: req.body.id || `prod-${Date.now()}`,
        createdAt: req.body.createdAt || new Date().toISOString()
      };
      products = [newProduct, ...products.filter(p => p.id !== newProduct.id)];
      saveStoredProducts(products);
      lastDataSyncTimestamp = Date.now();
      res.json({ success: true, product: newProduct });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message });
    }
  });

  // 3. Update or Upsert Product (Admin only)
  app.put('/api/products/:id', requireAdminAuth, (req: Request, res: Response) => {
    const { id } = req.params;
    const nowIso = new Date().toISOString();
    const index = products.findIndex(p => p.id === id);
    if (index === -1) {
      const newProduct: Product = {
        ...req.body,
        id,
        createdAt: req.body.createdAt || nowIso,
        updatedAt: req.body.updatedAt || nowIso
      };
      products = [newProduct, ...products];
      saveStoredProducts(products);
      lastDataSyncTimestamp = Date.now();
      return res.json({ success: true, product: newProduct });
    }
    products[index] = { 
      ...products[index], 
      ...req.body, 
      id, 
      updatedAt: req.body.updatedAt || nowIso 
    };
    saveStoredProducts(products);
    lastDataSyncTimestamp = Date.now();
    res.json({ success: true, product: products[index] });
  });

  // 4. Delete Product (Admin only)
  app.delete('/api/products/:id', requireAdminAuth, (req: Request, res: Response) => {
    const { id } = req.params;
    products = products.filter(p => p.id !== id);
    saveStoredProducts(products);
    lastDataSyncTimestamp = Date.now();
    res.json({ success: true, message: 'Product deleted' });
  });

  // 4-B. Clear All Products (Admin only)
  app.post('/api/products/clear', requireAdminAuth, (req: Request, res: Response) => {
    products = [];
    saveStoredProducts([]);
    lastDataSyncTimestamp = Date.now();
    res.json({ success: true, count: 0, products: [] });
  });

  // 4-C. Sync Products (Admin only - safely merge and save, protecting rich photo collections)
  app.post('/api/products/sync', requireAdminAuth, (req: Request, res: Response) => {
    try {
      const { products: newProducts } = req.body;
      if (Array.isArray(newProducts)) {
        if (newProducts.length === 0 && products.length > 0) {
          console.warn('[Server] Ignored sync with empty array to prevent data loss');
          return res.json({ success: true, count: products.length, products });
        }

        const serverMap = new Map<string, Product>();
        products.forEach(p => { if (p && p.id) serverMap.set(p.id, p); });

        const mergedList: Product[] = [];
        const seenIds = new Set<string>();

        newProducts.filter(isProductAllowed).forEach(rawIncoming => {
          const incoming = sanitizeProduct(rawIncoming);
          if (!incoming.id) return;
          seenIds.add(incoming.id);

          const existing = serverMap.get(incoming.id);
          if (existing) {
            // Respect incoming product updates directly
            const hasIncomingMain = Boolean(incoming.imageUrl && !['TEST_IMG', 'VILLA_PHOTO_DATA'].includes(incoming.imageUrl));
            const finalMainImg = hasIncomingMain ? incoming.imageUrl : existing.imageUrl;

            // Gallery images: if incoming has additionalImages array provided, accept it directly!
            // Only if incoming has completely empty additionalImages and no valid main image, retain existing
            const incomingHasPhotos = Array.isArray(incoming.additionalImages) && incoming.additionalImages.length > 0;
            const finalAdditional = (incomingHasPhotos || hasIncomingMain) 
              ? (Array.isArray(incoming.additionalImages) ? incoming.additionalImages : [])
              : (existing.additionalImages || []);

            const isTour = incoming.category !== '풀빌라' && incoming.category !== '골프투어';
            const finalPriceKRW = incoming.priceKRW !== undefined ? incoming.priceKRW : existing.priceKRW;
            const finalPriceVND = incoming.priceVND !== undefined ? incoming.priceVND : existing.priceVND;
            const finalCategory: Category = isTour ? '자유여행' : ((incoming.category || existing.category) as Category);

            mergedList.push({
              ...existing,
              ...incoming,
              category: finalCategory,
              priceKRW: finalPriceKRW,
              priceVND: finalPriceVND,
              imageUrl: finalMainImg,
              additionalImages: finalAdditional,
              galleryImages: finalAdditional,
              updatedAt: incoming.updatedAt || new Date().toISOString()
            });
          } else {
            const isTour = incoming.category !== '풀빌라' && incoming.category !== '골프투어';
            mergedList.push({
              ...incoming,
              category: (isTour ? '자유여행' : incoming.category) as Category,
              priceKRW: incoming.priceKRW || 0,
              priceVND: incoming.priceVND || 0
            });
          }
        });

        // Retain server products that weren't included in incoming payload
        serverMap.forEach((p, id) => {
          if (!seenIds.has(id) && isProductAllowed(p)) {
            mergedList.push(p);
          }
        });

        products = mergedList;
        saveStoredProducts(products);
        lastDataSyncTimestamp = Date.now();
        res.json({ success: true, count: products.length, products });
      } else {
        res.status(400).json({ success: false, error: 'products must be an array' });
      }
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message });
    }
  });

  // 4-D. Clear All Photos (Admin only)
  app.post('/api/products/clear-photos', requireAdminAuth, (req: Request, res: Response) => {
    products = products.map(p => ({
      ...p,
      imageUrl: '',
      additionalImages: []
    }));
    saveStoredProducts(products);
    lastDataSyncTimestamp = Date.now();
    res.json({ success: true, count: products.length, products });
  });

  // 5. Bulk Reset to Initial Seed Data (Admin only)
  app.post('/api/products/reset', requireAdminAuth, (req: Request, res: Response) => {
    products = [...SAMPLE_PRODUCTS];
    saveStoredProducts(products);
    lastDataSyncTimestamp = Date.now();
    res.json({ success: true, products });
  });

  // 7. Get Inquiries (Admin only — contains customer contact PII)
  app.get('/api/inquiries', requireAdminAuth, (req: Request, res: Response) => {
    inquiries = loadStoredInquiries();
    res.json({ success: true, inquiries });
  });

  // 8. Submit Inquiry (Public customer form)
  app.post('/api/inquiries', (req: Request, res: Response) => {
    try {
      const newInquiry: ConsultationRequest = {
        ...req.body,
        id: req.body.id || `inq-${Date.now()}`,
        status: 'pending',
        createdAt: req.body.createdAt || new Date().toISOString()
      };
      inquiries.unshift(newInquiry);
      saveStoredInquiries(inquiries);
      lastDataSyncTimestamp = Date.now();
      res.json({ success: true, inquiry: newInquiry });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message });
    }
  });

  // 9. Update Inquiry Status (Admin only)
  app.put('/api/inquiries/:id', requireAdminAuth, (req: Request, res: Response) => {
    const { id } = req.params;
    const { status } = req.body;
    const inq = inquiries.find(i => i.id === id);
    if (!inq) {
      return res.status(404).json({ success: false, error: 'Inquiry not found' });
    }
    inq.status = status;
    saveStoredInquiries(inquiries);
    lastDataSyncTimestamp = Date.now();
    res.json({ success: true, inquiry: inq });
  });

  // 9-B. Delete Inquiry (Admin only)
  app.delete('/api/inquiries/:id', requireAdminAuth, (req: Request, res: Response) => {
    const { id } = req.params;
    inquiries = inquiries.filter(i => i.id !== id);
    saveStoredInquiries(inquiries);
    res.json({ success: true });
  });

  // 10. Reviews API
  app.get('/api/reviews', (req: Request, res: Response) => {
    res.json({ success: true, reviews });
  });

  app.post('/api/reviews', (req: Request, res: Response) => {
    const newRev = { ...req.body, id: req.body.id || `rev-${Date.now()}` };
    reviews.unshift(newRev);
    saveStoredReviews(reviews);
    res.json({ success: true, review: newRev });
  });

  app.delete('/api/reviews/:id', requireAdminAuth, (req: Request, res: Response) => {
    reviews = reviews.filter(r => r.id !== req.params.id);
    saveStoredReviews(reviews);
    res.json({ success: true });
  });

  // 11. Settings API
  app.get('/api/settings', (req: Request, res: Response) => {
    res.json({ success: true, settings: siteSettings });
  });

  app.post('/api/settings', requireAdminAuth, (req: Request, res: Response) => {
    siteSettings = { ...siteSettings, ...req.body.settings };
    saveStoredSettings(siteSettings);
    res.json({ success: true, settings: siteSettings });
  });

  const safeMetricKey = (raw: unknown, fallback: string, maxLen = 120): string => {
    if (typeof raw !== 'string') return fallback;
    const trimmed = raw.trim().slice(0, maxLen);
    if (!trimmed || trimmed === '__proto__' || trimmed === 'constructor' || trimmed === 'prototype') {
      return fallback;
    }
    return trimmed;
  };

  // 12. Visitor Analytics - Record Hit
  app.post('/api/analytics/record', (req: Request, res: Response) => {
    try {
      const body = req.body || {};
      const allowedActions = new Set(['page_view', 'product_view', 'tab_change', 'kakao_click', 'phone_click', 'inquiry_submit']);
      const action = allowedActions.has(body.action) ? body.action : 'page_view';
      const page = safeMetricKey(body.page, '홈', 160);
      const productId = typeof body.productId === 'string' ? safeMetricKey(body.productId, '', 100) || undefined : undefined;
      const productTitle = typeof body.productTitle === 'string' ? safeMetricKey(body.productTitle, '', 160) || undefined : undefined;
      const device = body.device === 'mobile' || body.device === 'tablet' ? body.device : 'desktop';
      const browser = safeMetricKey(body.browser, 'Chrome', 60);
      const os = safeMetricKey(body.os, '기타', 40);
      const referrer = safeMetricKey(body.referrer, '직접 접속', 120);
      const sessionId = safeMetricKey(body.sessionId, `ses-${Date.now()}`, 80);

      const now = new Date();
      const { dateStr, hour } = getKSTDateInfo(now);

      // Client IP (masked for privacy)
      const rawIp = req.headers['x-forwarded-for'] || req.socket.remoteAddress || '127.0.0.1';
      const ip = typeof rawIp === 'string' ? rawIp.split(',')[0].trim() : '127.0.0.1';

      const logEntry: VisitorLog = {
        id: `log-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
        timestamp: now.toISOString(),
        date: dateStr,
        hour,
        page,
        action,
        productId,
        productTitle,
        device: device === 'mobile' || device === 'tablet' ? device : 'desktop',
        browser,
        os,
        referrer,
        sessionId,
        ip: ip.replace(/(\d+)\.(\d+)\.(\d+)\.(\d+)/, '$1.$2.***.$4')
      };

      // 1. Update Daily Stats
      if (!analyticsData.dailyStats[dateStr]) {
        analyticsData.dailyStats[dateStr] = {
          date: dateStr,
          uv: 0,
          pv: 0,
          kakaoClicks: 0,
          phoneClicks: 0,
          inquiries: 0
        };
      }
      const dayStat = analyticsData.dailyStats[dateStr];

      // Check UV (Unique session for the day)
      if (!analyticsData.todaySessionIds[dateStr]) {
        analyticsData.todaySessionIds[dateStr] = [];
      }
      if (!analyticsData.todaySessionIds[dateStr].includes(sessionId)) {
        analyticsData.todaySessionIds[dateStr].push(sessionId);
        dayStat.uv += 1;
      }

      if (action === 'page_view' || action === 'product_view' || action === 'tab_change') {
        dayStat.pv += 1;
      } else if (action === 'kakao_click') {
        dayStat.kakaoClicks += 1;
      } else if (action === 'phone_click') {
        dayStat.phoneClicks += 1;
      } else if (action === 'inquiry_submit') {
        dayStat.inquiries += 1;
      }

      // 2. Device Breakdown
      const devKey = (device === 'mobile' || device === 'tablet' ? device : 'desktop') as 'mobile' | 'desktop' | 'tablet';
      analyticsData.deviceCounts[devKey] = (analyticsData.deviceCounts[devKey] || 0) + 1;

      // 3. Referrer Breakdown
      const refKey = referrer || '직접 접속';
      analyticsData.referrerCounts[refKey] = (analyticsData.referrerCounts[refKey] || 0) + 1;

      // 4. Page Views
      if (page) {
        analyticsData.pageViews[page] = (analyticsData.pageViews[page] || 0) + 1;
      }

      // 5. Product Views
      if (productId && productTitle) {
        if (!analyticsData.productViews[productId]) {
          analyticsData.productViews[productId] = { title: productTitle, views: 0 };
        }
        analyticsData.productViews[productId].views += 1;
      }

      // 6. Append to Recent Logs (keep last 300)
      analyticsData.recentLogs.unshift(logEntry);
      if (analyticsData.recentLogs.length > 300) {
        analyticsData.recentLogs = analyticsData.recentLogs.slice(0, 300);
      }

      // Keep only last 60 days of session IDs to save memory
      const allDateKeys = Object.keys(analyticsData.todaySessionIds);
      if (allDateKeys.length > 60) {
        allDateKeys.slice(0, allDateKeys.length - 60).forEach(oldKey => {
          delete analyticsData.todaySessionIds[oldKey];
        });
      }

      saveStoredAnalytics(analyticsData);
      res.json({ success: true });
    } catch (e: any) {
      res.status(500).json({ success: false, error: e.message });
    }
  });

  // 14. Visitor Analytics - Get Summary Dashboard Data
  app.get('/api/analytics/stats', (req: Request, res: Response) => {
    try {
      const now = new Date();
      const { dateStr: todayStr, yearMonth: thisMonthStr } = getKSTDateInfo(now);
      
      const yesterday = new Date(now.getTime() - 86400000);
      const { dateStr: yesterdayStr } = getKSTDateInfo(yesterday);

      const todayStat = analyticsData.dailyStats[todayStr] || { date: todayStr, uv: 0, pv: 0, kakaoClicks: 0, phoneClicks: 0, inquiries: 0 };
      const yesterdayStat = analyticsData.dailyStats[yesterdayStr] || { date: yesterdayStr, uv: 0, pv: 0, kakaoClicks: 0, phoneClicks: 0, inquiries: 0 };

      // Calculate totals
      let totalUV = 0;
      let totalPV = 0;
      let totalKakaoClicks = 0;
      let totalPhoneClicks = 0;
      let totalInquiries = 0;
      let thisMonthUV = 0;

      Object.entries(analyticsData.dailyStats).forEach(([dStr, stat]) => {
        totalUV += stat.uv || 0;
        totalPV += stat.pv || 0;
        totalKakaoClicks += stat.kakaoClicks || 0;
        totalPhoneClicks += stat.phoneClicks || 0;
        totalInquiries += stat.inquiries || 0;

        if (dStr.startsWith(thisMonthStr)) {
          thisMonthUV += stat.uv || 0;
        }
      });

      // Today's hourly distribution (0 - 23)
      const hourlyDistribution = new Array(24).fill(0);
      analyticsData.recentLogs.forEach(log => {
        if (log.date === todayStr && log.hour >= 0 && log.hour < 24) {
          hourlyDistribution[log.hour] += 1;
        }
      });

      // Sort daily stats (last 30 days)
      const dailyStatsArray: DailyVisitorStat[] = Object.values(analyticsData.dailyStats)
        .sort((a, b) => a.date.localeCompare(b.date))
        .slice(-30);

      // Top 10 popular pages
      const popularPages = Object.entries(analyticsData.pageViews)
        .map(([page, views]) => ({ page, views }))
        .sort((a, b) => b.views - a.views)
        .slice(0, 10);

      // Top 10 popular products
      const popularProducts = Object.entries(analyticsData.productViews)
        .map(([productId, info]) => ({ productId, title: info.title, views: info.views }))
        .sort((a, b) => b.views - a.views)
        .slice(0, 10);

      const isAdmin = isRequestAuthenticated(req);
      res.setHeader('Cache-Control', 'no-store');

      const summary: AnalyticsSummary = {
        todayUV: todayStat.uv,
        todayPV: todayStat.pv,
        yesterdayUV: yesterdayStat.uv,
        yesterdayPV: yesterdayStat.pv,
        thisMonthUV: thisMonthUV || todayStat.uv,
        totalUV: Math.max(totalUV, todayStat.uv),
        totalPV: Math.max(totalPV, todayStat.pv),
        totalKakaoClicks,
        totalPhoneClicks,
        totalInquiries,
        dailyStats: isAdmin ? dailyStatsArray : [],
        hourlyDistribution: isAdmin ? hourlyDistribution : new Array(24).fill(0),
        deviceBreakdown: isAdmin ? analyticsData.deviceCounts : { mobile: 0, desktop: 0, tablet: 0 },
        referrerBreakdown: isAdmin ? analyticsData.referrerCounts : {},
        popularPages: isAdmin ? popularPages : [],
        popularProducts: isAdmin ? popularProducts : [],
        recentLogs: isAdmin ? analyticsData.recentLogs.slice(0, 50) : []
      };

      res.json({ success: true, summary });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message });
    }
  });

  // 15. Reset Analytics (Admin only)
  app.post('/api/analytics/reset', requireAdminAuth, (req: Request, res: Response) => {
    analyticsData = getInitialAnalytics();
    saveStoredAnalytics(analyticsData);
    res.json({ success: true, message: 'Analytics reset successfully' });
  });

  // Vite Middleware in Dev, Static serving in Production
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(['/_worker.js', '/_routes.json', '/server.cjs', '/server.cjs.map'], (_req: Request, res: Response) => {
      res.status(404).end();
    });
    app.use(express.static(distPath));
    app.get('*', (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Xin Chao Tour Server listening on http://localhost:${PORT}`);
  });
}

startServer();
