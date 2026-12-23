import { Router } from 'express';
import { authenticate } from '../../middleware/auth.js';
import { imageUpload } from '../../middleware/upload.js';
import { validate } from '../../middleware/validate.js';
import { asyncHandler as wrap } from '../../utils/asyncHandler.js';
import * as schema from './auth.validators.js';
import * as account from './controllers/account.controller.js';
import * as otp from './controllers/otp.controller.js';
import * as session from './controllers/session.controller.js';

export function authRoutes(limit) {
  const router = Router();
  const body = (s) => validate({ body: s });

  router.post('/otp/request', limit.otp, body(schema.otpRequest), limit.otpEmail, wrap(otp.request));
  router.post('/otp/verify', limit.auth, body(schema.otpVerify), wrap(otp.verify));

  router.post('/register/customer', limit.auth, body(schema.registerCustomer), wrap(account.customerSignup));
  router.post('/register/restaurant', limit.auth, imageUpload('logo'), body(schema.registerRestaurant), wrap(account.restaurantSignup));
  router.post('/login', limit.auth, body(schema.login), wrap(account.login));
  router.post('/password/reset', limit.auth, body(schema.resetPassword), wrap(account.passwordReset));

  router.post('/refresh', wrap(session.refresh));
  router.post('/logout', wrap(session.logout));
  router.post('/logout-all', authenticate, wrap(session.logoutEverywhere));
  router.get('/me', authenticate, wrap(session.me));
  return router;
}
