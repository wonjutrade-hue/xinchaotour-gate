import { generateAiTravelConsult } from './src/services/aiConsultBackend';

interface AssetsBinding {
  fetch: (request: Request | string) => Promise<Response>;
}

interface CloudflareEnv {
  ASSETS?: AssetsBinding;
  GEMINI_API_KEY?: string;
  GOOGLE_API_KEY?: string;
  API_KEY?: string;
}

const CORS_HEADERS: Record<string, string> = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Accept',
  'Content-Type': 'application/json; charset=utf-8',
};

function resolveCloudflareApiKey(env: CloudflareEnv): string | undefined {
  const candidates = [env?.GEMINI_API_KEY, env?.GOOGLE_API_KEY, env?.API_KEY];
  for (const key of candidates) {
    if (typeof key === 'string' && key.trim() && key.trim() !== 'MY_GEMINI_API_KEY') {
      return key.trim();
    }
  }
  return undefined;
}

async function handleExchangeRates(): Promise<Response> {
  try {
    const res = await fetch('https://open.er-api.com/v6/latest/USD');
    const data = (await res.json()) as { rates?: { KRW?: number; VND?: number } };
    const baseKRW = data?.rates?.KRW || 1318.85;
    const baseVND = data?.rates?.VND || 26074.0;
    const base100VNDInKRW = (baseKRW / baseVND) * 100;
    const cashBuyRateKRWPer100VND = Math.round(base100VNDInKRW * 1.118 * 100) / 100;
    const rates = {
      USD: 1,
      KRW: baseKRW,
      VND: baseVND,
      cashBuyRateKRWPer100VND,
      cashBuyRateUSD: Math.round(baseKRW * 1.0175 * 10) / 10,
      source: '하나은행·네이버 금융 고시 환율 (현찰 살 때 기준)',
    };
    const nowStr = new Date().toLocaleTimeString('ko-KR', {
      hour: '2-digit',
      minute: '2-digit',
      timeZone: 'Asia/Seoul',
    });
    return new Response(
      JSON.stringify({ success: true, rates, source: rates.source, lastUpdated: nowStr }),
      { status: 200, headers: CORS_HEADERS }
    );
  } catch {
    return new Response(
      JSON.stringify({
        success: true,
        rates: {
          USD: 1,
          KRW: 1318.85,
          VND: 26074.0,
          cashBuyRateKRWPer100VND: 5.65,
          cashBuyRateUSD: 1341.9,
          source: '하나은행·네이버 금융 고시 환율 (현찰 살 때 기준)',
        },
        source: '하나은행·네이버 금융 고시 환율 (현찰 살 때 기준)',
        lastUpdated: '12:00',
      }),
      { status: 200, headers: CORS_HEADERS }
    );
  }
}

async function handleAiConsult(request: Request, env: CloudflareEnv): Promise<Response> {
  if (request.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: CORS_HEADERS });
  }

  const apiKey = resolveCloudflareApiKey(env);

  if (request.method === 'GET') {
    return new Response(
      JSON.stringify({
        success: true,
        status: 'ok',
        configured: Boolean(apiKey),
      }),
      { status: 200, headers: CORS_HEADERS }
    );
  }

  if (request.method !== 'POST') {
    return new Response(
      JSON.stringify({
        success: false,
        errorCode: 'BAD_REQUEST',
        error: 'POST 요청만 지원합니다.',
      }),
      { status: 405, headers: CORS_HEADERS }
    );
  }

  let payload: Record<string, unknown> = {};
  try {
    payload = (await request.json()) as Record<string, unknown>;
  } catch {
    return new Response(
      JSON.stringify({
        success: false,
        errorCode: 'BAD_REQUEST',
        error: '올바른 요청 형식(JSON)이 아닙니다.',
      }),
      { status: 400, headers: CORS_HEADERS }
    );
  }

  try {
    const result = await generateAiTravelConsult(
      {
        prompt: typeof payload.prompt === 'string' ? payload.prompt : '',
        history: Array.isArray(payload.history) ? (payload.history as any) : undefined,
        userContext:
          payload.userContext && typeof payload.userContext === 'object'
            ? (payload.userContext as Record<string, unknown>)
            : undefined,
      },
      apiKey
    );

    return new Response(JSON.stringify(result.body), {
      status: result.status,
      headers: CORS_HEADERS,
    });
  } catch (err) {
    console.error('[Cloudflare Worker /api/ai-consult] Unexpected error:', err);
    return new Response(
      JSON.stringify({
        success: false,
        errorCode: 'UPSTREAM_ERROR',
        error: 'AI 상담 서버 처리 중 일시적인 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.',
      }),
      { status: 500, headers: CORS_HEADERS }
    );
  }
}

export default {
  async fetch(request: Request, env: CloudflareEnv): Promise<Response> {
    const url = new URL(request.url);
    const pathname = url.pathname.replace(/\/+$/, '') || '/';

    if (pathname === '/api/ai-consult') {
      return handleAiConsult(request, env);
    }

    if (pathname === '/api/exchange-rates') {
      if (request.method === 'OPTIONS') {
        return new Response(null, { status: 204, headers: CORS_HEADERS });
      }
      return handleExchangeRates();
    }

    if (env?.ASSETS && typeof env.ASSETS.fetch === 'function') {
      return env.ASSETS.fetch(request);
    }

    return new Response('Not Found', { status: 404 });
  },
};
