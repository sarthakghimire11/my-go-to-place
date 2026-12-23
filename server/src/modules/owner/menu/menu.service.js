import { MenuItem } from '../../../models/MenuItem.js';
import { removeImage, saveImage } from '../../../services/storage/index.js';
import { notFound } from '../../../utils/AppError.js';

const photo = (file) => (file ? saveImage(file, { maxWidth: 800 }) : undefined);

export const list = (restaurantId) =>
  MenuItem.find({ restaurant: restaurantId }).sort({ category: 1, name: 1 }).lean();

export async function create(restaurantId, data, file) {
  return MenuItem.create({ ...data, image: await photo(file), restaurant: restaurantId });
}

export async function update(restaurantId, id, data, file) {
  const item = await MenuItem.findOne({ _id: id, restaurant: restaurantId });
  if (!item) throw notFound('Dish');
  const previous = item.image;
  item.set(data);
  if (file) item.image = await photo(file);
  await item.save();
  if (file) await removeImage(previous);
  return item;
}

export async function remove(restaurantId, id) {
  const item = await MenuItem.findOneAndDelete({ _id: id, restaurant: restaurantId });
  if (!item) throw notFound('Dish');
  await removeImage(item.image);
}
