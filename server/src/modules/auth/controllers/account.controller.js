import { login as checkLogin } from '../services/login.js';
import { registerCustomer } from '../services/registerCustomer.js';
import { registerRestaurant } from '../services/registerRestaurant.js';
import { resetPassword } from '../services/resetPassword.js';
import { respondWithSession } from './respondWithSession.js';

export const customerSignup = async (req, res) =>
  respondWithSession(res, await registerCustomer(req.body), 201);

export const restaurantSignup = async (req, res) =>
  respondWithSession(res, await registerRestaurant(req.body, req.file), 201);

export const login = async (req, res) => respondWithSession(res, await checkLogin(req.body));

export async function passwordReset(req, res) {
  await resetPassword(req.body);
  res.json({ message: 'Password updated, please log in' });
}
