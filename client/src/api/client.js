import axios from 'axios';
import { addRetry } from './retry.js';

/** The access token lives in memory only, never in localStorage. */
let accessToken = null;
let onSessionLost = () => {};
let refreshing = null;

export const setAccessToken = (token) => { accessToken = token; };
export const getAccessToken = () => accessToken;
export const setSessionLostHandler = (handler) => { onSessionLost = handler; };

export const api = axios.create({ baseURL: '/api', withCredentials: true, timeout: 20_000 });

/** All callers share one refresh request: rotation tokens work only once. */
export function refreshSession() {
  refreshing ??= axios
    .post('/api/auth/refresh', null, { withCredentials: true })
    .then(({ data }) => {
      accessToken = data.accessToken;
      return data;
    })
    .finally(() => { refreshing = null; });
  return refreshing;
}

addRetry(api);

api.interceptors.request.use((config) => {
  if (accessToken) config.headers.Authorization = `Bearer ${accessToken}`;
  return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const { config, response } = error;
    const expired = response?.status === 401 && accessToken && !config._retried && !config.url.startsWith('/auth/');
    if (!expired) throw error;
    config._retried = true;
    try {
      await refreshSession();
    } catch {
      accessToken = null;
      onSessionLost();
      throw error;
    }
    return api(config);
  },
);

export const errorMessage = (error) =>
  error.response?.data?.message ?? 'Cannot reach the server. Please check your connection.';
