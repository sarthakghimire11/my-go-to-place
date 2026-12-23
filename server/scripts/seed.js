import { connectDb } from '../src/config/db.js';
import { env } from '../src/config/env.js';
import { ROLES } from '../src/config/constants.js';
import { DiningTable } from '../src/models/DiningTable.js';
import { MenuItem } from '../src/models/MenuItem.js';
import { Post } from '../src/models/Post.js';
import { Restaurant } from '../src/models/Restaurant.js';
import { User } from '../src/models/User.js';
import { saveImage } from '../src/services/storage/index.js';
import { passwordKey } from '../src/utils/passwordKey.js';
import { dishArt } from './art.js';
import { dishes, restaurants, SEED_PASSWORD } from './seedData.js';

const TABLES = [
  ['T-1', 2, 'Dining Room', 'round'], ['T-2', 4, 'Dining Room', 'square'], ['T-3', 8, 'Dining Room', 'long'],
  ['T-4', 4, 'Dining Room', 'round'], ['T-5', 4, 'Terrace', 'square'], ['T-6', 2, 'Terrace', 'round'],
  ['V-1', 10, 'VIP Room', 'long'], ['P-1', 4, 'Patio', 'round'],
];
const HEIGHTS = [1000, 800, 1200, 900, 700];

async function createUser(role, email, firstName, lastName) {
  return User.create({ role, email, firstName, lastName, password: passwordKey(email, SEED_PASSWORD), phone: '9800000000' });
}

if (env.isProd) {
  console.error('Refusing to seed demo accounts in production.');
  process.exit(1);
}

const connection = await connectDb(env.mongoUri);

if (await User.exists({ email: 'customer.demo@gmail.com' })) {
  // Bring demo logins up to date if the password format has changed.
  for (const user of await User.find({ email: /(^customer|^restaurant\d+)\.demo@gmail\.com$/ })) {
    user.password = passwordKey(user.email, SEED_PASSWORD);
    await user.save();
  }
  console.log('Demo data already exists. Demo passwords were refreshed.');
} else {
  await createUser(ROLES.CUSTOMER, 'customer.demo@gmail.com', 'Demo', 'Customer');

  for (const [index, info] of restaurants.entries()) {
    const owner = await createUser(ROLES.RESTAURANT, `restaurant${index + 1}.demo@gmail.com`, 'Demo', 'Manager');
    const restaurant = await Restaurant.create({
      ...info,
      owner: owner._id,
      managerFirstName: 'Demo',
      managerLastName: 'Manager',
      phone: '9800000000',
      story: `${info.name} is a demo restaurant created by the seed script. ${info.bio}`,
      logo: await saveImage(await dishArt(index + 40, 500, 500), { maxWidth: 500 }),
      takeaway: { enabled: index % 2 === 0, note: 'Call ahead and collect at the counter.', prepMinutes: 25 },
    });

    for (let n = 0; n < 6; n += 1) {
      const art = await dishArt(index * 7 + n + 1, 800, HEIGHTS[(index + n) % HEIGHTS.length]);
      const image = await saveImage(art);
      await Post.create({ restaurant: restaurant._id, image, caption: dishes[n].name, createdAt: new Date(Date.now() - (6 - n) * 3_600_000) });
    }

    for (const [n, dish] of dishes.entries()) {
      const image = await saveImage(await dishArt(index + n * 3, 600, 600), { maxWidth: 600 });
      await MenuItem.create({ ...dish, restaurant: restaurant._id, image });
    }
    await DiningTable.insertMany(TABLES.map(([label, seats, area, shape]) =>
      ({ restaurant: restaurant._id, label, seats, area, shape })));
    console.log(`Seeded ${info.name}`);
  }
  console.log(`\nLog in with customer.demo@gmail.com or restaurant1.demo@gmail.com, password ${SEED_PASSWORD}`);
}

await connection.close();
