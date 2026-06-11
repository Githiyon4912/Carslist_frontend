import axios from 'axios';

const baseURL = import.meta.env.VITE_API_URL || '/api';

if (import.meta.env.PROD && /localhost|127\.0\.0\.1/.test(baseURL)) {
  console.error(
    'VITE_API_URL points at localhost in production. Set it in Netlify (Site settings → Environment variables) to your deployed API, e.g. https://your-api.onrender.com/api, then redeploy.'
  );
}

const api = axios.create({
  baseURL,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
