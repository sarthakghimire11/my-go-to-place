import { Restaurant } from '../../models/Restaurant.js';
import { paginate, toPage } from '../../utils/pagination.js';

const publicImage = ({ url, width, height }) => ({ url, width, height });

/** One tile per restaurant. Guests get the picture and name only; details need a login. */
export async function getFeed(req, res) {
  const { skip, limit, page } = paginate(req.query);
  const rows = await Restaurant.find({}, 'name logo coverImage')
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit + 1)
    .lean();
  const tiles = rows.map((r) => ({ id: r._id, name: r.name, image: publicImage(r.coverImage ?? r.logo) }));
  res.set('Cache-Control', 'public, max-age=30').json(toPage(tiles, { page, limit }));
}
