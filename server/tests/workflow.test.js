import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { bearer, newCustomer, newRestaurant, png, request, setup, teardown, tomorrow } from './helpers.js';

let owner;
let rival;
let diner;
let other;
let restaurantId;
let tableId;
let postId;

before(async () => {
  await setup();
  owner = await newRestaurant('owner@gmail.com');
  rival = await newRestaurant('rival@gmail.com', 'Rival Kitchen');
  diner = await newCustomer('diner@gmail.com');
  other = await newCustomer('other@gmail.com');
});
after(teardown);

const as = (who) => bearer(who.token);

test('restaurant uploads a post, a dish and a table', async () => {
  const post = await request().post('/api/owner/posts').set(as(owner))
    .field('caption', 'Fresh momo').attach('image', await png(), 'a.png').expect(201);
  postId = post.body._id;
  assert.match(post.body.image.url, /\.webp$/);

  await request().post('/api/owner/menu').set(as(owner))
    .field('name', 'Jhol Momo').field('price', '250').field('category', 'Momo & Snacks')
    .field('isSignature', 'true').expect(201);

  const table = await request().post('/api/owner/tables').set(as(owner))
    .send({ label: 'T-1', seats: 4, area: 'Terrace', shape: 'round' }).expect(201);
  tableId = table.body._id;
  await request().post('/api/owner/tables').set(as(owner))
    .send({ label: 'T-1', seats: 2, area: 'Patio', shape: 'square' }).expect(409);
});

test('a file that only pretends to be an image is rejected', async () => {
  await request().post('/api/owner/posts').set(as(owner))
    .attach('image', Buffer.from('<script>alert(1)</script>'), { filename: 'x.png', contentType: 'image/png' })
    .expect(400);
});

test('guests see the grid but no details', async () => {
  const feed = await request().get('/api/feed').expect(200);
  assert.equal(feed.body.items.length, 2);
  assert.deepEqual(Object.keys(feed.body.items[0]).sort(), ['id', 'image', 'name']);
  restaurantId = feed.body.items.find((t) => t.name === 'Himalayan Hearth').id;
  for (const path of ['', `/${restaurantId}`, `/${restaurantId}/menu`, '/signature-dishes']) {
    await request().get(`/api/restaurants${path}`).expect(401);
  }
});

test('owner profile details are reused on the customer side', async () => {
  await request().put('/api/owner/profile').set(as(owner)).send({
    name: 'Himalayan Hearth', phone: '9811111111', bio: 'Wood fire kitchen', story: 'Since 2019',
    address: 'Jhamsikhel, Lalitpur', cuisines: ['Newari'], openHour: 10, closeHour: 22,
    takeaway: { enabled: true, note: 'Call ahead', prepMinutes: 25 }, owner: rival.user.id,
  }).expect(200);
  const res = await request().get(`/api/restaurants/${restaurantId}`).set(as(diner)).expect(200);
  assert.equal(res.body.bio, 'Wood fire kitchen');
  assert.equal(res.body.takeaway.enabled, true);
  assert.equal(res.body.owner, undefined);
  const found = await request().get('/api/restaurants?q=newari').set(as(diner)).expect(200);
  assert.equal(found.body.items.length, 1);
  await request().get('/api/restaurants?q=(a%2B)%2B%24').set(as(diner)).expect(200);
  const signature = await request().get('/api/restaurants/signature-dishes').set(as(diner)).expect(200);
  assert.equal(signature.body.items[0].restaurant.name, 'Himalayan Hearth');
});

test('roles and ownership are enforced', async () => {
  await request().get('/api/owner/posts').set(as(diner)).expect(403);
  await request().delete(`/api/owner/posts/${postId}`).set(as(rival)).expect(404);
  await request().delete(`/api/owner/tables/${tableId}`).set(as(rival)).expect(404);
  await request().post('/api/reservations').set(as(owner)).send({}).expect(403);
});

test('simultaneous bookings of one table: only one wins', async () => {
  const body = { tableId, date: tomorrow(), hour: 18, partySize: 2 };
  const results = await Promise.all([diner, other].map((who) =>
    request().post('/api/reservations').set(as(who)).send(body)));
  assert.deepEqual(results.map((r) => r.status).sort(), [201, 409]);
  const tables = await request().get(`/api/restaurants/${restaurantId}/tables?date=${body.date}&hour=18`).set(as(diner));
  assert.equal(tables.body.items[0].status, 'booked');
});

test('invalid bookings are rejected', async () => {
  const book = (change) => request().post('/api/reservations').set(as(diner))
    .send({ tableId, date: tomorrow(), hour: 19, partySize: 2, ...change });
  await book({ partySize: 9 }).expect(400);
  await book({ hour: 3 }).expect(400);
  await book({ date: '2020-01-01' }).expect(400);
  await book({ date: '2027-02-31' }).expect(400);
});

test('cancelling frees the table and owners manage status', async () => {
  const body = { tableId, date: tomorrow(), hour: 20, partySize: 2 };
  const made = await request().post('/api/reservations').set(as(diner)).send(body).expect(201);
  await request().delete(`/api/owner/tables/${tableId}`).set(as(owner)).expect(409);
  await request().patch(`/api/reservations/${made.body._id}/cancel`).set(as(other)).expect(404);
  await request().patch(`/api/reservations/${made.body._id}/cancel`).set(as(diner)).expect(200);
  const again = await request().post('/api/reservations').set(as(other)).send(body).expect(201);
  await request().patch(`/api/owner/reservations/${again.body._id}`).set(as(rival)).send({ status: 'seated' }).expect(404);
  await request().patch(`/api/owner/reservations/${again.body._id}`).set(as(owner)).send({ status: 'completed' }).expect(200);
  await request().patch(`/api/owner/reservations/${again.body._id}`).set(as(owner)).send({ status: 'seated' }).expect(400);
});

test('deleting the only post falls back to the logo in the feed', async () => {
  await request().delete(`/api/owner/posts/${postId}`).set(as(owner)).expect(204);
  const feed = await request().get('/api/feed').expect(200);
  assert.ok(feed.body.items.every((t) => t.image.url));
});
