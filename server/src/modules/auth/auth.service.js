import bcrypt from 'bcrypt';
import { LIMITS, OTP_PURPOSES, ROLES } from '../../config/constants.js';
import { Restaurant } from '../../models/Restaurant.js';
import { User } from '../../models/User.js';
import { saveImage, removeImage } from '../../services/storage/index.js';
import { badRequest, conflict, unauthorized } from '../../utils/AppError.js';
import { consumeVerification } from './otp.service.js';
import { endAllSessions } from './token.service.js';

// Compared against when the email is unknown, so response time does not reveal accounts.
const DUMMY_HASH = bcrypt.hashSync('not-a-real-password', LIMITS.bcryptRounds);

async function provenEmail(verificationToken) {
  const email = await consumeVerification(verificationToken, OTP_PURPOSES.REGISTER);
  if (await User.exists({ email })) throw conflict('An account with this email already exists');
  return email;
}

export async function registerCustomer({ verificationToken, firstName, lastName, phone, password }) {
  const email = await provenEmail(verificationToken);
  return User.create({ role: ROLES.CUSTOMER, email, firstName, lastName, phone, password });
}

export async function registerRestaurant(data, file) {
  if (!file) throw badRequest('A restaurant profile picture is required');
  // Decode the image first: a bad file must not use up the verification.
  const logo = await saveImage(file, { maxWidth: 800 });
  let user;
  try {
    const email = await provenEmail(data.verificationToken);
    user = await User.create({
      role: ROLES.RESTAURANT,
      email,
      firstName: data.managerFirstName,
      lastName: data.managerLastName,
      phone: data.phone,
      password: data.password,
    });
    await Restaurant.create({
      owner: user._id,
      name: data.restaurantName,
      managerFirstName: data.managerFirstName,
      managerLastName: data.managerLastName,
      phone: data.phone,
      logo,
    });
    return user;
  } catch (error) {
    // Undo partial work so the person can simply try again.
    if (user) await User.deleteOne({ _id: user._id });
    await removeImage(logo);
    throw error;
  }
}

export async function login({ email, password, role }) {
  const failure = () => unauthorized('Invalid email or password, or the account is temporarily locked');
  const user = await User.findOne({ email, role }).select('+password +failedLogins +lockUntil');
  if (!user) {
    await bcrypt.compare(password, DUMMY_HASH);
    throw failure();
  }
  if (user.lockUntil > new Date()) throw failure();

  if (!(await bcrypt.compare(password, user.password))) {
    const updated = await User.findByIdAndUpdate(
      user._id, { $inc: { failedLogins: 1 } }, { returnDocument: 'after' },
    ).select('+failedLogins');
    if (updated.failedLogins >= LIMITS.loginMaxAttempts) {
      await User.updateOne(
        { _id: user._id },
        { failedLogins: 0, lockUntil: new Date(Date.now() + LIMITS.loginLockMinutes * 60_000) },
      );
    }
    throw failure();
  }
  await User.updateOne({ _id: user._id }, { failedLogins: 0, $unset: { lockUntil: 1 } });
  return user;
}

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
