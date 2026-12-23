import { Router } from 'express';
import { z } from 'zod';
import { validate } from '../../../middleware/validate.js';
import { asyncHandler as wrap } from '../../../utils/asyncHandler.js';
import { idParams } from '../../../utils/validation.js';
import { isoDate, updateStatus } from '../../reservations/reservation.validators.js';
import { listForRestaurant } from '../../reservations/services/query.service.js';
import { changeStatus } from '../../reservations/services/status.service.js';

const router = Router();
router.get('/', validate({ query: z.object({ date: isoDate.optional() }) }), wrap(async (req, res) =>
  res.json({ items: await listForRestaurant(req.restaurant._id, req.query.date) })));
router.patch('/:id', validate({ params: idParams, body: updateStatus }), wrap(async (req, res) =>
  res.json(await changeStatus(req.restaurant._id, req.params.id, req.body.status))));
export default router;
