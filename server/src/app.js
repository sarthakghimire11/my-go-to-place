import compression from 'compression';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import express from 'express';
import mongoSanitize from 'express-mongo-sanitize';
import helmet from 'helmet';
import { env } from './config/env.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';
import { apiLimiter } from './middleware/rateLimit.js';
import auth from './modules/auth/auth.routes.js';
import feed from './modules/feed/feed.routes.js';
import owner from './modules/owner/owner.routes.js';
import reservations from './modules/reservations/reservation.routes.js';
import restaurants from './modules/restaurants/restaurant.routes.js';
import users from './modules/users/user.routes.js';
import { uploadRoot } from './services/storage/localStorage.js';
import { forbidden } from './utils/AppError.js';

export function createApp() {
  const app = express();
  app.set('trust proxy', env.isProd ? 1 : 0); // real client IP behind a host's proxy
  app.disable('x-powered-by');

  app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
  app.use(cors({ origin: env.clientOrigins, credentials: true }));
  app.use(compression());

  app.use('/uploads', express.static(uploadRoot, { maxAge: '7d', immutable: true, index: false }));

  // CSRF defence on top of SameSite cookies: reject writes from unknown origins.
  app.use('/api', (req, res, next) => {
    const { origin } = req.headers;
    const isWrite = !['GET', 'HEAD', 'OPTIONS'].includes(req.method);
    if (isWrite && origin && !env.clientOrigins.includes(origin.toLowerCase())) return next(forbidden('Origin not allowed'));
    return next();
  });

  app.use('/api', apiLimiter);
  app.use(express.json({ limit: '50kb' }));
  app.use(cookieParser());
  // Strips `$` and `.` keys to block NoSQL operator injection.
  app.use((req, res, next) => {
    if (req.body) mongoSanitize.sanitize(req.body);
    mongoSanitize.sanitize(req.query);
    next();
  });

  app.get('/api/health', (req, res) => res.json({ status: 'ok' }));
  app.use('/api/auth', auth);
  app.use('/api/feed', feed);
  app.use('/api/restaurants', restaurants);
  app.use('/api/reservations', reservations);
  app.use('/api/owner', owner);
  app.use('/api/users', users);

  app.use(notFoundHandler);
  app.use(errorHandler);
  return app;
}
