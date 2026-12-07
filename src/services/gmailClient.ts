import { initializeApp, getApps, getApp } from 'firebase/app';
import {
  getAuth,
  signInWithPopup,
  GoogleAuthProvider,
  onAuthStateChanged,
  User
} from 'firebase/auth';
import firebaseConfig from '../../firebase-applet-config.json';

export const SCOPES = ['https://www.googleapis.com/auth/gmail.send'];
export const FIREBASE_PROJECT_ID = firebaseConfig.projectId || 'gen-lang-client-0164421062';
export const FIREBASE_AUTHORIZED_DOMAINS_URL = `https://console.firebase.google.com/project/${FIREBASE_PROJECT_ID}/authentication/settings`;

const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
const auth = getAuth(app);

const provider = new GoogleAuthProvider();
SCOPES.forEach((scope) => {
  provider.addScope(scope);
});
provider.setCustomParameters({ prompt: 'select_account' });

let isSigningIn = false;
// Access token is strictly kept in memory only (never localStorage/sessionStorage)
let cachedAccessToken: string | null = null;

export const initGmailAuth = (
  onAuthSuccess?: (user: User, token: string) => void,
  onAuthFailure?: () => void
) => {
  return onAuthStateChanged(auth, async (user: User | null) => {
    if (user) {
      if (cachedAccessToken) {
        onAuthSuccess?.(user, cachedAccessToken);
      } else if (!isSigningIn) {
        cachedAccessToken = null;
        onAuthFailure?.();
      }
    } else {
      cachedAccessToken = null;
      onAuthFailure?.();
    }
  });
};

export const signInWithGoogleForGmail = async (): Promise<{
  user: User;
  accessToken: string;
}> => {
  try {
    isSigningIn = true;
    const result = await signInWithPopup(auth, provider);
    const credential = GoogleAuthProvider.credentialFromResult(result);
    if (!credential?.accessToken) {
      throw new Error('Google 계정에서 Gmail 발송 권한 토큰을 받지 못했습니다.');
    }
    cachedAccessToken = credential.accessToken;
    return { user: result.user, accessToken: cachedAccessToken };
  } finally {
    isSigningIn = false;
  }
};

export const getGmailAccessToken = (): string | null => cachedAccessToken;

export const getCurrentGoogleUser = (): User | null => auth.currentUser;

export const logoutGmailAuth = async (): Promise<void> => {
  cachedAccessToken = null;
  await auth.signOut();
};

const NON_GMAIL_CONSUMER_DOMAINS = [
  'hanmail.net',
  'daum.net',
  'naver.com',
  'nate.com',
  'kakao.com',
  'hotmail.com',
  'outlook.com',
  'live.com',
  'yahoo.com',
  'icloud.com'
];

export function isLikelyNonGmailAccount(email?: string | null): boolean {
  if (!email) return false;
  const domain = email.trim().toLowerCase().split('@')[1] || '';
  return NON_GMAIL_CONSUMER_DOMAINS.includes(domain);
}

export function isUnauthorizedDomainError(error: any): boolean {
  const code = error?.code || '';
  const msg = String(error?.message || '');
  return code === 'auth/unauthorized-domain' || msg.includes('auth/unauthorized-domain');
}

export function buildGmailWebComposeUrl(params: {
  to: string;
  subject: string;
  body: string;
}): string {
  const truncatedBody =
    params.body.length > 1500
      ? `${params.body.slice(0, 1500)}\n\n... (전체 내역은 PC에 저장된 엑셀 파일을 첨부해 주세요)`
      : params.body;
  const query = new URLSearchParams({
    view: 'cm',
    fs: '1',
    to: params.to.trim(),
    su: params.subject,
    body: truncatedBody
  });
  return `https://mail.google.com/mail/?${query.toString()}`;
}

export function formatGmailAuthError(error: any): string {
  const code = error?.code || '';
  const msg = String(error?.message || '');

  if (code === 'GMAIL_NOT_ENABLED' || msg.includes('Mail service not enabled') || msg.includes('GMAIL_NOT_ENABLED')) {
    return '현재 로그인한 Google 계정에 Gmail 메일함이 활성화되어 있지 않습니다(@hanmail.net 등 외부 이메일로 만든 Google 계정). 받는 이메일(wonjutrade@hanmail.net)은 그대로 두고, 발송 계정만 @gmail.com 계정으로 변경해 주세요.';
  }
  if (code === 'auth/popup-blocked') {
    return '브라우저에서 Google 로그인 팝업이 차단되었습니다. 주소창 오른쪽의 팝업 차단 해제 후 다시 시도해 주세요.';
  }
  if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
    return 'Google 로그인 창이 완료 전에 닫혔습니다. 다시 버튼을 눌러 계정 선택 및 권한 허용을 완료해 주세요.';
  }
  if (isUnauthorizedDomainError(error)) {
    const host = typeof window !== 'undefined' ? window.location.hostname : '';
    return `현재 도메인(${host})이 Firebase 승인 도메인에 아직 등록되지 않아 팝업 로그인이 차단되었습니다. 아래 [Firebase 승인 도메인 설정 열기]에서 '${host}'를 추가하면 재배포 없이 바로 발송됩니다.`;
  }
  if (code === 'auth/operation-not-allowed') {
    return 'Firebase 인증 설정에서 Google 로그인이 활성화되어 있지 않습니다.';
  }
  if (code === 'auth/network-request-failed') {
    return '네트워크 연결이 불안정합니다. 인터넷 연결을 확인한 뒤 다시 시도해 주세요.';
  }
  if (msg === 'AUTH_REQUIRED' || msg === 'AUTH_EXPIRED') {
    return 'Gmail 발송 인증이 만료되었습니다. Google 계정으로 다시 로그인해 주세요.';
  }
  return msg || 'Google 로그인 또는 Gmail 발송 중 오류가 발생했습니다.';
}

function bytesToBase64(bytes: Uint8Array): string {
  const chunkSize = 0x8000;
  let binary = '';
  for (let i = 0; i < bytes.length; i += chunkSize) {
    const chunk = bytes.subarray(i, i + chunkSize);
    binary += String.fromCharCode(...chunk);
  }
  return btoa(binary);
}

function utf8ToBase64(text: string): string {
  const bytes = new TextEncoder().encode(text);
  return bytesToBase64(bytes);
}

// RFC 2047 chunked encoded-word (keeps each word <= 75 chars for Daum/Hanmail compatibility)
function encodeMimeHeaderChunks(text: string): string {
  const chunks: string[] = [];
  let current = '';
  for (const ch of text) {
    const candidate = current + ch;
    if (new TextEncoder().encode(candidate).length > 36) {
      chunks.push(`=?UTF-8?B?${utf8ToBase64(current)}?=`);
      current = ch;
    } else {
      current = candidate;
    }
  }
  if (current) {
    chunks.push(`=?UTF-8?B?${utf8ToBase64(current)}?=`);
  }
  return chunks.join('\r\n ');
}

function encodeRfc2231Filename(filename: string): string {
  return encodeURIComponent(filename).replace(
    /[!'()*]/g,
    (c) => `%${c.charCodeAt(0).toString(16).toUpperCase()}`
  );
}

function wrapBase64Lines(base64: string, lineLength = 76): string {
  const clean = base64.replace(/\s+/g, '');
  const lines: string[] = [];
  for (let i = 0; i < clean.length; i += lineLength) {
    lines.push(clean.slice(i, i + lineLength));
  }
  return lines.join('\r\n');
}

function toBase64UrlFromUtf8(text: string): string {
  return utf8ToBase64(text)
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
}

export interface GmailAttachmentInput {
  filename: string;
  mimeType: string;
  base64Data: string;
}

export interface SendGmailInput {
  to: string;
  subject: string;
  textBody: string;
  htmlBody: string;
  attachments?: GmailAttachmentInput[];
}

export async function sendGmailWithAttachment(
  input: SendGmailInput
): Promise<{ id: string; threadId?: string }> {
  const token = cachedAccessToken;
  if (!token) {
    throw new Error('AUTH_REQUIRED');
  }

  const trimmedTo = input.to.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedTo)) {
    throw new Error('올바른 수신 이메일 주소를 입력해 주세요.');
  }

  const mixedBoundary = `mixed_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
  const altBoundary = `alt_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;

  const parts: string[] = [
    `To: ${trimmedTo}`,
    `Subject: ${encodeMimeHeaderChunks(input.subject)}`,
    'MIME-Version: 1.0',
    `Content-Type: multipart/mixed; boundary="${mixedBoundary}"`,
    '',
    `--${mixedBoundary}`,
    `Content-Type: multipart/alternative; boundary="${altBoundary}"`,
    '',
    `--${altBoundary}`,
    'Content-Type: text/plain; charset="UTF-8"',
    'Content-Transfer-Encoding: base64',
    '',
    wrapBase64Lines(utf8ToBase64(input.textBody)),
    '',
    `--${altBoundary}`,
    'Content-Type: text/html; charset="UTF-8"',
    'Content-Transfer-Encoding: base64',
    '',
    wrapBase64Lines(utf8ToBase64(input.htmlBody)),
    '',
    `--${altBoundary}--`
  ];

  for (const att of input.attachments || []) {
    const rfc2231Name = encodeRfc2231Filename(att.filename);
    const asciiFallback = att.filename.replace(/[^\x20-\x7E]/g, '') || 'tour_estimate.xlsx';
    const safeFallback = asciiFallback.endsWith('.xlsx')
      ? asciiFallback
      : 'xinchao_tour_estimate.xlsx';
    parts.push(
      '',
      `--${mixedBoundary}`,
      `Content-Type: ${att.mimeType}; name="${safeFallback}"; name*=UTF-8''${rfc2231Name}`,
      'Content-Transfer-Encoding: base64',
      `Content-Disposition: attachment; filename="${safeFallback}"; filename*=UTF-8''${rfc2231Name}`,
      '',
      wrapBase64Lines(att.base64Data)
    );
  }

  parts.push('', `--${mixedBoundary}--`, '');

  const rawMime = parts.join('\r\n');
  const raw = toBase64UrlFromUtf8(rawMime);

  const response = await fetch(
    'https://gmail.googleapis.com/gmail/v1/users/me/messages/send',
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ raw })
    }
  );

  if (response.status === 401 || response.status === 403) {
    cachedAccessToken = null;
    throw new Error('AUTH_EXPIRED');
  }

  if (!response.ok) {
    const errText = await response.text();
    let parsedMessage = '';
    try {
      const parsed = JSON.parse(errText);
      parsedMessage = parsed?.error?.message || '';
    } catch {
      parsedMessage = errText;
    }
    if (
      parsedMessage.toLowerCase().includes('mail service not enabled') ||
      errText.includes('FAILED_PRECONDITION')
    ) {
      const err: any = new Error('GMAIL_NOT_ENABLED');
      err.code = 'GMAIL_NOT_ENABLED';
      throw err;
    }
    throw new Error(`Gmail 발송 오류 (${response.status}): ${parsedMessage || errText}`);
  }

  const data = await response.json();
  return { id: data.id, threadId: data.threadId };
}
