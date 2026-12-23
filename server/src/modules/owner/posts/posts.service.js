import { Post } from '../../../models/Post.js';
import { removeImage, saveImage } from '../../../services/storage/index.js';
import { notFound } from '../../../utils/AppError.js';

export const list = (restaurantId) =>
  Post.find({ restaurant: restaurantId }).sort({ createdAt: -1 }).limit(100).lean();

export async function create(restaurantId, file, caption) {
  const image = await saveImage(file);
  try {
    return await Post.create({ restaurant: restaurantId, image, caption });
  } catch (error) {
    await removeImage(image); // no orphaned files if the database write fails
    throw error;
  }
}

export async function remove(restaurantId, postId) {
  const post = await Post.findOneAndDelete({ _id: postId, restaurant: restaurantId });
  if (!post) throw notFound('Post');
  await removeImage(post.image);
}
