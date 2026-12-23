import { RateHit } from '../../models/RateHit.js';

/** express-rate-limit store kept in MongoDB, so every API instance shares the counts. */
export class MongoStore {
  constructor(prefix) {
    this.prefix = prefix;
  }

  init(options) {
    this.windowMs = options.windowMs;
  }

  async increment(key) {
    const now = new Date();
    const next = new Date(now.getTime() + this.windowMs);
    const live = { $gt: ['$resetAt', now] };
    // One atomic update: start a new window if the old one ended, else add one.
    const update = [{
      $set: {
        hits: { $cond: [live, { $add: ['$hits', 1] }, 1] },
        resetAt: { $cond: [live, '$resetAt', next] },
      },
    }];
    const run = () => RateHit.findOneAndUpdate(
      { _id: this.prefix + key }, update, { upsert: true, returnDocument: 'after', updatePipeline: true },
    ).lean();
    const doc = await run().catch((error) => (error.code === 11000 ? run() : Promise.reject(error)));
    return { totalHits: doc.hits, resetTime: doc.resetAt };
  }

  async decrement(key) {
    await RateHit.updateOne({ _id: this.prefix + key }, { $inc: { hits: -1 } });
  }

  async resetKey(key) {
    await RateHit.deleteOne({ _id: this.prefix + key });
  }
}
