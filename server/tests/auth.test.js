import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { agent, bearer, newCustomer, PASSWORD, passwordKey, request, setup, teardown, testOutbox, verifiedToken } from './helpers.js';

before(setup);
after(teardown);

const hashed = (body) => ({ ...body, password: passwordKey(String(body.email), body.password) });
const login = (body) => request().post('/api/auth/login').send(hashed(body));

test('customer registers, logs in and reads their own account', async () => {
  await newCustomer('asha@gmail.com');
  const res = await login({ email: 'asha@gmail.com', password: PASSWORD, role: 'customer' }).expect(200);
  assert.equal(res.body.user.password, undefined, 'hash must never leave the API');
  await request().get('/api/auth/me').set(bearer(res.body.accessToken)).expect(200);
});

test('non-gmail addresses and plain text passwords are rejected', async () => {
  await request().post('/api/auth/otp/request').send({ email: 'x@yahoo.com', purpose: 'register' }).expect(400);
  const token = await verifiedToken('weak@gmail.com');
  await request().post('/api/auth/register/customer')
    .send({ verificationToken: token, firstName: 'A', lastName: 'B', password: PASSWORD })
    .expect(400);
});

test('a verification token cannot be used twice', async () => {
  const token = await verifiedToken('once@gmail.com');
  const body = { verificationToken: token, firstName: 'A', lastName: 'B', password: passwordKey('once@gmail.com', PASSWORD) };
  await request().post('/api/auth/register/customer').send(body).expect(201);
  await request().post('/api/auth/register/customer').send(body).expect(400);
});

test('OTP locks after five wrong guesses, even if the sixth is right', async () => {
  const email = 'guess@gmail.com';
  await request().post('/api/auth/otp/request').send({ email, purpose: 'register' }).expect(200);
  const code = testOutbox.at(-1).text.match(/\d{6}/)[0];
  const wrong = code === '000000' ? '111111' : '000000';
  for (let i = 0; i < 5; i += 1) {
    await request().post('/api/auth/otp/verify').send({ email, purpose: 'register', code: wrong }).expect(400);
  }
  await request().post('/api/auth/otp/verify').send({ email, purpose: 'register', code }).expect(400);
});

test('OTP resend has a cooldown', async () => {
  const body = { email: 'cool@gmail.com', purpose: 'register' };
  await request().post('/api/auth/otp/request').send(body).expect(200);
  await request().post('/api/auth/otp/request').send(body).expect(429);
});

test('wrong role and operator injection cannot log in', async () => {
  await login({ email: 'asha@gmail.com', password: PASSWORD, role: 'restaurant' }).expect(401);
  await login({ email: { $ne: null }, password: PASSWORD, role: 'customer' }).expect(400);
});

test('account locks after repeated wrong passwords', async () => {
  await newCustomer('lock@gmail.com');
  const body = { email: 'lock@gmail.com', role: 'customer' };
  for (let i = 0; i < 5; i += 1) await login({ ...body, password: 'Wrong123x' }).expect(401);
  await login({ ...body, password: PASSWORD }).expect(401);
});

test('refresh rotates the cookie and logout ends the session', async () => {
  await newCustomer('rot@gmail.com');
  const browser = agent();
  const first = await browser.post('/api/auth/login').send(hashed({ email: 'rot@gmail.com', password: PASSWORD, role: 'customer' })).expect(200);
  const cookie = first.headers['set-cookie'][0];
  assert.match(cookie, /HttpOnly/);
  assert.match(cookie, /SameSite=Strict/);
  const second = await browser.post('/api/auth/refresh').expect(200);
  assert.notEqual(second.headers['set-cookie'][0], cookie);
  await request().post('/api/auth/refresh').set('Cookie', cookie.split(';')[0]).expect(401); // replay
  await browser.post('/api/auth/logout').expect(204);
  await browser.post('/api/auth/refresh').expect(401);
});

test('password reset works and ends old sessions', async () => {
  await newCustomer('reset@gmail.com');
  const browser = agent();
  await browser.post('/api/auth/login').send(hashed({ email: 'reset@gmail.com', password: PASSWORD, role: 'customer' })).expect(200);
  await request().post('/api/auth/otp/request').send({ email: 'reset@gmail.com', purpose: 'reset' }).expect(200);
  const code = testOutbox.at(-1).text.match(/\d{6}/)[0];
  const { body } = await request().post('/api/auth/otp/verify').send({ email: 'reset@gmail.com', purpose: 'reset', code }).expect(200);
  await request().post('/api/auth/password/reset')
    .send({ verificationToken: body.verificationToken, password: passwordKey('reset@gmail.com', 'N3wPassword') })
    .expect(200);
  await browser.post('/api/auth/refresh').expect(401);
  await login({ email: 'reset@gmail.com', password: 'N3wPassword', role: 'customer' }).expect(200);
});

test('cross-origin writes are refused', async () => {
  await request().post('/api/auth/logout').set('Origin', 'https://evil.example').expect(403);
});
