import { Router } from 'express';
import { z } from 'zod';
import { validate } from '../../middleware/validate.js';
import { asyncHandler as wrap } from '../../utils/asyncHandler.js';
import { idParams } from '../../utils/validation.js';
import * as service from '../reservations/reservation.service.js';
import { isoDate, updateStatus } from '../reservations/reservation.validators.js';

const router = Router();

router.get('/', validate({ query: z.object({ date: isoDate.optional() }) }), wrap(async (req, res) =>
  res.json({ items: await service.listForRestaurant(req.restaurant._id, req.query.date) })));

router.patch('/:id', validate({ params: idParams, body: updateStatus }), wrap(async (req, res) =>
  res.json(await service.changeStatus(req.restaurant._id, req.params.id, req.body.status))));

export default router;
