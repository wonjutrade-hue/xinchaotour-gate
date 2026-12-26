import React, { useState, useEffect } from 'react';
import { ShieldCheck, Lock, KeyRound, X, ArrowRight, Eye, EyeOff, Loader2, ShieldAlert } from 'lucide-react';
import {
  fetchAdminAuthStatus,
  loginAdmin,
  setupAdminPassword,
  AdminAuthStatus,
} from '../lib/adminAuth';

interface AdminLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export const AdminLoginModal: React.FC<AdminLoginModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
}) => {
  const [authStatus, setAuthStatus] = useState<AdminAuthStatus | null>(null);
  const [isCheckingStatus, setIsCheckingStatus] = useState(true);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    let cancelled = false;
    setIsCheckingStatus(true);
    setErrorMsg('');
    setPassword('');
    setConfirmPassword('');

    fetchAdminAuthStatus()
      .then((status) => {
        if (cancelled) return;
        setAuthStatus(status);
        if (status.authenticated) {
          onSuccess();
        }
      })
      .finally(() => {
        if (!cancelled) setIsCheckingStatus(false);
      });

    return () => {
      cancelled = true;
    };
  }, [isOpen, onSuccess]);

  if (!isOpen) return null;

  const isSetupMode = Boolean(authStatus?.needsSetup);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    setErrorMsg('');

    if (isSetupMode) {
      if (password.length < 8) {
        setErrorMsg('관리자 비밀번호는 최소 8자 이상으로 설정해 주세요.');
        return;
      }
      if (password !== confirmPassword) {
        setErrorMsg('비밀번호 확인이 일치하지 않습니다.');
        return;
      }
      setIsSubmitting(true);
      const result = await setupAdminPassword(password, confirmPassword);
      setIsSubmitting(false);
      if (result.success) {
        setPassword('');
        setConfirmPassword('');
        onSuccess();
      } else {
        setErrorMsg(result.error || '비밀번호 등록에 실패했습니다.');
        if (result.code === 'ALREADY_CONFIGURED') {
          const fresh = await fetchAdminAuthStatus();
          setAuthStatus(fresh);
        }
      }
      return;
    }

    if (!password.trim()) {
      setErrorMsg('관리자 비밀번호를 입력해 주세요.');
      return;
    }

    setIsSubmitting(true);
    const result = await loginAdmin(password);
    setIsSubmitting(false);

    if (result.success) {
      setPassword('');
      onSuccess();
    } else {
      if (result.needsSetup) {
        setAuthStatus((prev) =>
          prev ? { ...prev, needsSetup: true, configured: false, mode: 'unconfigured' } : null
        );
      }
      setErrorMsg(result.error || '비밀번호가 올바르지 않습니다.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-700 rounded-3xl w-full max-w-md overflow-hidden shadow-2xl animate-scaleUp text-slate-100">
        {/* Header */}
        <div className="bg-slate-950 px-6 py-5 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center font-black">
              {isSetupMode ? <ShieldCheck className="w-5 h-5" /> : <Lock className="w-5 h-5" />}
            </div>
            <div>
              <h3 className="text-base font-black text-white">
                {isSetupMode ? '최초 관리자 비밀번호 설정' : '신짜오투어 관리자 로그인'}
              </h3>
              <p className="text-xs text-slate-400">
                {isSetupMode
                  ? '운영자 전용 비밀번호를 최초 1회 등록합니다'
                  : '인가된 운영자만 접속할 수 있습니다'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors cursor-pointer"
            aria-label="닫기"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        {isCheckingStatus ? (
          <div className="p-10 flex flex-col items-center justify-center gap-3 text-slate-400">
            <Loader2 className="w-6 h-6 text-amber-400 animate-spin" />
            <span className="text-xs font-bold">보안 인증 상태를 확인하는 중...</span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-300 block">
                {isSetupMode ? '새 관리자 비밀번호 (8자 이상)' : '관리자 비밀번호'}
              </label>
              <div className="relative">
                <KeyRound className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  autoFocus
                  autoComplete={isSetupMode ? 'new-password' : 'current-password'}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setErrorMsg('');
                  }}
                  placeholder={isSetupMode ? '영문·숫자·특수문자 조합 8자 이상' : '관리자 비밀번호를 입력하세요'}
                  className="w-full bg-slate-950 border border-slate-700 focus:border-amber-400 rounded-2xl pl-10 pr-11 py-3 text-sm font-bold text-white placeholder-slate-500 focus:outline-hidden"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-200 cursor-pointer"
                  aria-label={showPassword ? '비밀번호 숨기기' : '비밀번호 보기'}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {isSetupMode && (
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-300 block">
                  새 비밀번호 확인
                </label>
                <div className="relative">
                  <KeyRound className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    value={confirmPassword}
                    onChange={(e) => {
                      setConfirmPassword(e.target.value);
                      setErrorMsg('');
                    }}
                    placeholder="비밀번호를 한 번 더 입력하세요"
                    className="w-full bg-slate-950 border border-slate-700 focus:border-amber-400 rounded-2xl pl-10 pr-4 py-3 text-sm font-bold text-white placeholder-slate-500 focus:outline-hidden"
                  />
                </div>
              </div>
            )}

            {errorMsg && (
              <p className="text-xs font-bold text-rose-400 pt-0.5 flex items-center gap-1.5">
                <ShieldAlert className="w-4 h-4 shrink-0" />
                <span>{errorMsg}</span>
              </p>
            )}

            <div className="bg-slate-950/80 p-3.5 rounded-2xl border border-slate-800 text-xs text-slate-400 space-y-1">
              <p className="font-bold text-slate-300 flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                <span>{isSetupMode ? '최초 등록 안내' : '보안 접속 안내'}</span>
              </p>
              <p className="text-[11px] leading-relaxed">
                {isSetupMode ? (
                  <>
                    • 설정한 비밀번호는 서버에 암호화되어 저장되며, 등록 완료 후에는 이 초기 설정 화면이 자동으로 잠깁니다.<br />
                    • 추후 관리자 모드 상단의 <strong>비밀번호 변경</strong> 메뉴에서 언제든 변경할 수 있습니다.
                  </>
                ) : (
                  <>
                    • 관리자 인증은 서버에서 안전하게 검증되며, 로그인 세션은 브라우저를 닫거나 새로고침하면 자동으로 보호 해제됩니다.<br />
                    • 비밀번호를 여러 번 잘못 입력하면 보안을 위해 일시적으로 로그인이 제한됩니다.
                  </>
                )}
              </p>
            </div>

            <div className="pt-2 flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs transition-colors cursor-pointer"
              >
                닫기
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 py-3 rounded-2xl bg-amber-400 hover:bg-amber-300 disabled:opacity-60 text-slate-950 font-black text-xs shadow-lg transition-all cursor-pointer flex items-center justify-center gap-1.5"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>{isSetupMode ? '등록 중...' : '확인 중...'}</span>
                  </>
                ) : (
                  <>
                    <span>{isSetupMode ? '비밀번호 등록 및 진입' : '관리자 모드 진입'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
