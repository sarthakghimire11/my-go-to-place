import { z } from 'zod';
import { env } from '../config/env.js';

export const objectId = z.string().regex(/^[a-f\d]{24}$/i, 'Invalid id');
export const idParams = z.object({ id: objectId });

export const text = (min, max, label) =>
  z.string({ error: `${label} is required` }).trim()
    .min(min, min === 1 ? `${label} is required` : `${label} must be at least ${min} characters`)
    .max(max, `${label} must be at most ${max} characters`);

export const personName = (label) =>
  text(1, 50, label).regex(/^[\p{L}\p{M}' .-]+$/u, `${label} may only contain letters`);

export const email = z.string().trim().toLowerCase().email('Enter a valid email').max(100).refine(
  (value) => !env.allowedEmailDomains.length || env.allowedEmailDomains.includes(value.split('@')[1]),
  { message: `Please use a ${env.allowedEmailDomains.join(' or ')} address` },
);

export const phone = z.string().trim().regex(/^\+?\d{7,15}$/, 'Enter a valid phone number (7-15 digits)');

export const password = z.string()
  .min(8, 'Password must be at least 8 characters')
  .max(72, 'Password must be at most 72 characters')
  .regex(/[a-z]/, 'Password needs a lowercase letter')
  .regex(/[A-Z]/, 'Password needs an uppercase letter')
  .regex(/\d/, 'Password needs a number')
  .refine((v) => Buffer.byteLength(v) <= 72, 'Password is too long'); // bcrypt ignores bytes past 72

/** multipart/form-data and query strings deliver booleans as strings. */
export const boolish = z.preprocess((v) => (v === 'true' ? true : v === 'false' ? false : v), z.boolean());

export const pageQuery = z.object({
  page: z.coerce.number().int().min(1).max(1000).default(1),
  limit: z.coerce.number().int().min(1).max(48).default(24),
});
