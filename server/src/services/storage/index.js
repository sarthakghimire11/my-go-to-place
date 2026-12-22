import sharp from 'sharp';
import { env } from '../../config/env.js';
import { badRequest } from '../../utils/AppError.js';
import * as local from './localStorage.js';
import * as cloud from './cloudinaryStorage.js';

const driver = env.cloudinary.cloudName && !env.isTest ? cloud : local;

/**
 * Decodes and re-encodes every upload: fake images are rejected, EXIF/GPS data
 * is stripped, and the output is a small WEBP with known dimensions.
 */
export async function saveImage(file, { maxWidth = 1400 } = {}) {
  if (!file) throw badRequest('An image is required');
  let output;
  try {
    output = await sharp(file.buffer, { limitInputPixels: 40_000_000 })
      .rotate()
      .resize({ width: maxWidth, withoutEnlargement: true })
      .webp({ quality: 82 })
      .toBuffer({ resolveWithObject: true });
  } catch {
    throw badRequest('That file is not a valid image');
  }
  const stored = await driver.save(output.data);
  return { ...stored, width: output.info.width, height: output.info.height };
}

/** Best effort: a failed cleanup must not fail the user's request. */
export async function removeImage(image) {
  if (!image?.publicId) return;
  await driver.remove(image.publicId).catch((error) => console.error('Image cleanup failed:', error.message));
}
