import { Router } from 'express';
import { imageUpload } from '../../middleware/upload.js';
import { validate } from '../../middleware/validate.js';
import { removeImage, saveImage } from '../../services/storage/index.js';
import { asyncHandler as wrap } from '../../utils/asyncHandler.js';
import { toProfile } from '../restaurants/restaurant.mapper.js';
import * as schema from './owner.validators.js';

const router = Router();

router.get('/', (req, res) => res.json(toProfile(req.restaurant)));

router.put('/', validate({ body: schema.profile }), wrap(async (req, res) => {
  req.restaurant.set(req.body);
  await req.restaurant.save();
  res.json(toProfile(req.restaurant));
}));

router.put('/logo', imageUpload('logo'), wrap(async (req, res) => {
  const previous = req.restaurant.logo;
  req.restaurant.logo = await saveImage(req.file, { maxWidth: 800 });
  await req.restaurant.save();
  await removeImage(previous);
  res.json(toProfile(req.restaurant));
}));

export default router;
