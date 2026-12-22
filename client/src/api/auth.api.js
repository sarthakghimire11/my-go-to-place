import { api } from './client.js';

const data = (promise) => promise.then((res) => res.data);

export const authApi = {
  requestOtp: (email, purpose) => data(api.post('/auth/otp/request', { email, purpose })),
  verifyOtp: (email, purpose, code) => data(api.post('/auth/otp/verify', { email, purpose, code })),
  registerCustomer: (body) => data(api.post('/auth/register/customer', body)),
  registerRestaurant: (formData) => data(api.post('/auth/register/restaurant', formData)),
  login: (body) => data(api.post('/auth/login', body)),
  logout: () => data(api.post('/auth/logout')),
  resetPassword: (body) => data(api.post('/auth/password/reset', body)),
};
