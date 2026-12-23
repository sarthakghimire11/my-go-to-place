import { Router } from 'express';
import { z } from 'zod';
import { authenticate } from '../../middleware/auth.js';
import { validate } from '../../middleware/validate.js';
import { asyncHandler as wrap } from '../../utils/asyncHandler.js';
import { passwordKey, personName, phone } from '../../utils/validation.js';
import { startSession } from '../auth/tokens/session.service.js';
import * as service from './user.service.js';

const profile = z.object({
  firstName: personName('First name'),
  lastName: personName('Last name'),
  phone: z.union([z.literal(''), phone]).optional(),
});
const passwordChange = z.object({ currentPassword: passwordKey, newPassword: passwordKey });

export function userRoutes(limit) {
  const router = Router();
  router.use(authenticate);
  router.patch('/me', validate({ body: profile }), wrap(async (req, res) =>
    res.json({ user: (await service.updateProfile(req.user.id, req.body)).toPublic() })));
  router.patch('/me/password', limit.auth, validate({ body: passwordChange }), wrap(async (req, res) => {
    const user = await service.changePassword(req.user.id, req.body);
    res.json({ accessToken: await startSession(res, user) });
  }));
  return router;
}
