import React, { useEffect, useMemo, useState } from 'react';
import type { User } from 'firebase/auth';
import {
  CheckCircle2,
  Copy,
  Download,
  FileSpreadsheet,
  Lock,
  LogOut,
  Mail,
  Send,
  ShieldAlert,
  Search,
  Loader2,
  X,
  AlertTriangle,
  ExternalLink
} from 'lucide-react';
import * as XLSX from 'xlsx';
import type { Product } from '../types';
import { CENTRAL_GRAND_TOUR_ID } from '../data/centralGrandTourPricing';
import { ALL_TOUR_COST_BREAKDOWNS } from '../data/allTourCostBreakdowns';
import {
  buildTourEstimateExcelBase64,
  downloadTourEstimateExcel
} from '../lib/tourEstimateExcel';
import {
  buildAllProductsWorkbookBase64,
  buildTourEstimateEmailContent,
  downloadAllProductsWorkbook,
  getConfidentialBreakdownForProduct
} from '../lib/adminCostEstimator';
import {
  FIREBASE_AUTHORIZED_DOMAINS_URL,
  buildGmailWebComposeUrl,
  formatGmailAuthError,
  getCurrentGoogleUser,
  getGmailAccessToken,
  initGmailAuth,
  isLikelyNonGmailAccount,
  isUnauthorizedDomainError,
  logoutGmailAuth,
  sendGmailWithAttachment,
  signInWithGoogleForGmail
} from '../services/gmailClient';
import { ExchangeRates, getCashBuyKRWPrice } from '../lib/exchangeRate';

interface AdminCostEstimateTabProps {
  products: Product[];
  rates?: ExchangeRates;
  onNotify: (msg: string, type?: 'success' | 'error') => void;
}

type EmailMode = 'single' | 'all';

interface PendingEmailConfirmation {
  mode: EmailMode;
  recipient: string;
  subject: string;
  attachmentFilename: string;
  summaryText: string;
}

const GoogleSignInButton: React.FC<{
  onClick: () => void;
  disabled?: boolean;
  isLoading?: boolean;
  compact?: boolean;
}> = ({ onClick, disabled, isLoading, compact = false }) => (
  <button
    type="button"
    onClick={onClick}
    disabled={disabled || isLoading}
    className={`inline-flex items-center justify-center gap-2.5 bg-white hover:bg-slate-100 active:bg-slate-200 text-slate-900 border border-slate-300 rounded-lg font-bold shadow-md transition-colors cursor-pointer disabled:opacity-60 shrink-0 ${
      compact ? 'px-3.5 py-2 text-xs' : 'px-4 py-2.5 text-sm'
    }`}
  >
    <span className="w-[18px] h-[18px] shrink-0 block">
      <svg
        version="1.1"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 48 48"
        className="w-full h-full block"
        aria-hidden="true"
      >
        <path
          fill="#EA4335"
          d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
        />
        <path
          fill="#4285F4"
          d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
        />
        <path
          fill="#FBBC05"
          d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
        />
        <path
          fill="#34A853"
          d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
        />
        <path fill="none" d="M0 0h48v48H0z" />
      </svg>
    </span>
    <span className="text-slate-900 font-bold tracking-tight whitespace-nowrap">
      {isLoading ? 'Google 로그인 중...' : 'Sign in with Google'}
    </span>
  </button>
);

export const AdminCostEstimateTab: React.FC<AdminCostEstimateTabProps> = ({
  products,
  rates,
  onNotify
}) => {
  const [recipientEmail, setRecipientEmail] = useState('wonjutrade@hanmail.net');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProductId, setSelectedProductId] = useState<string>(() => {
    const central = products.find((p) => p.id === CENTRAL_GRAND_TOUR_ID);
    return central ? central.id : products[0]?.id || '';
  });

  // Google Gmail Auth State
  const [needsAuth, setNeedsAuth] = useState<boolean>(() => !getGmailAccessToken());
  const [googleUser, setGoogleUser] = useState<User | null>(() => getCurrentGoogleUser());
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [isDomainBlocked, setIsDomainBlocked] = useState(false);
  const [domainCopied, setDomainCopied] = useState(false);

  // Email sending + Confirmation modal state
  const [pendingConfirm, setPendingConfirm] = useState<PendingEmailConfirmation | null>(null);
  const [isSending, setIsSending] = useState(false);
  const [sendError, setSendError] = useState<string | null>(null);
  const [lastSentMessage, setLastSentMessage] = useState<string | null>(null);

  const currentHostname = typeof window !== 'undefined' ? window.location.hostname : 'xinchaotour.com';

  useEffect(() => {
    const unsubscribe = initGmailAuth(
      (user) => {
        setGoogleUser(user);
        setNeedsAuth(false);
        setAuthError(null);
      },
      () => {
        setNeedsAuth(true);
      }
    );
    return () => unsubscribe();
  }, []);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const sorted = [...products].sort((a, b) => {
      if (a.id === CENTRAL_GRAND_TOUR_ID) return -1;
      if (b.id === CENTRAL_GRAND_TOUR_ID) return 1;
      return 0;
    });
    if (!q) return sorted;
    return sorted.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.city.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.id.toLowerCase().includes(q)
    );
  }, [products, searchQuery]);

  const selectedProduct = useMemo(() => {
    return (
      products.find((p) => p.id === selectedProductId) ||
      filteredProducts[0] ||
      products[0] ||
      null
    );
  }, [products, filteredProducts, selectedProductId]);

  const breakdownResult = useMemo(() => {
    if (!selectedProduct) return null;
    return getConfidentialBreakdownForProduct(selectedProduct, rates);
  }, [selectedProduct, rates]);

  const categorySummary = useMemo(() => {
    if (!breakdownResult) return [];
    const map = new Map<string, { krw: number; vnd: number }>();
    breakdownResult.breakdown.items.forEach((item) => {
      const prev = map.get(item.category) || { krw: 0, vnd: 0 };
      map.set(item.category, {
        krw: prev.krw + item.perPersonKRW,
        vnd: prev.vnd + item.perPersonVND
      });
    });
    return Array.from(map.entries()).map(([category, totals]) => ({
      category,
      ...totals,
      percent:
        breakdownResult.breakdown.totalPerPersonKRW > 0
          ? Math.round((totals.krw / breakdownResult.breakdown.totalPerPersonKRW) * 1000) / 10
          : 0
    }));
  }, [breakdownResult]);

  const isNonGmailSender = useMemo(
    () => !needsAuth && isLikelyNonGmailAccount(googleUser?.email),
    [needsAuth, googleUser]
  );

  const handleCopyHostname = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(currentHostname);
        setDomainCopied(true);
        setTimeout(() => setDomainCopied(false), 2500);
      }
    } catch {
      // ignore clipboard errors
    }
  };

  const handleGoogleLogin = async (): Promise<boolean> => {
    setIsLoggingIn(true);
    setAuthError(null);
    setSendError(null);
    setIsDomainBlocked(false);
    try {
      const result = await signInWithGoogleForGmail();
      setGoogleUser(result.user);
      setNeedsAuth(false);
      if (isLikelyNonGmailAccount(result.user.email)) {
        const warnMsg = `연결된 계정(${result.user.email})은 Gmail 메일함이 없는 외부 이메일 계정입니다. 발송은 @gmail.com 계정으로 변경해 주세요.`;
        setAuthError(warnMsg);
        if (!pendingConfirm) {
          onNotify(warnMsg, 'error');
        }
        return false;
      }
      onNotify(
        `Google 계정(${result.user.email || '연결 완료'})으로 Gmail 발송 준비가 완료되었습니다.`,
        'success'
      );
      return true;
    } catch (err: any) {
      console.error('Google Sign-In failed:', err);
      const domainBlocked = isUnauthorizedDomainError(err);
      setIsDomainBlocked(domainBlocked);
      const friendly = formatGmailAuthError(err);
      setAuthError(friendly);
      if (!pendingConfirm) {
        onNotify(friendly, 'error');
      }
      return false;
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleGoogleLogout = async () => {
    await logoutGmailAuth();
    setGoogleUser(null);
    setNeedsAuth(true);
    setAuthError(null);
    onNotify('Gmail 발송 계정 연결을 해제했습니다.', 'success');
  };

  const handleDownloadAndCopyFallback = async (mode: EmailMode) => {
    try {
      let textToCopy = '';
      if (mode === 'single' && selectedProduct && breakdownResult) {
        downloadTourEstimateExcel(selectedProduct, breakdownResult.breakdown);
        const content = buildTourEstimateEmailContent(
          selectedProduct,
          breakdownResult.breakdown,
          rates
        );
        textToCopy = `받는 사람: ${recipientEmail.trim()}\n제목: ${content.subject}\n\n${content.textBody}`;
      } else {
        const { base64, fileName } = buildAllProductsWorkbookBase64(products, rates);
        const wb = XLSX.read(base64, { type: 'base64' });
        XLSX.writeFile(wb, fileName);
        textToCopy = [
          `받는 사람: ${recipientEmail.trim()}`,
          `첨부 파일: ${fileName}`,
          '',
          ...products.map((p, idx) => {
            const { breakdown } = getConfidentialBreakdownForProduct(p, rates);
            const liveKRW = getCashBuyKRWPrice(p, rates);
            return `${idx + 1}. [${p.category}/${p.city}] ${p.title} -> 홈페이지 표시가: ${liveKRW > 0 ? `${liveKRW.toLocaleString()}원` : '가격 문의'} (내부 산출: ${breakdown.totalPerPersonKRW.toLocaleString()}원)`;
          })
        ].join('\n');
      }

      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(textToCopy);
        onNotify(
          '엑셀 파일을 PC에 저장하고, 이메일 본문 내용을 클립보드에 복사했습니다.',
          'success'
        );
      } else {
        onNotify('엑셀 파일을 PC에 저장했습니다.', 'success');
      }
    } catch (err: any) {
      onNotify(err?.message || '엑셀 저장 중 오류가 발생했습니다.', 'error');
    }
  };

  const requestConfirmSend = (mode: EmailMode) => {
    const trimmedEmail = recipientEmail.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      onNotify('받는 분 이메일 주소를 정확히 입력해 주세요.', 'error');
      return;
    }

    setAuthError(null);
    setSendError(null);

    if (mode === 'single') {
      if (!selectedProduct || !breakdownResult) return;
      const emailContent = buildTourEstimateEmailContent(
        selectedProduct,
        breakdownResult.breakdown,
        rates
      );
      setPendingConfirm({
        mode: 'single',
        recipient: trimmedEmail,
        subject: emailContent.subject,
        attachmentFilename: breakdownResult.breakdown.excelFileName,
        summaryText: `${selectedProduct.title} (항목 ${breakdownResult.breakdown.items.length}건 / 합계 ${breakdownResult.breakdown.totalPerPersonKRW.toLocaleString()}원)`
      });
    } else {
      const dateStr = new Date().toISOString().slice(0, 10);
      setPendingConfirm({
        mode: 'all',
        recipient: trimmedEmail,
        subject: `[신차오투어 관리자 대외비] 전체 ${products.length}개 여행상품 항목별 예상가격 통합 엑셀 (${dateStr})`,
        attachmentFilename: `신차오투어_전상품_항목별_예상가격표_${dateStr}.xlsx`,
        summaryText: `전체 등록 상품 ${products.length}개의 요약 단가표 + 전 상품 항목별 세부 내역 통합 엑셀 파일`
      });
    }
  };

  const handleExecuteSendEmail = async () => {
    if (!pendingConfirm) return;
    setSendError(null);
    setAuthError(null);

    let token = getGmailAccessToken();
    if (!token || isLikelyNonGmailAccount(googleUser?.email)) {
      const ok = await handleGoogleLogin();
      if (!ok) return;
      token = getGmailAccessToken();
      if (!token) return;
    }

    setIsSending(true);
    try {
      if (pendingConfirm.mode === 'single') {
        if (!selectedProduct || !breakdownResult) {
          throw new Error('선택된 상품이 없습니다.');
        }
        const { subject, textBody, htmlBody } = buildTourEstimateEmailContent(
          selectedProduct,
          breakdownResult.breakdown,
          rates
        );
        const { base64, fileName } = buildTourEstimateExcelBase64(
          selectedProduct,
          breakdownResult.breakdown
        );

        await sendGmailWithAttachment({
          to: pendingConfirm.recipient,
          subject,
          textBody,
          htmlBody,
          attachments: [
            {
              filename: fileName,
              mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
              base64Data: base64
            }
          ]
        });
      } else {
        const { base64, fileName, summaryRowsCount } = buildAllProductsWorkbookBase64(products, rates);
        const rowsHtml = products
          .slice(0, 65)
          .map((p) => {
            const { breakdown } = getConfidentialBreakdownForProduct(p, rates);
            const liveKRW = getCashBuyKRWPrice(p, rates);
            return `<tr>
              <td style="padding:6px 8px;border:1px solid #cbd5e1;">${p.category}</td>
              <td style="padding:6px 8px;border:1px solid #cbd5e1;">${p.region} · ${p.city}</td>
              <td style="padding:6px 8px;border:1px solid #cbd5e1;font-weight:600;">${p.title}</td>
              <td style="padding:6px 8px;border:1px solid #cbd5e1;text-align:right;font-weight:700;color:#0f766e;">${liveKRW > 0 ? `${liveKRW.toLocaleString()}원` : '가격 문의'}</td>
              <td style="padding:6px 8px;border:1px solid #cbd5e1;text-align:right;">${breakdown.totalPerPersonKRW.toLocaleString()}원</td>
            </tr>`;
          })
          .join('');

        const htmlBody = `
          <div style="font-family:'Malgun Gothic','Apple SD Gothic Neo',sans-serif;max-width:900px;margin:0 auto;color:#0f172a;">
            <div style="background:#0f172a;color:#fff;padding:18px 22px;border-radius:10px 10px 0 0;">
              <div style="font-size:12px;color:#fbbf24;font-weight:700;">신차오투어 관리자 대외비 (손님 비공개) · 현찰 살 때 환율 기준</div>
              <h2 style="margin:4px 0 0;font-size:18px;">전체 ${summaryRowsCount}개 여행상품 예상 가격 요약 & 항목별 산출서</h2>
            </div>
            <div style="border:1px solid #cbd5e1;border-top:none;padding:20px;border-radius:0 0 10px 10px;background:#fff;">
              <p style="font-size:13px;color:#334155;">첨부된 엑셀 파일(<strong>${fileName}</strong>)의 1~3번 시트에서 전체 상품 요약, 전 상품 항목별 세부 내역, 중부그랜드 5일 정밀 산출표를 모두 확인하실 수 있습니다.</p>
              <table style="width:100%;border-collapse:collapse;font-size:12px;margin-top:12px;">
                <thead>
                  <tr style="background:#1e293b;color:#fff;">
                    <th style="padding:8px;border:1px solid #334155;text-align:left;">카테고리</th>
                    <th style="padding:8px;border:1px solid #334155;text-align:left;">지역</th>
                    <th style="padding:8px;border:1px solid #334155;text-align:left;">상품명</th>
                    <th style="padding:8px;border:1px solid #334155;text-align:right;">홈페이지 전체가</th>
                    <th style="padding:8px;border:1px solid #334155;text-align:right;">내부 산출 기준가</th>
                  </tr>
                </thead>
                <tbody>${rowsHtml}</tbody>
              </table>
            </div>
          </div>
        `;

        const textBody = [
          `신차오투어 전체 ${summaryRowsCount}개 여행상품 항목별 예상가격 통합 산출서 (관리자 대외비 · 현찰 살 때 환율 기준)`,
          `첨부 파일: ${fileName}`,
          '',
          ...products.map((p, idx) => {
            const { breakdown } = getConfidentialBreakdownForProduct(p, rates);
            const liveKRW = getCashBuyKRWPrice(p, rates);
            return `${idx + 1}. [${p.category}/${p.city}] ${p.title} -> 홈페이지 표시가: ${liveKRW > 0 ? `${liveKRW.toLocaleString()}원` : '가격 문의'} (내부 산출: ${breakdown.totalPerPersonKRW.toLocaleString()}원)`;
          })
        ].join('\n');

        await sendGmailWithAttachment({
          to: pendingConfirm.recipient,
          subject: pendingConfirm.subject,
          textBody,
          htmlBody,
          attachments: [
            {
              filename: fileName,
              mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
              base64Data: base64
            }
          ]
        });
      }

      const doneMsg = `${pendingConfirm.recipient} 메일로 [${pendingConfirm.attachmentFilename}] 파일과 상세 내역을 전송했습니다.`;
      setLastSentMessage(doneMsg);
      setPendingConfirm(null);
      onNotify(doneMsg, 'success');
    } catch (err: any) {
      console.error('Send Gmail error:', err);
      const friendly = formatGmailAuthError(err);
      if (err?.message === 'AUTH_REQUIRED' || err?.message === 'AUTH_EXPIRED') {
        setNeedsAuth(true);
      }
      setSendError(friendly);
      onNotify(friendly, 'error');
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Confidential Privacy Notice */}
      <div className="bg-rose-950/50 border border-rose-500/40 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-rose-500/20 border border-rose-400/30 flex items-center justify-center text-rose-300 shrink-0">
            <Lock className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-base sm:text-lg font-black text-white">
                관리자 전용 · 항목별 예상 원가표 &amp; 엑셀 이메일 발송
              </h2>
              <span className="px-2 py-0.5 rounded-md bg-rose-500/20 text-rose-300 border border-rose-400/30 text-[11px] font-black">
                손님 비공개 (대외비)
              </span>
            </div>
            <p className="text-xs sm:text-sm text-rose-200/80 mt-1">
              고객용 홈페이지에는 전체 상품 가격(예: 750,000원)만 노출됩니다. 아래 항목별 예상 가격과 엑셀 파일은 관리자 화면에서만 열람하거나 지정 이메일로 전송할 수 있습니다.
            </p>
          </div>
        </div>
      </div>

      {/* Gmail Account Connection + Recipient Card */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        <div className="lg:col-span-5 space-y-1.5">
          <label className="text-xs font-black text-slate-300 flex items-center gap-1.5">
            <Mail className="w-3.5 h-3.5 text-amber-400" />
            <span>수신 관리자 이메일 주소</span>
          </label>
          <input
            type="email"
            value={recipientEmail}
            onChange={(e) => setRecipientEmail(e.target.value)}
            placeholder="wonjutrade@hanmail.net"
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-sm font-bold focus:outline-none focus:border-amber-400"
          />
          <p className="text-[11px] text-slate-400">
            기본값: <span className="text-amber-300 font-bold">wonjutrade@hanmail.net</span>
          </p>
        </div>

        <div className="lg:col-span-7 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-950/70 border border-slate-800 rounded-xl p-3.5">
          <div className="min-w-0">
            <div className="text-xs font-black text-slate-300">
              Gmail 발송 계정 연결 상태
            </div>
            {!needsAuth && googleUser ? (
              <div className="space-y-1 mt-1">
                <div
                  className={`flex items-center gap-2 text-xs font-bold ${
                    isNonGmailSender ? 'text-amber-300' : 'text-emerald-400'
                  }`}
                >
                  {isNonGmailSender ? (
                    <AlertTriangle className="w-4 h-4 shrink-0 text-amber-400" />
                  ) : (
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                  )}
                  <span className="truncate">
                    연결됨: {googleUser.email || googleUser.displayName || 'Google 계정'}
                    {isNonGmailSender ? ' (Gmail 미지원 외부 계정)' : ''}
                  </span>
                </div>
                {isNonGmailSender && (
                  <p className="text-[11px] text-amber-200/90">
                    받는 메일(wonjutrade@hanmail.net)은 그대로 두고, 발송 계정만 @gmail.com으로 변경해 주세요.
                  </p>
                )}
              </div>
            ) : (
              <p className="text-xs text-amber-300/90 mt-1">
                이메일 전송을 위해 <strong>@gmail.com</strong> Google 계정으로 로그인해 주세요.
              </p>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {needsAuth || isNonGmailSender ? (
              <GoogleSignInButton onClick={handleGoogleLogin} isLoading={isLoggingIn} />
            ) : (
              <>
                <button
                  type="button"
                  onClick={handleGoogleLogin}
                  disabled={isLoggingIn}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 text-xs font-bold border border-slate-700 cursor-pointer"
                >
                  <span>계정 변경</span>
                </button>
                <button
                  type="button"
                  onClick={handleGoogleLogout}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-700 cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>연결 해제</span>
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {authError && !pendingConfirm && (
        <div className="bg-rose-950/70 border border-rose-500/50 rounded-xl px-4 py-3 text-xs sm:text-sm text-rose-200 font-bold flex items-start gap-2.5">
          <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
          <div className="space-y-2 flex-1">
            <div>{authError}</div>
            <div className="flex flex-wrap items-center gap-2">
              {isDomainBlocked && (
                <>
                  <a
                    href={FIREBASE_AUTHORIZED_DOMAINS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-black transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Firebase 승인 도메인 설정 열기</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyHostname}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold border border-slate-600 cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5 text-amber-300" />
                    <span>{domainCopied ? '도메인 복사됨!' : `${currentHostname} 복사`}</span>
                  </button>
                </>
              )}
              <button
                type="button"
                onClick={() => handleDownloadAndCopyFallback('single')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold border border-slate-600 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 text-emerald-400" />
                <span>엑셀 PC 저장 + 메일 본문 복사</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {lastSentMessage && (
        <div className="bg-emerald-950/60 border border-emerald-500/40 rounded-xl px-4 py-3 text-xs sm:text-sm text-emerald-200 font-bold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{lastSentMessage}</span>
        </div>
      )}

      {/* Product Selector + Action Toolbar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: Product Picker */}
        <div className="lg:col-span-4 bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col gap-3 max-h-[680px]">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <h3 className="text-sm font-black text-white">
              상품 선택 ({filteredProducts.length})
            </h3>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  const saved = downloadAllProductsWorkbook(products, rates);
                  onNotify(`전체 상품 통합 엑셀 [${saved}] 파일이 PC에 저장되었습니다.`, 'success');
                }}
                className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-emerald-300 border border-slate-700 text-[11px] font-black flex items-center gap-1 cursor-pointer"
              >
                <Download className="w-3 h-3" />
                <span>전체 엑셀</span>
              </button>
              <button
                type="button"
                onClick={() => requestConfirmSend('all')}
                className="px-2.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-[11px] font-black flex items-center gap-1 cursor-pointer"
              >
                <Send className="w-3 h-3" />
                <span>전체 일괄 발송</span>
              </button>
            </div>
          </div>

          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="상품명, 도시, 카테고리 검색..."
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white focus:outline-none focus:border-amber-400"
            />
          </div>

          <div className="overflow-y-auto space-y-2 pr-1 flex-1">
            {filteredProducts.map((p) => {
              const isSelected = selectedProduct?.id === p.id;
              const exactPreset = ALL_TOUR_COST_BREAKDOWNS[p.id];
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setSelectedProductId(p.id)}
                  className={`w-full text-left p-3 rounded-xl border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-amber-400/15 border-amber-400 text-white shadow-sm'
                      : 'bg-slate-950/60 border-slate-800 text-slate-300 hover:border-slate-700 hover:bg-slate-950'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-[10px] font-black px-1.5 py-0.5 rounded bg-slate-800 text-slate-300">
                      {p.category} · {p.city}
                    </span>
                    {exactPreset && (
                      <span className="text-[10px] font-black px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                        정밀산출 {exactPreset.items.length}항목
                      </span>
                    )}
                  </div>
                  <div className="text-xs font-bold leading-snug line-clamp-2">
                    {p.title}
                  </div>
                  <div className="mt-1.5 text-[11px] font-black text-amber-300">
                    홈페이지 표시가:{' '}
                    {(() => {
                      const liveKRW = getCashBuyKRWPrice(p, rates);
                      return liveKRW > 0 ? `${liveKRW.toLocaleString()}원` : '가격 문의';
                    })()}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Confidential Itemized Breakdown + Excel + Send Email */}
        <div className="lg:col-span-8 space-y-4">
          {selectedProduct && breakdownResult && (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-6 space-y-5">
              {/* Header + Actions */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-slate-800 pb-4">
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[11px] font-black px-2 py-0.5 rounded bg-slate-800 text-amber-300 border border-slate-700">
                      {selectedProduct.category} · {selectedProduct.region} ({selectedProduct.city})
                    </span>
                    <span className="text-[11px] font-black px-2 py-0.5 rounded bg-rose-500/15 text-rose-300 border border-rose-500/30">
                      {breakdownResult.isExactPreset
                        ? `정밀 ${breakdownResult.breakdown.items.length}개 항목 산출서`
                        : '카테고리 표준 항목 산출서'}
                    </span>
                  </div>
                  <h3 className="text-base sm:text-lg font-black text-white leading-snug">
                    {selectedProduct.title}
                  </h3>
                  <p className="text-xs text-slate-400">
                    {breakdownResult.breakdown.baseCondition} · 적용 환율 100 VND ≈{' '}
                    {breakdownResult.breakdown.exchangeRateBasis.toFixed(2)} KRW
                  </p>
                </div>

                <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      downloadTourEstimateExcel(selectedProduct, breakdownResult.breakdown)
                    }
                    className="px-3.5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-black flex items-center gap-1.5 border border-slate-700 cursor-pointer"
                  >
                    <Download className="w-4 h-4 text-emerald-400" />
                    <span>엑셀 PC 저장</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => requestConfirmSend('single')}
                    className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-black flex items-center gap-1.5 shadow-lg cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>이메일 + 엑셀 발송</span>
                  </button>
                </div>
              </div>

              {/* Totals Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="bg-slate-950 border border-slate-800 rounded-xl p-3.5">
                  <div className="text-[11px] font-bold text-slate-400">
                    홈페이지 고객 노출가 (현찰 살 때 기준)
                  </div>
                  <div className="text-lg font-black text-white mt-0.5">
                    {(() => {
                      const liveKRW = getCashBuyKRWPrice(selectedProduct, rates);
                      return liveKRW > 0 ? `${liveKRW.toLocaleString()}원` : '가격 문의';
                    })()}
                  </div>
                </div>
                <div className="bg-emerald-950/50 border border-emerald-500/30 rounded-xl p-3.5">
                  <div className="text-[11px] font-bold text-emerald-300">
                    항목 합계 예상가 (KRW)
                  </div>
                  <div className="text-lg font-black text-emerald-300 mt-0.5">
                    {breakdownResult.breakdown.totalPerPersonKRW.toLocaleString()}원
                  </div>
                </div>
                <div className="bg-slate-950 border border-slate-800 rounded-xl p-3.5">
                  <div className="text-[11px] font-bold text-slate-400">
                    항목 합계 예상가 (VND)
                  </div>
                  <div className="text-lg font-black text-amber-300 mt-0.5">
                    {breakdownResult.breakdown.totalPerPersonVND.toLocaleString()} VND
                  </div>
                </div>
              </div>

              {/* Category Breakdown Mini Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {categorySummary.map((cat) => (
                  <div
                    key={cat.category}
                    className="bg-slate-950/80 border border-slate-800 rounded-xl px-3 py-2 flex items-center justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <div className="text-[11px] font-black text-slate-300 truncate">
                        {cat.category}
                      </div>
                      <div className="text-[10px] text-slate-500">비중 {cat.percent}%</div>
                    </div>
                    <div className="text-xs font-black text-amber-300 shrink-0">
                      {cat.krw.toLocaleString()}원
                    </div>
                  </div>
                ))}
              </div>

              {/* Itemized Breakdown Table (Admin-Only) */}
              <div className="overflow-x-auto border border-slate-800 rounded-xl">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-950 text-slate-300 border-b border-slate-800">
                      <th className="py-2.5 px-3 font-black">구분</th>
                      <th className="py-2.5 px-3 font-black">일정</th>
                      <th className="py-2.5 px-3 font-black">세부 항목 및 산출 근거</th>
                      <th className="py-2.5 px-3 font-black text-right whitespace-nowrap">
                        1인 (VND)
                      </th>
                      <th className="py-2.5 px-3 font-black text-right whitespace-nowrap">
                        1인 (원화)
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/80">
                    {breakdownResult.breakdown.items.map((item, idx) => (
                      <tr key={idx} className="hover:bg-slate-800/30">
                        <td className="py-2.5 px-3 font-black text-amber-300 whitespace-nowrap">
                          {item.category}
                        </td>
                        <td className="py-2.5 px-3 text-slate-300 whitespace-nowrap">
                          {item.dayOrScope}
                        </td>
                        <td className="py-2.5 px-3">
                          <div className="font-bold text-white">{item.itemName}</div>
                          <div className="text-[11px] text-slate-400">
                            {item.basis} · {item.quantityOrShare}
                            {item.note ? ` (${item.note})` : ''}
                          </div>
                        </td>
                        <td className="py-2.5 px-3 text-right text-slate-300 whitespace-nowrap">
                          {item.perPersonVND.toLocaleString()}
                        </td>
                        <td className="py-2.5 px-3 text-right font-black text-emerald-300 whitespace-nowrap">
                          {item.perPersonKRW.toLocaleString()}원
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr className="bg-slate-950 border-t border-slate-700 font-black">
                      <td colSpan={3} className="py-3 px-3 text-white">
                        총 합계 (성인 1인 예상가)
                      </td>
                      <td className="py-3 px-3 text-right text-amber-300 whitespace-nowrap">
                        {breakdownResult.breakdown.totalPerPersonVND.toLocaleString()} VND
                      </td>
                      <td className="py-3 px-3 text-right text-emerald-400 whitespace-nowrap">
                        {breakdownResult.breakdown.totalPerPersonKRW.toLocaleString()}원
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>

              {/* Group Tiers */}
              {breakdownResult.breakdown.groupTiers &&
                breakdownResult.breakdown.groupTiers.length > 0 && (
                  <div className="space-y-2">
                    <h4 className="text-xs font-black text-slate-300 flex items-center gap-1.5">
                      <FileSpreadsheet className="w-3.5 h-3.5 text-amber-400" />
                      <span>인원수별 1인 예상 단가 비교 (내부 참고용)</span>
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {breakdownResult.breakdown.groupTiers.map((tier, idx) => (
                        <div
                          key={idx}
                          className="bg-slate-950 border border-slate-800 rounded-xl p-3 flex items-center justify-between gap-3"
                        >
                          <div className="min-w-0">
                            <div className="text-xs font-black text-white">
                              {tier.paxLabel}
                            </div>
                            <div className="text-[11px] text-slate-400">
                              {tier.vehicleType} · {tier.note}
                            </div>
                          </div>
                          <div className="text-right shrink-0">
                            <div className="text-sm font-black text-emerald-300">
                              {tier.perPersonKRW.toLocaleString()}원
                            </div>
                            <div className="text-[10px] text-slate-400">
                              {tier.perPersonVND.toLocaleString()} VND
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
            </div>
          )}
        </div>
      </div>

      {/* Explicit React User Confirmation Modal Before Sending Gmail */}
      {pendingConfirm && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-lg w-full p-5 sm:p-6 shadow-2xl space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-amber-400/20 border border-amber-400/30 flex items-center justify-center text-amber-300 shrink-0">
                  <ShieldAlert className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-black text-white">
                    이메일 발송 최종 확인
                  </h3>
                  <p className="text-xs text-slate-400">
                    아래 내용과 첨부 엑셀 파일을 Gmail로 발송하시겠습니까?
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setPendingConfirm(null);
                  setAuthError(null);
                  setSendError(null);
                }}
                disabled={isSending}
                className="text-slate-400 hover:text-white p-1 rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2.5 text-xs">
              <div>
                <span className="text-slate-400 font-bold">받는 사람: </span>
                <span className="text-amber-300 font-black">{pendingConfirm.recipient}</span>
              </div>
              <div>
                <span className="text-slate-400 font-bold">메일 제목: </span>
                <span className="text-white font-bold">{pendingConfirm.subject}</span>
              </div>
              <div>
                <span className="text-slate-400 font-bold">첨부 파일: </span>
                <span className="text-emerald-300 font-bold">
                  {pendingConfirm.attachmentFilename}
                </span>
              </div>
              <div>
                <span className="text-slate-400 font-bold">발송 내용: </span>
                <span className="text-slate-200">{pendingConfirm.summaryText}</span>
              </div>
            </div>

            {needsAuth ? (
              <div className="bg-amber-950/60 border border-amber-500/50 rounded-xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start gap-2 text-xs text-amber-100 font-bold">
                  <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <span>발송 전 <strong>@gmail.com</strong> Google 계정 로그인이 필요합니다.</span>
                </div>
                <GoogleSignInButton
                  onClick={handleGoogleLogin}
                  isLoading={isLoggingIn}
                  compact
                />
              </div>
            ) : isNonGmailSender ? (
              <div className="bg-amber-950/70 border border-amber-500/60 rounded-xl p-3.5 space-y-2.5 text-xs">
                <div className="flex items-start gap-2 text-amber-100 font-bold leading-relaxed">
                  <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <span>
                    현재 연결된 <strong>{googleUser?.email}</strong> 계정은 Gmail 메일함이 없는 외부 이메일 계정이라 발송이 불가합니다.
                    <br />
                    받는 사람(<strong>{pendingConfirm.recipient}</strong>)은 그대로 두고, <strong>발송 계정만 @gmail.com 계정으로 변경</strong>해 주세요.
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <GoogleSignInButton
                    onClick={handleGoogleLogin}
                    isLoading={isLoggingIn}
                    compact
                  />
                  <button
                    type="button"
                    onClick={() => handleDownloadAndCopyFallback(pendingConfirm.mode)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-white text-xs font-black border border-slate-600 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5 text-emerald-400" />
                    <span>엑셀 PC 저장 + 본문 복사</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="bg-emerald-950/50 border border-emerald-500/40 rounded-xl px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs text-emerald-200 font-bold">
                <div className="flex items-center gap-2 min-w-0">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span className="truncate">
                    발송 계정 연결됨: {googleUser?.email || 'Google 계정'}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleGoogleLogin}
                  disabled={isSending || isLoggingIn}
                  className="text-[11px] text-slate-300 hover:text-white underline shrink-0 cursor-pointer"
                >
                  계정 변경
                </button>
              </div>
            )}

            {(authError || sendError) && !isNonGmailSender && (
              <div className="bg-rose-950/85 border border-rose-500/60 rounded-xl p-3.5 text-xs text-rose-100 space-y-2.5">
                <div className="flex items-start gap-2 font-bold leading-relaxed">
                  <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                  <span>{sendError || authError}</span>
                </div>

                {isDomainBlocked && (
                  <div className="bg-slate-950/80 border border-rose-400/30 rounded-lg p-3 space-y-2 text-[11px] text-slate-200">
                    <div className="font-black text-amber-300">
                      1회 설정으로 영구 해결 (재배포 불필요):
                    </div>
                    <ol className="list-decimal list-inside space-y-1 text-slate-300">
                      <li>아래 <strong>[Firebase 승인 도메인 설정 열기]</strong> 클릭</li>
                      <li>
                        <strong>승인된 도메인(Authorized domains)</strong> → <strong>도메인 추가</strong>에{' '}
                        <code className="px-1.5 py-0.5 rounded bg-slate-800 text-amber-300 font-mono font-bold">
                          {currentHostname}
                        </code>{' '}
                        입력 후 저장
                      </li>
                      <li>이 창으로 돌아와 다시 발송 버튼 클릭</li>
                    </ol>
                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      <a
                        href={FIREBASE_AUTHORIZED_DOMAINS_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 text-[11px] font-black transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>Firebase 승인 도메인 설정 열기</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyHostname}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white text-[11px] font-bold border border-slate-600 cursor-pointer"
                      >
                        <Copy className="w-3 h-3 text-amber-300" />
                        <span>{domainCopied ? '도메인 복사됨!' : `${currentHostname} 복사`}</span>
                      </button>
                    </div>
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  {!isDomainBlocked && (
                    <button
                      type="button"
                      onClick={handleGoogleLogin}
                      disabled={isLoggingIn}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-slate-100 text-slate-900 text-[11px] font-black cursor-pointer"
                    >
                      <span>다른 @gmail.com 계정으로 변경</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => handleDownloadAndCopyFallback(pendingConfirm.mode)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white text-[11px] font-black border border-slate-600 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5 text-emerald-400" />
                    <span>엑셀 PC 저장 + 본문 복사</span>
                  </button>
                  <a
                    href={buildGmailWebComposeUrl({
                      to: pendingConfirm.recipient,
                      subject: pendingConfirm.subject,
                      body: `${pendingConfirm.summaryText}\n첨부할 엑셀 파일: ${pendingConfirm.attachmentFilename}\n\n(방금 PC에 저장된 엑셀 파일을 이 메일에 첨부해 발송해 주세요.)`
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => handleDownloadAndCopyFallback(pendingConfirm.mode)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-600 text-white text-[11px] font-black transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>엑셀 저장 후 Gmail 웹 열기</span>
                  </a>
                </div>
              </div>
            )}

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => {
                  setPendingConfirm(null);
                  setAuthError(null);
                  setSendError(null);
                }}
                disabled={isSending}
                className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-black cursor-pointer"
              >
                취소
              </button>
              <button
                type="button"
                onClick={handleExecuteSendEmail}
                disabled={isSending || isLoggingIn}
                className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white text-xs font-black flex items-center gap-1.5 cursor-pointer shadow-lg"
              >
                {isSending ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>전송 중...</span>
                  </>
                ) : isLoggingIn ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Google 로그인 중...</span>
                  </>
                ) : needsAuth || isNonGmailSender ? (
                  <>
                    <Send className="w-4 h-4" />
                    <span>@gmail.com 계정 선택 후 발송</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>이메일 발송하기</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
