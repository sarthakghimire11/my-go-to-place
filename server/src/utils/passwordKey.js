import crypto from 'node:crypto';

/** Node twin of client/src/utils/passwordKey.js, for seeding and tests. Keep in step. */
export const passwordKey = (email, password) =>
  crypto.pbkdf2Sync(password, `my-go-to-place:v1:${email.trim().toLowerCase()}`, 210_000, 32, 'sha256').toString('hex');
