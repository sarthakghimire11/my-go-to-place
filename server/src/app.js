import express from 'express';
import mongoose from 'mongoose';
import { env } from './config/env.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';
import { createLimiters } from './middleware/rateLimit/index.js';
import { bodyParsers, headers, originCheck } from './middleware/security.js';
import { apiRouter } from './modules/index.js';
import { uploadRoot } from './services/storage/localStorage.js';

export function createApp() {
  const limiters = createLimiters();
  const app = express();
  app.set('trust proxy', env.isProd ? 1 : 0); // real client IP behind a host's proxy
  app.disable('x-powered-by');

  app.use(headers());
  app.use('/uploads', express.static(uploadRoot, { maxAge: '7d', immutable: true, index: false }));

  app.get('/api/health', (req, res) => res.json({ status: 'ok' }));
  app.get('/api/ready', (req, res) => {
    const ready = mongoose.connection.readyState === 1;
    res.status(ready ? 200 : 503).json({ status: ready ? 'ready' : 'database unavailable' });
  });

  app.use('/api', originCheck, limiters.api, bodyParsers(), apiRouter(limiters));
  app.use(notFoundHandler);
  app.use(errorHandler);
  return app;
}
