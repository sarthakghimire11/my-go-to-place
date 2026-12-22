import { Router } from 'express';
import { authenticate } from '../../middleware/auth.js';
import { authLimiter, otpLimiter } from '../../middleware/rateLimit.js';
import { imageUpload } from '../../middleware/upload.js';
import { validate } from '../../middleware/validate.js';
import { asyncHandler as wrap } from '../../utils/asyncHandler.js';
import * as controller from './auth.controller.js';
import * as schema from './auth.validators.js';

const router = Router();

router.post('/otp/request', otpLimiter, validate({ body: schema.otpRequest }), wrap(controller.requestOtp));
router.post('/otp/verify', authLimiter, validate({ body: schema.otpVerify }), wrap(controller.verifyOtp));
router.post('/register/customer', authLimiter, validate({ body: schema.registerCustomer }), wrap(controller.registerCustomer));
router.post('/register/restaurant', authLimiter, imageUpload('logo'), validate({ body: schema.registerRestaurant }), wrap(controller.registerRestaurant));
router.post('/login', authLimiter, validate({ body: schema.login }), wrap(controller.login));
router.post('/password/reset', authLimiter, validate({ body: schema.resetPassword }), wrap(controller.resetPassword));
router.post('/refresh', wrap(controller.refresh));
router.post('/logout', wrap(controller.logout));
router.get('/me', authenticate, wrap(controller.me));

export default router;
