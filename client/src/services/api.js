import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth endpoints
export const authAPI = {
  signup: (data) => api.post('/auth/signup', data),
  login: (data) => api.post('/auth/login', data),
  getProfile: () => api.get('/auth/profile'),
};

// Session endpoints
export const sessionAPI = {
  startSession: (data) => api.post('/session/start', data),
  endSession: (data) => api.post('/session/end', data),
  getSessions: () => api.get('/session'),
  getSession: (id) => api.get(`/session/${id}`),
};

// Analytics endpoints
export const analyticsAPI = {
  getAnalytics: () => api.get('/analytics'),
  getDashboard: () => api.get('/analytics/dashboard'),
  resetStreak: () => api.post('/analytics/reset-streak'),
};

export default api;
