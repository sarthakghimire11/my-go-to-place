import { z } from 'zod';
import { OTP_PURPOSES, ROLES } from '../../config/constants.js';
import { email, password, personName, phone, text } from '../../utils/validation.js';

const purpose = z.enum(Object.values(OTP_PURPOSES));
const verificationToken = z.string({ error: 'Please verify your email first' }).min(1, 'Please verify your email first').max(1000);
const passwords = { password, confirmPassword: z.string() };
const matching = (schema) =>
  schema.refine((d) => d.password === d.confirmPassword, { path: ['confirmPassword'], message: 'Passwords do not match' });

export const otpRequest = z.object({ email, purpose });
export const otpVerify = z.object({ email, purpose, code: z.string().regex(/^\d{6}$/, 'Enter the 6 digit code') });

export const registerCustomer = matching(z.object({
  verificationToken,
  firstName: personName('First name'),
  lastName: personName('Last name'),
  phone: z.union([z.literal(''), phone]).optional().transform((v) => v || undefined),
  ...passwords,
}));

export const registerRestaurant = matching(z.object({
  verificationToken,
  restaurantName: text(2, 80, 'Restaurant name'),
  managerFirstName: personName('Manager first name'),
  managerLastName: personName('Manager last name'),
  phone,
  ...passwords,
}));

export const login = z.object({
  email: z.string().trim().toLowerCase().email('Enter a valid email').max(100),
  password: z.string().min(1, 'Password is required').max(72),
  role: z.enum(Object.values(ROLES)),
});

export const resetPassword = matching(z.object({ verificationToken, ...passwords }));
