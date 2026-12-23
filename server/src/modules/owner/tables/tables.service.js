import { DiningTable } from '../../../models/DiningTable.js';
import { Reservation } from '../../../models/Reservation.js';
import { publishTablesChanged } from '../../../realtime/events.js';
import { conflict, notFound } from '../../../utils/AppError.js';
import { localNow } from '../../../utils/time.js';

export async function create(restaurantId, data) {
  try {
    const table = await DiningTable.create({ ...data, restaurant: restaurantId });
    publishTablesChanged(restaurantId);
    return table;
  } catch (error) {
    if (error.code === 11000) throw conflict('You already have a table with that label');
    throw error;
  }
}

export async function setOccupied(restaurantId, tableId, occupied) {
  const table = await DiningTable.findOneAndUpdate(
    { _id: tableId, restaurant: restaurantId },
    { occupiedSince: occupied ? new Date() : null },
    { returnDocument: 'after' },
  );
  if (!table) throw notFound('Table');
  // Freeing a table also finishes a booking whose guests were seated at it.
  if (!occupied) {
    await Reservation.updateMany({ table: tableId, status: 'seated' }, { status: 'completed', active: false });
  }
  publishTablesChanged(restaurantId);
  return table;
}

export async function remove(restaurantId, tableId) {
  const scope = { _id: tableId, restaurant: restaurantId };
  if (!(await DiningTable.exists(scope))) throw notFound('Table');
  if (await Reservation.exists({ table: tableId, active: true, date: { $gte: localNow().date } })) {
    throw conflict('This table has active bookings. Complete or cancel them first');
  }
  await DiningTable.deleteOne(scope);
  publishTablesChanged(restaurantId);
}
