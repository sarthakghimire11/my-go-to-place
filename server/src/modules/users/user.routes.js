import bcrypt from 'bcrypt';
import { Router } from 'express';
import { z } from 'zod';
import { authenticate } from '../../middleware/auth.js';
import { authLimiter } from '../../middleware/rateLimit.js';
import { validate } from '../../middleware/validate.js';
import { User } from '../../models/User.js';
import { badRequest, unauthorized } from '../../utils/AppError.js';
import { asyncHandler as wrap } from '../../utils/asyncHandler.js';
import { password, personName, phone } from '../../utils/validation.js';
import { endAllSessions, startSession } from '../auth/token.service.js';

const router = Router();
router.use(authenticate);

const profile = z.object({
  firstName: personName('First name'),
  lastName: personName('Last name'),
  phone: z.union([z.literal(''), phone]).optional(),
});
const passwordChange = z.object({ currentPassword: z.string().min(1).max(72), newPassword: password });

router.patch('/me', validate({ body: profile }), wrap(async (req, res) => {
  const user = await User.findByIdAndUpdate(req.user.id, req.body, { returnDocument: 'after', runValidators: true });
  if (!user) throw unauthorized();
  res.json({ user: user.toPublic() });
}));

router.patch('/me/password', authLimiter, validate({ body: passwordChange }), wrap(async (req, res) => {
  const user = await User.findById(req.user.id).select('+password');
  if (!user || !(await bcrypt.compare(req.body.currentPassword, user.password))) {
    throw badRequest('Current password is incorrect');
  }
  user.password = req.body.newPassword;
  await user.save();
  await endAllSessions(user._id); // signs out every other device
  res.json({ accessToken: await startSession(res, user) });
}));

export default router;
