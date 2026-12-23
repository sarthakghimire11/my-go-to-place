import { api } from './client.js';

const data = (promise) => promise.then((res) => res.data);

export const ownerApi = {
  profile: () => data(api.get('/owner/profile')),
  saveProfile: (body) => data(api.put('/owner/profile', body)),
  saveLogo: (formData) => data(api.put('/owner/profile/logo', formData)),
  posts: () => data(api.get('/owner/posts')),
  addPost: (formData) => data(api.post('/owner/posts', formData)),
  deletePost: (id) => data(api.delete(`/owner/posts/${id}`)),
  menu: () => data(api.get('/owner/menu')),
  saveDish: (id, formData) => data(id ? api.put(`/owner/menu/${id}`, formData) : api.post('/owner/menu', formData)),
  deleteDish: (id) => data(api.delete(`/owner/menu/${id}`)),
  tables: () => data(api.get('/owner/tables')),
  addTable: (body) => data(api.post('/owner/tables', body)),
  setOccupied: (id, occupied) => data(api.patch(`/owner/tables/${id}/occupancy`, { occupied })),
  deleteTable: (id) => data(api.delete(`/owner/tables/${id}`)),
  reservations: (date) => data(api.get('/owner/reservations', { params: { date: date || undefined } })),
  setStatus: (id, status) => data(api.patch(`/owner/reservations/${id}`, { status })),
};
