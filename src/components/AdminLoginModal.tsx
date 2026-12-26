import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  ShieldCheck,
  Lock,
  KeyRound,
  X,
  ArrowRight,
  Eye,
  EyeOff,
  Loader2,
  ShieldAlert,
  RefreshCw,
  CheckCircle2,
} from 'lucide-react';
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
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const passwordInputRef = useRef<HTMLInputElement>(null);
  const confirmInputRef = useRef<HTMLInputElement>(null);

  // Keep latest callback in a ref so parent re-renders never reset typed input
  const onSuccessRef = useRef(onSuccess);
  onSuccessRef.current = onSuccess;

  const loadAuthStatus = useCallback(async () => {
    setIsCheckingStatus(true);
    setErrorMsg('');
    try {
      const status = await fetchAdminAuthStatus();
      setAuthStatus(status);
      if (status.authenticated) {
        onSuccessRef.current();
      }
    } finally {
      setIsCheckingStatus(false);
    }
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    setPassword('');
    setConfirmPassword('');
    setShowPassword(false);
    setShowConfirmPassword(false);
    setErrorMsg('');
    loadAuthStatus();
  }, [isOpen, loadAuthStatus]);

  useEffect(() => {
    if (isOpen && !isCheckingStatus && !authStatus?.statusError) {
      passwordInputRef.current?.focus();
    }
  }, [isOpen, isCheckingStatus, authStatus?.statusError]);

  if (!isOpen) return null;

  const isSetupMode = Boolean(authStatus?.needsSetup);
  const isEnvMode = authStatus?.mode === 'env';
  const hasStatusError = Boolean(authStatus?.statusError);
  const isPasswordLongEnough = password.length >= 8;
  const isConfirmMatched = confirmPassword.length > 0 && password === confirmPassword;
  const hasWhitespaceDiff =
    confirmPassword.length > 0 &&
    password !== confirmPassword &&
    password.trim() === confirmPassword.trim();

  const handlePasswordKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (isSetupMode && e.key === 'Enter' && !confirmPassword) {
      e.preventDefault();
      confirmInputRef.current?.focus();
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting || hasStatusError) return;
    setErrorMsg('');

    if (isSetupMode) {
      if (password.length < 8) {
        setErrorMsg('관리자 비밀번호는 최소 8자 이상으로 설정해 주세요.');
        passwordInputRef.current?.focus();
        return;
      }
      if (!confirmPassword) {
        setErrorMsg('새 비밀번호 확인란에 비밀번호를 한 번 더 입력해 주세요.');
        confirmInputRef.current?.focus();
        return;
      }
      if (password !== confirmPassword) {
        setErrorMsg(
          hasWhitespaceDiff
            ? '비밀번호 앞뒤에 공백이 포함되어 있습니다. 동일하게 입력해 주세요.'
            : '비밀번호 확인이 일치하지 않습니다.'
        );
        confirmInputRef.current?.focus();
        return;
      }
      setIsSubmitting(true);
      const result = await setupAdminPassword(password, confirmPassword);
      setIsSubmitting(false);
      if (result.success) {
        setPassword('');
        setConfirmPassword('');
        onSuccessRef.current();
      } else {
        setErrorMsg(result.error || '비밀번호 등록에 실패했습니다.');
        if (result.code === 'ALREADY_CONFIGURED') {
          const fresh = await fetchAdminAuthStatus();
          setAuthStatus(fresh);
        }
      }
      return;
    }

    if (!password) {
      setErrorMsg('관리자 비밀번호를 입력해 주세요.');
      passwordInputRef.current?.focus();
      return;
    }

    setIsSubmitting(true);
    const result = await loginAdmin(password);
    setIsSubmitting(false);

    if (result.success) {
      setPassword('');
      onSuccessRef.current();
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
    <div className="fixed inset-0 z-[120] bg-black/75 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-700 rounded-3xl w-full max-w-md overflow-hidden shadow-2xl animate-scaleUp text-slate-100 my-auto">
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
        ) : hasStatusError ? (
          <div className="p-6 space-y-4">
            <div className="bg-rose-950/50 border border-rose-800/70 rounded-2xl p-4 text-xs text-rose-200 flex items-start gap-2.5 leading-relaxed">
              <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5 text-rose-400" />
              <span>{authStatus?.statusError}</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs cursor-pointer"
              >
                닫기
              </button>
              <button
                type="button"
                onClick={loadAuthStatus}
                className="flex-1 py-3 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <RefreshCw className="w-4 h-4" />
                <span>다시 확인</span>
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} autoComplete="off" className="p-6 space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="xinchao-admin-password" className="text-xs font-bold text-slate-300 block">
                {isSetupMode ? '새 관리자 비밀번호 (8자 이상)' : '관리자 비밀번호'}
              </label>
              <div className="relative">
                <KeyRound className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="xinchao-admin-password"
                  name="xinchao_admin_pw_input"
                  ref={passwordInputRef}
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="off"
                  spellCheck={false}
                  value={password}
                  onKeyDown={handlePasswordKeyDown}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setErrorMsg('');
                  }}
                  placeholder={isSetupMode ? '영문·숫자·특수문자 조합 8자 이상' : '관리자 비밀번호를 입력하세요'}
                  className="w-full bg-slate-950 border border-slate-700 focus:border-amber-400 rounded-2xl pl-10 pr-11 py-3 text-sm font-bold text-white placeholder-slate-500 focus:outline-hidden"
                />
                <button
                  type="button"
                  tabIndex={-1}
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-200 cursor-pointer"
                  aria-label={showPassword ? '비밀번호 숨기기' : '비밀번호 보기'}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {isSetupMode && password.length > 0 && !isPasswordLongEnough && (
                <p className="text-[11px] font-bold text-amber-300">
                  현재 {password.length}자입니다. 최소 8자 이상 입력해 주세요.
                </p>
              )}
              {isSetupMode && isPasswordLongEnough && !confirmPassword && (
                <p className="text-[11px] font-bold text-emerald-400">
                  사용 가능한 길이입니다. 아래 확인란에 한 번 더 입력해 주세요.
                </p>
              )}
            </div>

            {isSetupMode && (
              <div className="space-y-1.5">
                <label htmlFor="xinchao-admin-confirm-password" className="text-xs font-bold text-slate-300 block">
                  새 비밀번호 확인
                </label>
                <div className="relative">
                  <KeyRound className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="xinchao-admin-confirm-password"
                    name="xinchao_admin_pw_confirm"
                    ref={confirmInputRef}
                    type={showConfirmPassword ? 'text' : 'password'}
                    autoComplete="off"
                    spellCheck={false}
                    value={confirmPassword}
                    onChange={(e) => {
                      setConfirmPassword(e.target.value);
                      setErrorMsg('');
                    }}
                    placeholder="비밀번호를 한 번 더 입력하세요"
                    className={`w-full bg-slate-950 border rounded-2xl pl-10 pr-11 py-3 text-sm font-bold text-white placeholder-slate-500 focus:outline-hidden ${
                      isConfirmMatched
                        ? 'border-emerald-500 focus:border-emerald-400'
                        : confirmPassword.length > 0
                        ? 'border-rose-500 focus:border-rose-400'
                        : 'border-slate-700 focus:border-amber-400'
                    }`}
                  />
                  <button
                    type="button"
                    tabIndex={-1}
                    onClick={() => setShowConfirmPassword((prev) => !prev)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-200 cursor-pointer"
                    aria-label={showConfirmPassword ? '확인 비밀번호 숨기기' : '확인 비밀번호 보기'}
                  >
                    {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {isConfirmMatched && (
                  <p className="text-[11px] font-bold text-emerald-400 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    <span>비밀번호가 일치합니다. 아래 버튼을 눌러 등록을 완료하세요.</span>
                  </p>
                )}
                {confirmPassword.length > 0 && !isConfirmMatched && (
                  <p className="text-[11px] font-bold text-rose-400">
                    {hasWhitespaceDiff
                      ? '비밀번호 앞뒤에 공백이 포함되어 있습니다. 동일하게 입력해 주세요.'
                      : '비밀번호 확인이 일치하지 않습니다.'}
                  </p>
                )}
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
                ) : isEnvMode ? (
                  <>
                    • 현재 관리자 비밀번호는 서버 환경설정(<strong>ADMIN_PASSWORD</strong>)에 이미 등록되어 있습니다.<br />
                    • 등록해 둔 비밀번호로 로그인하거나, 변경이 필요하면 호스팅 설정(Settings → Secrets)에서 <strong>ADMIN_PASSWORD</strong> 값을 수정해 주세요.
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
