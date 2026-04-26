import React from 'react';
import { useCart } from '../context/CartContext';

export default function CartDrawer({ open, onClose }) {
  const { cart, updateQty, remove, totalPrice } = useCart();
  const items = cart.items || [];

  return (
    <>
      <div onClick={onClose} style={{ ...styles.overlay, opacity: open ? 1 : 0, pointerEvents: open ? 'all' : 'none' }} />
      <div style={{ ...styles.drawer, transform: open ? 'translateX(0)' : 'translateX(100%)' }}>
        <div style={styles.header}>
          <h2 style={styles.title}>Mon Panier</h2>
          <button style={styles.closeBtn} onClick={onClose}>✕</button>
        </div>

        <div style={styles.items}>
          {items.length === 0 ? (
            <div style={styles.empty}>
              <div style={{ fontSize: 48, marginBottom: 16 }}>🛒</div>
              <p>Votre panier est vide</p>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.productId} style={styles.item}>
                <div style={styles.itemIcon}>{item.icon}</div>
                <div style={{ flex: 1 }}>
                  <div style={styles.itemName}>{item.name}</div>
                  <div style={styles.itemPrice}>{item.price} €</div>
                  <div style={styles.qtyRow}>
                    <button style={styles.qtyBtn} onClick={() => updateQty(item.productId, item.qty - 1)}>−</button>
                    <span style={{ fontSize: '0.85rem', minWidth: 20, textAlign: 'center' }}>{item.qty}</span>
                    <button style={styles.qtyBtn} onClick={() => updateQty(item.productId, item.qty + 1)}>+</button>
                  </div>
                </div>
                <button style={styles.removeBtn} onClick={() => remove(item.productId)}>🗑</button>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div style={styles.footer}>
            <div style={styles.total}>
              <span style={{ color: 'var(--muted)' }}>Total</span>
              <span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '1.2rem', color: 'var(--accent)' }}>
                {totalPrice.toLocaleString('fr-FR')} €
              </span>
            </div>
            <button style={styles.checkoutBtn}>Commander →</button>
          </div>
        )}
      </div>
    </>
  );
}

const styles = {
  overlay: { position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', zIndex: 200, transition: 'opacity .3s' },
  drawer: { position: 'fixed', top: 0, right: 0, bottom: 0, width: 400, background: 'var(--surface)', borderLeft: '1px solid var(--border)', zIndex: 201, padding: 32, display: 'flex', flexDirection: 'column', transition: 'transform .3s cubic-bezier(.4,0,.2,1)' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 },
  title: { fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '1.4rem' },
  closeBtn: { background: 'var(--surface2)', border: '1px solid var(--border)', color: 'var(--text)', width: 36, height: 36, borderRadius: '50%', cursor: 'pointer', fontSize: '1rem' },
  items: { flex: 1, overflowY: 'auto' },
  empty: { textAlign: 'center', padding: '60px 0', color: 'var(--muted)' },
  item: { display: 'flex', gap: 16, padding: '16px 0', borderBottom: '1px solid var(--border)', alignItems: 'center' },
  itemIcon: { fontSize: 36, width: 60, height: 60, background: 'var(--surface2)', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  itemName: { fontFamily: 'Syne, sans-serif', fontWeight: 600, fontSize: '0.9rem', marginBottom: 4 },
  itemPrice: { color: 'var(--accent)', fontWeight: 600, fontSize: '0.9rem' },
  qtyRow: { display: 'flex', alignItems: 'center', gap: 8, marginTop: 8 },
  qtyBtn: { background: 'var(--surface)', border: '1px solid var(--border)', color: 'var(--text)', width: 24, height: 24, borderRadius: 6, cursor: 'pointer', fontSize: '0.8rem' },
  removeBtn: { background: 'none', border: 'none', color: 'var(--muted)', cursor: 'pointer', fontSize: '1rem' },
  footer: { marginTop: 24 },
  total: { display: 'flex', justifyContent: 'space-between', padding: '16px 0', borderTop: '1px solid var(--border)', marginBottom: 16 },
  checkoutBtn: { width: '100%', background: 'var(--accent)', color: '#000', border: 'none', padding: '14px', borderRadius: 40, fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '0.95rem', cursor: 'pointer' },
};
