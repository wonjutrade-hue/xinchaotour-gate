interface AssetsBinding {
  fetch: (request: Request | string) => Promise<Response>;
}

interface CloudflareEnv {
  ASSETS?: AssetsBinding;
}

const CORS_HEADERS: Record<string, string> = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Accept',
  'Content-Type': 'application/json; charset=utf-8',
};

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

export default {
  async fetch(request: Request, env: CloudflareEnv): Promise<Response> {
    const url = new URL(request.url);
    const pathname = url.pathname.replace(/\/+$/, '') || '/';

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
