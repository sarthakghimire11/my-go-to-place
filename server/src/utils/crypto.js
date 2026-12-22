import crypto from 'node:crypto';
import { env } from '../config/env.js';

export const randomToken = () => crypto.randomBytes(48).toString('base64url');
export const sha256 = (value) => crypto.createHash('sha256').update(value).digest('hex');
export const generateOtp = () => String(crypto.randomInt(0, 1_000_000)).padStart(6, '0');

/** Keyed hash: a leaked database alone is not enough to brute-force 6 digits. */
export const hashOtp = (email, code) =>
  crypto.createHmac('sha256', env.otpPepper).update(`${email}:${code}`).digest('hex');

export const safeEqual = (a, b) =>
  a.length === b.length && crypto.timingSafeEqual(Buffer.from(a), Buffer.from(b));
