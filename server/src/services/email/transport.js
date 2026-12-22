import nodemailer from 'nodemailer';
import { env } from '../../config/env.js';

/** Test runs read sent mail from here instead of a real inbox. */
export const testOutbox = [];

const smtp = env.smtp.user && env.smtp.pass && !env.isTest
  ? nodemailer.createTransport({
      host: env.smtp.host,
      port: env.smtp.port,
      secure: env.smtp.secure,
      auth: { user: env.smtp.user, pass: env.smtp.pass },
    })
  : null;

export async function deliver(message) {
  if (env.isTest) return testOutbox.push(message);
  if (smtp) return smtp.sendMail({ from: `"MY GO TO PLACE" <${env.smtp.user}>`, ...message });
  console.log(`\n[dev email] To: ${message.to}\n${message.subject}\n${message.text}\n`);
  return null;
}
