import { OTP_PURPOSES } from '../../../config/constants.js';
import { User } from '../../../models/User.js';
import { badRequest } from '../../../utils/AppError.js';
import { consumeVerification } from '../otp/consumeVerification.js';
import { endAllSessions } from '../tokens/session.service.js';

export async function resetPassword({ verificationToken, password }) {
  const email = await consumeVerification(verificationToken, OTP_PURPOSES.RESET);
  const user = await User.findOne({ email });
  if (!user) throw badRequest('Email verification expired, please verify again');
  user.password = password;
  user.failedLogins = 0;
  user.lockUntil = undefined;
  await user.save();
  await endAllSessions(user._id);
}
