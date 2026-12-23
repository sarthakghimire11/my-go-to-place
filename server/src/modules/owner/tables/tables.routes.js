import { Router } from 'express';
import { z } from 'zod';
import { validate } from '../../../middleware/validate.js';
import { asyncHandler as wrap } from '../../../utils/asyncHandler.js';
import { idParams } from '../../../utils/validation.js';
import { tableStatuses } from '../../dining/occupancy.service.js';
import * as schema from '../owner.validators.js';
import * as service from './tables.service.js';

const router = Router();
const occupancy = z.object({ occupied: z.boolean() });

router.get('/', wrap(async (req, res) => res.json({ items: await tableStatuses(req.restaurant._id) })));
router.post('/', validate({ body: schema.table }), wrap(async (req, res) =>
  res.status(201).json(await service.create(req.restaurant._id, req.body))));
router.patch('/:id/occupancy', validate({ params: idParams, body: occupancy }), wrap(async (req, res) =>
  res.json(await service.setOccupied(req.restaurant._id, req.params.id, req.body.occupied))));
router.delete('/:id', validate({ params: idParams }), wrap(async (req, res) => {
  await service.remove(req.restaurant._id, req.params.id);
  res.status(204).end();
}));
export default router;
