import { LiveFlightResponse } from '../types';
import { buildRegularScheduleResponse } from '../data/flightSchedules';

export const flightService = {
  async getLiveFlights(
    airportCode: string = 'DAD',
    type: 'arrival' | 'departure' = 'arrival',
    forceRefresh: boolean = false,
    externalSignal?: AbortSignal
  ): Promise<LiveFlightResponse> {
    const url = `/api/flights/live?airport=${encodeURIComponent(airportCode)}&type=${encodeURIComponent(type)}${
      forceRefresh ? '&refresh=true' : ''
    }`;

    const maxAttempts = 2;

    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
      if (externalSignal?.aborted) {
        throw new DOMException('Aborted', 'AbortError');
      }

      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 22000);
      const onExternalAbort = () => controller.abort();
      externalSignal?.addEventListener('abort', onExternalAbort, { once: true });

      try {
        const res = await fetch(url, {
          signal: controller.signal,
          headers: { Accept: 'application/json' }
        });

        const contentType = res.headers.get('content-type') || '';

        // Static SPA deployments (e.g. Cloudflare Pages without Node /api backend)
        // return index.html (text/html) or 404 for /api/* routes.
        // Immediately return the transparent regular Korea-Vietnam flight schedule + official live tracker links.
        if (res.status === 404 || !contentType.includes('application/json')) {
          return buildRegularScheduleResponse(
            airportCode,
            type,
            '한국 ↔ 베트남 정기 직항편 표준 스케줄입니다. 기상·지연 등 실시간 변동은 아래 공식 공항/항공 추적 링크에서 바로 확인하실 수 있습니다.'
          );
        }

        if (!res.ok) {
          throw new Error(`Flight request failed with status: ${res.status}`);
        }

        const data = (await res.json()) as LiveFlightResponse;
        if (!data || !Array.isArray(data.flights)) {
          throw new Error('Invalid flight payload received');
        }
        return data;
      } catch (err: any) {
        if (externalSignal?.aborted) {
          throw err;
        }
        if (attempt < maxAttempts) {
          await new Promise(resolve => setTimeout(resolve, 600));
        }
      } finally {
        clearTimeout(timeoutId);
        externalSignal?.removeEventListener('abort', onExternalAbort);
      }
    }

    // Graceful fallback if live backend endpoint is temporarily unreachable or timed out
    return buildRegularScheduleResponse(
      airportCode,
      type,
      '실시간 검색 서버 연결이 지연되어 정기 운항 시간표를 표시합니다. 상단의 새로고침 버튼 또는 아래 공식 공항 링크에서 실시간 현황을 확인하실 수 있습니다.'
    );
  }
};
