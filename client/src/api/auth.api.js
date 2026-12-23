import { derivePasswordKey } from '../utils/passwordKey.js';
import { api } from './client.js';

const data = (promise) => promise.then((res) => res.data);

/** Passwords are hashed here, so plain text never reaches a request body. */
async function withKey({ password, ...body }) {
  return { ...body, password: await derivePasswordKey(body.email, password) };
}

export const authApi = {
  requestOtp: (email, purpose) => data(api.post('/auth/otp/request', { email, purpose })),
  verifyOtp: (email, purpose, code) => data(api.post('/auth/otp/verify', { email, purpose, code })),
  registerCustomer: async (body) => data(api.post('/auth/register/customer', await withKey(body))),
  async registerRestaurant(values, logo) {
    const form = new FormData();
    Object.entries(await withKey(values)).forEach(([key, value]) => form.append(key, value));
    form.append('logo', logo);
    return data(api.post('/auth/register/restaurant', form));
  },
  login: async (body) => data(api.post('/auth/login', await withKey(body))),
  resetPassword: async (body) => data(api.post('/auth/password/reset', await withKey(body))),
  logout: () => data(api.post('/auth/logout')),
  logoutEverywhere: () => data(api.post('/auth/logout-all')),
};
