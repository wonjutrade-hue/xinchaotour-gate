import { GoogleGenAI, ThinkingLevel } from '@google/genai';

export interface AiConsultHistoryItem {
  role: 'user' | 'model';
  text: string;
}

export interface AiConsultRequest {
  prompt: string;
  history?: AiConsultHistoryItem[];
  userContext?: Record<string, unknown>;
}

export interface AiConsultResult {
  status: number;
  body: {
    success: boolean;
    reply?: string;
    error?: string;
    errorCode?: 'BAD_REQUEST' | 'MISSING_API_KEY' | 'API_KEY_INVALID' | 'RATE_LIMIT' | 'UPSTREAM_ERROR';
  };
}

const SYSTEM_INSTRUCTION = `너는 대한민국 베트남 여행 전문 여행사 '신차오투어(Xin Chao Tour)'의 1:1 베트남 여행 플래너 AI 상담원이다.
반드시 한국어로 친절하고 명확하게 답변하라.

[응답 구성 원칙]
1. 고객이 구체적인 조건(지역, 일정, 인원, 차량, 숙소/풀빌라 예산, 관광지, 가이드, 골프 등)을 제시하면, 요청한 모든 조건을 빠짐없이 반영해 **항목별 예상 견적(한국 원화·현찰 살 때 환율 기준)**과 **일자별 추천 동선**을 깔끔하게 정리하라.
2. [신차오투어 보유 상품 참고]가 함께 전달된 경우, 고객 요청에 맞는 실제 보유 상품명과 가격을 자연스럽게 추천에 포함하라.
3. 분량은 핵심 정보를 밀도 있게 담아 700~1,100자 내외로 간결하고 읽기 쉽게 작성하라 (과도하게 장황한 설명은 피한다).
4. 신차오투어의 핵심 강점(100% 단독 전용 차량, 한국어 가능 전담 가이드, 노쇼핑/노옵션, 24시간 카카오톡 현지 케어)을 자연스럽게 녹여내라.
5. 요금은 변동 가능한 '참고 예상 견적'임을 한 줄로 밝히고, 확정 견적은 카카오톡 1:1 상담(010-5365-6019) 또는 견적 신청으로 안내하라.
6. 베트남 주요 권역(북부: 하노이·하롱베이·닌빈·사파, 중부: 다낭·호이안·후에, 남부: 나트랑·달랏·호치민·푸꾸옥·호짬)의 실제 동선과 이동 시간을 정확히 반영하라.`;

function resolveApiKey(apiKeyOverride?: string): string | null {
  const candidates: Array<string | undefined> = [
    apiKeyOverride,
    typeof process !== 'undefined' && process?.env ? process.env.GEMINI_API_KEY : undefined,
    typeof process !== 'undefined' && process?.env ? process.env.GOOGLE_API_KEY : undefined,
    typeof process !== 'undefined' && process?.env ? process.env.API_KEY : undefined,
  ];
  for (const raw of candidates) {
    const val = typeof raw === 'string' ? raw.trim() : '';
    if (val && val !== 'MY_GEMINI_API_KEY') {
      return val;
    }
  }
  return null;
}

function createGenAIClient(apiKeyOverride?: string): GoogleGenAI | null {
  const apiKey = resolveApiKey(apiKeyOverride);
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function classifyGeminiError(err: unknown): {
  status: number;
  errorCode: 'API_KEY_INVALID' | 'RATE_LIMIT' | 'UPSTREAM_ERROR';
  message: string;
  retryable: boolean;
} {
  const rawMessage = err instanceof Error ? err.message : String(err || '');
  const statusNum = (err as { status?: number; code?: number })?.status ?? (err as { code?: number })?.code;
  const upper = rawMessage.toUpperCase();

  if (
    statusNum === 401 ||
    statusNum === 403 ||
    upper.includes('API_KEY_INVALID') ||
    upper.includes('PERMISSION_DENIED') ||
    upper.includes('API KEY NOT VALID')
  ) {
    return {
      status: 502,
      errorCode: 'API_KEY_INVALID',
      message: 'AI 서비스 인증 키가 올바르지 않습니다. 배포 환경(Cloudflare Pages / Settings > Secrets)의 GEMINI_API_KEY를 확인해 주세요.',
      retryable: false,
    };
  }

  if (statusNum === 429 || upper.includes('RESOURCE_EXHAUSTED') || upper.includes('QUOTA')) {
    return {
      status: 429,
      errorCode: 'RATE_LIMIT',
      message: '현재 AI 상담 요청이 많아 응답이 지연되고 있습니다. 잠시 후 다시 시도해 주세요.',
      retryable: true,
    };
  }

  const isTransient =
    statusNum === 500 ||
    statusNum === 502 ||
    statusNum === 503 ||
    statusNum === 504 ||
    upper.includes('UNAVAILABLE') ||
    upper.includes('DEADLINE_EXCEEDED') ||
    upper.includes('TIMEOUT') ||
    upper.includes('FETCH FAILED');

  return {
    status: 502,
    errorCode: 'UPSTREAM_ERROR',
    message: 'AI 서버 응답이 일시적으로 지연되고 있습니다. 잠시 후 다시 시도하거나 카카오톡 1:1 상담을 이용해 주세요.',
    retryable: isTransient,
  };
}

export async function generateAiTravelConsult(
  input: AiConsultRequest,
  apiKeyOverride?: string
): Promise<AiConsultResult> {
  const prompt = typeof input.prompt === 'string' ? input.prompt.trim() : '';
  if (!prompt) {
    return {
      status: 400,
      body: {
        success: false,
        errorCode: 'BAD_REQUEST',
        error: '질문 내용을 입력해 주세요.',
      },
    };
  }

  const ai = createGenAIClient(apiKeyOverride);
  if (!ai) {
    return {
      status: 503,
      body: {
        success: false,
        errorCode: 'MISSING_API_KEY',
        error:
          'AI 상담 서버에 GEMINI_API_KEY 환경변수가 설정되지 않았습니다. Cloudflare Pages 설정(Settings > Environment variables) 또는 AI Studio Settings > Secrets에 GEMINI_API_KEY를 등록해 주세요.',
      },
    };
  }

  const sanitizedHistory: Array<{ role: 'user' | 'model'; parts: Array<{ text: string }> }> = [];
  if (Array.isArray(input.history)) {
    const recent = input.history.slice(-8);
    for (const item of recent) {
      if (!item || typeof item.text !== 'string' || !item.text.trim()) continue;
      const role = item.role === 'model' ? 'model' : 'user';
      if (sanitizedHistory.length === 0 && role !== 'user') continue;
      const last = sanitizedHistory[sanitizedHistory.length - 1];
      if (last && last.role === role) {
        last.parts[0].text += `\n${item.text.trim()}`;
      } else {
        sanitizedHistory.push({ role, parts: [{ text: item.text.trim() }] });
      }
    }
    if (sanitizedHistory.length > 0 && sanitizedHistory[sanitizedHistory.length - 1].role === 'user') {
      sanitizedHistory.pop();
    }
  }

  const contextParts: string[] = [];
  if (input.userContext && typeof input.userContext === 'object') {
    const { catalogSummary, exchangeRateText, ...rest } = input.userContext as Record<string, unknown>;
    if (typeof exchangeRateText === 'string' && exchangeRateText.trim()) {
      contextParts.push(`[적용 환율 참고]: ${exchangeRateText.trim()}`);
    }
    if (typeof catalogSummary === 'string' && catalogSummary.trim()) {
      contextParts.push(`[신차오투어 보유 상품 참고]\n${catalogSummary.trim()}`);
    }
    if (Object.keys(rest).length > 0) {
      contextParts.push(`[참고 맥락]: ${JSON.stringify(rest)}`);
    }
  }

  const contextSuffix = contextParts.length > 0 ? `\n\n${contextParts.join('\n\n')}` : '';

  const contents = [
    ...sanitizedHistory,
    { role: 'user' as const, parts: [{ text: `${prompt}${contextSuffix}` }] },
  ];

  const maxAttempts = 2;
  let lastClassified: {
    status: number;
    errorCode: 'API_KEY_INVALID' | 'RATE_LIMIT' | 'UPSTREAM_ERROR';
    message: string;
    retryable: boolean;
  } = {
    status: 502,
    errorCode: 'UPSTREAM_ERROR',
    message: 'AI 서버 응답이 일시적으로 지연되고 있습니다. 잠시 후 다시 시도해 주세요.',
    retryable: false,
  };

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          thinkingConfig: {
            thinkingLevel: ThinkingLevel.LOW,
          },
        },
      });

      const replyText = (response.text || '').trim();
      if (!replyText) {
        throw new Error('Empty response from Gemini');
      }

      return {
        status: 200,
        body: {
          success: true,
          reply: replyText,
        },
      };
    } catch (err) {
      console.error(`[AI Consult] Attempt ${attempt}/${maxAttempts} failed:`, err);
      const classified = classifyGeminiError(err);
      lastClassified = classified;

      if (!classified.retryable || attempt >= maxAttempts) {
        break;
      }
      await new Promise((resolve) => setTimeout(resolve, 700 * attempt));
    }
  }

  return {
    status: lastClassified.status,
    body: {
      success: false,
      errorCode: lastClassified.errorCode,
      error: lastClassified.message,
    },
  };
}
