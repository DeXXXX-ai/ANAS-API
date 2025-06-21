import axios from 'axios';
import { AuthResponse, Post, Comment, UsersResponse } from '../types';

// Base URL from the API documentation
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001';

// Create axios instance
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Authentication APIs
export const signup = async (username: string, password: string): Promise<AuthResponse> => {
  const response = await api.post('/auth/signup', { username, password });
  return response.data;
};

export const login = async (username: string, password: string): Promise<AuthResponse> => {
  const response = await api.post('/auth/login', { username, password });
  return response.data;
};

// Post APIs
export const getAllPosts = async (): Promise<Post[]> => {
  const response = await api.get('/api/posts');
  return response.data;
};

export const createPost = async (title: string, content: string): Promise<Post> => {
  const response = await api.post('/api/posts', { title, content });
  return response.data;
};

// Comment APIs
export const createComment = async (content: string, postId: number, userName?: string): Promise<Comment> => {
  const response = await api.post('/api/comments', { content, postId, userName });
  return response.data;
};

// Order APIs
export const createOrder = async (order: { items: any[]; total: number; email: string }): Promise<any> => {
  const response = await api.post('/api/orders', order);
  return response.data;
};

// Admin APIs
export const getAllUsers = async (page: number = 1, limit: number = 10): Promise<UsersResponse> => {
  const response = await api.get(`/api/users?page=${page}&limit=${limit}`);
  return response.data;
};

// Admin: Change user role (PATCH /api/users/:id/role)
export const changeUserRole = async (userId: number, role: string): Promise<any> => {
  const response = await api.patch(`/api/users/admin/${userId}/role`, { role });
  return response.data;
};

// Admin: Get all reservations (GET /api/reservations/admin)
export const getAllReservations = async (): Promise<any[]> => {
  const response = await api.get('/api/reservations/admin');
  return response.data;
};

// Create reservation (POST /api/reservations)
export const createReservation = async (reservation: { userEmail: string; branch: string; date: string; time: string; guests: number }): Promise<any> => {
  const response = await api.post('/api/reservations', reservation);
  return response.data;
};

// TODO: Students - Add API functions for the following:
// 1.
// 8. Admin: Deleting a user (DELETE /api/users/:id)
// Ensure proper error handling and type safety

