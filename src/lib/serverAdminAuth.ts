import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import type { Request, Response, NextFunction } from 'express';

const ADMIN_AUTH_FILE_PATH = path.join(process.cwd(), 'stored_admin_auth.json');
const SESSION_TTL_MS = 12 * 60 * 60 * 1000; // 12 hours
const MIN_PASSWORD_LENGTH = 8;
const MAX_PASSWORD_LENGTH = 128;

// Rate limit: max 8 failed login attempts per 15 minutes per IP
const MAX_LOGIN_ATTEMPTS = 8;
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;

interface StoredAdminCredential {
  passwordHash: string;
  tokenVersion: number;
  updatedAt: string;
}

interface RateLimitEntry {
  failures: number;
  resetAt: number;
}

// Signing key: prefer process.env.ADMIN_SESSION_SECRET, fallback to random 32-byte in-memory secret
const SESSION_SECRET_BUFFER: Buffer =
  process.env.ADMIN_SESSION_SECRET && process.env.ADMIN_SESSION_SECRET.trim().length >= 16
    ? crypto.createHash('sha256').update(process.env.ADMIN_SESSION_SECRET.trim()).digest()
    : crypto.randomBytes(32);

const loginFailuresByIp = new Map<string, RateLimitEntry>();
const revokedTokens = new Set<string>();

let inMemoryCredential: StoredAdminCredential | null = null;
let envTokenVersion = 1;

function canUseFilesystem(): boolean {
  // Vercel serverless filesystem is read-only outside /tmp
  return !process.env.VERCEL;
}

function loadStoredCredential(): StoredAdminCredential | null {
  if (inMemoryCredential) return inMemoryCredential;
  if (!canUseFilesystem()) return null;
  try {
    if (fs.existsSync(ADMIN_AUTH_FILE_PATH)) {
      const raw = fs.readFileSync(ADMIN_AUTH_FILE_PATH, 'utf-8');
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed.passwordHash === 'string' && parsed.passwordHash.startsWith('scrypt$')) {
        inMemoryCredential = {
          passwordHash: parsed.passwordHash,
          tokenVersion: typeof parsed.tokenVersion === 'number' ? parsed.tokenVersion : 1,
          updatedAt: parsed.updatedAt || new Date().toISOString(),
        };
        return inMemoryCredential;
      }
    }
  } catch (err) {
    console.warn('[AdminAuth] Failed to read stored_admin_auth.json:', err);
  }
  return null;
}

function saveStoredCredential(cred: StoredAdminCredential): void {
  inMemoryCredential = cred;
  if (!canUseFilesystem()) return;
  const tmpPath = `${ADMIN_AUTH_FILE_PATH}.tmp.${process.pid}`;
  try {
    fs.writeFileSync(tmpPath, JSON.stringify(cred, null, 2), { encoding: 'utf-8', mode: 0o600 });
    fs.renameSync(tmpPath, ADMIN_AUTH_FILE_PATH);
  } catch (err) {
    try {
      if (fs.existsSync(tmpPath)) fs.unlinkSync(tmpPath);
    } catch {
      // ignore cleanup error
    }
    try {
      fs.writeFileSync(ADMIN_AUTH_FILE_PATH, JSON.stringify(cred, null, 2), { encoding: 'utf-8', mode: 0o600 });
    } catch (fallbackErr) {
      console.warn('[AdminAuth] Failed to persist stored_admin_auth.json:', fallbackErr || err);
    }
  }
}

function getEnvAdminPassword(): string | null {
  const raw = process.env.ADMIN_PASSWORD;
  if (typeof raw === 'string' && raw.trim().length > 0) {
    return raw.trim();
  }
  return null;
}

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `scrypt$${salt}$${derived}`;
}

export function verifyScryptHash(password: string, storedHash: string): boolean {
  const parts = storedHash.split('$');
  if (parts.length !== 3 || parts[0] !== 'scrypt') return false;
  const [, salt, expectedHex] = parts;
  if (!salt || !expectedHex) return false;
  try {
    const derived = crypto.scryptSync(password, salt, 64);
    const expected = Buffer.from(expectedHex, 'hex');
    if (derived.length !== expected.length) return false;
    return crypto.timingSafeEqual(derived, expected);
  } catch {
    return false;
  }
}

function constantTimeCompareString(a: string, b: string): boolean {
  const hashA = crypto.createHash('sha256').update(a).digest();
  const hashB = crypto.createHash('sha256').update(b).digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

function getCurrentTokenVersion(): number {
  const envPw = getEnvAdminPassword();
  if (envPw) return envTokenVersion;
  const stored = loadStoredCredential();
  return stored ? stored.tokenVersion : 1;
}

export function issueAdminToken(): string {
  const now = Date.now();
  const payloadObj = {
    role: 'admin',
    iat: now,
    exp: now + SESSION_TTL_MS,
    ver: getCurrentTokenVersion(),
    jti: crypto.randomBytes(12).toString('hex'),
  };
  const payloadB64 = Buffer.from(JSON.stringify(payloadObj), 'utf-8').toString('base64url');
  const sig = crypto.createHmac('sha256', SESSION_SECRET_BUFFER).update(payloadB64).digest('base64url');
  return `${payloadB64}.${sig}`;
}

export function verifyAdminToken(token?: string | null): boolean {
  if (!token || typeof token !== 'string') return false;
  const trimmed = token.trim();
  if (!trimmed || revokedTokens.has(trimmed)) return false;

  const parts = trimmed.split('.');
  if (parts.length !== 2) return false;
  const [payloadB64, sigB64] = parts;
  if (!payloadB64 || !sigB64) return false;

  try {
    const expectedSig = crypto.createHmac('sha256', SESSION_SECRET_BUFFER).update(payloadB64).digest();
    const providedSig = Buffer.from(sigB64, 'base64url');
    if (expectedSig.length !== providedSig.length) return false;
    if (!crypto.timingSafeEqual(expectedSig, providedSig)) return false;

    const payload = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf-8'));
    if (!payload || payload.role !== 'admin') return false;
    if (typeof payload.exp !== 'number' || Date.now() > payload.exp) return false;
    if (payload.ver !== getCurrentTokenVersion()) return false;
    return true;
  } catch {
    return false;
  }
}

export function extractBearerToken(req: Request): string | null {
  const header = req.headers.authorization;
  if (!header || typeof header !== 'string') return null;
  const match = header.match(/^Bearer\s+(.+)$/i);
  return match ? match[1].trim() : null;
}

export function isRequestAuthenticated(req: Request): boolean {
  const token = extractBearerToken(req);
  return verifyAdminToken(token);
}

export function requireAdminAuth(req: Request, res: Response, next: NextFunction): void {
  if (!isRequestAuthenticated(req)) {
    res.status(401).json({
      success: false,
      error: '관리자 인증이 필요합니다. 다시 로그인해 주세요.',
      code: 'ADMIN_UNAUTHORIZED',
    });
    return;
  }
  next();
}

function getClientIp(req: Request): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.trim()) {
    return forwarded.split(',')[0].trim();
  }
  return req.socket?.remoteAddress || 'unknown';
}

function checkRateLimit(ip: string): { allowed: boolean; retryAfterSec?: number } {
  const entry = loginFailuresByIp.get(ip);
  const now = Date.now();
  if (!entry) return { allowed: true };
  if (now > entry.resetAt) {
    loginFailuresByIp.delete(ip);
    return { allowed: true };
  }
  if (entry.failures >= MAX_LOGIN_ATTEMPTS) {
    return { allowed: false, retryAfterSec: Math.ceil((entry.resetAt - now) / 1000) };
  }
  return { allowed: true };
}

function recordLoginFailure(ip: string): void {
  const now = Date.now();
  const existing = loginFailuresByIp.get(ip);
  if (!existing || now > existing.resetAt) {
    loginFailuresByIp.set(ip, { failures: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
  } else {
    existing.failures += 1;
  }
}

function clearLoginFailures(ip: string): void {
  loginFailuresByIp.delete(ip);
}

function validateNewPassword(password: unknown, confirmPassword: unknown): string | null {
  if (typeof password !== 'string' || password.length < MIN_PASSWORD_LENGTH) {
    return `비밀번호는 최소 ${MIN_PASSWORD_LENGTH}자 이상으로 설정해 주세요.`;
  }
  if (password.length > MAX_PASSWORD_LENGTH) {
    return `비밀번호는 최대 ${MAX_PASSWORD_LENGTH}자 이하로 입력해 주세요.`;
  }
  if (password !== confirmPassword) {
    return '비밀번호 확인이 일치하지 않습니다.';
  }
  return null;
}

export function registerAdminAuthRoutes(app: import('express').Express): void {
  // 1. Auth status (safe public check for setup vs login UI)
  app.get('/api/admin/auth-status', (req: Request, res: Response) => {
    res.setHeader('Cache-Control', 'no-store');
    const envPw = getEnvAdminPassword();
    const stored = loadStoredCredential();
    const mode = envPw ? 'env' : stored ? 'stored' : 'unconfigured';
    const configured = mode !== 'unconfigured';
    const authenticated = isRequestAuthenticated(req);

    res.json({
      success: true,
      configured,
      needsSetup: !configured,
      mode,
      canChangeInApp: mode === 'stored',
      authenticated,
    });
  });

  // 2. One-time first-run admin password setup/claim
  // Locked permanently once claimed or whenever ADMIN_PASSWORD env var is set
  app.post('/api/admin/setup', (req: Request, res: Response) => {
    res.setHeader('Cache-Control', 'no-store');
    const envPw = getEnvAdminPassword();
    if (envPw) {
      return res.status(409).json({
        success: false,
        error: '서버 환경변수에 관리자 비밀번호가 이미 설정되어 있습니다.',
        code: 'ALREADY_CONFIGURED',
      });
    }
    const existing = loadStoredCredential();
    if (existing) {
      return res.status(409).json({
        success: false,
        error: '관리자 비밀번호가 이미 등록되어 있습니다. 기존 비밀번호로 로그인해 주세요.',
        code: 'ALREADY_CONFIGURED',
      });
    }

    const { password, confirmPassword } = req.body || {};
    const validationErr = validateNewPassword(password, confirmPassword);
    if (validationErr) {
      return res.status(400).json({ success: false, error: validationErr });
    }

    const cred: StoredAdminCredential = {
      passwordHash: hashPassword(password),
      tokenVersion: 1,
      updatedAt: new Date().toISOString(),
    };
    saveStoredCredential(cred);
    const token = issueAdminToken();
    res.json({
      success: true,
      token,
      canChangeInApp: true,
      message: '관리자 비밀번호가 안전하게 등록되었습니다.',
    });
  });

  // 3. Server-side admin login
  app.post('/api/admin/login', (req: Request, res: Response) => {
    res.setHeader('Cache-Control', 'no-store');
    const ip = getClientIp(req);
    const rateCheck = checkRateLimit(ip);
    if (!rateCheck.allowed) {
      return res.status(429).json({
        success: false,
        error: `로그인 시도가 너무 많습니다. ${Math.ceil((rateCheck.retryAfterSec || 60) / 60)}분 후 다시 시도해 주세요.`,
        code: 'RATE_LIMITED',
      });
    }

    const envPw = getEnvAdminPassword();
    const stored = loadStoredCredential();
    if (!envPw && !stored) {
      return res.status(409).json({
        success: false,
        needsSetup: true,
        error: '아직 관리자 비밀번호가 설정되지 않았습니다. 최초 비밀번호를 먼저 등록해 주세요.',
        code: 'SETUP_REQUIRED',
      });
    }

    const { password } = req.body || {};
    if (typeof password !== 'string' || password.length === 0) {
      return res.status(400).json({ success: false, error: '비밀번호를 입력해 주세요.' });
    }

    // Environment variable ADMIN_PASSWORD always takes precedence over claimed hash
    const isValid = envPw
      ? constantTimeCompareString(password, envPw)
      : Boolean(stored && verifyScryptHash(password, stored.passwordHash));

    if (!isValid) {
      recordLoginFailure(ip);
      return res.status(401).json({
        success: false,
        error: '비밀번호가 올바르지 않습니다.',
        code: 'INVALID_CREDENTIALS',
      });
    }

    clearLoginFailures(ip);
    const token = issueAdminToken();
    res.json({
      success: true,
      token,
      canChangeInApp: !envPw,
    });
  });

  // 4. Authenticated password change (invalidates older tokens)
  app.post('/api/admin/change-password', requireAdminAuth, (req: Request, res: Response) => {
    res.setHeader('Cache-Control', 'no-store');
    const envPw = getEnvAdminPassword();
    if (envPw) {
      return res.status(400).json({
        success: false,
        error: '현재 비밀번호는 서버 환경변수(ADMIN_PASSWORD)로 관리되고 있습니다. 호스팅 설정(Secrets)에서 변경해 주세요.',
        code: 'MANAGED_BY_ENV',
      });
    }

    const stored = loadStoredCredential();
    if (!stored) {
      return res.status(409).json({
        success: false,
        error: '등록된 관리자 비밀번호를 찾을 수 없습니다.',
      });
    }

    const { currentPassword, newPassword, confirmPassword } = req.body || {};
    if (typeof currentPassword !== 'string' || !verifyScryptHash(currentPassword, stored.passwordHash)) {
      return res.status(401).json({
        success: false,
        error: '현재 비밀번호가 일치하지 않습니다.',
      });
    }

    const validationErr = validateNewPassword(newPassword, confirmPassword);
    if (validationErr) {
      return res.status(400).json({ success: false, error: validationErr });
    }

    const nextCred: StoredAdminCredential = {
      passwordHash: hashPassword(newPassword),
      tokenVersion: (stored.tokenVersion || 1) + 1,
      updatedAt: new Date().toISOString(),
    };
    saveStoredCredential(nextCred);
    const token = issueAdminToken();
    res.json({
      success: true,
      token,
      canChangeInApp: true,
      message: '관리자 비밀번호가 성공적으로 변경되었습니다.',
    });
  });

  // 5. Logout (revokes current token)
  app.post('/api/admin/logout', (req: Request, res: Response) => {
    const token = extractBearerToken(req);
    if (token) {
      revokedTokens.add(token);
      // Bound revoked set size
      if (revokedTokens.size > 500) {
        const first = revokedTokens.values().next().value;
        if (first) revokedTokens.delete(first);
      }
    }
    res.json({ success: true });
  });
}
