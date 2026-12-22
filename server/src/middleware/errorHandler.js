import multer from 'multer';
import { env } from '../config/env.js';
import { AppError } from '../utils/AppError.js';

export const notFoundHandler = (req, res) => res.status(404).json({ message: 'Route not found' });

function normalise(error) {
  if (error instanceof AppError) return error;
  if (error instanceof multer.MulterError) {
    return new AppError(400, error.code === 'LIMIT_FILE_SIZE' ? 'Image must be 5 MB or smaller' : 'Invalid upload');
  }
  if (error.code === 11000) return new AppError(409, 'That record already exists');
  if (error.name === 'ValidationError' || error.name === 'CastError') return new AppError(400, 'Invalid data');
  if (error.type === 'entity.parse.failed') return new AppError(400, 'Malformed JSON');
  if (error.type === 'entity.too.large') return new AppError(413, 'Request is too large');
  return null;
}

// eslint-disable-next-line no-unused-vars
export function errorHandler(error, req, res, next) {
  const known = normalise(error);
  if (known) return res.status(known.status).json({ message: known.message, details: known.details });
  if (!env.isTest) console.error(error);
  return res.status(500).json({ message: 'Something went wrong on our side' });
}
