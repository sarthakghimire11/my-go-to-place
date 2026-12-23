import { z } from 'zod';
import { OTP_PURPOSES, ROLES } from '../../config/constants.js';
import { email, passwordKey, personName, phone, text } from '../../utils/validation.js';

const purpose = z.enum(Object.values(OTP_PURPOSES));
const verificationToken = z.string({ error: 'Please verify your email first' })
  .min(1, 'Please verify your email first').max(1000);

export const otpRequest = z.object({ email, purpose });
export const otpVerify = z.object({ email, purpose, code: z.string().regex(/^\d{6}$/, 'Enter the 6 digit code') });

export const registerCustomer = z.object({
  verificationToken,
  firstName: personName('First name'),
  lastName: personName('Last name'),
  phone: z.union([z.literal(''), phone]).optional().transform((v) => v || undefined),
  password: passwordKey,
});

export const registerRestaurant = z.object({
  verificationToken,
  restaurantName: text(2, 80, 'Restaurant name'),
  managerFirstName: personName('Manager first name'),
  managerLastName: personName('Manager last name'),
  phone,
  password: passwordKey,
});

export const login = z.object({
  email: z.string().trim().toLowerCase().email('Enter a valid email').max(100),
  password: passwordKey,
  role: z.enum(Object.values(ROLES)),
});

export const resetPassword = z.object({ verificationToken, password: passwordKey });
