import mongoose from 'mongoose';
import { closeRedis } from '../config/redis.js';

/**
 * Stops cleanly on signals and on unexpected errors. After an unknown error the
 * process state cannot be trusted, so it exits and the supervisor restarts it.
 */
export function registerLifecycle(server, io) {
  let stopping = false;

  async function stop(code, reason) {
    if (stopping) return;
    stopping = true;
    console.log(`Shutting down: ${reason}`);
    setTimeout(() => process.exit(code), 10_000).unref(); // never hang
    await new Promise((resolve) => (io ? io.close(resolve) : server.close(resolve)));
    await Promise.allSettled([mongoose.disconnect(), closeRedis()]);
    process.exit(code);
  }

  process.on('SIGINT', () => stop(0, 'SIGINT'));
  process.on('SIGTERM', () => stop(0, 'SIGTERM'));
  process.on('uncaughtException', (error) => { console.error(error); stop(1, 'uncaught exception'); });
  process.on('unhandledRejection', (error) => { console.error(error); stop(1, 'unhandled rejection'); });
}
