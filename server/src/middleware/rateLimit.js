import rateLimit from 'express-rate-limit';
import { env } from '../config/env.js';

const limiter = (limit, windowMinutes, message) =>
  rateLimit({
    windowMs: windowMinutes * 60_000,
    limit: env.isTest ? limit * 1000 : limit,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    message: { message },
  });

export const apiLimiter = limiter(600, 15, 'Too many requests, please slow down');
export const authLimiter = limiter(20, 15, 'Too many attempts, please try again later');
export const otpLimiter = limiter(8, 15, 'Too many code requests, please try again later');
