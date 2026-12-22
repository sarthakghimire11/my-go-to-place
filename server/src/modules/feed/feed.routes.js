import { Router } from 'express';
import { validate } from '../../middleware/validate.js';
import { asyncHandler as wrap } from '../../utils/asyncHandler.js';
import { pageQuery } from '../../utils/validation.js';
import { getFeed } from './feed.controller.js';

const router = Router();
router.get('/', validate({ query: pageQuery }), wrap(getFeed)); // public on purpose
export default router;
