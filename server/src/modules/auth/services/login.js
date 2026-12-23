import bcrypt from 'bcrypt';
import { LIMITS } from '../../../config/constants.js';
import { User } from '../../../models/User.js';
import { conflict, unauthorized } from '../../../utils/AppError.js';
import { isUnfinishedRestaurant } from './provenEmail.js';

// Compared against when the email is unknown, so response time does not reveal accounts.
const DUMMY_HASH = bcrypt.hashSync('not-a-real-password', LIMITS.bcryptRounds);
const failure = () => unauthorized('Invalid email or password, or the account is temporarily locked');

async function recordFailure(userId) {
  const updated = await User.findByIdAndUpdate(userId, { $inc: { failedLogins: 1 } }, { returnDocument: 'after' })
    .select('+failedLogins');
  if (updated.failedLogins >= LIMITS.loginMaxAttempts) {
    const lockUntil = new Date(Date.now() + LIMITS.loginLockMinutes * 60_000);
    await User.updateOne({ _id: userId }, { failedLogins: 0, lockUntil });
  }
}

export async function login({ email, password, role }) {
  const user = await User.findOne({ email, role }).select('+password +lockUntil');
  if (!user) {
    await bcrypt.compare(password, DUMMY_HASH);
    throw failure();
  }
  if (user.lockUntil > new Date()) throw failure();
  if (!(await bcrypt.compare(password, user.password))) {
    await recordFailure(user._id);
    throw failure();
  }
  if (await isUnfinishedRestaurant(user)) throw conflict('Your sign up did not finish. Please register again');
  await User.updateOne({ _id: user._id }, { failedLogins: 0, $unset: { lockUntil: 1 } });
  return user;
}
