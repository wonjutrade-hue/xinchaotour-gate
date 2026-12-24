export interface ExchangeRates {
  USD: number;
  KRW: number;
  VND: number;
  baseRateKRWPer100VND?: number; // 하나은행·네이버 금융 고시 매매기준율 (100동당 원화)
  baseRateUSD?: number; // USD 매매기준율 (스프레드 미적용)
  cashBuyRateKRWPer100VND?: number; // 하위 호환용 별칭 (매매기준율과 동일)
  cashBuyRateUSD?: number; // 하위 호환용 별칭 (매매기준율과 동일)
  lastUpdated?: string;
  source?: string;
}

// 기본 고시 매매기준율: 100동당 5.14원 (1동 = 0.0514원, 1,000원 ≒ 19,455동)
export const DEFAULT_BASE_RATE_KRW_PER_100_VND = 5.14;
export const DEFAULT_CASH_BUY_KRW_PER_100_VND = DEFAULT_BASE_RATE_KRW_PER_100_VND;

export const DEFAULT_RATES: ExchangeRates = {
  USD: 1,
  KRW: 1338.19,
  VND: 26045.31,
  baseRateKRWPer100VND: DEFAULT_BASE_RATE_KRW_PER_100_VND,
  baseRateUSD: 1338.2,
  cashBuyRateKRWPer100VND: DEFAULT_BASE_RATE_KRW_PER_100_VND,
  cashBuyRateUSD: 1338.2,
  source: '하나은행·네이버 금융 고시 환율 (매매기준율)',
  lastUpdated: new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' })
};

function buildBaseRates(baseKRW: number, baseVND: number, lastUpdated?: string): ExchangeRates {
  const base100VNDInKRW = Math.round(((baseKRW / baseVND) * 100) * 100) / 100;
  const baseUSD = Math.round(baseKRW * 10) / 10;
  return {
    USD: 1,
    KRW: baseKRW,
    VND: baseVND,
    baseRateKRWPer100VND: base100VNDInKRW,
    baseRateUSD: baseUSD,
    cashBuyRateKRWPer100VND: base100VNDInKRW,
    cashBuyRateUSD: baseUSD,
    source: '하나은행·네이버 금융 고시 환율 (매매기준율)',
    lastUpdated: lastUpdated || new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' })
  };
}

export function getRatePer100VND(rates?: ExchangeRates): number {
  if (rates?.baseRateKRWPer100VND && rates.baseRateKRWPer100VND > 0) {
    return rates.baseRateKRWPer100VND;
  }
  if (rates?.KRW && rates?.VND && rates.VND > 0) {
    return Math.round(((rates.KRW / rates.VND) * 100) * 100) / 100;
  }
  return DEFAULT_BASE_RATE_KRW_PER_100_VND;
}

export async function getLiveExchangeRates(): Promise<ExchangeRates> {
  try {
    const res = await fetch('/api/exchange-rates');
    const data = await res.json();
    if (data.success && data.rates) {
      const baseKRW = data.rates.KRW || 1338.19;
      const baseVND = data.rates.VND || 26045.31;
      // 서버 응답이 구버전 스프레드를 포함하더라도 KRW/VND로 매매기준율을 직접 산출
      return buildBaseRates(baseKRW, baseVND, data.lastUpdated);
    }
  } catch (err) {
    console.warn('Failed to fetch rates from server endpoint, using fallback client fetch');
  }

  // Client-side fallback if server endpoint unavailable
  try {
    const clientRes = await fetch('https://open.er-api.com/v6/latest/USD');
    const clientData = await clientRes.json();
    if (clientData.rates) {
      const baseKRW = clientData.rates.KRW || 1338.19;
      const baseVND = clientData.rates.VND || 26045.31;
      return buildBaseRates(baseKRW, baseVND);
    }
  } catch (err) {
    console.warn('Client exchange rate fetch fallback failed, using defaults');
  }

  return DEFAULT_RATES;
}

// Convert KRW to VND (1,000 KRW = X VND) based on mid-market base rate (매매기준율)
export function calculateVNDFromKRW(krw: number, rates?: ExchangeRates): number {
  const rate100 = getRatePer100VND(rates);
  const vnd = (krw / rate100) * 100;
  return Math.round(vnd);
}

// Convert VND to KRW based on mid-market base rate (매매기준율, 1,000원 단위 반올림)
export function calculateKRWFromVND(vnd: number, rates?: ExchangeRates): number {
  const rate100 = getRatePer100VND(rates);
  const krw = (vnd / 100) * rate100;
  return Math.round(krw / 1000) * 1000;
}

// Resolve displayed Korean Won price for any product strictly using 매매기준율 from VND
export function getCashBuyKRWPrice(
  product: { priceKRW?: number; priceVND?: number } | null | undefined,
  rates?: ExchangeRates
): number {
  if (!product) return 0;
  if (typeof product.priceVND === 'number' && product.priceVND > 0) {
    return calculateKRWFromVND(product.priceVND, rates);
  }
  if (typeof product.priceKRW === 'number' && product.priceKRW > 0 && product.priceKRW < 10000000) {
    return Math.round(product.priceKRW / 1000) * 1000;
  }
  return 0;
}

// Convert KRW to USD (매매기준율 기준)
export function calculateUSDFromKRW(krw: number, rates?: ExchangeRates): number {
  const usdRate = rates?.baseRateUSD || rates?.KRW || 1338.2;
  return Math.round(krw / usdRate);
}

// Formatters
export function formatKRW(amount: number): string {
  return amount.toLocaleString('ko-KR') + '원';
}

export function formatVND(amount: number): string {
  return amount.toLocaleString('ko-KR') + ' ₫';
}

export function formatUSD(amount: number): string {
  return '$' + amount.toLocaleString('en-US');
}


