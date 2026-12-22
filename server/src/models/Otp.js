import mongoose from 'mongoose';

const otpSchema = new mongoose.Schema({
  email: { type: String, required: true },
  purpose: { type: String, required: true },
  codeHash: { type: String, required: true },
  attempts: { type: Number, default: 0 },
  verified: { type: Boolean, default: false },
  sentAt: { type: Date, required: true },
  expiresAt: { type: Date, required: true, expires: 0 }, // TTL index deletes stale codes
});
otpSchema.index({ email: 1, purpose: 1 }, { unique: true });

export const Otp = mongoose.model('Otp', otpSchema);
