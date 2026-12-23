import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import {
  app, bearer, newCustomer, newRestaurant, PASSWORD, passwordKey, png, request, setup, teardown, testOutbox, verifiedToken,
} from './helpers.js';

const { createLimiters } = await import('../src/middleware/rateLimit/index.js');
const { MongoStore } = await import('../src/middleware/rateLimit/mongoStore.js');
const { User } = await import('../src/models/User.js');
const browserHash = await import('../../client/src/utils/passwordKey.js');

let owner;
before(async () => {
  await setup();
  owner = await newRestaurant('live@gmail.com');
});
after(teardown);

test('browser and server derive the same password digest', async () => {
  assert.equal(await browserHash.derivePasswordKey(' Some@Gmail.com ', PASSWORD), passwordKey('some@gmail.com', PASSWORD));
});

test('two API instances share one rate limit count, even under concurrency', async () => {
  const [first, second] = [new MongoStore('t:'), new MongoStore('t:')];
  first.init({ windowMs: 60_000 });
  second.init({ windowMs: 60_000 });
  await Promise.all(Array.from({ length: 10 }, (_, i) => (i % 2 ? first : second).increment('ip')));
  assert.equal((await first.increment('ip')).totalHits, 11);
  assert.ok(createLimiters().auth);
});

test('parallel OTP requests produce a single code', async () => {
  const body = { email: 'race@gmail.com', purpose: 'register' };
  const results = await Promise.all([1, 2, 3].map(() => request().post('/api/auth/otp/request').send(body)));
  assert.deepEqual(results.map((r) => r.status).sort(), [200, 429, 429]);
});

test('the OTP email is designed HTML and keeps the code out of the subject and response', async () => {
  const res = await request().post('/api/auth/otp/request').send({ email: 'mail@gmail.com', purpose: 'register' });
  const mail = testOutbox.at(-1);
  const code = mail.text.match(/\d{6}/)[0];
  assert.ok(mail.html.includes(code) && mail.html.includes('cid:mgtp-banner'));
  assert.ok(!mail.subject.includes(code));
  assert.ok(!JSON.stringify(res.body).includes(code));
});

test('a half finished restaurant sign up can be repeated', async () => {
  const email = 'crash@gmail.com';
  await User.create({ role: 'restaurant', email, password: passwordKey(email, PASSWORD), firstName: 'A', lastName: 'B' });
  await request().post('/api/auth/login').send({ email, password: passwordKey(email, PASSWORD), role: 'restaurant' }).expect(409);
  await newRestaurant(email, 'Recovered Kitchen');
});

test('log out everywhere ends other sessions', async () => {
  const diner = await newCustomer('all@gmail.com');
  const agentLogin = await request().post('/api/auth/login')
    .send({ email: 'all@gmail.com', password: passwordKey('all@gmail.com', PASSWORD), role: 'customer' }).expect(200);
  const cookie = agentLogin.headers['set-cookie'][0].split(';')[0];
  await request().post('/api/auth/logout-all').set(bearer(diner.token)).expect(204);
  await request().post('/api/auth/refresh').set('Cookie', cookie).expect(401);
});

test('the feed is random per seed, one tile per restaurant, and pages do not repeat', async () => {
  for (let i = 0; i < 6; i += 1) await newRestaurant(`feed${i}@gmail.com`, `Feed ${i}`);
  await request().post('/api/owner/posts').set(bearer(owner.token)).attach('image', await png(), 'a.png').expect(201);
  const get = async (seed, page = 1, limit = 48) =>
    (await request().get(`/api/feed?seed=${seed}&page=${page}&limit=${limit}`).expect(200)).body.items.map((t) => t.name);

  const all = await get(1);
  assert.equal(new Set(all).size, all.length);
  assert.deepEqual(await get(1), all, 'same seed, same order');
  const orders = new Set(await Promise.all([1, 2, 3, 4, 5].map(async (s) => (await get(s)).join())));
  assert.ok(orders.size > 1, 'different seeds reorder the feed');
  assert.deepEqual([...await get(9, 1, 4), ...await get(9, 2, 4)], (await get(9, 1, 8)));
});

test('health and readiness answer', async () => {
  await request().get('/api/health').expect(200);
  await request().get('/api/ready').expect(200);
  assert.ok(app);
});
