import { LIMITS } from '../../config/constants.js';
import { DiningTable } from '../../models/DiningTable.js';
import { Reservation } from '../../models/Reservation.js';
import { localNow } from '../../utils/time.js';

const byArea = { area: 1, label: 1 };

const isWalkInActive = (table) => table.occupiedSince
  && Date.now() - table.occupiedSince.getTime() < LIMITS.occupancyMaxHours * 3_600_000;

/**
 * Status of every table: 'occupied', 'booked' or 'available'.
 * Without a date and hour it describes right now, including seated guests.
 */
export async function tableStatuses(restaurantId, slot = {}) {
  const now = localNow();
  const date = slot.date ?? now.date;
  const hour = slot.hour ?? now.hour;
  const isNow = date === now.date && hour === now.hour;

  const [tables, held] = await Promise.all([
    DiningTable.find({ restaurant: restaurantId }).sort(byArea).lean(),
    Reservation.find(
      { restaurant: restaurantId, date, active: true, ...(isNow ? {} : { hour }) },
      'table hour status',
    ).lean(),
  ]);

  const statusOf = (table) => {
    const mine = held.filter((r) => String(r.table) === String(table._id));
    if (isNow && (isWalkInActive(table) || mine.some((r) => r.status === 'seated'))) return 'occupied';
    return mine.some((r) => r.hour === hour) ? 'booked' : 'available';
  };
  return tables.map(({ occupiedSince, ...table }) => ({ ...table, status: statusOf({ ...table, occupiedSince }) }));
}
