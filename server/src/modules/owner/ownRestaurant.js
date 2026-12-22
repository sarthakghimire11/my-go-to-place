import { Restaurant } from '../../models/Restaurant.js';
import { notFound } from '../../utils/AppError.js';
import { asyncHandler } from '../../utils/asyncHandler.js';

/** The restaurant always comes from the logged-in user, never from the request. */
export const loadOwnRestaurant = asyncHandler(async (req, res, next) => {
  req.restaurant = await Restaurant.findOne({ owner: req.user.id });
  if (!req.restaurant) throw notFound('Restaurant');
  next();
});
