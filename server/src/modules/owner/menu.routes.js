import { Router } from 'express';
import { imageUpload } from '../../middleware/upload.js';
import { validate } from '../../middleware/validate.js';
import { MenuItem } from '../../models/MenuItem.js';
import { removeImage, saveImage } from '../../services/storage/index.js';
import { notFound } from '../../utils/AppError.js';
import { asyncHandler as wrap } from '../../utils/asyncHandler.js';
import { idParams } from '../../utils/validation.js';
import * as schema from './owner.validators.js';

const router = Router();
const photo = imageUpload('image');
const own = (req) => ({ _id: req.params.id, restaurant: req.restaurant._id });

router.get('/', wrap(async (req, res) =>
  res.json({ items: await MenuItem.find({ restaurant: req.restaurant._id }).sort({ category: 1, name: 1 }).lean() })));

router.post('/', photo, validate({ body: schema.menuItem }), wrap(async (req, res) => {
  const image = req.file ? await saveImage(req.file, { maxWidth: 800 }) : undefined;
  res.status(201).json(await MenuItem.create({ ...req.body, image, restaurant: req.restaurant._id }));
}));

router.put('/:id', photo, validate({ params: idParams, body: schema.menuItem }), wrap(async (req, res) => {
  const item = await MenuItem.findOne(own(req));
  if (!item) throw notFound('Dish');
  const previous = item.image;
  item.set(req.body);
  if (req.file) item.image = await saveImage(req.file, { maxWidth: 800 });
  await item.save();
  if (req.file) await removeImage(previous);
  res.json(item);
}));

router.delete('/:id', validate({ params: idParams }), wrap(async (req, res) => {
  const item = await MenuItem.findOneAndDelete(own(req));
  if (!item) throw notFound('Dish');
  await removeImage(item.image);
  res.status(204).end();
}));

export default router;
