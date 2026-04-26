import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { getCart, addToCart, updateCartItem, removeCartItem, clearCart } from '../api';

const CartContext = createContext();

// Generate or retrieve a session ID
const getSessionId = () => {
  let id = localStorage.getItem('tn_session');
  if (!id) {
    id = 'sess_' + Math.random().toString(36).slice(2) + Date.now();
    localStorage.setItem('tn_session', id);
  }
  return id;
};

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState({ items: [] });
  const [loading, setLoading] = useState(false);
  const sessionId = getSessionId();

  const fetchCart = useCallback(async () => {
    try {
      const { data } = await getCart(sessionId);
      setCart(data);
    } catch (err) {
      console.error('Cart fetch error:', err);
    }
  }, [sessionId]);

  useEffect(() => { fetchCart(); }, [fetchCart]);

  const add = async (productId) => {
    setLoading(true);
    try {
      const { data } = await addToCart(sessionId, productId);
      setCart(data);
    } finally { setLoading(false); }
  };

  const updateQty = async (productId, qty) => {
    const { data } = await updateCartItem(sessionId, productId, qty);
    setCart(data);
  };

  const remove = async (productId) => {
    const { data } = await removeCartItem(sessionId, productId);
    setCart(data);
  };

  const clear = async () => {
    await clearCart(sessionId);
    setCart({ items: [] });
  };

  const totalItems = cart.items?.reduce((acc, i) => acc + i.qty, 0) || 0;
  const totalPrice = cart.items?.reduce((acc, i) => acc + i.price * i.qty, 0) || 0;

  return (
    <CartContext.Provider value={{ cart, loading, add, updateQty, remove, clear, totalItems, totalPrice }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
