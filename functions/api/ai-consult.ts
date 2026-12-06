import { generateAiTravelConsult } from '../../src/services/aiConsultBackend';

interface PagesFunctionEnv {
  GEMINI_API_KEY?: string;
}

interface PagesFunctionContext {
  request: Request;
  env: PagesFunctionEnv;
}

const CORS_HEADERS: Record<string, string> = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Accept',
  'Content-Type': 'application/json; charset=utf-8',
};

export async function onRequestOptions(): Promise<Response> {
  return new Response(null, {
    status: 204,
    headers: CORS_HEADERS,
  });
}

export async function onRequestPost(context: PagesFunctionContext): Promise<Response> {
  try {
    let payload: Record<string, unknown> = {};
    try {
      payload = (await context.request.json()) as Record<string, unknown>;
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

    const result = await generateAiTravelConsult(
      {
        prompt: typeof payload.prompt === 'string' ? payload.prompt : '',
        history: Array.isArray(payload.history) ? (payload.history as any) : undefined,
        userContext:
          payload.userContext && typeof payload.userContext === 'object'
            ? (payload.userContext as Record<string, unknown>)
            : undefined,
      },
      context.env?.GEMINI_API_KEY
    );

    return new Response(JSON.stringify(result.body), {
      status: result.status,
      headers: CORS_HEADERS,
    });
  } catch (err) {
    console.error('[Cloudflare Pages Function /api/ai-consult] Unexpected error:', err);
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
