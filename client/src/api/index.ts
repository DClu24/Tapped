import axios from 'axios';
import type { Beer, Tap, Event, AuthResponse, Analytics, BeerViewStats, StyleStats } from '../types';

const API_BASE = '/api';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE,
});

// Add token to requests if it exists
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth API
export const authAPI = {
  login: (username: string, password: string) =>
    api.post<AuthResponse>('/auth/login', { username, password }),
  verify: () => api.get<{ admin: any }>('/auth/verify'),
};

// Beer API
export const beerAPI = {
  getAll: () => api.get<Beer[]>('/beers'),
  getById: (id: string) => api.get<Beer>(`/beers/${id}`),
  create: (data: Partial<Beer>) => api.post<Beer>('/beers', data),
  update: (id: string, data: Partial<Beer>) => api.put<Beer>(`/beers/${id}`, data),
  delete: (id: string) => api.delete(`/beers/${id}`),
};

// Tap API
export const tapAPI = {
  getAll: () => api.get<Tap[]>('/taps'),
  getByNumber: (number: number) => api.get<Tap>(`/taps/${number}`),
  update: (number: number, data: Partial<Tap>) => api.put<Tap>(`/taps/${number}`, data),
  assignBeer: (number: number, data: any) => api.post<Tap>(`/taps/${number}/assign`, data),
  clear: (number: number) => api.post<Tap>(`/taps/${number}/clear`),
};

// Event API
export const eventAPI = {
  getAll: (upcoming?: boolean) => api.get<Event[]>('/events', { params: { upcoming } }),
  getById: (id: string) => api.get<Event>(`/events/${id}`),
  create: (data: Partial<Event>) => api.post<Event>('/events', data),
  update: (id: string, data: Partial<Event>) => api.put<Event>(`/events/${id}`, data),
  delete: (id: string) => api.delete(`/events/${id}`),
};

// Analytics API
export const analyticsAPI = {
  getMostViewed: (limit?: number) => api.get<BeerViewStats[]>('/analytics/most-viewed', { params: { limit } }),
  getStylePopularity: () => api.get<StyleStats[]>('/analytics/style-popularity'),
  getOverallStats: () => api.get<Analytics>('/analytics/overall'),
};
