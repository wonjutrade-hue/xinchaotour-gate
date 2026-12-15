import { LiveFlightResponse } from '../types.js';
import {
  AIRPORT_MAP,
  buildRegularScheduleResponse
} from '../data/flightSchedules.js';

export { AIRPORT_MAP };
export type { AirportMeta } from '../data/flightSchedules.js';

// In-memory cache: key = `${airportCode}_${type}`
interface CacheEntry {
  timestamp: number;
  data: LiveFlightResponse;
}
const cache = new Map<string, CacheEntry>();
const CACHE_TTL_MS = 3 * 60 * 1000; // 3 minutes

export async function fetchLiveFlightData(
  airportCodeParam: string,
  typeParam: 'arrival' | 'departure',
  forceRefresh = false
): Promise<LiveFlightResponse> {
  const airportCode = (airportCodeParam || 'DAD').toUpperCase();
  const type = typeParam === 'departure' ? 'departure' : 'arrival';
  const cacheKey = `${airportCode}_${type}`;

  const cached = cache.get(cacheKey);
  const now = Date.now();
  if (!forceRefresh && cached && now - cached.timestamp < CACHE_TTL_MS) {
    return cached.data;
  }

  const schedule = buildRegularScheduleResponse(
    airportCode,
    type,
    '한국 ↔ 베트남 직항 정기 운항 시간표 기준으로 안내합니다. 실제 출발·도착 변동은 아래 공식 공항 링크에서 확인하실 수 있습니다.'
  );
  cache.set(cacheKey, { timestamp: now, data: schedule });
  return schedule;
}
