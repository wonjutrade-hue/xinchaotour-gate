/**
 * Client-side in-memory Admin authentication helper.
 * Holds the server-issued Bearer session token strictly in JS module memory
 * (never persisted in localStorage or sessionStorage).
 */

export interface AdminAuthStatus {
  configured: boolean;
  needsSetup: boolean;
  mode: 'env' | 'stored' | 'unconfigured';
  canChangeInApp: boolean;
  authenticated: boolean;
  statusError?: string;
}

export interface AdminAuthResult {
  success: boolean;
  error?: string;
  code?: string;
  needsSetup?: boolean;
  canChangeInApp?: boolean;
}

let inMemoryAdminToken: string | null = null;
let inMemoryCanChangeInApp = false;

export function getAdminToken(): string | null {
  return inMemoryAdminToken;
}

export function setAdminToken(token: string | null, canChangeInApp?: boolean): void {
  inMemoryAdminToken = token && token.trim() ? token.trim() : null;
  if (typeof canChangeInApp === 'boolean') {
    inMemoryCanChangeInApp = canChangeInApp;
  }
}

export function clearAdminToken(): void {
  inMemoryAdminToken = null;
  inMemoryCanChangeInApp = false;
}

export function isAdminLoggedIn(): boolean {
  return Boolean(inMemoryAdminToken);
}

export function canChangeAdminPasswordInApp(): boolean {
  return inMemoryCanChangeInApp;
}

export function getAdminAuthHeaders(extra?: Record<string, string>): Record<string, string> {
  const headers: Record<string, string> = { ...(extra || {}) };
  if (inMemoryAdminToken) {
    headers['Authorization'] = `Bearer ${inMemoryAdminToken}`;
  }
  return headers;
}

/**
 * Clean up any legacy insecure localStorage flag from older versions.
 */
export function purgeLegacyAdminStorage(): void {
  try {
    localStorage.removeItem('xinchao_admin_auth');
    sessionStorage.removeItem('xinchao_admin_auth');
  } catch {
    // ignore storage access errors
  }
}

export async function fetchAdminAuthStatus(): Promise<AdminAuthStatus> {
  try {
    const res = await fetch('/api/admin/auth-status', {
      method: 'GET',
      headers: getAdminAuthHeaders({ Accept: 'application/json' }),
      cache: 'no-store',
    });
    const contentType = res.headers.get('content-type') || '';
    if (!res.ok || !contentType.includes('application/json')) {
      return {
        configured: false,
        needsSetup: false,
        mode: 'unconfigured',
        canChangeInApp: false,
        authenticated: false,
        statusError: '관리자 인증 서버에 연결할 수 없습니다. 최신 버전으로 재배포되었는지 확인해 주세요.',
      };
    }
    const data = await res.json();
    if (!data.authenticated && inMemoryAdminToken) {
      inMemoryAdminToken = null;
    }
    inMemoryCanChangeInApp = Boolean(data.canChangeInApp);
    return {
      configured: Boolean(data.configured),
      needsSetup: Boolean(data.needsSetup),
      mode: data.mode || 'unconfigured',
      canChangeInApp: Boolean(data.canChangeInApp),
      authenticated: Boolean(data.authenticated),
    };
  } catch {
    return {
      configured: false,
      needsSetup: false,
      mode: 'unconfigured',
      canChangeInApp: false,
      authenticated: false,
      statusError: '네트워크 오류로 관리자 인증 상태를 확인할 수 없습니다.',
    };
  }
}

export async function setupAdminPassword(password: string, confirmPassword: string): Promise<AdminAuthResult> {
  try {
    const res = await fetch('/api/admin/setup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ password, confirmPassword }),
    });
    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      return { success: false, error: '관리자 인증 서버에 연결할 수 없습니다.' };
    }
    const data = await res.json();
    if (res.ok && data.success && data.token) {
      setAdminToken(data.token, Boolean(data.canChangeInApp));
      return { success: true, canChangeInApp: Boolean(data.canChangeInApp) };
    }
    return { success: false, error: data.error || '비밀번호 설정에 실패했습니다.', code: data.code };
  } catch {
    return { success: false, error: '네트워크 오류로 비밀번호를 설정할 수 없습니다.' };
  }
}

export async function loginAdmin(password: string): Promise<AdminAuthResult> {
  try {
    const res = await fetch('/api/admin/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ password }),
    });
    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      return { success: false, error: '관리자 인증 서버에 연결할 수 없습니다.' };
    }
    const data = await res.json();
    if (res.ok && data.success && data.token) {
      setAdminToken(data.token, Boolean(data.canChangeInApp));
      return { success: true, canChangeInApp: Boolean(data.canChangeInApp) };
    }
    return {
      success: false,
      error: data.error || '비밀번호가 올바르지 않습니다.',
      code: data.code,
      needsSetup: Boolean(data.needsSetup),
    };
  } catch {
    return { success: false, error: '네트워크 오류로 로그인할 수 없습니다.' };
  }
}

export async function changeAdminPassword(
  currentPassword: string,
  newPassword: string,
  confirmPassword: string
): Promise<AdminAuthResult> {
  try {
    const res = await fetch('/api/admin/change-password', {
      method: 'POST',
      headers: getAdminAuthHeaders({ 'Content-Type': 'application/json', Accept: 'application/json' }),
      body: JSON.stringify({ currentPassword, newPassword, confirmPassword }),
    });
    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      return { success: false, error: '서버 응답을 확인할 수 없습니다.' };
    }
    const data = await res.json();
    if (res.ok && data.success) {
      if (data.token) {
        setAdminToken(data.token, Boolean(data.canChangeInApp ?? true));
      }
      return { success: true };
    }
    if (res.status === 401) {
      return { success: false, error: data.error || '관리자 인증이 만료되었거나 현재 비밀번호가 일치하지 않습니다.' };
    }
    return { success: false, error: data.error || '비밀번호 변경에 실패했습니다.' };
  } catch {
    return { success: false, error: '네트워크 오류로 비밀번호를 변경할 수 없습니다.' };
  }
}

export async function logoutAdmin(): Promise<void> {
  const token = inMemoryAdminToken;
  clearAdminToken();
  if (!token) return;
  try {
    await fetch('/api/admin/logout', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
    });
  } catch {
    // ignore network error on logout
  }
}
