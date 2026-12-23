process.env.NODE_ENV = 'test';
process.env.ALLOWED_EMAIL_DOMAINS = 'gmail.com';

import mongoose from 'mongoose';
import sharp from 'sharp';
import supertest from 'supertest';

const { createApp } = await import('../src/app.js');
const { connectDb } = await import('../src/config/db.js');
export const { testOutbox } = await import('../src/services/email/transport.js');

export const app = createApp();
export const request = () => supertest(app);
export const agent = () => supertest.agent(app);
export const PASSWORD = 'Str0ngPass';
export const { passwordKey } = await import('../src/utils/passwordKey.js');

const uri = process.env.MONGO_URI_TEST || 'mongodb://127.0.0.1:27017/my_go_to_place_test';

export async function setup() {
  await connectDb(uri);
  await mongoose.connection.dropDatabase();
  await Promise.all(Object.values(mongoose.models).map((m) => m.init())); // build unique indexes
}

export async function teardown() {
  await mongoose.connection.dropDatabase();
  await mongoose.disconnect();
}

export const png = () =>
  sharp({ create: { width: 600, height: 800, channels: 3, background: '#6d0f1f' } }).png().toBuffer();

export async function verifiedToken(email) {
  await request().post('/api/auth/otp/request').send({ email, purpose: 'register' }).expect(200);
  const code = testOutbox.at(-1).text.match(/\d{6}/)[0];
  const res = await request().post('/api/auth/otp/verify').send({ email, purpose: 'register', code }).expect(200);
  return res.body.verificationToken;
}

export async function newCustomer(email) {
  const res = await request().post('/api/auth/register/customer').send({
    verificationToken: await verifiedToken(email),
    firstName: 'Asha', lastName: 'Rai', password: passwordKey(email, PASSWORD),
  }).expect(201);
  return { token: res.body.accessToken, user: res.body.user };
}

export async function newRestaurant(email, restaurantName = 'Himalayan Hearth') {
  const res = await request().post('/api/auth/register/restaurant')
    .field('verificationToken', await verifiedToken(email))
    .field('restaurantName', restaurantName)
    .field('managerFirstName', 'Bikash').field('managerLastName', 'Thapa')
    .field('phone', '9800000000')
    .field('password', passwordKey(email, PASSWORD))
    .attach('logo', await png(), 'logo.png')
    .expect(201);
  return { token: res.body.accessToken, user: res.body.user };
}

export const bearer = (token) => ({ Authorization: `Bearer ${token}` });

export const tomorrow = () => new Date(Date.now() + 86_400_000 * 2).toISOString().slice(0, 10);
