import { Router } from 'express';
import { imageUpload } from '../../../middleware/upload.js';
import { validate } from '../../../middleware/validate.js';
import { asyncHandler as wrap } from '../../../utils/asyncHandler.js';
import { toProfile } from '../../restaurants/restaurant.mapper.js';
import * as schema from '../owner.validators.js';
import { replaceLogo, updateProfile } from './profile.service.js';

const router = Router();
router.get('/', (req, res) => res.json(toProfile(req.restaurant)));
router.put('/', validate({ body: schema.profile }), wrap(async (req, res) =>
  res.json(toProfile(await updateProfile(req.restaurant, req.body)))));
router.put('/logo', imageUpload('logo'), wrap(async (req, res) =>
  res.json(toProfile(await replaceLogo(req.restaurant, req.file)))));
export default router;
