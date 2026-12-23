import { issueOtp } from '../otp/issueOtp.js';
import { verifyOtp } from '../otp/verifyOtp.js';

export async function request(req, res) {
  await issueOtp(req.body.email, req.body.purpose);
  res.json({ message: 'If the address can be used, a code is on its way' });
}

export async function verify(req, res) {
  const { email, purpose, code } = req.body;
  res.json({ verificationToken: await verifyOtp(email, purpose, code) });
}
