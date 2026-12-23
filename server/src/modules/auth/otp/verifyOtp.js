import jwt from 'jsonwebtoken';
import { LIMITS } from '../../../config/constants.js';
import { env } from '../../../config/env.js';
import { Otp } from '../../../models/Otp.js';
import { badRequest } from '../../../utils/AppError.js';
import { hashOtp, safeEqual } from '../../../utils/crypto.js';

export async function verifyOtp(email, purpose, code) {
  // Counting the attempt atomically first stops parallel guessing.
  const otp = await Otp.findOneAndUpdate(
    { email, purpose, expiresAt: { $gt: new Date() }, attempts: { $lt: LIMITS.otpMaxAttempts } },
    { $inc: { attempts: 1 } },
    { returnDocument: 'after' },
  );
  if (!otp || !safeEqual(otp.codeHash, hashOtp(email, code))) {
    throw badRequest('That code is incorrect or has expired');
  }
  otp.verified = true;
  await otp.save();

  return jwt.sign({ email, purpose, otp: otp.id }, env.jwtVerifySecret, {
    algorithm: 'HS256',
    expiresIn: `${LIMITS.otpTtlMinutes}m`,
  });
}
