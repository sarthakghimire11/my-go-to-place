import { Reservation } from '../../../models/Reservation.js';

export const listForCustomer = (customerId) =>
  Reservation.find({ customer: customerId })
    .populate('restaurant', 'name logo')
    .sort({ date: -1, hour: -1 })
    .limit(50)
    .lean();

export const listForRestaurant = (restaurantId, date) =>
  Reservation.find({ restaurant: restaurantId, ...(date && { date }) })
    .populate('customer', 'firstName lastName phone')
    .sort({ date: 1, hour: 1 })
    .limit(200)
    .lean();
