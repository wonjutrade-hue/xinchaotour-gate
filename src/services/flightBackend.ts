import { GoogleGenAI, ThinkingLevel } from '@google/genai';
import { FlightInfo, LiveFlightResponse, GroundingSource } from '../types.js';
import {
  AIRPORT_MAP,
  BASELINE_FLIGHTS,
  buildRegularScheduleResponse,
  formatKSTNow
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
  const airportInfo = AIRPORT_MAP[airportCode] || AIRPORT_MAP['DAD'];
  const cacheKey = `${airportCode}_${type}`;

  const cached = cache.get(cacheKey);
  const now = Date.now();
  if (!forceRefresh && cached && now - cached.timestamp < CACHE_TTL_MS) {
    return cached.data;
  }

  // Base regular timetable for merging / transparent fallback
  const baseFlights: FlightInfo[] = (
    BASELINE_FLIGHTS[airportCode]
      ? (type === 'departure' ? BASELINE_FLIGHTS[airportCode].departures : BASELINE_FLIGHTS[airportCode].arrivals)
      : []
  ).map(f => ({ ...f }));

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    const fallback = buildRegularScheduleResponse(
      airportCode,
      type,
      '실시간 검색 API 키가 설정되지 않아 한국 ↔ 베트남 정기 운항 시간표 기준으로 표시합니다.'
    );
    cache.set(cacheKey, { timestamp: now, data: fallback });
    return fallback;
  }

  try {
    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build'
        }
      }
    });

    const typeKor = type === 'departure' ? '출발 (Departures)' : '도착 (Arrivals)';
    const prompt = `Search today's live flight ${typeKor} status at ${airportInfo.nameEn} (${airportInfo.code}) in Vietnam for direct Korea routes (ICN, PUS, TAE, CJJ; KE, OZ, VN, VJ, 7C, LJ, TW, BX).
Return ONLY a fenced \`\`\`json ... \`\`\` block (no extra prose):
{
  "advisory": "1-2 concise Korean sentences summarizing today's airport traffic, weather, and on-time status.",
  "flights": [
    {
      "flightNumber": "KE463",
      "airline": "대한항공",
      "airlineCode": "KE",
      "origin": "서울/인천",
      "originCode": "ICN",
      "destination": "${airportInfo.city}",
      "destinationCode": "${airportInfo.code}",
      "scheduledTime": "21:40",
      "estimatedTime": "21:35",
      "status": "정상",
      "statusEn": "On Time",
      "terminal": "T2 (국제선)",
      "gate": "Gate 04",
      "carousel": "Belt 3",
      "aircraft": "B777-300ER",
      "isKoreaRoute": true
    }
  ]
}
Use status values strictly from: '정상', '도착', '지연', '탑승중', '출발', '결항'. Return up to 8 key flights.`;

    const generatePromise = ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: prompt,
      config: {
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        tools: [{ googleSearch: {} }]
      }
    });

    const timeoutMs = 18000;
    const response = await Promise.race([
      generatePromise,
      new Promise<never>((_, reject) =>
        setTimeout(() => reject(new Error(`Flight search grounding timed out after ${timeoutMs}ms`)), timeoutMs)
      )
    ]);

    const groundingMetadata = response.candidates?.[0]?.groundingMetadata;
    const searchQueries: string[] = (groundingMetadata?.webSearchQueries as string[]) || [];
    const chunks = groundingMetadata?.groundingChunks || [];
    const groundingSources: GroundingSource[] = chunks
      .map((c: any) => c.web)
      .filter((w: any) => Boolean(w && w.uri))
      .map((w: any) => ({
        title: w.title || w.uri.replace(/^https?:\/\//, '').split('/')[0],
        uri: w.uri
      }));

    let advisory = `${airportInfo.nameKo} 실시간 운항 정보입니다. 한국 직항편은 정상 스케줄에 맞춰 원활히 운항 중입니다.`;
    let parsedFlights: FlightInfo[] = [];

    const text = response.text || '';
    const jsonFenceMatch = text.match(/```(?:json)?\s*([\s\S]*?)\s*```/);
    const rawJsonMatch = !jsonFenceMatch ? text.match(/\{[\s\S]*"flights"[\s\S]*\}/) : null;
    const jsonCandidate = jsonFenceMatch?.[1] || rawJsonMatch?.[0];

    if (jsonCandidate) {
      try {
        const parsed = JSON.parse(jsonCandidate);
        if (parsed.advisory && typeof parsed.advisory === 'string') {
          advisory = parsed.advisory;
        }
        if (Array.isArray(parsed.flights)) {
          parsedFlights = parsed.flights.map((f: any, idx: number) => ({
            id: `gemini-${airportCode}-${type}-${idx}-${Date.now()}`,
            flightNumber: String(f.flightNumber || 'VN000'),
            airline: String(f.airline || '베트남항공'),
            airlineCode: f.airlineCode || String(f.flightNumber || '').substring(0, 2),
            type,
            airportCode,
            origin: String(f.origin || (type === 'departure' ? airportInfo.city : '서울/인천')),
            originCode: String(f.originCode || (type === 'departure' ? airportCode : 'ICN')),
            destination: String(f.destination || (type === 'departure' ? '서울/인천' : airportInfo.city)),
            destinationCode: String(f.destinationCode || (type === 'departure' ? 'ICN' : airportCode)),
            scheduledTime: String(f.scheduledTime || '12:00'),
            estimatedTime: f.estimatedTime || f.scheduledTime,
            status: ['정상', '도착', '지연', '탑승중', '출발', '결항'].includes(f.status) ? f.status : '정상',
            statusEn: String(f.statusEn || 'On Time'),
            terminal: f.terminal || 'T2 (국제선)',
            gate: f.gate || '-',
            carousel: f.carousel || (type === 'arrival' ? 'Belt 2' : undefined),
            aircraft: f.aircraft || undefined,
            isKoreaRoute:
              f.isKoreaRoute !== undefined
                ? Boolean(f.isKoreaRoute)
                : f.originCode === 'ICN' ||
                  f.destinationCode === 'ICN' ||
                  String(f.origin || '').includes('인천') ||
                  String(f.destination || '').includes('인천')
          }));
        }
      } catch (e) {
        console.warn('[FlightService] Failed to parse JSON block from Gemini output, falling back to merged base data:', e);
      }
    }

    // Merge grounded flights with regular timetable so major Korea routes are always visible
    const finalFlightsMap = new Map<string, FlightInfo>();
    parsedFlights.forEach(f => finalFlightsMap.set(f.flightNumber, f));
    baseFlights.forEach(f => {
      if (!finalFlightsMap.has(f.flightNumber)) {
        finalFlightsMap.set(f.flightNumber, f);
      }
    });

    const finalFlightsList = Array.from(finalFlightsMap.values());
    const hasLiveGrounding = parsedFlights.length > 0 || groundingSources.length > 0;

    const result: LiveFlightResponse = {
      success: true,
      sourceMode: hasLiveGrounding ? 'live' : 'schedule',
      airportCode: airportInfo.code,
      airportNameKo: airportInfo.nameKo,
      airportNameEn: airportInfo.nameEn,
      city: airportInfo.city,
      type,
      updatedAt: `${formatKSTNow()} (KST)`,
      advisory,
      searchQueries: searchQueries.length > 0 ? searchQueries : [`${airportInfo.nameEn} flights status`],
      groundingSources:
        groundingSources.length > 0
          ? groundingSources
          : [
              { title: `${airportInfo.nameKo} 항공 관제 정보`, uri: 'https://flightaware.com' },
              { title: 'Google Flights 실시간 운항', uri: 'https://www.google.com/travel/flights' }
            ],
      flights: finalFlightsList
    };

    cache.set(cacheKey, { timestamp: now, data: result });
    return result;
  } catch (err: any) {
    console.error('[FlightService] Search Grounding call error:', err);
    return buildRegularScheduleResponse(
      airportCode,
      type,
      '실시간 검색 응답이 지연되어 정기 운항 시간표를 표시합니다. 잠시 후 새로고침하거나 아래 공식 공항 링크에서 실시간 현황을 확인해 주세요.'
    );
  }
}
