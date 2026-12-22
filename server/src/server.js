import mongoose from 'mongoose';
import { createApp } from './app.js';
import { connectDb } from './config/db.js';
import { env } from './config/env.js';

try {
  await connectDb(env.mongoUri);
  const server = createApp().listen(env.port, () => console.log(`API ready on http://localhost:${env.port}`));

  const shutdown = () => server.close(async () => {
    await mongoose.disconnect();
    process.exit(0);
  });
  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
} catch (error) {
  console.error('Could not start the server:', error.message);
  process.exit(1);
}
