import { LIMITS } from '../../../config/constants.js';
import { env } from '../../../config/env.js';

export const REFRESH_COOKIE = 'mgtp_refresh';
export const REFRESH_MS = LIMITS.refreshTokenDays * 86_400_000;

const options = {
  httpOnly: true, // invisible to JavaScript, so XSS cannot steal it
  secure: env.isProd,
  sameSite: 'strict',
  path: '/api/auth',
};

export const setRefreshCookie = (res, token) => res.cookie(REFRESH_COOKIE, token, { ...options, maxAge: REFRESH_MS });
export const clearRefreshCookie = (res) => res.clearCookie(REFRESH_COOKIE, options);
