import axios from 'axios';
import i18n from '../i18n';

const api = axios.create({
  // In development: Vite proxy forwards /api → localhost:5000
  // In production (Render): VITE_API_URL = https://sahyog-backend.onrender.com
  baseURL: import.meta.env.VITE_API_URL ? `${import.meta.env.VITE_API_URL}/api` : '/api',
  timeout: 30000,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('sahyog_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  // Send current language so AI can respond in the right language
  config.headers['X-Language'] = i18n.language || 'en';
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('sahyog_token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;
