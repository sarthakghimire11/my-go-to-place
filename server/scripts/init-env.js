// Creates server/.env from the example with fresh random secrets. Never overwrites.
import crypto from 'node:crypto';
import fs from 'node:fs';

const target = new URL('../.env', import.meta.url);
if (fs.existsSync(target)) {
  console.log('.env already exists, leaving it unchanged.');
} else {
  const example = fs.readFileSync(new URL('../.env.example', import.meta.url), 'utf8');
  const filled = example.replace(/^(JWT_ACCESS_SECRET|JWT_VERIFY_SECRET|OTP_PEPPER)=.*$/gm,
    (_, key) => `${key}=${crypto.randomBytes(48).toString('hex')}`);
  fs.writeFileSync(target, filled);
  console.log('Created server/.env with new secrets.');
}
