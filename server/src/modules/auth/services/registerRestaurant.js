import { ROLES } from '../../../config/constants.js';
import { Restaurant } from '../../../models/Restaurant.js';
import { User } from '../../../models/User.js';
import { removeImage, saveImage } from '../../../services/storage/index.js';
import { badRequest } from '../../../utils/AppError.js';
import { provenEmail } from './provenEmail.js';

const createOwner = (email, data) => User.create({
  role: ROLES.RESTAURANT,
  email,
  firstName: data.managerFirstName,
  lastName: data.managerLastName,
  phone: data.phone,
  password: data.password,
});

const createProfile = (owner, data, logo) => Restaurant.create({
  owner: owner._id,
  name: data.restaurantName,
  managerFirstName: data.managerFirstName,
  managerLastName: data.managerLastName,
  phone: data.phone,
  logo,
});

export async function registerRestaurant(data, file) {
  if (!file) throw badRequest('A restaurant profile picture is required', [{ field: 'logo', message: 'Add a picture' }]);
  // Decode the image first: a bad file must not use up the verification.
  const logo = await saveImage(file, { maxWidth: 800 });
  let owner;
  try {
    owner = await createOwner(await provenEmail(data.verificationToken), data);
    await createProfile(owner, data, logo);
    return owner;
  } catch (error) {
    // Undo partial work so the person can simply try again.
    if (owner) await User.deleteOne({ _id: owner._id });
    await removeImage(logo);
    throw error;
  }
}
