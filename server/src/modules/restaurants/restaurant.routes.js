import { Router } from 'express';
import { z } from 'zod';
import { authenticate } from '../../middleware/auth.js';
import { validate } from '../../middleware/validate.js';
import { asyncHandler as wrap } from '../../utils/asyncHandler.js';
import { idParams, pageQuery } from '../../utils/validation.js';
import { isoDate } from '../reservations/reservation.validators.js';
import * as service from './restaurant.service.js';

const router = Router();
router.use(authenticate); // every restaurant detail requires a login

const searchQuery = pageQuery.extend({ q: z.string().trim().max(60).optional() });
const slotQuery = z.object({ date: isoDate.optional(), hour: z.coerce.number().int().min(0).max(23).optional() });

// Named routes must stay above '/:id'.
router.get('/signature-dishes', validate({ query: pageQuery }), wrap(async (req, res) =>
  res.json(await service.listSignatureDishes(req.query))));

router.get('/', validate({ query: searchQuery }), wrap(async (req, res) =>
  res.json(await service.search(req.query))));

router.get('/:id', validate({ params: idParams }), wrap(async (req, res) =>
  res.json(await service.findProfile(req.params.id))));

router.get('/:id/posts', validate({ params: idParams, query: pageQuery }), wrap(async (req, res) =>
  res.json(await service.listPosts(req.params.id, req.query))));

router.get('/:id/menu', validate({ params: idParams }), wrap(async (req, res) =>
  res.json({ items: await service.listMenu(req.params.id) })));

router.get('/:id/tables', validate({ params: idParams, query: slotQuery }), wrap(async (req, res) =>
  res.json({ items: await service.tableAvailability(req.params.id, req.query) })));

export default router;
