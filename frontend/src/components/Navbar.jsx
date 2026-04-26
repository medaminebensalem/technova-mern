import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import CartDrawer from './CartDrawer';

export default function Navbar() {
  const { totalItems } = useCart();
  const [cartOpen, setCartOpen] = useState(false);

  return (
    <>
      <nav style={styles.nav}>
        <div style={styles.logo}>TECH<span style={{ color: 'var(--accent)' }}>NOVA</span></div>
        <ul style={styles.links}>
          {['Catégories', 'Produits', 'Offres'].map((l) => (
            <li key={l}><a href={`#${l.toLowerCase()}`} style={styles.link}>{l}</a></li>
          ))}
        </ul>
        <button style={styles.cartBtn} onClick={() => setCartOpen(true)}>
          🛒 Panier
          {totalItems > 0 && <span style={styles.badge}>{totalItems}</span>}
        </button>
      </nav>
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
}

const styles = {
  nav: { position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '20px 48px', background: 'rgba(10,10,10,0.9)', backdropFilter: 'blur(20px)', borderBottom: '1px solid var(--border)' },
  logo: { fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '1.4rem', letterSpacing: '-0.02em', color: 'var(--text)', cursor: 'default' },
  links: { display: 'flex', gap: 32, listStyle: 'none' },
  link: { color: 'var(--muted)', textDecoration: 'none', fontSize: '0.9rem', letterSpacing: '0.04em', textTransform: 'uppercase' },
  cartBtn: { position: 'relative', background: 'var(--surface2)', border: '1px solid var(--border)', color: 'var(--text)', padding: '10px 20px', borderRadius: 40, cursor: 'pointer', fontFamily: 'DM Sans, sans-serif', fontSize: '0.9rem' },
  badge: { position: 'absolute', top: -6, right: -6, background: 'var(--accent)', color: '#000', fontWeight: 700, fontSize: '0.7rem', width: 20, height: 20, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' },
};
