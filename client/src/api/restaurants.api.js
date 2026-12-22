import { api } from './client.js';

const data = (promise) => promise.then((res) => res.data);

export const restaurantsApi = {
  feed: (page) => data(api.get('/feed', { params: { page } })),
  search: (params) => data(api.get('/restaurants', { params })),
  profile: (id) => data(api.get(`/restaurants/${id}`)),
  posts: (id, page) => data(api.get(`/restaurants/${id}/posts`, { params: { page } })),
  menu: (id) => data(api.get(`/restaurants/${id}/menu`)),
  tables: (id, params) => data(api.get(`/restaurants/${id}/tables`, { params })),
  signatureDishes: (page) => data(api.get('/restaurants/signature-dishes', { params: { page } })),
  book: (body) => data(api.post('/reservations', body)),
  myReservations: () => data(api.get('/reservations/mine')),
  cancelReservation: (id) => data(api.patch(`/reservations/${id}/cancel`)),
  updateMe: (body) => data(api.patch('/users/me', body)),
  changePassword: (body) => data(api.patch('/users/me/password', body)),
};
