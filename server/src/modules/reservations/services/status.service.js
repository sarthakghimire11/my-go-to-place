import { Reservation } from '../../../models/Reservation.js';
import { publishTablesChanged } from '../../../realtime/events.js';
import { badRequest, notFound } from '../../../utils/AppError.js';

// Finished bookings are final, which keeps the history trustworthy.
const TRANSITIONS = { booked: ['seated', 'completed', 'cancelled'], seated: ['completed'] };

export async function cancel(customerId, reservationId) {
  // Filtering by customer is the ownership check.
  const reservation = await Reservation.findOneAndUpdate(
    { _id: reservationId, customer: customerId, status: 'booked' },
    { status: 'cancelled', active: false },
    { returnDocument: 'after' },
  );
  if (!reservation) throw notFound('Active reservation');
  publishTablesChanged(reservation.restaurant);
  return reservation;
}

export async function changeStatus(restaurantId, reservationId, status) {
  const allowedFrom = Object.keys(TRANSITIONS).filter((from) => TRANSITIONS[from].includes(status));
  const scope = { _id: reservationId, restaurant: restaurantId };

  // The allowed source status is part of the query, so two staff cannot both win.
  const updated = await Reservation.findOneAndUpdate(
    { ...scope, status: { $in: allowedFrom } },
    { status, active: status === 'seated' },
    { returnDocument: 'after', runValidators: true },
  );
  if (updated) {
    publishTablesChanged(restaurantId);
    return updated;
  }
  const existing = await Reservation.findOne(scope, 'status').lean();
  if (!existing) throw notFound('Reservation');
  throw badRequest(`A ${existing.status} booking cannot become ${status}`);
}
