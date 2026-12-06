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

function encodeMimeWord(text: string): string {
  return `=?UTF-8?B?${utf8ToBase64(text)}?=`;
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
    `Subject: ${encodeMimeWord(input.subject)}`,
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
    const encodedName = encodeMimeWord(att.filename);
    parts.push(
      '',
      `--${mixedBoundary}`,
      `Content-Type: ${att.mimeType}; name="${encodedName}"`,
      'Content-Transfer-Encoding: base64',
      `Content-Disposition: attachment; filename="${encodedName}"`,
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
    throw new Error(`Gmail 발송 오류 (${response.status}): ${errText}`);
  }

  const data = await response.json();
  return { id: data.id, threadId: data.threadId };
}
