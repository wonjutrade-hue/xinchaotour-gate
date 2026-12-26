import express, { Request, Response } from 'express';
import { INITIAL_PRODUCTS } from '../src/data/seedProducts.js';
import { Product, ConsultationRequest, VisitorLog, DailyVisitorStat, AnalyticsSummary } from '../src/types.js';
import { fetchLiveFlightData } from '../src/services/flightBackend.js';
import { registerAdminAuthRoutes, requireAdminAuth, isRequestAuthenticated } from '../src/lib/serverAdminAuth.js';

let products: Product[] = [];
let inquiries: ConsultationRequest[] = [];
let analyticsLogs: VisitorLog[] = [];
let analyticsDailyStats: Record<string, DailyVisitorStat> = {};
let analyticsSessions: Record<string, string[]> = {};
let analyticsDevices = { mobile: 0, desktop: 0, tablet: 0 };
let analyticsReferrers: Record<string, number> = {};
let analyticsPageViews: Record<string, number> = {};
let analyticsProductViews: Record<string, { title: string; views: number }> = {};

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
  } catch {
    const iso = d.toISOString();
    return { dateStr: iso.substring(0, 10), hour: d.getUTCHours(), yearMonth: iso.substring(0, 7) };
  }
}

const app = express();
app.use(express.json({ limit: '10mb' }));
registerAdminAuthRoutes(app);

app.get('/api/exchange-rates', async (req: Request, res: Response) => {
  try {
    const resExp = await fetch('https://open.er-api.com/v6/latest/USD');
    const data: any = await resExp.json();
    const baseKRW = data?.rates?.KRW || 1338.19;
    const baseVND = data?.rates?.VND || 26045.31;
    const baseRateKRWPer100VND = Math.round(((baseKRW / baseVND) * 100) * 100) / 100;
    const baseRateUSD = Math.round(baseKRW * 10) / 10;
    const cashBuyRateKRWPer100VND = Math.round(((baseKRW / baseVND) * 100 * 1.118) * 100) / 100;
    const cashBuyRateUSD = Math.round((baseKRW * 1.0175) * 10) / 10;
    const rates = {
      USD: 1,
      KRW: baseKRW,
      VND: baseVND,
      baseRateKRWPer100VND,
      baseRateUSD,
      cashBuyRateKRWPer100VND,
      cashBuyRateUSD,
      source: '하나은행·네이버 금융 고시 환율 (매매기준율 기준)'
    };
    const nowStr = new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' });
    res.json({ success: true, rates, source: rates.source, lastUpdated: nowStr });
  } catch (err) {
    res.json({
      success: true,
      rates: {
        USD: 1,
        KRW: 1338.19,
        VND: 26045.31,
        baseRateKRWPer100VND: 5.14,
        baseRateUSD: 1338.2,
        cashBuyRateKRWPer100VND: 5.74,
        cashBuyRateUSD: 1361.6,
        source: '하나은행·네이버 금융 고시 환율 (매매기준율 기준)'
      },
      source: '하나은행·네이버 금융 고시 환율 (매매기준율 기준)',
      lastUpdated: '12:00'
    });
  }
});

app.get('/api/flights/live', async (req: Request, res: Response) => {
  try {
    const airport = ((req.query.airport as string) || 'DAD').toUpperCase();
    const type = (req.query.type === 'departure' ? 'departure' : 'arrival') as 'arrival' | 'departure';
    const refresh = req.query.refresh === 'true';

    const flightData = await fetchLiveFlightData(airport, type, refresh);
    res.setHeader('Cache-Control', 'public, max-age=60');
    res.json(flightData);
  } catch (err: any) {
    console.error('[Vercel API] Failed to get live flight data:', err);
    res.status(500).json({ success: false, error: err.message });
  }
});

app.get('/api/products', (req: Request, res: Response) => {
  res.json({ success: true, count: products.length, products });
});

app.get('/api/sync', (req: Request, res: Response) => {
  const isAdmin = isRequestAuthenticated(req);
  res.json({
    success: true,
    productsCount: products.length,
    products,
    inquiriesCount: isAdmin ? inquiries.length : 0,
    inquiries: isAdmin ? inquiries : []
  });
});

app.post('/api/products/sync', requireAdminAuth, (req: Request, res: Response) => {
  try {
    const { products: newProducts } = req.body;
    if (Array.isArray(newProducts)) {
      products = newProducts
        .filter((item: Product) => item && item.id && !item.id.startsWith('prod-central-alotravel-'))
        .map((item: Product & { costBreakdown?: unknown }) => {
          const clean = { ...item };
          delete clean.costBreakdown;
          if (clean.priceVND > 0) {
            clean.priceKRW = Math.round(((clean.priceVND / 100) * 5.14) / 1000) * 1000;
          }
          return clean;
        });
      res.json({ success: true, count: products.length, products });
    } else {
      res.status(400).json({ success: false, error: 'products must be an array' });
    }
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.post('/api/upload-images', requireAdminAuth, (req: Request, res: Response) => {
  try {
    const { images } = req.body;
    if (!images || !Array.isArray(images)) {
      return res.status(400).json({ success: false, error: 'images array required' });
    }
    res.json({
      success: true,
      count: images.length,
      urls: images
    });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.post('/api/delete-image', requireAdminAuth, (req: Request, res: Response) => {
  res.json({ success: true });
});

app.post('/api/products/clear', requireAdminAuth, (req: Request, res: Response) => {
  products = [];
  res.json({ success: true, count: 0, products: [] });
});

app.post('/api/products/clear-photos', requireAdminAuth, (req: Request, res: Response) => {
  products = products.map(p => ({
    ...p,
    imageUrl: '',
    additionalImages: []
  }));
  res.json({ success: true, count: products.length, products });
});

app.post('/api/products', requireAdminAuth, (req: Request, res: Response) => {
  try {
    const newProduct: Product = {
      ...req.body,
      id: `prod-${Date.now()}`,
      createdAt: new Date().toISOString()
    };
    products.unshift(newProduct);
    res.json({ success: true, product: newProduct });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.put('/api/products/:id', requireAdminAuth, (req: Request, res: Response) => {
  const { id } = req.params;
  const index = products.findIndex(p => p.id === id);
  if (index === -1) {
    return res.status(404).json({ success: false, error: 'Product not found' });
  }
  products[index] = { ...products[index], ...req.body };
  res.json({ success: true, product: products[index] });
});

app.delete('/api/products/:id', requireAdminAuth, (req: Request, res: Response) => {
  const { id } = req.params;
  products = products.filter(p => p.id !== id);
  res.json({ success: true, message: 'Product deleted' });
});

app.post('/api/products/reset', requireAdminAuth, (req: Request, res: Response) => {
  products = [];
  res.json({ success: true, products: [] });
});

app.get('/api/inquiries', requireAdminAuth, (req: Request, res: Response) => {
  res.json({ success: true, inquiries });
});

app.post('/api/inquiries', (req: Request, res: Response) => {
  try {
    const newInquiry: ConsultationRequest = {
      ...req.body,
      id: `inq-${Date.now()}`,
      status: 'pending',
      createdAt: new Date().toISOString()
    };
    inquiries.unshift(newInquiry);
    res.json({ success: true, inquiry: newInquiry });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

function safeMetricKey(raw: unknown, fallback: string, maxLen = 120): string {
  if (typeof raw !== 'string') return fallback;
  const trimmed = raw.trim().slice(0, maxLen);
  if (!trimmed || trimmed === '__proto__' || trimmed === 'constructor' || trimmed === 'prototype') {
    return fallback;
  }
  return trimmed;
}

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
      sessionId
    };

    if (!analyticsDailyStats[dateStr]) {
      analyticsDailyStats[dateStr] = { date: dateStr, uv: 0, pv: 0, kakaoClicks: 0, phoneClicks: 0, inquiries: 0 };
    }
    const dayStat = analyticsDailyStats[dateStr];

    if (!analyticsSessions[dateStr]) {
      analyticsSessions[dateStr] = [];
    }
    if (!analyticsSessions[dateStr].includes(sessionId)) {
      analyticsSessions[dateStr].push(sessionId);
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

    const devKey = (device === 'mobile' || device === 'tablet' ? device : 'desktop') as 'mobile' | 'desktop' | 'tablet';
    analyticsDevices[devKey] = (analyticsDevices[devKey] || 0) + 1;

    analyticsReferrers[referrer || '직접 접속'] = (analyticsReferrers[referrer || '직접 접속'] || 0) + 1;
    if (page) analyticsPageViews[page] = (analyticsPageViews[page] || 0) + 1;
    if (productId && productTitle) {
      if (!analyticsProductViews[productId]) analyticsProductViews[productId] = { title: productTitle, views: 0 };
      analyticsProductViews[productId].views += 1;
    }

    analyticsLogs.unshift(logEntry);
    if (analyticsLogs.length > 300) analyticsLogs = analyticsLogs.slice(0, 300);

    res.json({ success: true });
  } catch (e: any) {
    res.status(500).json({ success: false, error: e.message });
  }
});

app.get('/api/analytics/stats', (req: Request, res: Response) => {
  try {
    const now = new Date();
    const { dateStr: todayStr, yearMonth: thisMonthStr } = getKSTDateInfo(now);
    const yesterday = new Date(now.getTime() - 86400000);
    const { dateStr: yesterdayStr } = getKSTDateInfo(yesterday);

    const todayStat = analyticsDailyStats[todayStr] || { date: todayStr, uv: 0, pv: 0, kakaoClicks: 0, phoneClicks: 0, inquiries: 0 };
    const yesterdayStat = analyticsDailyStats[yesterdayStr] || { date: yesterdayStr, uv: 0, pv: 0, kakaoClicks: 0, phoneClicks: 0, inquiries: 0 };

    let totalUV = 0, totalPV = 0, totalKakao = 0, totalPhone = 0, totalInq = 0, thisMonthUV = 0;
    Object.entries(analyticsDailyStats).forEach(([dStr, stat]) => {
      totalUV += stat.uv || 0;
      totalPV += stat.pv || 0;
      totalKakao += stat.kakaoClicks || 0;
      totalPhone += stat.phoneClicks || 0;
      totalInq += stat.inquiries || 0;
      if (dStr.startsWith(thisMonthStr)) thisMonthUV += stat.uv || 0;
    });

    const hourlyDistribution = new Array(24).fill(0);
    analyticsLogs.forEach(log => {
      if (log.date === todayStr && log.hour >= 0 && log.hour < 24) {
        hourlyDistribution[log.hour] += 1;
      }
    });

    const dailyStatsArray: DailyVisitorStat[] = Object.values(analyticsDailyStats)
      .sort((a, b) => a.date.localeCompare(b.date))
      .slice(-30);

    const popularPages = Object.entries(analyticsPageViews)
      .map(([page, views]) => ({ page, views }))
      .sort((a, b) => b.views - a.views)
      .slice(0, 10);

    const popularProducts = Object.entries(analyticsProductViews)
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
      totalKakaoClicks: totalKakao,
      totalPhoneClicks: totalPhone,
      totalInquiries: totalInq,
      dailyStats: isAdmin ? dailyStatsArray : [],
      hourlyDistribution: isAdmin ? hourlyDistribution : new Array(24).fill(0),
      deviceBreakdown: isAdmin ? analyticsDevices : { mobile: 0, desktop: 0, tablet: 0 },
      referrerBreakdown: isAdmin ? analyticsReferrers : {},
      popularPages: isAdmin ? popularPages : [],
      popularProducts: isAdmin ? popularProducts : [],
      recentLogs: isAdmin ? analyticsLogs.slice(0, 50) : []
    };

    res.json({ success: true, summary });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.post('/api/analytics/reset', requireAdminAuth, (req: Request, res: Response) => {
  analyticsLogs = [];
  analyticsDailyStats = {};
  analyticsSessions = {};
  analyticsDevices = { mobile: 0, desktop: 0, tablet: 0 };
  analyticsReferrers = {};
  analyticsPageViews = {};
  analyticsProductViews = {};
  res.json({ success: true });
});

export default app;
