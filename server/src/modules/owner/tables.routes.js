import { Router } from 'express';
import { validate } from '../../middleware/validate.js';
import { DiningTable } from '../../models/DiningTable.js';
import { Reservation } from '../../models/Reservation.js';
import { conflict, notFound } from '../../utils/AppError.js';
import { asyncHandler as wrap } from '../../utils/asyncHandler.js';
import { localNow } from '../../utils/time.js';
import { idParams } from '../../utils/validation.js';
import * as schema from './owner.validators.js';

const router = Router();

router.get('/', wrap(async (req, res) =>
  res.json({ items: await DiningTable.find({ restaurant: req.restaurant._id }).sort({ area: 1, label: 1 }).lean() })));

router.post('/', validate({ body: schema.table }), wrap(async (req, res) => {
  try {
    res.status(201).json(await DiningTable.create({ ...req.body, restaurant: req.restaurant._id }));
  } catch (error) {
    if (error.code === 11000) throw conflict('You already have a table with that label');
    throw error;
  }
}));

router.delete('/:id', validate({ params: idParams }), wrap(async (req, res) => {
  const scope = { _id: req.params.id, restaurant: req.restaurant._id };
  if (!(await DiningTable.exists(scope))) throw notFound('Table');
  if (await Reservation.exists({ table: req.params.id, active: true, date: { $gte: localNow().date } })) {
    throw conflict('This table has active bookings. Complete or cancel them first');
  }
  await DiningTable.deleteOne(scope);
  res.status(204).end();
}));

export default router;
