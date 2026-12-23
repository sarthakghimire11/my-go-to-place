import { Router } from 'express';
import { imageUpload } from '../../../middleware/upload.js';
import { validate } from '../../../middleware/validate.js';
import { asyncHandler as wrap } from '../../../utils/asyncHandler.js';
import { idParams } from '../../../utils/validation.js';
import * as schema from '../owner.validators.js';
import * as service from './posts.service.js';

const router = Router();
router.get('/', wrap(async (req, res) => res.json({ items: await service.list(req.restaurant._id) })));
router.post('/', imageUpload('image'), validate({ body: schema.post }), wrap(async (req, res) =>
  res.status(201).json(await service.create(req.restaurant._id, req.file, req.body.caption))));
router.delete('/:id', validate({ params: idParams }), wrap(async (req, res) => {
  await service.remove(req.restaurant._id, req.params.id);
  res.status(204).end();
}));
export default router;
