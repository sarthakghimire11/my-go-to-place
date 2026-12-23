import { OTP_PURPOSES, ROLES } from '../../../config/constants.js';
import { Restaurant } from '../../../models/Restaurant.js';
import { User } from '../../../models/User.js';
import { conflict } from '../../../utils/AppError.js';
import { consumeVerification } from '../otp/consumeVerification.js';

/**
 * True when a crash happened between creating the login and the restaurant
 * profile, leaving an account that cannot be used.
 */
export const isUnfinishedRestaurant = async (user) =>
  user.role === ROLES.RESTAURANT && !(await Restaurant.exists({ owner: user._id }));

export async function provenEmail(verificationToken) {
  const email = await consumeVerification(verificationToken, OTP_PURPOSES.REGISTER);
  const existing = await User.findOne({ email });
  if (existing) {
    if (!(await isUnfinishedRestaurant(existing))) throw conflict('An account with this email already exists. Please log in');
    await User.deleteOne({ _id: existing._id }); // recover: the owner just proved the email
  }
  return email;
}
