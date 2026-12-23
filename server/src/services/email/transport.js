import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import nodemailer from 'nodemailer';
import { env } from '../../config/env.js';
import { BANNER_CID, bannerAttachment } from './templates/layout.js';

/** Test runs read sent mail from here instead of a real inbox. */
export const testOutbox = [];
export const devMailbox = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../../dev-mailbox');

const smtp = env.smtp.user && env.smtp.pass && !env.isTest
  ? nodemailer.createTransport({
    host: env.smtp.host,
    port: env.smtp.port,
    secure: env.smtp.secure,
    auth: { user: env.smtp.user, pass: env.smtp.pass },
    connectionTimeout: 10_000,
    socketTimeout: 15_000,
  })
  : null;

/** Without SMTP the email is saved as a web page. Codes never appear in logs. */
async function saveToMailbox({ to, html }) {
  const banner = await fs.readFile(bannerAttachment.path);
  const page = html.replace(`cid:${BANNER_CID}`, `data:image/png;base64,${banner.toString('base64')}`);
  const file = path.join(devMailbox, `${Date.now()}-${crypto.randomUUID().slice(0, 8)}.html`);
  await fs.mkdir(devMailbox, { recursive: true });
  await fs.writeFile(file, page, { mode: 0o600 });
  console.log(`[dev email] for ${to} saved to ${file}`);
}

export async function deliver(message) {
  if (env.isTest) return testOutbox.push(message);
  if (smtp) return smtp.sendMail({ from: env.smtpFrom || `"MY GO TO PLACE" <${env.smtp.user}>`, ...message });
  return saveToMailbox(message);
}
