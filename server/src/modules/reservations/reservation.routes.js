import { Router } from 'express';
import { ROLES } from '../../config/constants.js';
import { authenticate, requireRole } from '../../middleware/auth.js';
import { validate } from '../../middleware/validate.js';
import { asyncHandler as wrap } from '../../utils/asyncHandler.js';
import { idParams } from '../../utils/validation.js';
import * as service from './reservation.service.js';
import { createReservation } from './reservation.validators.js';

const router = Router();
router.use(authenticate, requireRole(ROLES.CUSTOMER));

router.post('/', validate({ body: createReservation }), wrap(async (req, res) =>
  res.status(201).json(await service.book(req.user.id, req.body))));

router.get('/mine', wrap(async (req, res) =>
  res.json({ items: await service.listForCustomer(req.user.id) })));

router.patch('/:id/cancel', validate({ params: idParams }), wrap(async (req, res) =>
  res.json(await service.cancel(req.user.id, req.params.id))));

export default router;
