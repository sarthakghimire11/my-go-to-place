import mongoose from 'mongoose';

const rateHitSchema = new mongoose.Schema(
  { _id: String, hits: Number, resetAt: { type: Date, expires: 0 } },
  { versionKey: false },
);

export const RateHit = mongoose.model('RateHit', rateHitSchema);
