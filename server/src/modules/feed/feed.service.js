import { Post } from '../../models/Post.js';
import { Restaurant } from '../../models/Restaurant.js';
import { paginate, toPage } from '../../utils/pagination.js';
import { seededShuffle } from './shuffle.js';

const POSTS_CONSIDERED = 20;

async function recentImages(restaurantIds) {
  const rows = await Post.aggregate([
    { $match: { restaurant: { $in: restaurantIds } } },
    { $sort: { createdAt: -1 } },
    { $group: { _id: '$restaurant', images: { $push: '$image' } } },
    { $project: { images: { $slice: ['$images', POSTS_CONSIDERED] } } },
  ]);
  return new Map(rows.map((row) => [String(row._id), row.images]));
}

/** One tile per restaurant: random restaurant order, random photo from its posts. */
export async function getFeedPage({ seed, ...query }) {
  const { skip, limit, page } = paginate(query);
  const all = await Restaurant.find({}, '_id').lean();
  const ids = seededShuffle(all.map((r) => r._id), seed).slice(skip, skip + limit + 1);

  const [restaurants, images] = await Promise.all([
    Restaurant.find({ _id: { $in: ids } }, 'name logo').lean(),
    recentImages(ids),
  ]);
  const byId = new Map(restaurants.map((r) => [String(r._id), r]));

  const tiles = ids.map((id) => {
    const restaurant = byId.get(String(id));
    const [image] = seededShuffle(images.get(String(id)) ?? [restaurant.logo], seed, (i) => i.url);
    return { id, name: restaurant.name, image: { url: image.url, width: image.width, height: image.height } };
  });
  return toPage(tiles, { page, limit });
}
