import { Router } from 'express';
import { imageUpload } from '../../middleware/upload.js';
import { validate } from '../../middleware/validate.js';
import { Post } from '../../models/Post.js';
import { Restaurant } from '../../models/Restaurant.js';
import { removeImage, saveImage } from '../../services/storage/index.js';
import { notFound } from '../../utils/AppError.js';
import { asyncHandler as wrap } from '../../utils/asyncHandler.js';
import { idParams } from '../../utils/validation.js';
import * as schema from './owner.validators.js';

const router = Router();

/** Keeps the feed tile equal to the newest post. */
async function refreshCover(restaurantId) {
  const latest = await Post.findOne({ restaurant: restaurantId }).sort({ createdAt: -1 }).lean();
  await Restaurant.updateOne(
    { _id: restaurantId },
    latest ? { coverImage: latest.image } : { $unset: { coverImage: 1 } },
  );
}

router.get('/', wrap(async (req, res) =>
  res.json({ items: await Post.find({ restaurant: req.restaurant._id }).sort({ createdAt: -1 }).limit(100).lean() })));

router.post('/', imageUpload('image'), validate({ body: schema.post }), wrap(async (req, res) => {
  const image = await saveImage(req.file);
  const post = await Post.create({ restaurant: req.restaurant._id, image, caption: req.body.caption });
  await refreshCover(req.restaurant._id);
  res.status(201).json(post);
}));

router.delete('/:id', validate({ params: idParams }), wrap(async (req, res) => {
  const post = await Post.findOneAndDelete({ _id: req.params.id, restaurant: req.restaurant._id });
  if (!post) throw notFound('Post');
  await removeImage(post.image);
  await refreshCover(req.restaurant._id);
  res.status(204).end();
}));

export default router;
