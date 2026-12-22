import { deliver } from './transport.js';
import { alreadyRegisteredEmail, otpEmail } from './templates.js';

/** Fire-and-forget keeps the API fast and hides whether an email was really sent. */
const send = (to, content) =>
  deliver({ to, ...content }).catch((error) => console.error('Email failed:', error.message));

export const sendOtpEmail = (to, code, purpose) => send(to, otpEmail(code, purpose));
export const sendAlreadyRegisteredEmail = (to) => send(to, alreadyRegisteredEmail());
