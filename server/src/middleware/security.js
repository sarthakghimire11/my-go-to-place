import compression from 'compression';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import express from 'express';
import mongoSanitize from 'express-mongo-sanitize';
import helmet from 'helmet';
import { env } from '../config/env.js';
import { forbidden } from '../utils/AppError.js';

export const headers = () => [
  helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }),
  cors({ origin: env.clientOrigins, credentials: true }),
  compression(),
];

/** CSRF defence on top of SameSite cookies: reject writes from unknown origins. */
export function originCheck(req, res, next) {
  const { origin } = req.headers;
  const isWrite = !['GET', 'HEAD', 'OPTIONS'].includes(req.method);
  if (isWrite && origin && !env.clientOrigins.includes(origin.toLowerCase())) return next(forbidden('Origin not allowed'));
  return next();
}

/** Strips `$` and `.` keys to block NoSQL operator injection. */
function sanitize(req, res, next) {
  if (req.body) mongoSanitize.sanitize(req.body);
  mongoSanitize.sanitize(req.query);
  next();
}

export const bodyParsers = () => [express.json({ limit: '50kb' }), cookieParser(), sanitize];
