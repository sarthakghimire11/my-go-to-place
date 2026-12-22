import jwt from 'jsonwebtoken';
import { LIMITS, OTP_PURPOSES } from '../../config/constants.js';
import { env } from '../../config/env.js';
import { Otp } from '../../models/Otp.js';
import { User } from '../../models/User.js';
import { sendAlreadyRegisteredEmail, sendOtpEmail } from '../../services/email/index.js';
import { AppError, badRequest } from '../../utils/AppError.js';
import { generateOtp, hashOtp, safeEqual } from '../../utils/crypto.js';

/** Behaves the same whether or not the email is registered (no account enumeration). */
export async function requestOtp(email, purpose) {
  const now = Date.now();
  const previous = await Otp.findOne({ email, purpose }).lean();
  if (previous && now - previous.sentAt.getTime() < LIMITS.otpResendSeconds * 1000) {
    throw new AppError(429, `Please wait ${LIMITS.otpResendSeconds} seconds before requesting a new code`);
  }

  const code = generateOtp();
  await Otp.findOneAndUpdate(
    { email, purpose },
    {
      codeHash: hashOtp(email, code),
      attempts: 0,
      verified: false,
      sentAt: new Date(now),
      expiresAt: new Date(now + LIMITS.otpTtlMinutes * 60_000),
    },
    { upsert: true },
  );

  const exists = await User.exists({ email });
  if (purpose === OTP_PURPOSES.REGISTER) {
    exists ? sendAlreadyRegisteredEmail(email) : sendOtpEmail(email, code, purpose);
  } else if (exists) {
    sendOtpEmail(email, code, purpose);
  }
}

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

/** Proof of email ownership can be spent exactly once. Returns the proven email. */
export async function consumeVerification(token, purpose) {
  const expired = () => badRequest('Email verification expired, please verify again');
  let payload;
  try {
    payload = jwt.verify(token, env.jwtVerifySecret, { algorithms: ['HS256'] });
  } catch {
    throw expired();
  }
  if (payload.purpose !== purpose) throw expired();
  const used = await Otp.findOneAndDelete({ _id: payload.otp, email: payload.email, verified: true });
  if (!used) throw expired();
  return payload.email;
}
