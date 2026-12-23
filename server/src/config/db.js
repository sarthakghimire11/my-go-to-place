import mongoose from 'mongoose';

export async function connectDb(uri) {
  mongoose.set('strictQuery', true);
  await mongoose.connect(uri, { serverSelectionTimeoutMS: 8000 });
  return mongoose.connection;
}

/** A database that starts late (or restarts) should not kill the API. */
export async function connectDbWithRetry(uri, attempts = 8) {
  for (let attempt = 1; ; attempt += 1) {
    try {
      return await connectDb(uri);
    } catch (error) {
      if (attempt >= attempts) throw error;
      const waitMs = Math.min(1000 * 2 ** attempt, 15_000);
      console.warn(`Database unavailable (${error.message}). Retrying in ${waitMs / 1000}s`);
      await new Promise((resolve) => setTimeout(resolve, waitMs));
    }
  }
}
