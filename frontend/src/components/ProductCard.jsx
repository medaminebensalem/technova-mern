import React, { useState } from 'react';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product }) {
  const { add, loading } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = async () => {
    await add(product._id);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const badgeColor = product.badge === 'new' ? 'var(--accent2)' : product.badge === 'sale' ? '#ff4444' : null;
  const badgeLabel = product.badge === 'new' ? 'Nouveau' : product.badge === 'sale' ? 'Promo' : null;

  return (
    <div style={styles.card}>
      <div style={styles.imgBox}>
        <span style={{ fontSize: 64 }}>{product.icon}</span>
        {badgeLabel && (
          <div style={{ ...styles.badge, background: badgeColor }}>{badgeLabel}</div>
        )}
      </div>
      <div style={styles.body}>
        <div style={styles.brand}>{product.brand}</div>
        <div style={styles.name}>{product.name}</div>
        <div style={styles.rating}>{'★'.repeat(product.rating)}{'☆'.repeat(5 - product.rating)}</div>
        <div style={styles.footer}>
          <div>
            <span style={styles.price}>{product.price} €</span>
            {product.oldPrice && <span style={styles.oldPrice}>{product.oldPrice} €</span>}
          </div>
          <button style={{ ...styles.addBtn, ...(added ? styles.addedBtn : {}) }} onClick={handleAdd} disabled={loading}>
            {added ? '✓ Ajouté' : '+ Ajouter'}
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  card: { background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 16, overflow: 'hidden', transition: 'transform .2s', cursor: 'pointer' },
  imgBox: { background: 'var(--surface2)', height: 200, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' },
  badge: { position: 'absolute', top: 12, left: 12, color: '#fff', fontSize: '0.7rem', fontWeight: 700, padding: '4px 10px', borderRadius: 20, textTransform: 'uppercase' },
  body: { padding: 20 },
  brand: { color: 'var(--muted)', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 4 },
  name: { fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '1.05rem', marginBottom: 8 },
  rating: { color: 'var(--accent)', fontSize: '0.85rem', marginBottom: 12 },
  footer: { display: 'flex', alignItems: 'center', justifyContent: 'space-between' },
  price: { fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '1.2rem' },
  oldPrice: { color: 'var(--muted)', textDecoration: 'line-through', fontSize: '0.85rem', marginLeft: 8 },
  addBtn: { background: 'var(--surface2)', border: '1px solid var(--border)', color: 'var(--text)', padding: '8px 18px', borderRadius: 30, cursor: 'pointer', fontSize: '0.85rem', transition: 'all .2s' },
  addedBtn: { background: 'var(--accent)', borderColor: 'var(--accent)', color: '#000', fontWeight: 700 },
};
