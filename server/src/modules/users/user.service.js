import bcrypt from 'bcrypt';
import { User } from '../../models/User.js';
import { badRequest, unauthorized } from '../../utils/AppError.js';
import { endAllSessions } from '../auth/tokens/session.service.js';

export async function updateProfile(userId, changes) {
  const user = await User.findByIdAndUpdate(userId, changes, { returnDocument: 'after', runValidators: true });
  if (!user) throw unauthorized();
  return user;
}

export async function changePassword(userId, { currentPassword, newPassword }) {
  const user = await User.findById(userId).select('+password');
  if (!user || !(await bcrypt.compare(currentPassword, user.password))) {
    throw badRequest('Current password is incorrect', [{ field: 'currentPassword', message: 'Incorrect password' }]);
  }
  user.password = newPassword;
  await user.save();
  await endAllSessions(user._id); // signs out every other device
  return user;
}
