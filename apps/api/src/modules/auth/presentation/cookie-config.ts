import type { CookieSerializeOptions } from '@fastify/cookie';

export interface AuthCookieNames {
  readonly session: string;
  readonly csrf: string;
}

export function getAuthCookieNames(isProduction: boolean): AuthCookieNames {
  return {
    session: isProduction ? '__Host-afrciq_session' : 'afrciq_session',
    csrf: isProduction ? '__Host-afrciq_csrf' : 'afrciq_csrf',
  };
}

export function getSessionCookieOptions(
  isProduction: boolean,
  expiresAt: Date,
): CookieSerializeOptions {
  return {
    httpOnly: true,
    secure: isProduction,
    sameSite: 'lax',
    path: '/',
    expires: expiresAt,
  };
}

export function getCsrfCookieOptions(isProduction: boolean): CookieSerializeOptions {
  return {
    httpOnly: false,
    secure: isProduction,
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 2,
  };
}

export function getClearCookieOptions(isProduction: boolean): CookieSerializeOptions {
  return {
    httpOnly: true,
    secure: isProduction,
    sameSite: 'lax',
    path: '/',
  };
}
