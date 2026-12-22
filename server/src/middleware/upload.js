import multer from 'multer';
import { LIMITS } from '../config/constants.js';
import { badRequest } from '../utils/AppError.js';

const ALLOWED = new Set(['image/jpeg', 'image/png', 'image/webp']);

/** First-pass filter only. The real content check happens when sharp decodes the file. */
export const imageUpload = (field) =>
  multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: LIMITS.uploadBytes, files: 1, fields: 30, fieldSize: 20_000 },
    fileFilter: (req, file, done) =>
      ALLOWED.has(file.mimetype) ? done(null, true) : done(badRequest('Only JPG, PNG or WEBP images are allowed')),
  }).single(field);
