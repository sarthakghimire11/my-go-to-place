import { DiningTable } from '../../models/DiningTable.js';
import { MenuItem } from '../../models/MenuItem.js';
import { Post } from '../../models/Post.js';
import { Reservation } from '../../models/Reservation.js';
import { Restaurant } from '../../models/Restaurant.js';
import { notFound } from '../../utils/AppError.js';
import { escapeRegex, paginate, toPage } from '../../utils/pagination.js';
import { toProfile } from './restaurant.mapper.js';

export async function search({ q, ...query }) {
  const { skip, limit, page } = paginate(query);
  const pattern = q && new RegExp(escapeRegex(q), 'i'); // escaped: no regex injection / ReDoS
  const filter = pattern ? { $or: [{ name: pattern }, { cuisines: pattern }, { address: pattern }] } : {};
  const rows = await Restaurant.find(filter).sort({ name: 1 }).skip(skip).limit(limit + 1).lean();
  return toPage(rows.map(toProfile), { page, limit });
}

export async function findProfile(id) {
  const restaurant = await Restaurant.findById(id).lean();
  if (!restaurant) throw notFound('Restaurant');
  return toProfile(restaurant);
}

export async function listPosts(restaurantId, query) {
  const { skip, limit, page } = paginate(query);
  const rows = await Post.find({ restaurant: restaurantId })
    .select('image caption createdAt')
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit + 1)
    .lean();
  return toPage(rows, { page, limit });
}

export const listMenu = (restaurantId) =>
  MenuItem.find({ restaurant: restaurantId }).sort({ category: 1, name: 1 }).lean();

/** Signature dishes across every restaurant ("Unique menus"). */
export async function listSignatureDishes(query) {
  const { skip, limit, page } = paginate(query);
  const rows = await MenuItem.find({ isSignature: true, isAvailable: true })
    .populate('restaurant', 'name')
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit + 1)
    .lean();
  return toPage(rows, { page, limit });
}

/** Tables plus whether each one is taken at the requested date and hour. */
export async function tableAvailability(restaurantId, { date, hour }) {
  const [tables, held] = await Promise.all([
    DiningTable.find({ restaurant: restaurantId }).sort({ area: 1, label: 1 }).lean(),
    date && hour !== undefined
      ? Reservation.find({ restaurant: restaurantId, date, hour, active: true }, 'table').lean()
      : [],
  ]);
  const taken = new Set(held.map((r) => String(r.table)));
  return tables.map((t) => ({ ...t, isBooked: taken.has(String(t._id)) }));
}
