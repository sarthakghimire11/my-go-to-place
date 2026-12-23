import 'dotenv/config';

const isProd = process.env.NODE_ENV === 'production';
const isTest = process.env.NODE_ENV === 'test';

/** Reads a secret; refuses weak or missing values outside of tests. */
function secret(name) {
  const value = process.env[name];
  if (value && value.length >= 32) return value;
  if (isTest) return `test-only-${name}-`.padEnd(48, 'x');
  throw new Error(`${name} must be set and at least 32 characters (see .env.example)`);
}

const list = (value) => (value || '').split(',').map((s) => s.trim().toLowerCase()).filter(Boolean);

export const env = Object.freeze({
  isProd,
  isTest,
  port: Number(process.env.PORT) || 5000,
  mongoUri: process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/my_go_to_place',
  clientOrigins: list(process.env.CLIENT_ORIGIN || 'http://localhost:5173'),
  jwtAccessSecret: secret('JWT_ACCESS_SECRET'),
  jwtVerifySecret: secret('JWT_VERIFY_SECRET'),
  otpPepper: secret('OTP_PEPPER'),
  allowedEmailDomains: list(process.env.ALLOWED_EMAIL_DOMAINS ?? 'gmail.com'),
  smtp: {
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: Number(process.env.SMTP_PORT) || 465,
    secure: (process.env.SMTP_SECURE ?? 'true').toLowerCase() === 'true',
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
  cloudinary: {
    cloudName: process.env.CLOUDINARY_CLOUD_NAME,
    apiKey: process.env.CLOUDINARY_API_KEY,
    apiSecret: process.env.CLOUDINARY_API_SECRET,
  },
  redisUrl: process.env.REDIS_URL || '',
  smtpFrom: process.env.SMTP_FROM || '',
  utcOffsetMinutes: Number(process.env.APP_UTC_OFFSET_MINUTES ?? 345),
});

const cloudValues = Object.values(env.cloudinary).filter(Boolean).length;
if (cloudValues > 0 && cloudValues < 3) {
  throw new Error('Set all three CLOUDINARY_* values, or leave all three empty');
}

if (isProd && !(env.smtp.user && env.smtp.pass)) {
  throw new Error('SMTP_USER and SMTP_PASS are required in production');
}
