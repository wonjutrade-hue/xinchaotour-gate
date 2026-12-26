import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  runTransaction,
  serverTimestamp,
  setDoc,
  where,
  writeBatch,
  deleteDoc,
  Timestamp,
} from 'firebase/firestore';
import { AnalyticsSummary, DailyVisitorStat, VisitorAction, VisitorLog } from '../types';
import { getAdminAuthHeaders } from './adminAuth';
import { auth, db, handleFirestoreError, isFirestoreConfigured, OperationType } from './firebase';

const SESSION_KEY = 'xinchao_analytics_session_id';
const VISITOR_ID_KEY = 'xinchao_analytics_visitor_id';
export const ANALYTICS_UPDATED_EVENT = 'xinchao:analytics-updated';
const ADMIN_EMAIL = 'wonjutrade@hanmail.net';

const ALLOWED_ACTIONS = new Set<VisitorAction>([
  'page_view',
  'kakao_click',
  'phone_click',
  'inquiry_submit',
  'product_view',
  'tab_change',
]);

// Deduplicate identical events fired back-to-back (e.g. React StrictMode double mount)
let lastTrackedSignature = '';
let lastTrackedAt = 0;

interface PublicTotalsDoc {
  totalUV: number;
  totalPV: number;
  totalKakaoClicks: number;
  totalPhoneClicks: number;
  totalInquiries: number;
  lastSessionKey: string;
}

interface DailyDoc {
  date: string;
  uv: number;
  pv: number;
  kakaoClicks: number;
  phoneClicks: number;
  inquiries: number;
  lastSessionKey: string;
}

export interface PublicVisitorCounts {
  todayUV: number;
  totalUV: number;
  todayPV: number;
  totalPV: number;
}

function getKSTDateInfo(d = new Date()): { dateStr: string; hour: number; yearMonth: string } {
  try {
    const parts = new Intl.DateTimeFormat('ko-KR', {
      timeZone: 'Asia/Seoul',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      hour12: false,
    }).formatToParts(d);
    const y = parts.find((p) => p.type === 'year')?.value || '2026';
    const m = parts.find((p) => p.type === 'month')?.value || '01';
    const day = parts.find((p) => p.type === 'day')?.value || '01';
    const hourRaw = Number(parts.find((p) => p.type === 'hour')?.value || '0');
    const hour = Number.isFinite(hourRaw) ? Math.min(23, Math.max(0, hourRaw % 24)) : 0;
    return { dateStr: `${y}-${m}-${day}`, hour, yearMonth: `${y}-${m}` };
  } catch {
    const iso = d.toISOString();
    return { dateStr: iso.slice(0, 10), hour: d.getUTCHours(), yearMonth: iso.slice(0, 7) };
  }
}

function getRecentKSTDateStrings(days: number): string[] {
  const result: string[] = [];
  const now = Date.now();
  for (let i = days - 1; i >= 0; i--) {
    result.push(getKSTDateInfo(new Date(now - i * 86400000)).dateStr);
  }
  return result;
}

function sanitizeMetricText(value: unknown, fallback: string, maxLen: number): string {
  if (typeof value !== 'string') return fallback;
  const cleaned = value.replace(/[\u0000-\u001F\u007F]/g, '').trim();
  if (!cleaned) return fallback;
  return cleaned.slice(0, maxLen);
}

function sanitizeSafeId(value: unknown, fallback: string, maxLen: number): string {
  if (typeof value !== 'string') return fallback;
  const cleaned = value.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, maxLen);
  return cleaned || fallback;
}

function getActionIncrements(action: VisitorAction): {
  pv: number;
  kakaoClicks: number;
  phoneClicks: number;
  inquiries: number;
} {
  return {
    pv: action === 'page_view' || action === 'product_view' || action === 'tab_change' ? 1 : 0,
    kakaoClicks: action === 'kakao_click' ? 1 : 0,
    phoneClicks: action === 'phone_click' ? 1 : 0,
    inquiries: action === 'inquiry_submit' ? 1 : 0,
  };
}

function isVerifiedGoogleAdmin(): boolean {
  const user = auth.currentUser;
  if (!user || !user.emailVerified) return false;
  return user.email === ADMIN_EMAIL;
}

export function getOrCreateSessionId(): string {
  try {
    let sid = sessionStorage.getItem(SESSION_KEY);
    if (!sid) {
      sid = `ses-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
      sessionStorage.setItem(SESSION_KEY, sid);
    }
    return sid;
  } catch {
    return `ses-${Date.now()}`;
  }
}

export function getOrCreateVisitorId(): string {
  try {
    let vid = localStorage.getItem(VISITOR_ID_KEY);
    if (!vid) {
      vid = `usr-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
      localStorage.setItem(VISITOR_ID_KEY, vid);
    }
    return sanitizeSafeId(vid, `usr-${Date.now()}`, 64);
  } catch {
    return sanitizeSafeId(`usr-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`, `usr-${Date.now()}`, 64);
  }
}

export function getDeviceInfo(): { device: 'mobile' | 'desktop' | 'tablet'; browser: string; os: string } {
  if (typeof window === 'undefined') {
    return { device: 'desktop', browser: 'Unknown', os: 'Unknown' };
  }

  const ua = navigator.userAgent || '';
  let device: 'mobile' | 'desktop' | 'tablet' = 'desktop';

  if (/tablet|ipad|playbook|silk|(android(?!.*mobi))/i.test(ua)) {
    device = 'tablet';
  } else if (
    /Mobile|Android|iP(hone|od)|IEMobile|BlackBerry|Kindle|Silk-Accelerated|(hpw|web)OS|Opera M(obi|ini)/i.test(ua) ||
    window.innerWidth < 768
  ) {
    device = 'mobile';
  }

  let browser = 'Chrome';
  if (ua.includes('KAKAOTALK') || ua.includes('KakaoTalk')) {
    browser = '카카오 인앱브라우저';
  } else if (ua.includes('NAVER') || ua.includes('NAVER(inapp)')) {
    browser = '네이버 인앱브라우저';
  } else if (ua.includes('SamsungBrowser')) {
    browser = '삼성 인터넷';
  } else if (ua.includes('Whale')) {
    browser = '네이버 웨일';
  } else if (ua.includes('Firefox')) {
    browser = 'Firefox';
  } else if (ua.includes('Edg')) {
    browser = 'Edge';
  } else if (ua.includes('Safari') && !ua.includes('Chrome')) {
    browser = 'Safari';
  } else if (ua.includes('Chrome')) {
    browser = 'Chrome';
  }

  let os = '기타';
  if (ua.includes('Windows')) os = 'Windows';
  else if (ua.includes('iPhone') || ua.includes('iPad') || ua.includes('iOS')) os = 'iOS';
  else if (ua.includes('Android')) os = 'Android';
  else if (ua.includes('Macintosh') || ua.includes('Mac OS')) os = 'macOS';
  else if (ua.includes('Linux')) os = 'Linux';

  return { device, browser, os };
}

export function getCleanReferrer(): string {
  if (typeof document === 'undefined') return '직접 접속';
  const ref = document.referrer;
  if (!ref) return '직접 접속 / 주소창 입력';

  if (ref.includes('naver.com')) return '네이버 (Naver)';
  if (ref.includes('daum.net') || ref.includes('kakao.com')) return '다음/카카오톡';
  if (ref.includes('google.')) return '구글 (Google)';
  if (ref.includes('instagram.com')) return '인스타그램 (Instagram)';
  if (ref.includes('facebook.com')) return '페이스북 (Facebook)';
  if (ref.includes('youtube.com')) return '유튜브 (YouTube)';
  if (ref.includes('blog.naver.com')) return '네이버 블로그';
  if (ref.includes('cafe.naver.com')) return '네이버 카페';

  try {
    const url = new URL(ref);
    return url.hostname;
  } catch {
    return '외부 사이트';
  }
}

async function recordEventInFirestore(
  safeAction: VisitorAction,
  page: string,
  extra?: { productId?: string; productTitle?: string }
): Promise<void> {
  if (!isFirestoreConfigured) return;

  const { dateStr, hour } = getKSTDateInfo();
  const visitorId = getOrCreateVisitorId();
  const sessionKey = `${dateStr}_${visitorId}`.slice(0, 100);
  const inc = getActionIncrements(safeAction);

  const sessionPath = `analytics_sessions/${sessionKey}`;
  const dailyPath = `analytics_daily/${dateStr}`;
  const totalsPath = 'analytics_totals/global';

  const sessionRef = doc(db, 'analytics_sessions', sessionKey);
  const dailyRef = doc(db, 'analytics_daily', dateStr);
  const totalsRef = doc(db, 'analytics_totals', 'global');

  try {
    await runTransaction(db, async (tx) => {
      const [sessionSnap, dailySnap, totalsSnap] = await Promise.all([
        tx.get(sessionRef),
        tx.get(dailyRef),
        tx.get(totalsRef),
      ]);

      const isNewDailyVisitor = !sessionSnap.exists();

      if (isNewDailyVisitor) {
        tx.set(sessionRef, {
          date: dateStr,
          sessionKey,
          createdAt: serverTimestamp(),
        });

        if (!dailySnap.exists()) {
          tx.set(dailyRef, {
            date: dateStr,
            uv: 1,
            pv: inc.pv,
            kakaoClicks: inc.kakaoClicks,
            phoneClicks: inc.phoneClicks,
            inquiries: inc.inquiries,
            lastSessionKey: sessionKey,
            updatedAt: serverTimestamp(),
          });
        } else {
          const prev = dailySnap.data() as DailyDoc;
          tx.update(dailyRef, {
            uv: (prev.uv || 0) + 1,
            pv: (prev.pv || 0) + inc.pv,
            kakaoClicks: (prev.kakaoClicks || 0) + inc.kakaoClicks,
            phoneClicks: (prev.phoneClicks || 0) + inc.phoneClicks,
            inquiries: (prev.inquiries || 0) + inc.inquiries,
            lastSessionKey: sessionKey,
            updatedAt: serverTimestamp(),
          });
        }

        if (!totalsSnap.exists()) {
          tx.set(totalsRef, {
            totalUV: 1,
            totalPV: inc.pv,
            totalKakaoClicks: inc.kakaoClicks,
            totalPhoneClicks: inc.phoneClicks,
            totalInquiries: inc.inquiries,
            lastSessionKey: sessionKey,
            updatedAt: serverTimestamp(),
          });
        } else {
          const prev = totalsSnap.data() as PublicTotalsDoc;
          tx.update(totalsRef, {
            totalUV: (prev.totalUV || 0) + 1,
            totalPV: (prev.totalPV || 0) + inc.pv,
            totalKakaoClicks: (prev.totalKakaoClicks || 0) + inc.kakaoClicks,
            totalPhoneClicks: (prev.totalPhoneClicks || 0) + inc.phoneClicks,
            totalInquiries: (prev.totalInquiries || 0) + inc.inquiries,
            lastSessionKey: sessionKey,
            updatedAt: serverTimestamp(),
          });
        }
      } else {
        // Same browser on the same KST day: keep UV unchanged, only bump action counter
        if (dailySnap.exists()) {
          const prev = dailySnap.data() as DailyDoc;
          tx.update(dailyRef, {
            pv: (prev.pv || 0) + inc.pv,
            kakaoClicks: (prev.kakaoClicks || 0) + inc.kakaoClicks,
            phoneClicks: (prev.phoneClicks || 0) + inc.phoneClicks,
            inquiries: (prev.inquiries || 0) + inc.inquiries,
            updatedAt: serverTimestamp(),
          });
        }
        if (totalsSnap.exists()) {
          const prev = totalsSnap.data() as PublicTotalsDoc;
          tx.update(totalsRef, {
            totalPV: (prev.totalPV || 0) + inc.pv,
            totalKakaoClicks: (prev.totalKakaoClicks || 0) + inc.kakaoClicks,
            totalPhoneClicks: (prev.totalPhoneClicks || 0) + inc.phoneClicks,
            totalInquiries: (prev.totalInquiries || 0) + inc.inquiries,
            updatedAt: serverTimestamp(),
          });
        }
      }
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `${totalsPath} | ${dailyPath} | ${sessionPath}`);
  }

  // Record non-PII event log for admin breakdown dashboard
  const { device, browser, os } = getDeviceInfo();
  const referrer = getCleanReferrer();
  const eventId = `evt-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
  const eventPayload: Record<string, unknown> = {
    action: safeAction,
    page: sanitizeMetricText(page, '신짜오투어 홈페이지 메인', 160),
    device,
    browser: sanitizeMetricText(browser, 'Chrome', 60),
    os: sanitizeMetricText(os, '기타', 40),
    referrer: sanitizeMetricText(referrer, '직접 접속', 120),
    date: dateStr,
    hour,
    createdAt: serverTimestamp(),
  };
  if (extra?.productId) {
    eventPayload.productId = sanitizeSafeId(extra.productId, 'item', 100);
  }
  if (extra?.productTitle) {
    eventPayload.productTitle = sanitizeMetricText(extra.productTitle, '상품', 160);
  }

  try {
    await setDoc(doc(db, 'analytics_events', eventId), eventPayload);
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `analytics_events/${eventId}`);
  }
}

// Track an event or page view
export async function trackVisitorEvent(
  action: VisitorAction,
  page: string,
  extra?: { productId?: string; productTitle?: string }
): Promise<void> {
  try {
    const safeAction: VisitorAction = ALLOWED_ACTIONS.has(action) ? action : 'page_view';
    const now = Date.now();
    const signature = `${safeAction}|${page}|${extra?.productId || ''}`;
    if (signature === lastTrackedSignature && now - lastTrackedAt < 1500) {
      return;
    }
    lastTrackedSignature = signature;
    lastTrackedAt = now;

    // 1. Primary persistent storage: Firestore
    let recordedInFirestore = false;
    try {
      await recordEventInFirestore(safeAction, page, extra);
      recordedInFirestore = true;
    } catch (err) {
      console.warn('[Analytics] Firestore record failed, falling back to API:', err);
    }

    // 2. Secondary best-effort server log sync (for password-only admin breakdown)
    const { device, browser, os } = getDeviceInfo();
    const sessionId = getOrCreateSessionId();
    const referrer = getCleanReferrer();

    fetch('/api/analytics/record', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: safeAction,
        page,
        productId: extra?.productId,
        productTitle: extra?.productTitle,
        device,
        browser,
        os,
        referrer,
        sessionId,
        timestamp: new Date().toISOString(),
      }),
      keepalive: true,
    })
      .then((res) => {
        if (res.ok && !recordedInFirestore && typeof window !== 'undefined') {
          window.dispatchEvent(new CustomEvent(ANALYTICS_UPDATED_EVENT));
        }
      })
      .catch(() => {});

    if (recordedInFirestore && typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent(ANALYTICS_UPDATED_EVENT));
    }
  } catch {
    // offline or silent fail
  }
}

/**
 * Lightweight 2-read fetch for Footer counter (today's UV and permanent cumulative UV).
 */
export async function fetchPublicVisitorCounts(): Promise<PublicVisitorCounts | null> {
  if (isFirestoreConfigured) {
    try {
      const { dateStr: todayStr } = getKSTDateInfo();
      const [totalsSnap, todaySnap] = await Promise.all([
        getDoc(doc(db, 'analytics_totals', 'global')),
        getDoc(doc(db, 'analytics_daily', todayStr)),
      ]);

      const totals = totalsSnap.exists() ? (totalsSnap.data() as PublicTotalsDoc) : null;
      const today = todaySnap.exists() ? (todaySnap.data() as DailyDoc) : null;

      if (totals || today) {
        const todayUV = today?.uv || 0;
        const todayPV = today?.pv || 0;
        return {
          todayUV,
          todayPV,
          totalUV: Math.max(totals?.totalUV || 0, todayUV),
          totalPV: Math.max(totals?.totalPV || 0, todayPV),
        };
      }
      return { todayUV: 0, totalUV: 0, todayPV: 0, totalPV: 0 };
    } catch (error) {
      console.warn('[Analytics] Failed to read public counters from Firestore:', error);
    }
  }

  // Fallback to server API if Firestore is unavailable
  const fallback = await fetchServerAnalyticsSummary();
  if (!fallback) return null;
  return {
    todayUV: fallback.todayUV,
    totalUV: fallback.totalUV,
    todayPV: fallback.todayPV,
    totalPV: fallback.totalPV,
  };
}

async function fetchServerAnalyticsSummary(): Promise<AnalyticsSummary | null> {
  try {
    const res = await fetch('/api/analytics/stats', {
      headers: getAdminAuthHeaders({ Accept: 'application/json' }),
      cache: 'no-store',
    });
    const contentType = res.headers.get('content-type') || '';
    if (!res.ok || !contentType.includes('application/json')) {
      return null;
    }
    const data = await res.json();
    if (data && data.success && data.summary) {
      return data.summary;
    }
  } catch (e) {
    console.warn('[Analytics] Failed to fetch server stats:', e);
  }
  return null;
}

export async function fetchAnalyticsSummary(days = 30): Promise<AnalyticsSummary | null> {
  const { dateStr: todayStr, yearMonth: thisMonthStr } = getKSTDateInfo();
  const yesterdayStr = getKSTDateInfo(new Date(Date.now() - 86400000)).dateStr;
  const serverFallbackPromise = fetchServerAnalyticsSummary();

  if (isFirestoreConfigured) {
    try {
      const dateStrings = getRecentKSTDateStrings(Math.min(30, Math.max(7, days)));
      const [totalsSnap, dailySnaps] = await Promise.all([
        getDoc(doc(db, 'analytics_totals', 'global')),
        Promise.all(dateStrings.map((d) => getDoc(doc(db, 'analytics_daily', d)))),
      ]);

      const totals = totalsSnap.exists() ? (totalsSnap.data() as PublicTotalsDoc) : null;
      const dailyStats: DailyVisitorStat[] = dailySnaps.map((snap, idx) => {
        const dStr = dateStrings[idx];
        if (!snap.exists()) {
          return { date: dStr, uv: 0, pv: 0, kakaoClicks: 0, phoneClicks: 0, inquiries: 0 };
        }
        const d = snap.data() as DailyDoc;
        return {
          date: d.date || dStr,
          uv: d.uv || 0,
          pv: d.pv || 0,
          kakaoClicks: d.kakaoClicks || 0,
          phoneClicks: d.phoneClicks || 0,
          inquiries: d.inquiries || 0,
        };
      });

      const todayStat = dailyStats.find((d) => d.date === todayStr) || {
        date: todayStr,
        uv: 0,
        pv: 0,
        kakaoClicks: 0,
        phoneClicks: 0,
        inquiries: 0,
      };
      const yesterdayStat = dailyStats.find((d) => d.date === yesterdayStr) || {
        date: yesterdayStr,
        uv: 0,
        pv: 0,
        kakaoClicks: 0,
        phoneClicks: 0,
        inquiries: 0,
      };
      const thisMonthUV = dailyStats
        .filter((d) => d.date.startsWith(thisMonthStr))
        .reduce((acc, cur) => acc + cur.uv, 0);

      let hourlyDistribution = new Array<number>(24).fill(0);
      let deviceBreakdown = { mobile: 0, desktop: 0, tablet: 0 };
      let referrerBreakdown: Record<string, number> = {};
      let popularPages: { page: string; views: number }[] = [];
      let popularProducts: { productId: string; title: string; views: number }[] = [];
      let recentLogs: VisitorLog[] = [];

      if (isVerifiedGoogleAdmin()) {
        try {
          const eventsQuery = query(
            collection(db, 'analytics_events'),
            where('date', '>=', '2020-01-01'),
            orderBy('date', 'desc'),
            limit(50)
          );
          const eventsSnap = await getDocs(eventsQuery);
          const pageMap: Record<string, number> = {};
          const productMap: Record<string, { title: string; views: number }> = {};

          eventsSnap.forEach((docSnap) => {
            const ev = docSnap.data() as Record<string, any>;
            const createdAtTs = ev.createdAt as Timestamp | undefined;
            const isoTime = createdAtTs && typeof createdAtTs.toDate === 'function'
              ? createdAtTs.toDate().toISOString()
              : new Date().toISOString();
            const dev: 'mobile' | 'desktop' | 'tablet' =
              ev.device === 'mobile' || ev.device === 'tablet' ? ev.device : 'desktop';

            deviceBreakdown[dev] += 1;
            const refKey = String(ev.referrer || '직접 접속');
            referrerBreakdown[refKey] = (referrerBreakdown[refKey] || 0) + 1;
            const pageKey = String(ev.page || '홈');
            pageMap[pageKey] = (pageMap[pageKey] || 0) + 1;

            if (ev.productId && ev.productTitle) {
              if (!productMap[ev.productId]) {
                productMap[ev.productId] = { title: ev.productTitle, views: 0 };
              }
              productMap[ev.productId].views += 1;
            }
            if (ev.date === todayStr && typeof ev.hour === 'number' && ev.hour >= 0 && ev.hour < 24) {
              hourlyDistribution[ev.hour] += 1;
            }

            recentLogs.push({
              id: docSnap.id,
              timestamp: isoTime,
              date: ev.date || todayStr,
              hour: typeof ev.hour === 'number' ? ev.hour : 0,
              page: pageKey,
              action: ALLOWED_ACTIONS.has(ev.action) ? ev.action : 'page_view',
              productId: ev.productId,
              productTitle: ev.productTitle,
              device: dev,
              browser: String(ev.browser || 'Chrome'),
              os: String(ev.os || '기타'),
              referrer: refKey,
              sessionId: 'firestore',
            });
          });

          recentLogs.sort((a, b) => b.timestamp.localeCompare(a.timestamp));

          popularPages = Object.entries(pageMap)
            .map(([page, views]) => ({ page, views }))
            .sort((a, b) => b.views - a.views)
            .slice(0, 10);
          popularProducts = Object.entries(productMap)
            .map(([productId, info]) => ({ productId, title: info.title, views: info.views }))
            .sort((a, b) => b.views - a.views)
            .slice(0, 10);
        } catch (error) {
          console.warn('[Analytics] Could not read Firestore event logs (sign in with Google admin for full logs):', error);
        }
      }

      // If no Firestore event logs loaded (e.g. password-only admin login), supplement breakdown charts from server API
      const serverData = await serverFallbackPromise;
      if (recentLogs.length === 0 && serverData) {
        hourlyDistribution = serverData.hourlyDistribution;
        deviceBreakdown = serverData.deviceBreakdown;
        referrerBreakdown = serverData.referrerBreakdown;
        popularPages = serverData.popularPages;
        popularProducts = serverData.popularProducts;
        recentLogs = serverData.recentLogs;
      }

      return {
        todayUV: todayStat.uv,
        todayPV: todayStat.pv,
        yesterdayUV: yesterdayStat.uv,
        yesterdayPV: yesterdayStat.pv,
        thisMonthUV: Math.max(thisMonthUV, todayStat.uv),
        totalUV: Math.max(totals?.totalUV || 0, todayStat.uv),
        totalPV: Math.max(totals?.totalPV || 0, todayStat.pv),
        totalKakaoClicks: totals?.totalKakaoClicks || 0,
        totalPhoneClicks: totals?.totalPhoneClicks || 0,
        totalInquiries: totals?.totalInquiries || 0,
        dailyStats,
        hourlyDistribution,
        deviceBreakdown,
        referrerBreakdown,
        popularPages,
        popularProducts,
        recentLogs,
      };
    } catch (error) {
      console.warn('[Analytics] Firestore summary failed, falling back to server API:', error);
    }
  }

  return serverFallbackPromise;
}

export async function resetAnalyticsStats(): Promise<boolean> {
  let firestoreResetOk = false;

  if (isFirestoreConfigured && isVerifiedGoogleAdmin()) {
    try {
      await deleteDoc(doc(db, 'analytics_totals', 'global'));
      const dailySnap = await getDocs(
        query(collection(db, 'analytics_daily'), where('date', '>=', '2020-01-01'), limit(100))
      );
      const eventsSnap = await getDocs(
        query(collection(db, 'analytics_events'), where('date', '>=', '2020-01-01'), limit(100))
      );
      const batch = writeBatch(db);
      dailySnap.forEach((d) => batch.delete(d.ref));
      eventsSnap.forEach((e) => batch.delete(e.ref));
      await batch.commit();
      firestoreResetOk = true;
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, 'analytics_totals/global');
    }
  }

  let serverResetOk = false;
  try {
    const res = await fetch('/api/analytics/reset', {
      method: 'POST',
      headers: getAdminAuthHeaders({ Accept: 'application/json' }),
    });
    const contentType = res.headers.get('content-type') || '';
    if (res.ok && contentType.includes('application/json')) {
      const data = await res.json();
      serverResetOk = Boolean(data.success);
    }
  } catch {
    serverResetOk = false;
  }

  const ok = firestoreResetOk || serverResetOk;
  if (ok && typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(ANALYTICS_UPDATED_EVENT));
  }
  return ok;
}
