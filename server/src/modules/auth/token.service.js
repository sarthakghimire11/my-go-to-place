import crypto from 'node:crypto';
import jwt from 'jsonwebtoken';
import { LIMITS } from '../../config/constants.js';
import { env } from '../../config/env.js';
import { Session } from '../../models/Session.js';
import { User } from '../../models/User.js';
import { unauthorized } from '../../utils/AppError.js';
import { randomToken, sha256 } from '../../utils/crypto.js';

export const REFRESH_COOKIE = 'mgtp_refresh';

const cookieOptions = {
  httpOnly: true, // invisible to JavaScript, so XSS cannot steal it
  secure: env.isProd,
  sameSite: 'strict',
  path: '/api/auth',
};

const signAccessToken = (user) =>
  jwt.sign({ role: user.role }, env.jwtAccessSecret, {
    algorithm: 'HS256',
    subject: String(user._id),
    expiresIn: LIMITS.accessTokenTtl,
  });

export async function startSession(res, user, family = crypto.randomUUID()) {
  const refreshToken = randomToken();
  const maxAge = LIMITS.refreshTokenDays * 86_400_000;
  await Session.create({
    user: user._id,
    family,
    tokenHash: sha256(refreshToken),
    expiresAt: new Date(Date.now() + maxAge),
  });
  res.cookie(REFRESH_COOKIE, refreshToken, { ...cookieOptions, maxAge });
  return signAccessToken(user);
}

/** Refresh token rotation: each token works once. Replaying an old one ends the session. */
export async function rotateSession(res, refreshToken) {
  if (!refreshToken) throw unauthorized();
  const tokenHash = sha256(refreshToken);
  const current = await Session.findOneAndUpdate(
    { tokenHash, revokedAt: null, expiresAt: { $gt: new Date() } },
    { revokedAt: new Date() },
  );

  if (!current) {
    const reused = await Session.findOne({ tokenHash }).lean();
    // A short grace period tolerates two tabs refreshing at the same moment.
    if (reused?.revokedAt && Date.now() - reused.revokedAt.getTime() > LIMITS.refreshReuseGraceMs) {
      await Session.deleteMany({ family: reused.family });
    }
    throw unauthorized('Your session has expired');
  }

  const user = await User.findById(current.user);
  if (!user) throw unauthorized();
  const accessToken = await startSession(res, user, current.family);
  return { user, accessToken };
}

export async function endSession(res, refreshToken) {
  if (refreshToken) {
    const session = await Session.findOne({ tokenHash: sha256(refreshToken) }).lean();
    if (session) await Session.deleteMany({ family: session.family });
  }
  res.clearCookie(REFRESH_COOKIE, cookieOptions);
}

export const endAllSessions = (userId) => Session.deleteMany({ user: userId });
