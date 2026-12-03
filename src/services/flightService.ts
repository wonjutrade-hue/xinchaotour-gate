import { LiveFlightResponse } from '../types';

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

    let lastError: Error | null = null;
    const maxAttempts = 2;

    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
      if (externalSignal?.aborted) {
        throw new DOMException('Aborted', 'AbortError');
      }

      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 28000);
      const onExternalAbort = () => controller.abort();
      externalSignal?.addEventListener('abort', onExternalAbort, { once: true });

      try {
        const res = await fetch(url, {
          signal: controller.signal,
          headers: { Accept: 'application/json' }
        });

        const contentType = res.headers.get('content-type') || '';
        if (!res.ok) {
          throw new Error(`Flight request failed with status: ${res.status}`);
        }
        if (!contentType.includes('application/json')) {
          throw new Error('Unexpected non-JSON response from flight endpoint');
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
        lastError = err instanceof Error ? err : new Error(String(err));
        if (attempt < maxAttempts) {
          await new Promise(resolve => setTimeout(resolve, 800));
        }
      } finally {
        clearTimeout(timeoutId);
        externalSignal?.removeEventListener('abort', onExternalAbort);
      }
    }

    throw lastError || new Error('Failed to load live flight data');
  }
};
