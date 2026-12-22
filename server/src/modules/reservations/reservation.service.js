import { LIMITS } from '../../config/constants.js';
import { DiningTable } from '../../models/DiningTable.js';
import { Reservation } from '../../models/Reservation.js';
import { Restaurant } from '../../models/Restaurant.js';
import { badRequest, conflict, notFound } from '../../utils/AppError.js';
import { localNow } from '../../utils/time.js';

function assertBookable(restaurant, date, hour) {
  const now = localNow();
  const lastDay = new Date(Date.parse(now.date) + LIMITS.bookingWindowDays * 86_400_000).toISOString().slice(0, 10);
  if (date < now.date || (date === now.date && hour <= now.hour)) throw badRequest('Pick a time in the future');
  if (date > lastDay) throw badRequest(`Bookings open ${LIMITS.bookingWindowDays} days ahead`);
  if (hour < restaurant.openHour || hour >= restaurant.closeHour) throw badRequest('The restaurant is closed then');
}

export async function book(customerId, { tableId, date, hour, partySize }) {
  const table = await DiningTable.findById(tableId).lean();
  if (!table) throw notFound('Table');
  const restaurant = await Restaurant.findById(table.restaurant, 'openHour closeHour').lean();
  if (!restaurant) throw notFound('Restaurant');
  assertBookable(restaurant, date, hour);
  if (partySize > table.seats) throw badRequest(`Table ${table.label} seats ${table.seats}`);

  try {
    return await Reservation.create({
      restaurant: table.restaurant,
      table: table._id,
      tableLabel: table.label,
      customer: customerId,
      date,
      hour,
      partySize,
    });
  } catch (error) {
    if (error.code !== 11000) throw error;
    throw conflict(error.keyPattern?.table
      ? 'That table was just booked, please pick another'
      : 'You already have a booking at that time');
  }
}

export const listForCustomer = (customerId) =>
  Reservation.find({ customer: customerId })
    .populate('restaurant', 'name logo')
    .sort({ date: -1, hour: -1 })
    .limit(50)
    .lean();

export async function cancel(customerId, reservationId) {
  // Filtering by customer is the ownership check.
  const reservation = await Reservation.findOneAndUpdate(
    { _id: reservationId, customer: customerId, status: 'booked' },
    { status: 'cancelled', active: false },
    { returnDocument: 'after' },
  );
  if (!reservation) throw notFound('Active reservation');
  return reservation;
}

export const listForRestaurant = (restaurantId, date) =>
  Reservation.find({ restaurant: restaurantId, ...(date && { date }) })
    .populate('customer', 'firstName lastName phone')
    .sort({ date: 1, hour: 1 })
    .limit(200)
    .lean();

// Finished bookings are final, which keeps the history trustworthy.
const TRANSITIONS = { booked: ['seated', 'completed', 'cancelled'], seated: ['completed'] };

export async function changeStatus(restaurantId, reservationId, status) {
  const allowedFrom = Object.entries(TRANSITIONS)
    .filter(([, next]) => next.includes(status))
    .map(([current]) => current);

  // Enforce the transition in the database query so concurrent staff actions
  // cannot both read the same old status and overwrite one another.
  const updated = await Reservation.findOneAndUpdate(
    { _id: reservationId, restaurant: restaurantId, status: { $in: allowedFrom } },
    { status, active: status === 'seated' },
    { returnDocument: 'after', runValidators: true },
  );
  if (updated) return updated;

  const existing = await Reservation.findOne(
    { _id: reservationId, restaurant: restaurantId },
    'status',
  ).lean();
  if (!existing) throw notFound('Reservation');
  throw badRequest(`A ${existing.status} booking cannot become ${status}`);
}
