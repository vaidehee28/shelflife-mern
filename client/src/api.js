import axios from 'axios';

export const TOKEN_KEY = 'shelflife_token';

const api = axios.create({ baseURL: '/api', timeout: 15000 });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (error) => {
    const sent = error.config?.headers?.Authorization;
    // Ignore late 401s from an older token
    if (error.response?.status === 401 && sent && sent === `Bearer ${localStorage.getItem(TOKEN_KEY)}`) {
      localStorage.removeItem(TOKEN_KEY);
      window.dispatchEvent(new Event('auth:expired'));
    }
    return Promise.reject(error);
  }
);

export const errorMessage = (error) =>
  error.response?.data?.message || 'Could not reach the server. Check that the backend is running.';

export default api;
