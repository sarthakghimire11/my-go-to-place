import rateLimit from 'express-rate-limit';
import { RedisStore } from 'rate-limit-redis';
import { env } from '../../config/env.js';
import { redis } from '../../config/redis.js';
import { sha256 } from '../../utils/crypto.js';
import { MongoStore } from './mongoStore.js';

const createStore = (prefix) => (redis
  ? new RedisStore({ prefix, sendCommand: (...args) => redis.sendCommand(args) })
  : new MongoStore(prefix));

const byEmail = (req) => sha256(String(req.body?.email ?? '').trim().toLowerCase());

/** Built at start-up (after Redis connects), never at import time. */
export function createLimiters({ scale = env.isTest ? 1000 : 1 } = {}) {
  const limiter = (name, limit, minutes, message, extra) => rateLimit({
    windowMs: minutes * 60_000,
    limit: limit * scale,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    store: createStore(`rl:${name}:`),
    message: { message },
    ...extra,
  });

  return {
    api: limiter('api', 600, 15, 'Too many requests, please slow down'),
    auth: limiter('auth', 30, 15, 'Too many attempts, please try again later'),
    otp: limiter('otp', 10, 15, 'Too many code requests, please try again later'),
    // Also per address, so changing IP does not let someone flood one inbox.
    otpEmail: limiter('otp-email', 5, 60, 'Too many codes for this email, try again in an hour', { keyGenerator: byEmail }),
  };
}
