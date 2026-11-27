import { SignJWT, jwtVerify, type JWTPayload } from 'jose';
import bcrypt from 'bcryptjs';
import type { NextFunction, Request, Response } from 'express';

export type UserRole = 'admin' | 'customer';

export interface AuthUserPayload {
  sub: string;
  email: string;
  name: string;
  role: UserRole;
  token_type: 'access' | 'refresh';
}

export interface AuthenticatedRequest extends Request {
  user?: AuthUserPayload;
}

const JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || 'winecellar-dev-jwt-secret-change-in-production-2026'
);

const SUPABASE_JWT_SECRET = process.env.SUPABASE_JWT_SECRET
  ? new TextEncoder().encode(process.env.SUPABASE_JWT_SECRET)
  : null;

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 10);
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

export async function signAccessToken(user: {
  id: string;
  email: string;
  name: string;
  role: UserRole;
}): Promise<string> {
  return new SignJWT({
    email: user.email,
    name: user.name,
    role: user.role,
    token_type: 'access',
  })
    .setProtectedHeader({ alg: 'HS256', typ: 'JWT' })
    .setSubject(user.id)
    .setIssuer('winecellar-api')
    .setIssuedAt()
    .setExpirationTime('2h')
    .sign(JWT_SECRET);
}

export async function signRefreshToken(user: {
  id: string;
  email: string;
  name: string;
  role: UserRole;
}): Promise<string> {
  return new SignJWT({
    email: user.email,
    name: user.name,
    role: user.role,
    token_type: 'refresh',
  })
    .setProtectedHeader({ alg: 'HS256', typ: 'JWT' })
    .setSubject(user.id)
    .setIssuer('winecellar-api')
    .setIssuedAt()
    .setExpirationTime('7d')
    .sign(JWT_SECRET);
}

export async function verifyJwtToken(token: string): Promise<AuthUserPayload> {
  try {
    const { payload } = await jwtVerify(token, JWT_SECRET);
    return normalizePayload(payload);
  } catch (err) {
    // Also support Supabase-issued JWTs if SUPABASE_JWT_SECRET is configured
    if (SUPABASE_JWT_SECRET) {
      const { payload } = await jwtVerify(token, SUPABASE_JWT_SECRET);
      return normalizePayload(payload);
    }
    throw err;
  }
}

function normalizePayload(payload: JWTPayload): AuthUserPayload {
  const roleVal =
    (payload.role as string) ||
    ((payload.app_metadata as Record<string, unknown> | undefined)?.role as string) ||
    'customer';
  return {
    sub: String(payload.sub || ''),
    email: String(payload.email || ''),
    name: String(payload.name || payload.email || 'User'),
    role: roleVal === 'admin' ? 'admin' : 'customer',
    token_type: payload.token_type === 'refresh' ? 'refresh' : 'access',
  };
}

function extractBearerToken(req: Request): string | null {
  const header = req.headers.authorization;
  if (!header) return null;
  const parts = header.split(' ');
  if (parts.length !== 2 || parts[0].toLowerCase() !== 'bearer' || !parts[1].trim()) {
    return null;
  }
  return parts[1].trim();
}

export async function authenticateBearer(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> {
  const token = extractBearerToken(req);
  if (!token) {
    res
      .status(401)
      .setHeader('WWW-Authenticate', 'Bearer realm="winecellar-api"')
      .json({
        error: 'Unauthorized',
        message: 'Missing or malformed Authorization: Bearer <token> header.',
      });
    return;
  }

  try {
    const user = await verifyJwtToken(token);
    if (user.token_type !== 'access') {
      res.status(401).json({
        error: 'Unauthorized',
        message: 'Invalid token type. Expected an access token.',
      });
      return;
    }
    req.user = user;
    next();
  } catch {
    res
      .status(401)
      .setHeader('WWW-Authenticate', 'Bearer error="invalid_token"')
      .json({
        error: 'Unauthorized',
        message: 'Token is invalid or expired.',
      });
  }
}

export async function optionalBearer(
  req: AuthenticatedRequest,
  _res: Response,
  next: NextFunction
): Promise<void> {
  const token = extractBearerToken(req);
  if (token) {
    try {
      const user = await verifyJwtToken(token);
      if (user.token_type === 'access') {
        req.user = user;
      }
    } catch {
      // Proceed as guest when optional token fails
    }
  }
  next();
}

export function requireRole(role: UserRole) {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction): void => {
    if (!req.user) {
      res.status(401).json({ error: 'Unauthorized', message: 'Authentication required.' });
      return;
    }
    if (req.user.role !== role) {
      res.status(403).json({
        error: 'Forbidden',
        message: `Requires '${role}' role. Current role: '${req.user.role}'.`,
      });
      return;
    }
    next();
  };
}
