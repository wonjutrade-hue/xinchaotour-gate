import React, { useState, useRef, useEffect } from 'react';
import { X, Sparkles, Send, Bot, User, MessageCircle, RefreshCw, AlertCircle } from 'lucide-react';
import { DEFAULT_KAKAO_LINK, handleOpenKakaoTalkDirect } from '../constants';

interface AiTravelAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenConsultation: () => void;
}

interface ChatMessage {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  isError?: boolean;
  retryPrompt?: string;
}

const QUICK_PROMPTS = [
  '🌴 다낭 3박 5일 가족 여행 맞춤 코스 추천해줘',
  '⛳ 베트남 대표 명문 골프장 및 바나힐 CC 특징',
  '🏰 푸꾸옥 독채 풀빌라 추천과 가격대 알려줘',
  '🚢 하롱베이 5성급 럭셔리 크루즈 포함사항은?',
];

const INITIAL_WELCOME: ChatMessage = {
  id: 'welcome-msg',
  sender: 'ai',
  text: '신차오! 👋 저는 **신차오투어 베트남 AI 전문 상담원**입니다.\n\n여행 일정, 베트남 지역(하노이/다낭/나트랑/푸꾸옥), 골프 라운딩, 풀빌라 추천 등 궁금하신 점을 편하게 물어보세요!',
};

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

  if (!isOpen) return null;

  const requestAiConsult = async (
    promptText: string,
    historyPayload: Array<{ role: 'user' | 'model'; text: string }>
  ): Promise<{ reply?: string; error?: string }> => {
    const apiBase = ((import.meta as any).env?.VITE_API_BASE_URL || '').replace(/\/$/, '');
    const endpoint = `${apiBase}/api/ai-consult`;
    const maxAttempts = 2;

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
          }),
          signal: controller.signal,
        });

        const contentType = res.headers.get('content-type') || '';

        if (!contentType.includes('application/json')) {
          if (res.status === 404 || res.status === 405) {
            return {
              error:
                '현재 접속하신 주소에서는 AI 상담 서버(/api/ai-consult)가 연결되어 있지 않습니다. 아래 카카오톡 1:1 상담 또는 견적 신청 버튼을 이용해 주세요.',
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

        // Retry once on transient 5xx or 429 errors
        if (attempt < maxAttempts && (res.status >= 500 || res.status === 429)) {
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
      const result = await requestAiConsult(promptText, historyPayload);
      if (result.reply) {
        setMessages((prev) => [
          ...prev,
          {
            id: `ai-${Date.now()}`,
            sender: 'ai',
            text: result.reply!,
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
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-fadeIn">
      <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full h-[650px] max-h-[90vh] flex flex-col overflow-hidden border border-slate-100">
        {/* Header */}
        <div className="bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 text-slate-950 p-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-slate-950/20 flex items-center justify-center text-slate-950">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-black text-base text-slate-950">
                신차오 베트남 AI 여행 가이드
              </h3>
              <p className="text-[11px] font-bold text-slate-900">
                Gemini AI 기반 맞춤 베트남 일정 &amp; 견적 어드바이저
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-950/20 hover:bg-slate-950/30 flex items-center justify-center text-slate-950 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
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
                className={`max-w-[82%] p-3.5 rounded-2xl text-xs sm:text-sm shadow-xs ${
                  msg.sender === 'user'
                    ? 'bg-teal-700 text-white rounded-tr-none font-medium'
                    : msg.isError
                      ? 'bg-rose-50 text-rose-900 border border-rose-200 rounded-tl-none space-y-2.5'
                      : 'bg-white text-slate-800 border border-slate-200 rounded-tl-none'
                }`}
              >
                <FormattedMessageBody text={msg.text} isUser={msg.sender === 'user'} />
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
                      onClick={() => {
                        onClose();
                        onOpenConsultation();
                      }}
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
        <div className="p-2.5 bg-white border-t border-slate-200 overflow-x-auto flex gap-1.5 shrink-0">
          {QUICK_PROMPTS.map((qp, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => handleSend(qp)}
              disabled={isLoading}
              className="text-[11px] font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 disabled:opacity-50 px-2.5 py-1.5 rounded-xl whitespace-nowrap transition-colors cursor-pointer"
            >
              {qp}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <div className="p-3 bg-white border-t border-slate-200 flex items-center gap-2">
          <input
            type="text"
            placeholder="베트남 여행에 대해 궁금한 점을 물어보세요..."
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
            className="bg-amber-500 hover:bg-amber-600 disabled:opacity-40 text-slate-950 font-bold p-2.5 rounded-xl transition-all shadow-xs cursor-pointer"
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
            onClick={() => {
              onClose();
              onOpenConsultation();
            }}
            className="bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold px-3 py-2.5 rounded-xl flex items-center gap-1 shrink-0 cursor-pointer"
            title="상세 맞춤 견적서 신청"
          >
            <span className="hidden sm:inline">견적신청</span>
          </button>
        </div>
      </div>
    </div>
  );
};
