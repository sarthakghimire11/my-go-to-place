import { removeImage, saveImage } from '../../../services/storage/index.js';

export async function updateProfile(restaurant, changes) {
  restaurant.set(changes);
  return restaurant.save();
}

export async function replaceLogo(restaurant, file) {
  const previous = restaurant.logo;
  restaurant.logo = await saveImage(file, { maxWidth: 800 });
  await restaurant.save();
  await removeImage(previous);
  return restaurant;
}
