import { Router } from 'express';
import { z } from 'zod';
import { authenticate } from '../../middleware/auth.js';
import { validate } from '../../middleware/validate.js';
import { asyncHandler as wrap } from '../../utils/asyncHandler.js';
import { idParams, pageQuery } from '../../utils/validation.js';
import { isoDate } from '../reservations/reservation.validators.js';
import * as controller from './restaurant.controller.js';

const router = Router();
router.use(authenticate); // every restaurant detail requires a login

const searchQuery = pageQuery.extend({ q: z.string().trim().max(60).optional() });
const slotQuery = z.object({ date: isoDate.optional(), hour: z.coerce.number().int().min(0).max(23).optional() });
const byId = { params: idParams };

// Named routes must stay above '/:id'.
router.get('/signature-dishes', validate({ query: pageQuery }), wrap(controller.signatureDishes));
router.get('/', validate({ query: searchQuery }), wrap(controller.search));
router.get('/:id', validate(byId), wrap(controller.profile));
router.get('/:id/posts', validate({ ...byId, query: pageQuery }), wrap(controller.posts));
router.get('/:id/menu', validate(byId), wrap(controller.menu));
router.get('/:id/tables', validate({ ...byId, query: slotQuery }), wrap(controller.tables));

export default router;
