import { User } from '../../models/User.js';
import { unauthorized } from '../../utils/AppError.js';
import * as authService from './auth.service.js';
import * as otpService from './otp.service.js';
import * as tokens from './token.service.js';

async function respondWithSession(res, user, status = 200) {
  const accessToken = await tokens.startSession(res, user);
  res.status(status).json({ accessToken, user: user.toPublic() });
}

export async function requestOtp(req, res) {
  await otpService.requestOtp(req.body.email, req.body.purpose);
  res.json({ message: 'If the address can be used, a code is on its way' });
}

export async function verifyOtp(req, res) {
  const { email, purpose, code } = req.body;
  res.json({ verificationToken: await otpService.verifyOtp(email, purpose, code) });
}

export const registerCustomer = async (req, res) =>
  respondWithSession(res, await authService.registerCustomer(req.body), 201);

export const registerRestaurant = async (req, res) =>
  respondWithSession(res, await authService.registerRestaurant(req.body, req.file), 201);

export const login = async (req, res) => respondWithSession(res, await authService.login(req.body));

export async function refresh(req, res) {
  const { user, accessToken } = await tokens.rotateSession(res, req.cookies[tokens.REFRESH_COOKIE]);
  res.json({ accessToken, user: user.toPublic() });
}

export async function logout(req, res) {
  await tokens.endSession(res, req.cookies[tokens.REFRESH_COOKIE]);
  res.status(204).end();
}

export async function resetPassword(req, res) {
  await authService.resetPassword(req.body);
  res.json({ message: 'Password updated, please log in' });
}

export async function me(req, res) {
  const user = await User.findById(req.user.id);
  if (!user) throw unauthorized();
  res.json({ user: user.toPublic() });
}
