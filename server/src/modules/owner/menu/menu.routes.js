import { Router } from 'express';
import { imageUpload } from '../../../middleware/upload.js';
import { validate } from '../../../middleware/validate.js';
import { asyncHandler as wrap } from '../../../utils/asyncHandler.js';
import { idParams } from '../../../utils/validation.js';
import * as schema from '../owner.validators.js';
import * as service from './menu.service.js';

const router = Router();
const photo = imageUpload('image');

router.get('/', wrap(async (req, res) => res.json({ items: await service.list(req.restaurant._id) })));
router.post('/', photo, validate({ body: schema.menuItem }), wrap(async (req, res) =>
  res.status(201).json(await service.create(req.restaurant._id, req.body, req.file))));
router.put('/:id', photo, validate({ params: idParams, body: schema.menuItem }), wrap(async (req, res) =>
  res.json(await service.update(req.restaurant._id, req.params.id, req.body, req.file))));
router.delete('/:id', validate({ params: idParams }), wrap(async (req, res) => {
  await service.remove(req.restaurant._id, req.params.id);
  res.status(204).end();
}));
export default router;
