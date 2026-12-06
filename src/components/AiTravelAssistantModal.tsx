import React, { useState, useRef, useEffect } from 'react';
import {
  X,
  Sparkles,
  Send,
  Bot,
  User,
  MessageCircle,
  RefreshCw,
  AlertCircle,
  RotateCcw,
  ArrowUpRight,
} from 'lucide-react';
import { DEFAULT_KAKAO_LINK, handleOpenKakaoTalkDirect } from '../constants';
import type { Product } from '../types';
import { getCashBuyKRWPrice } from '../lib/exchangeRate';
import type { ExchangeRates } from '../lib/exchangeRate';

interface AiTravelAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenConsultation?: () => void;
  onSelectProduct?: (product: Product) => void;
  products?: Product[];
  rates?: ExchangeRates;
}

interface ChatMessage {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  isError?: boolean;
  retryPrompt?: string;
  recommendedProducts?: Product[];
}

const QUICK_PROMPTS = [
  '🌴 다낭 3박 5일 가족 여행 맞춤 코스 추천해줘',
  '⛳ 베트남 북부·중부·남부 명문 골프장 및 스테이&플레이 추천',
  '🏰 다낭·푸꾸옥 독채 풀빌라 추천과 가격대 알려줘',
  '🚢 하롱베이 5성급 크루즈 & 북부 일정 추천해줘',
];

const INITIAL_WELCOME: ChatMessage = {
  id: 'welcome-msg',
  sender: 'ai',
  text: '신차오! 👋 저는 **신차오투어 베트남 AI 여행 플래너**입니다.\n\n여행 일정, 베트남 권역(북부·중부·남부), 명문 골프 & 스테이앤플레이, 독채 풀빌라 추천과 예상 견적까지 편하게 물어보세요!',
};

function findRelevantProducts(promptText: string, products: Product[]): Product[] {
  if (!products || products.length === 0) return [];
  const lower = promptText.toLowerCase();

  const cityKeywords: Array<{ kw: string[]; match: (p: Product) => boolean }> = [
    { kw: ['다낭', '바나힐', '미케비치', '오행산'], match: (p) => p.city === '다낭' || p.title.includes('다낭') },
    { kw: ['호이안', '호이아나'], match: (p) => p.city === '호이안' || p.title.includes('호이안') },
    { kw: ['후에', '랑코', '퐁냐'], match: (p) => p.city === '후에' || p.title.includes('후에') || p.title.includes('퐁냐') },
    { kw: ['하노이', '스카이레이크', '킹스'], match: (p) => p.city === '하노이' || p.title.includes('하노이') },
    { kw: ['하롱', '크루즈'], match: (p) => p.city === '하롱베이' || p.title.includes('하롱') },
    { kw: ['사파', '닌빈', '하장'], match: (p) => ['사파', '닌빈', '하장'].includes(p.city) },
    { kw: ['푸꾸옥'], match: (p) => p.city === '푸꾸옥' || p.title.includes('푸꾸옥') },
    { kw: ['나트랑', '나짱'], match: (p) => p.city === '나트랑' || p.title.includes('나트랑') },
    { kw: ['달랏'], match: (p) => p.city === '달랏' || p.title.includes('달랏') },
    { kw: ['호치민', '호짬', '붕따우'], match: (p) => p.city === '호치민' || p.city === '붕따우' || p.title.includes('호짬') },
  ];

  const wantsGolf = /골프|라운딩|cc|홀|스테이|캐디|바나힐\s*cc|호이아나/.test(lower);
  const wantsVilla = /풀빌라|빌라|독채|수영장/.test(lower);
  const wantsNorth = /북부|하노이|하롱|사파|닌빈/.test(lower);
  const wantsCentral = /중부|다낭|호이안|후에|퐁냐/.test(lower);
  const wantsSouth = /남부|호치민|푸꾸옥|나트랑|달랏|호짬|붕따우/.test(lower);

  const scored = products.map((p) => {
    let score = 0;
    if (wantsGolf && p.category === '골프투어') score += 6;
    if (wantsVilla && p.category === '풀빌라') score += 6;
    if (!wantsGolf && !wantsVilla && p.category === '자유여행') score += 2;
    if (wantsNorth && p.region === '북부') score += 3;
    if (wantsCentral && p.region === '중부') score += 3;
    if (wantsSouth && p.region === '남부') score += 3;

    for (const ck of cityKeywords) {
      if (ck.kw.some((k) => lower.includes(k)) && ck.match(p)) {
        score += 5;
      }
    }
    if (p.priceKRW > 0) score += 1;
    if (p.isPopular) score += 1;
    return { product: p, score };
  });

  return scored
    .filter((item) => item.score >= 3)
    .sort((a, b) => b.score - a.score)
    .slice(0, 6)
    .map((item) => item.product);
}

function buildCatalogSummary(matched: Product[], rates?: ExchangeRates): string {
  if (matched.length === 0) return '';
  return matched
    .map((p) => {
      const krw = getCashBuyKRWPrice(p, rates);
      const priceText = krw > 0 ? `${krw.toLocaleString('ko-KR')}원` : '맞춤 견적';
      return `- [${p.region}/${p.city}/${p.category}] ${p.title} (${p.duration}, ${priceText})`;
    })
    .join('\n');
}

function renderInlineBold(text: string): React.ReactNode[] {
  const segments = text.split(/(\*\*[^*]+\*\*)/g);
  return segments.map((seg, idx) => {
    if (seg.startsWith('**') && seg.endsWith('**') && seg.length > 4) {
      return (
        <strong key={idx} className="font-extrabold text-slate-900">
          {seg.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={idx}>{seg}</React.Fragment>;
  });
}

function FormattedMessageBody({ text, isUser }: { text: string; isUser: boolean }) {
  if (isUser) {
    return <div className="whitespace-pre-wrap leading-relaxed">{text}</div>;
  }

  const lines = text.split('\n');
  return (
    <div className="space-y-1.5 leading-relaxed">
      {lines.map((rawLine, idx) => {
        const line = rawLine.trim();
        if (!line) {
          return <div key={idx} className="h-1.5" />;
        }
        if (/^-{3,}$/.test(line) || /^\*{3,}$/.test(line)) {
          return <hr key={idx} className="border-slate-200 my-2" />;
        }
        const headingMatch = line.match(/^#{1,4}\s+(.+)$/);
        if (headingMatch) {
          return (
            <h4 key={idx} className="font-black text-slate-900 text-xs sm:text-sm pt-1.5">
              {renderInlineBold(headingMatch[1])}
            </h4>
          );
        }
        const bulletMatch = line.match(/^[-*•]\s+(.+)$/);
        if (bulletMatch) {
          return (
            <div key={idx} className="flex items-start gap-1.5 pl-1">
              <span className="text-teal-700 font-bold shrink-0 mt-0.5">•</span>
              <span className="flex-1">{renderInlineBold(bulletMatch[1])}</span>
            </div>
          );
        }
        const numberedMatch = line.match(/^(\d+\.)\s+(.+)$/);
        if (numberedMatch) {
          return (
            <div key={idx} className="flex items-start gap-1.5 pl-0.5">
              <span className="text-teal-800 font-extrabold shrink-0">{numberedMatch[1]}</span>
              <span className="flex-1">{renderInlineBold(numberedMatch[2])}</span>
            </div>
          );
        }
        return <p key={idx}>{renderInlineBold(line)}</p>;
      })}
    </div>
  );
}

export const AiTravelAssistantModal: React.FC<AiTravelAssistantModalProps> = ({
  isOpen,
  onClose,
  onOpenConsultation,
  onSelectProduct,
  products = [],
  rates,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_WELCOME]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isLoading, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleResetChat = () => {
    if (isLoading) return;
    setMessages([INITIAL_WELCOME]);
    setInput('');
  };

  const handleOpenConsultSafe = () => {
    onClose();
    if (onOpenConsultation) {
      onOpenConsultation();
    } else {
      handleOpenKakaoTalkDirect();
    }
  };

  const requestAiConsult = async (
    promptText: string,
    historyPayload: Array<{ role: 'user' | 'model'; text: string }>,
    catalogSummary: string
  ): Promise<{ reply?: string; error?: string }> => {
    const apiBase = ((import.meta as any).env?.VITE_API_BASE_URL || '').replace(/\/$/, '');
    const endpoint = `${apiBase}/api/ai-consult`;
    const maxAttempts = 2;

    const exchangeRateText = rates?.cashBuyRateKRWPer100VND
      ? `현찰 살 때 100 VND ≈ ${rates.cashBuyRateKRWPer100VND.toFixed(2)} KRW`
      : '현찰 살 때 100 VND ≈ 5.65 KRW';

    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 28000);

      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            prompt: promptText,
            history: historyPayload,
            userContext: {
              exchangeRateText,
              ...(catalogSummary ? { catalogSummary } : {}),
            },
          }),
          signal: controller.signal,
        });

        const contentType = res.headers.get('content-type') || '';

        if (!contentType.includes('application/json')) {
          if (res.status === 404 || res.status === 405) {
            return {
              error:
                '현재 배포된 사이트에 AI 서버 함수(/api/ai-consult)가 아직 반영되지 않았습니다. 최신 코드로 재배포하신 뒤 다시 시도하거나 아래 카카오톡 1:1 상담을 이용해 주세요.',
            };
          }
          if (attempt < maxAttempts && (res.status >= 500 || res.status === 0)) {
            await new Promise((r) => setTimeout(r, 800));
            continue;
          }
          return {
            error:
              'AI 서버 응답 시간이 초과되었거나 일시적으로 연결이 불안정합니다. 아래 [다시 시도] 버튼을 눌러 재요청해 주세요.',
          };
        }

        const data = await res.json();
        if (res.ok && data?.success && data?.reply) {
          return { reply: data.reply };
        }

        const serverError =
          typeof data?.error === 'string' && data.error.trim()
            ? data.error.trim()
            : '서비스 응답이 원활하지 않습니다. 잠시 후 다시 시도해 주세요.';

        if (attempt < maxAttempts && (res.status >= 500 || res.status === 429) && data?.errorCode !== 'MISSING_API_KEY') {
          await new Promise((r) => setTimeout(r, 900));
          continue;
        }

        return { error: serverError };
      } catch (err: any) {
        const isAbort = err?.name === 'AbortError';
        if (attempt < maxAttempts) {
          await new Promise((r) => setTimeout(r, 800));
          continue;
        }
        return {
          error: isAbort
            ? 'AI가 상세 일정과 견적을 계산하는 중 응답 시간이 초과되었습니다. [다시 시도]를 누르시거나 질문을 조금 더 간결하게 입력해 주세요.'
            : '네트워크 연결이 불안정하여 AI 서버에 닿지 못했습니다. [다시 시도]를 누르거나 실시간 카카오톡 상담을 이용해 주세요.',
        };
      } finally {
        clearTimeout(timeoutId);
      }
    }

    return {
      error: '네트워크 연결이 원활하지 않습니다. 잠시 후 다시 시도하거나 카카오톡 상담을 이용해 주세요.',
    };
  };

  const handleSend = async (textToSend?: string, isRetry: boolean = false) => {
    const promptText = (textToSend ?? input).trim();
    if (!promptText || isLoading) return;

    const historyPayload = messages
      .filter((m) => m.id !== INITIAL_WELCOME.id && !m.isError)
      .slice(-8)
      .map((m) => ({
        role: (m.sender === 'user' ? 'user' : 'model') as 'user' | 'model',
        text: m.text,
      }));

    const matchedProducts = findRelevantProducts(promptText, products);
    const catalogSummary = buildCatalogSummary(matchedProducts, rates);

    if (isRetry) {
      setMessages((prev) => prev.filter((m) => !m.isError));
    } else {
      const userMsg: ChatMessage = {
        id: `user-${Date.now()}`,
        sender: 'user',
        text: promptText,
      };
      setMessages((prev) => [...prev, userMsg]);
      if (!textToSend) setInput('');
    }

    setIsLoading(true);
    try {
      const result = await requestAiConsult(promptText, historyPayload, catalogSummary);
      if (result.reply) {
        setMessages((prev) => [
          ...prev,
          {
            id: `ai-${Date.now()}`,
            sender: 'ai',
            text: result.reply!,
            recommendedProducts: matchedProducts.slice(0, 3),
          },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            id: `err-${Date.now()}`,
            sender: 'ai',
            text: result.error || '일시적인 오류가 발생했습니다. 다시 시도해 주세요.',
            isError: true,
            retryPrompt: promptText,
          },
        ]);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-fadeIn"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full h-[680px] max-h-[90vh] flex flex-col overflow-hidden border border-slate-100">
        {/* Header */}
        <div className="bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 text-slate-950 p-4 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-10 h-10 rounded-2xl bg-slate-950/20 flex items-center justify-center text-slate-950 shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h3 className="font-black text-base text-slate-950 truncate">
                신차오 베트남 AI 여행 플래너
              </h3>
              <p className="text-[11px] font-bold text-slate-900 truncate">
                맞춤 베트남 일정 · 골프 · 풀빌라 &amp; 예상 견적 어드바이저
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            {messages.length > 1 && (
              <button
                type="button"
                onClick={handleResetChat}
                disabled={isLoading}
                className="px-2.5 py-1.5 rounded-xl bg-slate-950/15 hover:bg-slate-950/25 text-slate-950 text-[11px] font-extrabold flex items-center gap-1 transition-colors cursor-pointer disabled:opacity-40"
                title="새 대화 시작"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">새 대화</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-slate-950/20 hover:bg-slate-950/30 flex items-center justify-center text-slate-950 transition-colors cursor-pointer"
              title="닫기 (ESC)"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Chat Messages */}
        <div className="p-4 flex-1 overflow-y-auto space-y-4 bg-slate-50">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex items-start gap-2.5 ${
                msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row'
              }`}
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs shrink-0 font-bold ${
                  msg.sender === 'user'
                    ? 'bg-teal-700 text-white'
                    : msg.isError
                      ? 'bg-rose-100 text-rose-700 border border-rose-200'
                      : 'bg-amber-400 text-slate-950'
                }`}
              >
                {msg.sender === 'user' ? (
                  <User className="w-4 h-4" />
                ) : msg.isError ? (
                  <AlertCircle className="w-4 h-4" />
                ) : (
                  <Bot className="w-4 h-4" />
                )}
              </div>

              <div
                className={`max-w-[84%] p-3.5 rounded-2xl text-xs sm:text-sm shadow-xs ${
                  msg.sender === 'user'
                    ? 'bg-teal-700 text-white rounded-tr-none font-medium'
                    : msg.isError
                      ? 'bg-rose-50 text-rose-900 border border-rose-200 rounded-tl-none space-y-2.5'
                      : 'bg-white text-slate-800 border border-slate-200 rounded-tl-none space-y-3'
                }`}
              >
                <FormattedMessageBody text={msg.text} isUser={msg.sender === 'user'} />

                {/* Related XinChaoTour Products Shortcuts */}
                {!msg.isError &&
                  msg.recommendedProducts &&
                  msg.recommendedProducts.length > 0 &&
                  onSelectProduct && (
                    <div className="pt-2.5 border-t border-slate-100 space-y-1.5">
                      <div className="text-[11px] font-black text-teal-800">
                        관련 신차오투어 추천 상품 바로보기
                      </div>
                      <div className="space-y-1.5">
                        {msg.recommendedProducts.map((prod) => (
                          <button
                            key={prod.id}
                            type="button"
                            onClick={() => onSelectProduct(prod)}
                            className="w-full text-left p-2.5 rounded-xl bg-slate-50 hover:bg-emerald-50 border border-slate-200/80 hover:border-emerald-300 transition-colors flex items-center justify-between gap-2 cursor-pointer group"
                          >
                            <div className="min-w-0">
                              <div className="text-xs font-extrabold text-slate-900 group-hover:text-emerald-800 truncate">
                                {prod.title}
                              </div>
                              <div className="text-[11px] text-slate-500 font-medium tabular-nums">
                                {prod.region} · {prod.city} · {prod.duration}
                                {(() => {
                                  const krw = getCashBuyKRWPrice(prod, rates);
                                  return krw > 0 ? ` · ${krw.toLocaleString('ko-KR')}원` : ' · 맞춤 견적';
                                })()}
                              </div>
                            </div>
                            <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-700 shrink-0" />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                {msg.isError && msg.retryPrompt && (
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => handleSend(msg.retryPrompt, true)}
                      disabled={isLoading}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-colors cursor-pointer disabled:opacity-50"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span>다시 시도</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleOpenConsultSafe}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold transition-colors cursor-pointer"
                    >
                      <span>1:1 견적 신청</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex items-center gap-2 text-slate-500 text-xs font-bold p-2">
              <Sparkles className="w-4 h-4 animate-spin text-amber-500" />
              <span>신차오 AI가 베트남 맞춤 일정과 예상 견적을 분석하고 있습니다...</span>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Quick Prompts */}
        <div className="p-2.5 bg-white border-t border-slate-200 overflow-x-auto flex gap-1.5 shrink-0 scrollbar-none">
          {QUICK_PROMPTS.map((qp, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => handleSend(qp)}
              disabled={isLoading}
              className="text-[11px] font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 disabled:opacity-50 px-2.5 py-1.5 rounded-xl whitespace-nowrap transition-colors cursor-pointer shrink-0"
            >
              {qp}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <div className="p-3 bg-white border-t border-slate-200 flex items-center gap-2">
          <input
            type="text"
            placeholder="베트남 여행 일정, 인원, 예산 등을 편하게 물어보세요..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.nativeEvent.isComposing) {
                handleSend();
              }
            }}
            className="flex-1 bg-slate-100 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-amber-500"
          />
          <button
            type="button"
            onClick={() => handleSend()}
            disabled={isLoading || !input.trim()}
            className="bg-amber-500 hover:bg-amber-600 disabled:opacity-40 text-slate-950 font-bold p-2.5 rounded-xl transition-all shadow-xs cursor-pointer shrink-0"
            title="질문 보내기"
          >
            <Send className="w-4 h-4" />
          </button>
          <a
            href={DEFAULT_KAKAO_LINK}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleOpenKakaoTalkDirect}
            className="bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-black px-3 py-2.5 rounded-xl flex items-center gap-1 shrink-0 cursor-pointer"
            title="2단계 없이 카카오톡 개인/직영 1:1 바로 연결"
          >
            <MessageCircle className="w-3.5 h-3.5 fill-slate-950" />
            <span className="hidden sm:inline">카톡 바로연결</span>
          </a>
          <button
            type="button"
            onClick={handleOpenConsultSafe}
            className="bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold px-3 py-2.5 rounded-xl flex items-center gap-1 shrink-0 cursor-pointer"
            title="상세 맞춤 견적서 신청"
          >
            <span>견적신청</span>
          </button>
        </div>
      </div>
    </div>
  );
};
