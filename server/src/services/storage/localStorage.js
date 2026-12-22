import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const uploadRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../../uploads');

export async function save(buffer) {
  const name = `${crypto.randomUUID()}.webp`; // never trust the client's filename
  await fs.mkdir(uploadRoot, { recursive: true });
  await fs.writeFile(path.join(uploadRoot, name), buffer);
  return { url: `/uploads/${name}`, publicId: name };
}

export async function remove(publicId) {
  await fs.rm(path.join(uploadRoot, path.basename(publicId)), { force: true });
}
