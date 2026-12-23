import { Router } from 'express';
import { z } from 'zod';
import { validate } from '../../middleware/validate.js';
import { asyncHandler as wrap } from '../../utils/asyncHandler.js';
import { pageQuery } from '../../utils/validation.js';
import { getFeedPage } from './feed.service.js';

const query = pageQuery.extend({ seed: z.coerce.number().int().min(0).max(1_000_000_000).default(0) });

const router = Router();
// Public on purpose: guests see pictures and names only.
router.get('/', validate({ query }), wrap(async (req, res) => {
  res.set('Cache-Control', 'no-store').json(await getFeedPage(req.query));
}));
export default router;
