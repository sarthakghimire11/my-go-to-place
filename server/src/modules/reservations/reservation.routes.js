import { Router } from 'express';
import { ROLES } from '../../config/constants.js';
import { authenticate, requireRole } from '../../middleware/auth.js';
import { validate } from '../../middleware/validate.js';
import { asyncHandler as wrap } from '../../utils/asyncHandler.js';
import { idParams } from '../../utils/validation.js';
import * as controller from './reservation.controller.js';
import { createReservation } from './reservation.validators.js';

const router = Router();
router.use(authenticate, requireRole(ROLES.CUSTOMER));
router.post('/', validate({ body: createReservation }), wrap(controller.book));
router.get('/mine', wrap(controller.mine));
router.patch('/:id/cancel', validate({ params: idParams }), wrap(controller.cancel));
export default router;
