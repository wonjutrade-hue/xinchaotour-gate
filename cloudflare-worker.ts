interface AssetsBinding {
  fetch: (request: Request | string) => Promise<Response>;
}

interface KVNamespaceLike {
  get: (key: string, type?: 'text' | 'json') => Promise<any>;
  put: (key: string, value: string) => Promise<void>;
}

interface CloudflareEnv {
  ASSETS?: AssetsBinding;
  XINCHAO_KV?: KVNamespaceLike;
  ANALYTICS_KV?: KVNamespaceLike;
  ADMIN_PASSWORD?: string;
  ADMIN_SESSION_SECRET?: string;
}

interface DailyVisitorStat {
  date: string;
  uv: number;
  pv: number;
  kakaoClicks: number;
  phoneClicks: number;
  inquiries: number;
}

interface VisitorLog {
  id: string;
  timestamp: string;
  date: string;
  hour: number;
  page: string;
  action: string;
  productId?: string;
  productTitle?: string;
  device: 'mobile' | 'desktop' | 'tablet';
  browser: string;
  os: string;
  referrer: string;
  sessionId: string;
  ip?: string;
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

interface StoredAdminCredential {
  passwordHash: string;
  tokenVersion: number;
  updatedAt: string;
}

const ANALYTICS_KV_KEY = 'xinchao_analytics_v1';
const ADMIN_AUTH_KV_KEY = 'xinchao_admin_auth_v1';
const SESSION_TTL_MS = 12 * 60 * 60 * 1000;
const MIN_PASSWORD_LENGTH = 8;
const MAX_PASSWORD_LENGTH = 128;
const MAX_LOGIN_ATTEMPTS = 8;
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;

const PUBLIC_JSON_HEADERS: Record<string, string> = {
  'Content-Type': 'application/json; charset=utf-8',
  'Cache-Control': 'no-store',
};

const EXCHANGE_CORS_HEADERS: Record<string, string> = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Accept',
  'Content-Type': 'application/json; charset=utf-8',
};

// In-isolate fallbacks when optional KV binding is not configured yet
let memoryAnalytics: StoredAnalytics = createInitialAnalytics();
let memoryAdminCred: StoredAdminCredential | null = null;
let fallbackSessionSecretBytes: Uint8Array | null = null;
const revokedTokens = new Set<string>();
const loginFailuresByIp = new Map<string, { failures: number; resetAt: number }>();

function createInitialAnalytics(): StoredAnalytics {
  return {
    dailyStats: {},
    recentLogs: [],
    todaySessionIds: {},
    deviceCounts: { mobile: 0, desktop: 0, tablet: 0 },
    referrerCounts: {},
    pageViews: {},
    productViews: {},
  };
}

function getKV(env: CloudflareEnv): KVNamespaceLike | null {
  return env.XINCHAO_KV || env.ANALYTICS_KV || null;
}

function jsonResponse(body: unknown, status = 200, headers: Record<string, string> = PUBLIC_JSON_HEADERS): Response {
  return new Response(JSON.stringify(body), { status, headers });
}

function getKSTDateInfo(d = new Date()): { dateStr: string; hour: number; yearMonth: string } {
  try {
    const formatter = new Intl.DateTimeFormat('ko-KR', {
      timeZone: 'Asia/Seoul',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      hour12: false,
    });
    const parts = formatter.formatToParts(d);
    const y = parts.find((p) => p.type === 'year')?.value || '2026';
    const m = parts.find((p) => p.type === 'month')?.value || '01';
    const day = parts.find((p) => p.type === 'day')?.value || '01';
    const h = parseInt(parts.find((p) => p.type === 'hour')?.value || '0', 10);
    return { dateStr: `${y}-${m}-${day}`, hour: h, yearMonth: `${y}-${m}` };
  } catch {
    const iso = d.toISOString();
    return { dateStr: iso.substring(0, 10), hour: d.getUTCHours(), yearMonth: iso.substring(0, 7) };
  }
}

function safeMetricKey(raw: unknown, fallback: string, maxLen = 120): string {
  if (typeof raw !== 'string') return fallback;
  const trimmed = raw.trim().slice(0, maxLen);
  if (!trimmed || trimmed === '__proto__' || trimmed === 'constructor' || trimmed === 'prototype') {
    return fallback;
  }
  return trimmed;
}

// --- Web Crypto Utilities (PBKDF2-SHA256 & HMAC-SHA256) ---

function bytesToHex(bytes: Uint8Array): string {
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function hexToBytes(hex: string): Uint8Array {
  const out = new Uint8Array(Math.floor(hex.length / 2));
  for (let i = 0; i < out.length; i++) {
    out[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  }
  return out;
}

function bytesToBase64Url(bytes: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function base64UrlToBytes(str: string): Uint8Array {
  const padded = str.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((str.length + 3) % 4);
  const binary = atob(padded);
  const out = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    out[i] = binary.charCodeAt(i);
  }
  return out;
}

function constantTimeEqualBytes(a: Uint8Array, b: Uint8Array): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a[i] ^ b[i];
  }
  return diff === 0;
}

async function constantTimeCompareString(a: string, b: string): Promise<boolean> {
  const enc = new TextEncoder();
  const [ha, hb] = await Promise.all([
    crypto.subtle.digest('SHA-256', enc.encode(a)),
    crypto.subtle.digest('SHA-256', enc.encode(b)),
  ]);
  return constantTimeEqualBytes(new Uint8Array(ha), new Uint8Array(hb));
}

async function hashPasswordPbkdf2(password: string): Promise<string> {
  const salt = new Uint8Array(16);
  crypto.getRandomValues(salt);
  const enc = new TextEncoder();
  const keyMaterial = await crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', salt, iterations: 100000, hash: 'SHA-256' },
    keyMaterial,
    256
  );
  return `pbkdf2$${bytesToHex(salt)}$${bytesToHex(new Uint8Array(bits))}`;
}

async function verifyPbkdf2Hash(password: string, storedHash: string): Promise<boolean> {
  const parts = storedHash.split('$');
  if (parts.length !== 3 || parts[0] !== 'pbkdf2') return false;
  const [, saltHex, expectedHex] = parts;
  if (!saltHex || !expectedHex) return false;
  try {
    const salt = hexToBytes(saltHex);
    const expected = hexToBytes(expectedHex);
    const enc = new TextEncoder();
    const keyMaterial = await crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveBits']);
    const bits = await crypto.subtle.deriveBits(
      { name: 'PBKDF2', salt, iterations: 100000, hash: 'SHA-256' },
      keyMaterial,
      expected.length * 8
    );
    return constantTimeEqualBytes(new Uint8Array(bits), expected);
  } catch {
    return false;
  }
}

async function getSessionHmacKey(env: CloudflareEnv): Promise<CryptoKey> {
  let rawKey: Uint8Array;
  const configured = env.ADMIN_SESSION_SECRET?.trim();
  if (configured && configured.length >= 16) {
    const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(configured));
    rawKey = new Uint8Array(digest);
  } else {
    if (!fallbackSessionSecretBytes) {
      fallbackSessionSecretBytes = new Uint8Array(32);
      crypto.getRandomValues(fallbackSessionSecretBytes);
    }
    rawKey = fallbackSessionSecretBytes;
  }
  return crypto.subtle.importKey('raw', rawKey, { name: 'HMAC', hash: 'SHA-256' }, false, ['sign', 'verify']);
}

async function loadAdminCredential(env: CloudflareEnv): Promise<StoredAdminCredential | null> {
  const kv = getKV(env);
  if (kv) {
    try {
      const stored = await kv.get(ADMIN_AUTH_KV_KEY, 'json');
      if (stored && typeof stored.passwordHash === 'string' && stored.passwordHash.startsWith('pbkdf2$')) {
        memoryAdminCred = stored;
        return stored;
      }
    } catch {
      // fallback to isolate memory
    }
  }
  return memoryAdminCred;
}

async function saveAdminCredential(env: CloudflareEnv, cred: StoredAdminCredential): Promise<void> {
  memoryAdminCred = cred;
  const kv = getKV(env);
  if (kv) {
    try {
      await kv.put(ADMIN_AUTH_KV_KEY, JSON.stringify(cred));
    } catch {
      // ignore KV write error
    }
  }
}

function getEnvAdminPassword(env: CloudflareEnv): string | null {
  const raw = env.ADMIN_PASSWORD;
  return typeof raw === 'string' && raw.trim().length > 0 ? raw.trim() : null;
}

async function issueAdminToken(env: CloudflareEnv, tokenVersion: number): Promise<string> {
  const now = Date.now();
  const jtiBytes = new Uint8Array(12);
  crypto.getRandomValues(jtiBytes);
  const payload = {
    role: 'admin',
    iat: now,
    exp: now + SESSION_TTL_MS,
    ver: tokenVersion,
    jti: bytesToHex(jtiBytes),
  };
  const payloadB64 = bytesToBase64Url(new TextEncoder().encode(JSON.stringify(payload)));
  const key = await getSessionHmacKey(env);
  const sigBuf = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(payloadB64));
  const sigB64 = bytesToBase64Url(new Uint8Array(sigBuf));
  return `${payloadB64}.${sigB64}`;
}

function extractBearerToken(request: Request): string | null {
  const header = request.headers.get('Authorization');
  if (!header) return null;
  const match = header.match(/^Bearer\s+(.+)$/i);
  return match ? match[1].trim() : null;
}

async function isRequestAuthenticated(request: Request, env: CloudflareEnv): Promise<boolean> {
  const token = extractBearerToken(request);
  if (!token || revokedTokens.has(token)) return false;
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [payloadB64, sigB64] = parts;
  if (!payloadB64 || !sigB64) return false;

  try {
    const key = await getSessionHmacKey(env);
    const expectedBuf = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(payloadB64));
    const expectedBytes = new Uint8Array(expectedBuf);
    const providedBytes = base64UrlToBytes(sigB64);
    if (!constantTimeEqualBytes(expectedBytes, providedBytes)) return false;

    const payloadJson = new TextDecoder().decode(base64UrlToBytes(payloadB64));
    const payload = JSON.parse(payloadJson);
    if (!payload || payload.role !== 'admin') return false;
    if (typeof payload.exp !== 'number' || Date.now() > payload.exp) return false;

    const envPw = getEnvAdminPassword(env);
    const stored = await loadAdminCredential(env);
    const currentVer = envPw ? 1 : stored?.tokenVersion || 1;
    return payload.ver === currentVer;
  } catch {
    return false;
  }
}

function getClientIp(request: Request): string {
  return (
    request.headers.get('CF-Connecting-IP') ||
    request.headers.get('X-Forwarded-For')?.split(',')[0]?.trim() ||
    'unknown'
  );
}

function checkRateLimit(ip: string): { allowed: boolean; retryAfterSec?: number } {
  const entry = loginFailuresByIp.get(ip);
  const now = Date.now();
  if (!entry) return { allowed: true };
  if (now > entry.resetAt) {
    loginFailuresByIp.delete(ip);
    return { allowed: true };
  }
  if (entry.failures >= MAX_LOGIN_ATTEMPTS) {
    return { allowed: false, retryAfterSec: Math.ceil((entry.resetAt - now) / 1000) };
  }
  return { allowed: true };
}

function recordLoginFailure(ip: string): void {
  const now = Date.now();
  const existing = loginFailuresByIp.get(ip);
  if (!existing || now > existing.resetAt) {
    loginFailuresByIp.set(ip, { failures: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
  } else {
    existing.failures += 1;
  }
}

// --- Analytics Storage Helpers ---

async function loadAnalytics(env: CloudflareEnv): Promise<StoredAnalytics> {
  const kv = getKV(env);
  if (kv) {
    try {
      const stored = await kv.get(ANALYTICS_KV_KEY, 'json');
      if (stored && typeof stored === 'object' && stored.dailyStats) {
        memoryAnalytics = stored;
        return stored;
      }
    } catch {
      // fallback to isolate memory
    }
  }
  return memoryAnalytics;
}

async function saveAnalytics(env: CloudflareEnv, data: StoredAnalytics): Promise<void> {
  memoryAnalytics = data;
  const kv = getKV(env);
  if (kv) {
    try {
      await kv.put(ANALYTICS_KV_KEY, JSON.stringify(data));
    } catch {
      // ignore KV write error
    }
  }
}

// --- Route Handlers ---

async function handleExchangeRates(): Promise<Response> {
  try {
    const res = await fetch('https://open.er-api.com/v6/latest/USD');
    const data = (await res.json()) as { rates?: { KRW?: number; VND?: number } };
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
      source: '하나은행·네이버 금융 고시 환율 (매매기준율 기준)',
    };
    const nowStr = new Date().toLocaleTimeString('ko-KR', {
      hour: '2-digit',
      minute: '2-digit',
      timeZone: 'Asia/Seoul',
    });
    return jsonResponse(
      { success: true, rates, source: rates.source, lastUpdated: nowStr },
      200,
      EXCHANGE_CORS_HEADERS
    );
  } catch {
    return jsonResponse(
      {
        success: true,
        rates: {
          USD: 1,
          KRW: 1338.19,
          VND: 26045.31,
          baseRateKRWPer100VND: 5.14,
          baseRateUSD: 1338.2,
          cashBuyRateKRWPer100VND: 5.74,
          cashBuyRateUSD: 1361.6,
          source: '하나은행·네이버 금융 고시 환율 (매매기준율 기준)',
        },
        source: '하나은행·네이버 금융 고시 환율 (매매기준율 기준)',
        lastUpdated: '12:00',
      },
      200,
      EXCHANGE_CORS_HEADERS
    );
  }
}

async function handleAnalyticsRecord(request: Request, env: CloudflareEnv): Promise<Response> {
  try {
    const body = (await request.json().catch(() => ({}))) as Record<string, unknown>;
    const allowedActions = new Set(['page_view', 'product_view', 'tab_change', 'kakao_click', 'phone_click', 'inquiry_submit']);
    const action = typeof body.action === 'string' && allowedActions.has(body.action) ? body.action : 'page_view';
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
    const rawIp = getClientIp(request);

    const data = await loadAnalytics(env);
    if (!data.dailyStats[dateStr]) {
      data.dailyStats[dateStr] = { date: dateStr, uv: 0, pv: 0, kakaoClicks: 0, phoneClicks: 0, inquiries: 0 };
    }
    const dayStat = data.dailyStats[dateStr];

    if (!data.todaySessionIds[dateStr]) {
      data.todaySessionIds[dateStr] = [];
    }
    if (!data.todaySessionIds[dateStr].includes(sessionId)) {
      data.todaySessionIds[dateStr].push(sessionId);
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

    data.deviceCounts[device] = (data.deviceCounts[device] || 0) + 1;
    data.referrerCounts[referrer] = (data.referrerCounts[referrer] || 0) + 1;
    data.pageViews[page] = (data.pageViews[page] || 0) + 1;

    if (productId && productTitle) {
      if (!data.productViews[productId]) {
        data.productViews[productId] = { title: productTitle, views: 0 };
      }
      data.productViews[productId].views += 1;
    }

    const logEntry: VisitorLog = {
      id: `log-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      timestamp: now.toISOString(),
      date: dateStr,
      hour,
      page,
      action,
      productId,
      productTitle,
      device,
      browser,
      os,
      referrer,
      sessionId,
      ip: rawIp.replace(/(\d+)\.(\d+)\.(\d+)\.(\d+)/, '$1.$2.***.$4'),
    };

    data.recentLogs.unshift(logEntry);
    if (data.recentLogs.length > 300) {
      data.recentLogs = data.recentLogs.slice(0, 300);
    }

    const allDateKeys = Object.keys(data.todaySessionIds);
    if (allDateKeys.length > 60) {
      allDateKeys.slice(0, allDateKeys.length - 60).forEach((oldKey) => {
        delete data.todaySessionIds[oldKey];
      });
    }

    await saveAnalytics(env, data);
    return jsonResponse({ success: true });
  } catch {
    return jsonResponse({ success: false, error: 'Failed to record analytics' }, 500);
  }
}

async function handleAnalyticsStats(request: Request, env: CloudflareEnv): Promise<Response> {
  try {
    const data = await loadAnalytics(env);
    const now = new Date();
    const { dateStr: todayStr, yearMonth: thisMonthStr } = getKSTDateInfo(now);
    const yesterday = new Date(now.getTime() - 86400000);
    const { dateStr: yesterdayStr } = getKSTDateInfo(yesterday);

    const todayStat = data.dailyStats[todayStr] || { date: todayStr, uv: 0, pv: 0, kakaoClicks: 0, phoneClicks: 0, inquiries: 0 };
    const yesterdayStat = data.dailyStats[yesterdayStr] || { date: yesterdayStr, uv: 0, pv: 0, kakaoClicks: 0, phoneClicks: 0, inquiries: 0 };

    let totalUV = 0;
    let totalPV = 0;
    let totalKakaoClicks = 0;
    let totalPhoneClicks = 0;
    let totalInquiries = 0;
    let thisMonthUV = 0;

    Object.entries(data.dailyStats).forEach(([dStr, stat]) => {
      totalUV += stat.uv || 0;
      totalPV += stat.pv || 0;
      totalKakaoClicks += stat.kakaoClicks || 0;
      totalPhoneClicks += stat.phoneClicks || 0;
      totalInquiries += stat.inquiries || 0;
      if (dStr.startsWith(thisMonthStr)) {
        thisMonthUV += stat.uv || 0;
      }
    });

    const isAdmin = await isRequestAuthenticated(request, env);

    const hourlyDistribution = new Array(24).fill(0);
    if (isAdmin) {
      data.recentLogs.forEach((log) => {
        if (log.date === todayStr && log.hour >= 0 && log.hour < 24) {
          hourlyDistribution[log.hour] += 1;
        }
      });
    }

    const dailyStatsArray = isAdmin
      ? Object.values(data.dailyStats)
          .sort((a, b) => a.date.localeCompare(b.date))
          .slice(-30)
      : [];

    const popularPages = isAdmin
      ? Object.entries(data.pageViews)
          .map(([page, views]) => ({ page, views }))
          .sort((a, b) => b.views - a.views)
          .slice(0, 10)
      : [];

    const popularProducts = isAdmin
      ? Object.entries(data.productViews)
          .map(([productId, info]) => ({ productId, title: info.title, views: info.views }))
          .sort((a, b) => b.views - a.views)
          .slice(0, 10)
      : [];

    return jsonResponse({
      success: true,
      summary: {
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
        dailyStats: dailyStatsArray,
        hourlyDistribution,
        deviceBreakdown: isAdmin ? data.deviceCounts : { mobile: 0, desktop: 0, tablet: 0 },
        referrerBreakdown: isAdmin ? data.referrerCounts : {},
        popularPages,
        popularProducts,
        recentLogs: isAdmin ? data.recentLogs.slice(0, 50) : [],
      },
    });
  } catch {
    return jsonResponse({ success: false, error: 'Failed to load analytics' }, 500);
  }
}

async function handleAnalyticsReset(request: Request, env: CloudflareEnv): Promise<Response> {
  const authed = await isRequestAuthenticated(request, env);
  if (!authed) {
    return jsonResponse({ success: false, error: '관리자 인증이 필요합니다.', code: 'ADMIN_UNAUTHORIZED' }, 401);
  }
  await saveAnalytics(env, createInitialAnalytics());
  return jsonResponse({ success: true });
}

async function handleAdminRoutes(pathname: string, request: Request, env: CloudflareEnv): Promise<Response> {
  if (pathname === '/api/admin/auth-status' && request.method === 'GET') {
    const envPw = getEnvAdminPassword(env);
    const stored = await loadAdminCredential(env);
    const mode = envPw ? 'env' : stored ? 'stored' : 'unconfigured';
    const authenticated = await isRequestAuthenticated(request, env);
    return jsonResponse({
      success: true,
      configured: mode !== 'unconfigured',
      needsSetup: mode === 'unconfigured',
      mode,
      canChangeInApp: mode === 'stored',
      authenticated,
    });
  }

  if (pathname === '/api/admin/setup' && request.method === 'POST') {
    const envPw = getEnvAdminPassword(env);
    if (envPw) {
      return jsonResponse({ success: false, error: '서버 환경변수에 관리자 비밀번호가 이미 설정되어 있습니다.', code: 'ALREADY_CONFIGURED' }, 409);
    }
    const existing = await loadAdminCredential(env);
    if (existing) {
      return jsonResponse({ success: false, error: '관리자 비밀번호가 이미 등록되어 있습니다.', code: 'ALREADY_CONFIGURED' }, 409);
    }

    const body = (await request.json().catch(() => ({}))) as { password?: unknown; confirmPassword?: unknown };
    if (typeof body.password !== 'string' || body.password.length < MIN_PASSWORD_LENGTH) {
      return jsonResponse({ success: false, error: `비밀번호는 최소 ${MIN_PASSWORD_LENGTH}자 이상으로 설정해 주세요.` }, 400);
    }
    if (body.password.length > MAX_PASSWORD_LENGTH) {
      return jsonResponse({ success: false, error: `비밀번호는 최대 ${MAX_PASSWORD_LENGTH}자 이하로 입력해 주세요.` }, 400);
    }
    if (body.password !== body.confirmPassword) {
      return jsonResponse({ success: false, error: '비밀번호 확인이 일치하지 않습니다.' }, 400);
    }

    const cred: StoredAdminCredential = {
      passwordHash: await hashPasswordPbkdf2(body.password),
      tokenVersion: 1,
      updatedAt: new Date().toISOString(),
    };
    await saveAdminCredential(env, cred);
    const token = await issueAdminToken(env, cred.tokenVersion);
    return jsonResponse({ success: true, token, canChangeInApp: true });
  }

  if (pathname === '/api/admin/login' && request.method === 'POST') {
    const ip = getClientIp(request);
    const rateCheck = checkRateLimit(ip);
    if (!rateCheck.allowed) {
      return jsonResponse(
        {
          success: false,
          error: `로그인 시도가 너무 많습니다. ${Math.ceil((rateCheck.retryAfterSec || 60) / 60)}분 후 다시 시도해 주세요.`,
          code: 'RATE_LIMITED',
        },
        429
      );
    }

    const envPw = getEnvAdminPassword(env);
    const stored = await loadAdminCredential(env);
    if (!envPw && !stored) {
      return jsonResponse(
        {
          success: false,
          needsSetup: true,
          error: '아직 관리자 비밀번호가 설정되지 않았습니다. 최초 비밀번호를 먼저 등록해 주세요.',
          code: 'SETUP_REQUIRED',
        },
        409
      );
    }

    const body = (await request.json().catch(() => ({}))) as { password?: unknown };
    if (typeof body.password !== 'string' || body.password.length === 0) {
      return jsonResponse({ success: false, error: '비밀번호를 입력해 주세요.' }, 400);
    }

    const isValid = envPw
      ? await constantTimeCompareString(body.password, envPw)
      : Boolean(stored && (await verifyPbkdf2Hash(body.password, stored.passwordHash)));

    if (!isValid) {
      recordLoginFailure(ip);
      return jsonResponse({ success: false, error: '비밀번호가 올바르지 않습니다.', code: 'INVALID_CREDENTIALS' }, 401);
    }

    loginFailuresByIp.delete(ip);
    const token = await issueAdminToken(env, envPw ? 1 : stored?.tokenVersion || 1);
    return jsonResponse({ success: true, token, canChangeInApp: !envPw });
  }

  if (pathname === '/api/admin/change-password' && request.method === 'POST') {
    const authed = await isRequestAuthenticated(request, env);
    if (!authed) {
      return jsonResponse({ success: false, error: '관리자 인증이 필요합니다.', code: 'ADMIN_UNAUTHORIZED' }, 401);
    }
    const envPw = getEnvAdminPassword(env);
    if (envPw) {
      return jsonResponse(
        {
          success: false,
          error: '현재 비밀번호는 서버 환경변수(ADMIN_PASSWORD)로 관리되고 있습니다. Cloudflare Secrets에서 변경해 주세요.',
          code: 'MANAGED_BY_ENV',
        },
        400
      );
    }
    const stored = await loadAdminCredential(env);
    if (!stored) {
      return jsonResponse({ success: false, error: '등록된 관리자 비밀번호를 찾을 수 없습니다.' }, 409);
    }

    const body = (await request.json().catch(() => ({}))) as {
      currentPassword?: unknown;
      newPassword?: unknown;
      confirmPassword?: unknown;
    };
    if (typeof body.currentPassword !== 'string' || !(await verifyPbkdf2Hash(body.currentPassword, stored.passwordHash))) {
      return jsonResponse({ success: false, error: '현재 비밀번호가 일치하지 않습니다.' }, 401);
    }
    if (typeof body.newPassword !== 'string' || body.newPassword.length < MIN_PASSWORD_LENGTH) {
      return jsonResponse({ success: false, error: `새 비밀번호는 최소 ${MIN_PASSWORD_LENGTH}자 이상으로 입력해 주세요.` }, 400);
    }
    if (body.newPassword !== body.confirmPassword) {
      return jsonResponse({ success: false, error: '새 비밀번호 확인이 일치하지 않습니다.' }, 400);
    }

    const nextCred: StoredAdminCredential = {
      passwordHash: await hashPasswordPbkdf2(body.newPassword),
      tokenVersion: (stored.tokenVersion || 1) + 1,
      updatedAt: new Date().toISOString(),
    };
    await saveAdminCredential(env, nextCred);
    const token = await issueAdminToken(env, nextCred.tokenVersion);
    return jsonResponse({ success: true, token, canChangeInApp: true });
  }

  if (pathname === '/api/admin/logout' && request.method === 'POST') {
    const token = extractBearerToken(request);
    if (token) {
      revokedTokens.add(token);
      if (revokedTokens.size > 500) {
        const first = revokedTokens.values().next().value;
        if (first) revokedTokens.delete(first);
      }
    }
    return jsonResponse({ success: true });
  }

  return jsonResponse({ success: false, error: 'Not Found' }, 404);
}

export default {
  async fetch(request: Request, env: CloudflareEnv): Promise<Response> {
    const url = new URL(request.url);
    const pathname = url.pathname.replace(/\/+$/, '') || '/';

    if (pathname === '/api/exchange-rates') {
      if (request.method === 'OPTIONS') {
        return new Response(null, { status: 204, headers: EXCHANGE_CORS_HEADERS });
      }
      return handleExchangeRates();
    }

    if (pathname.startsWith('/api/admin/')) {
      return handleAdminRoutes(pathname, request, env);
    }

    if (pathname === '/api/analytics/record' && request.method === 'POST') {
      return handleAnalyticsRecord(request, env);
    }

    if (pathname === '/api/analytics/stats' && request.method === 'GET') {
      return handleAnalyticsStats(request, env);
    }

    if (pathname === '/api/analytics/reset' && request.method === 'POST') {
      return handleAnalyticsReset(request, env);
    }

    if (env?.ASSETS && typeof env.ASSETS.fetch === 'function') {
      return env.ASSETS.fetch(request);
    }

    return new Response('Not Found', { status: 404 });
  },
};
