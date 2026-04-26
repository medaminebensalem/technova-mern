import axios from 'axios';

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000',
});

// ── Products ──
export const getProducts = (category) =>
  api.get('/api/products', { params: category ? { category } : {} });

export const getProduct = (id) => api.get(`/api/products/${id}`);

export const seedProducts = () => api.post('/api/products/seed/demo');

// ── Cart ──
export const getCart = (sessionId) => api.get(`/api/cart/${sessionId}`);

export const addToCart = (sessionId, productId) =>
  api.post(`/api/cart/${sessionId}/add`, { productId });

export const updateCartItem = (sessionId, productId, qty) =>
  api.put(`/api/cart/${sessionId}/item/${productId}`, { qty });

export const removeCartItem = (sessionId, productId) =>
  api.delete(`/api/cart/${sessionId}/item/${productId}`);

export const clearCart = (sessionId) => api.delete(`/api/cart/${sessionId}`);
