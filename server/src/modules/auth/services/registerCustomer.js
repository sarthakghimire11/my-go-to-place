import { ROLES } from '../../../config/constants.js';
import { User } from '../../../models/User.js';
import { provenEmail } from './provenEmail.js';

export async function registerCustomer({ verificationToken, firstName, lastName, phone, password }) {
  const email = await provenEmail(verificationToken);
  return User.create({ role: ROLES.CUSTOMER, email, firstName, lastName, phone, password });
}
