import { sendWithRetry } from './sendWithRetry.js';
import { alreadyRegisteredEmail } from './templates/alreadyRegistered.js';
import { otpEmail } from './templates/otpEmail.js';

export const sendOtpEmail = (to, code, purpose) => sendWithRetry({ to, ...otpEmail(code, purpose) });
export const sendAlreadyRegisteredEmail = (to) => sendWithRetry({ to, ...alreadyRegisteredEmail() });
