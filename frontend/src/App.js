import React from 'react';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';

export default function App() {
  return (
    <CartProvider>
      <Navbar />
      <Home />
    </CartProvider>
  );
}
