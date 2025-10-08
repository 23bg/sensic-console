// services/api.ts
import axios from 'axios';

export const api = axios.create({
  baseURL: import.meta.env.VITE_PUBLIC_API_URL,
});

// Add request interceptor
api.interceptors.request.use(
  (config) => {
    // Get token from sessionStorage (or localStorage if you prefer)
    const token = sessionStorage.getItem('token');

    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    // Do something with request error
    return Promise.reject(error);
  }
);
