import http from 'node:http';
import { createApp } from './app.js';
import { registerLifecycle } from './bootstrap/lifecycle.js';
import { connectDbWithRetry } from './config/db.js';
import { env } from './config/env.js';
import { connectRedis } from './config/redis.js';
import { createRealtime } from './realtime/socket.js';

try {
  await connectDbWithRetry(env.mongoUri);
  await connectRedis();
  const server = http.createServer(createApp());
  server.requestTimeout = 30_000;
  const io = createRealtime(server);
  registerLifecycle(server, io);
  server.listen(env.port, () => console.log(`API ready on http://localhost:${env.port}`));
} catch (error) {
  console.error('Could not start the server:', error.message);
  process.exit(1);
}
