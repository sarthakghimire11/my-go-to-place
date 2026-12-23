import jwt from 'jsonwebtoken';
import { env } from '../../../config/env.js';
import { Otp } from '../../../models/Otp.js';
import { badRequest } from '../../../utils/AppError.js';

const expired = () => badRequest('Email verification expired, please verify again', [
  { field: 'verificationToken', message: 'Verify your email again' },
]);

/** Proof of email ownership can be spent exactly once. Returns the proven email. */
export async function consumeVerification(token, purpose) {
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
