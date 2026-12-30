import crypto from 'node:crypto';
import type { NextFunction, Request, Response } from 'express';
import { db } from './db.ts';

// Use env secret when configured, or ephemeral CSPRNG secret in memory.
const SESSION_SECRET = process.env.SESSION_SECRET?.trim() || crypto.randomBytes(32).toString('hex');
const DEFAULT_TOKEN_TTL_HOURS = 24; // 1 day
const REMEMBER_TOKEN_TTL_HOURS = 24 * 30; // 30 days

export interface AuthUser {
  id: string;
  full_name: string;
  email: string;
  preferred_language: 'en' | 'ta' | 'hi';
  privacy_auto_save: boolean;
  share_consent_default: boolean;
  is_demo: boolean;
  created_at: string;
}

export interface AuthedRequest extends Request {
  user?: AuthUser;
}

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `scrypt:${salt}:${derived}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  const parts = storedHash.split(':');
  if (parts.length !== 3 || parts[0] !== 'scrypt') {
    return false;
  }
  const [, salt, originalHex] = parts;
  const derived = crypto.scryptSync(password, salt, 64);
  const original = Buffer.from(originalHex, 'hex');
  if (derived.length !== original.length) {
    return false;
  }
  return crypto.timingSafeEqual(derived, original);
}

interface TokenPayload {
  sub: string;
  exp: number;
  iat: number;
}

function base64UrlEncode(input: string | Buffer): string {
  return Buffer.from(input)
    .toString('base64')
    .replaceAll('+', '-')
    .replaceAll('/', '_')
    .replaceAll('=', '');
}

function base64UrlDecode(input: string): string {
  const padded = input.replaceAll('-', '+').replaceAll('_', '/');
  const padLen = (4 - (padded.length % 4)) % 4;
  return Buffer.from(padded + '='.repeat(padLen), 'base64').toString('utf8');
}

export function getTokenTtlHours(rememberMe = false): number {
  return rememberMe ? REMEMBER_TOKEN_TTL_HOURS : DEFAULT_TOKEN_TTL_HOURS;
}

export function signToken(userId: string, rememberMe = false): string {
  const ttlMs = getTokenTtlHours(rememberMe) * 60 * 60 * 1000;
  const header = base64UrlEncode(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
  const payload = base64UrlEncode(
    JSON.stringify({
      sub: userId,
      iat: Date.now(),
      exp: Date.now() + ttlMs,
    } satisfies TokenPayload)
  );
  const data = `${header}.${payload}`;
  const sig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(data)
    .digest();
  return `${data}.${base64UrlEncode(sig)}`;
}

export function verifyToken(token: string): TokenPayload | null {
  const parts = token.split('.');
  if (parts.length !== 3) return null;
  const [header, payload, signature] = parts;
  const data = `${header}.${payload}`;
  const expectedSig = base64UrlEncode(
    crypto.createHmac('sha256', SESSION_SECRET).update(data).digest()
  );
  const a = Buffer.from(signature);
  const b = Buffer.from(expectedSig);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return null;
  }
  try {
    const parsed = JSON.parse(base64UrlDecode(payload)) as TokenPayload;
    if (!parsed.sub || typeof parsed.exp !== 'number' || Date.now() > parsed.exp) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function loadUserById(userId: string): AuthUser | null {
  const row = db
    .prepare(
      'SELECT id, full_name, email, preferred_language, privacy_auto_save, share_consent_default, is_demo, created_at FROM users WHERE id = ?'
    )
    .get(userId) as
    | {
        id: string;
        full_name: string;
        email: string;
        preferred_language: string;
        privacy_auto_save: number;
        share_consent_default: number;
        is_demo: number;
        created_at: string;
      }
    | undefined;

  if (!row) return null;
  return {
    id: row.id,
    full_name: row.full_name,
    email: row.email,
    preferred_language:
      row.preferred_language === 'ta' || row.preferred_language === 'hi'
        ? row.preferred_language
        : 'en',
    privacy_auto_save: Boolean(row.privacy_auto_save),
    share_consent_default: Boolean(row.share_consent_default),
    is_demo: Boolean(row.is_demo),
    created_at: row.created_at,
  };
}

export function requireAuth(req: AuthedRequest, res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Authentication required. Please sign in or enter Demo Mode.' });
    return;
  }
  const token = authHeader.slice(7).trim();
  const payload = verifyToken(token);
  if (!payload) {
    res.status(401).json({ error: 'Session expired or invalid. Please sign in again.' });
    return;
  }
  const user = loadUserById(payload.sub);
  if (!user) {
    res.status(401).json({ error: 'Account not found.' });
    return;
  }
  req.user = user;
  next();
}

export function optionalAuth(req: AuthedRequest, _res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    const token = authHeader.slice(7).trim();
    const payload = verifyToken(token);
    if (payload) {
      const user = loadUserById(payload.sub);
      if (user) req.user = user;
    }
  }
  next();
}
