import assert from 'node:assert/strict';
import http from 'node:http';
import { after, before, test } from 'node:test';
import { io as connect } from 'socket.io-client';
import { bearer, newCustomer, newRestaurant, request, setup, teardown } from './helpers.js';

const { createRealtime } = await import('../src/realtime/socket.js');
let server;
let io;
let url;
let owner;
let diner;

before(async () => {
  await setup();
  owner = await newRestaurant('rt@gmail.com');
  diner = await newCustomer('rtd@gmail.com');
  server = http.createServer();
  io = createRealtime(server); // the REST app publishes through the same module
  await new Promise((resolve) => server.listen(0, resolve));
  url = `http://localhost:${server.address().port}`;
});
after(async () => {
  await new Promise((resolve) => io.close(resolve));
  await teardown();
});

const once = (socket, event) => new Promise((resolve, reject) => {
  const timer = setTimeout(() => reject(new Error(`no ${event}`)), 3000);
  socket.once(event, (data) => { clearTimeout(timer); resolve(data); });
});

test('sockets without a valid token are refused', async () => {
  const socket = connect(url, { auth: { token: 'nope' }, transports: ['websocket'] });
  const error = await once(socket, 'connect_error');
  assert.equal(error.message, 'unauthorized');
  socket.close();
});

test('staff occupancy changes reach watching customers instantly', async () => {
  const table = (await request().post('/api/owner/tables').set(bearer(owner.token))
    .send({ label: 'T-1', seats: 4, area: 'Patio', shape: 'round' }).expect(201)).body;
  const restaurantId = table.restaurant;

  const socket = connect(url, { auth: { token: diner.token }, transports: ['websocket'] });
  await once(socket, 'connect');
  socket.emit('restaurant:watch', restaurantId);
  await new Promise((resolve) => setTimeout(resolve, 200));

  const status = async () => (await request().get(`/api/restaurants/${restaurantId}/tables`)
    .set(bearer(diner.token)).expect(200)).body.items[0].status;
  const toggle = (occupied) => request().patch(`/api/owner/tables/${table._id}/occupancy`)
    .set(bearer(owner.token)).send({ occupied }).expect(200);

  assert.equal(await status(), 'available');
  const event = once(socket, 'tables:changed');
  await toggle(true);
  assert.deepEqual(await event, { restaurantId });
  assert.equal(await status(), 'occupied');
  await toggle(false);
  assert.equal(await status(), 'available');

  await request().patch(`/api/owner/tables/${table._id}/occupancy`)
    .set(bearer(diner.token)).send({ occupied: true }).expect(403);
  socket.close();
});
