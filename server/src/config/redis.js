import { createClient } from 'redis';
import { env } from './env.js';

/** Returns null when REDIS_URL is not set; callers then fall back to MongoDB. */
export let redis = null;

export async function connectRedis() {
  if (!env.redisUrl) return null;
  redis = createClient({ url: env.redisUrl });
  redis.on('error', (error) => console.error('Redis:', error.message)); // reconnects by itself
  await redis.connect();
  return redis;
}

export async function closeRedis() {
  if (redis?.isOpen) await redis.quit();
  redis = null;
}
