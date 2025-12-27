'use client';

// frontend/src/lib/api.ts
import axios from 'axios';
import Cookies from 'js-cookie';

const API_BASE_URL = 'http://localhost:8000/api';

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add JWT token to every request
api.interceptors.request.use((config) => {
  const token = Cookies.get('access_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth functions
export const register = async (userData: {
  username: string;
  email: string;
  password: string;
  first_name?: string;
  last_name?: string;
}) => {
  const response = await api.post('/register/', userData);
  return response.data;
};

export const login = async (username: string, password: string) => {
  const response = await api.post('/token/', { username, password });
  return response.data; // Returns {access, refresh}
};

export const getCurrentUser = async () => {
  const response = await api.get('/me/');
  return response.data;
};

export const getAllUsers = async () => {
  const response = await api.get('/users/');
  return response.data;
};