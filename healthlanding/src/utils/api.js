import axios from 'axios';
import { getToken } from './auth';  // Your existing auth.js file

const api = axios.create({
  baseURL: 'http://localhost:8080/api',  // Match your backend port (e.g., 5000 or 8080)
  headers: {
    'Content-Type': 'application/json',  // Default for JSON requests
  },
});

// Interceptor to add token to headers for protected requests
api.interceptors.request.use(
  (config) => {
    const token = getToken();  // From localStorage in auth.js
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;  // Add Bearer prefix
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default api;