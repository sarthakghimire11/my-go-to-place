import { LIMITS } from '../../../config/constants.js';
import { DiningTable } from '../../../models/DiningTable.js';
import { Reservation } from '../../../models/Reservation.js';
import { Restaurant } from '../../../models/Restaurant.js';
import { publishTablesChanged } from '../../../realtime/events.js';
import { badRequest, conflict, notFound } from '../../../utils/AppError.js';
import { localNow } from '../../../utils/time.js';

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
    const reservation = await Reservation.create({
      restaurant: table.restaurant,
      table: table._id,
      tableLabel: table.label,
      customer: customerId,
      date,
      hour,
      partySize,
    });
    publishTablesChanged(table.restaurant);
    return reservation;
  } catch (error) {
    if (error.code !== 11000) throw error;
    throw conflict(error.keyPattern?.table
      ? 'That table was just booked, please pick another'
      : 'You already have a booking at that time');
  }
}
