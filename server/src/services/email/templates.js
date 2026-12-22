import { LIMITS } from '../../config/constants.js';

export const otpEmail = (code, purpose) => ({
  subject: purpose === 'reset' ? 'Reset your password' : 'Verify your email',
  text: `Your MY GO TO PLACE code is ${code}. It expires in ${LIMITS.otpTtlMinutes} minutes. If you did not ask for it, ignore this email.`,
});

export const alreadyRegisteredEmail = () => ({
  subject: 'You already have an account',
  text: 'Someone tried to sign up with this email. You already have an account: log in, or use "Forgot password".',
});
