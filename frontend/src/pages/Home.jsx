import React, { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';
import { getProducts, seedProducts } from '../api';

const CATEGORIES = [
  { key: 'all', icon: '⚡', label: 'Tous', count: '200+' },
  { key: 'laptop', icon: '💻', label: 'Ordinateurs', count: '48' },
  { key: 'phone', icon: '📱', label: 'Smartphones', count: '62' },
  { key: 'audio', icon: '🎧', label: 'Audio', count: '35' },
  { key: 'accessory', icon: '⌨️', label: 'Accessoires', count: '91' },
];

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('all');
  const [seeding, setSeeding] = useState(false);

  const fetchProducts = async (cat = 'all') => {
    setLoading(true);
    try {
      const { data } = await getProducts(cat === 'all' ? null : cat);
      setProducts(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchProducts(); }, []);

  const handleCategory = (cat) => {
    setActiveCategory(cat);
    fetchProducts(cat);
  };

  const handleSeed = async () => {
    setSeeding(true);
    await seedProducts();
    fetchProducts();
    setSeeding(false);
  };

  return (
    <main>
      {/* ── HERO ── */}
      <section style={styles.hero}>
        <div style={styles.heroGlow1} />
        <div style={styles.heroGlow2} />
        <div style={styles.heroText}>
          <div style={styles.heroTag}>✦ Nouveautés 2025</div>
          <h1 style={styles.h1}>La tech de<br /><em style={{ color: 'var(--accent)', fontStyle: 'normal' }}>demain</em>,<br />aujourd'hui.</h1>
          <p style={styles.heroSub}>Découvrez notre sélection premium de produits électroniques — des performances exceptionnelles, un design épuré.</p>
          <div style={styles.heroCta}>
            <a href="#products" style={styles.btnPrimary}>Explorer les produits</a>
            <a href="#categories" style={styles.btnGhost}>Voir les catégories</a>
          </div>
          <div style={styles.statsRow}>
            {[['500+', 'Produits'], ['12K+', 'Clients'], ['4.9★', 'Note moyenne']].map(([n, l]) => (
              <div key={l}><div style={styles.statNum}>{n}</div><div style={styles.statLabel}>{l}</div></div>
            ))}
          </div>
        </div>
        <div style={styles.heroVisual}>
          <div style={styles.showcase}>
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: 'linear-gradient(90deg, var(--accent), var(--accent2))', borderRadius: '24px 24px 0 0' }} />
            <div style={{ fontSize: 80, textAlign: 'center', marginBottom: 24 }}>💻</div>
            <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '1.4rem', marginBottom: 8 }}>UltraBook Pro X1</div>
            <div style={{ color: 'var(--muted)', fontSize: '0.9rem', marginBottom: 24 }}>16" · Intel i9 · 32 Go RAM · 1 To SSD</div>
            <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '2rem', color: 'var(--accent)' }}>2 499 €</div>
          </div>
        </div>
      </section>

      {/* ── CATEGORIES ── */}
      <section id="categories" style={styles.section}>
        <div style={styles.sectionLabel}>Explorer</div>
        <h2 style={styles.sectionTitle}>Nos catégories</h2>
        <div style={styles.catGrid}>
          {CATEGORIES.map((c) => (
            <div key={c.key} style={{ ...styles.catCard, ...(activeCategory === c.key ? styles.catActive : {}) }} onClick={() => handleCategory(c.key)}>
              <div style={{ fontSize: 40, marginBottom: 16 }}>{c.icon}</div>
              <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, marginBottom: 6 }}>{c.label}</div>
              <div style={{ color: 'var(--muted)', fontSize: '0.85rem' }}>{c.count} produits</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── PRODUCTS ── */}
      <section id="products" style={{ ...styles.section, background: 'var(--bg)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 48 }}>
          <div>
            <div style={styles.sectionLabel}>Catalogue</div>
            <h2 style={styles.sectionTitle}>Produits populaires</h2>
          </div>
        </div>

        {loading ? (
          <div style={styles.loadingState}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>⚡</div>
            <p style={{ color: 'var(--muted)' }}>Chargement des produits…</p>
          </div>
        ) : products.length === 0 ? (
          <div style={styles.loadingState}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>📦</div>
            <p style={{ color: 'var(--muted)', marginBottom: 24 }}>Aucun produit en base. Ajoutez des données de démo !</p>
            <button style={styles.btnPrimary} onClick={handleSeed} disabled={seeding}>
              {seeding ? 'Chargement…' : '✦ Insérer les produits démo'}
            </button>
          </div>
        ) : (
          <div style={styles.productsGrid}>
            {products.map((p) => <ProductCard key={p._id} product={p} />)}
          </div>
        )}
      </section>

      {/* ── PROMO ── */}
      <div style={styles.promo}>
        <div style={styles.promoGlow} />
        <div>
          <div style={styles.sectionLabel}>✦ Offre limitée</div>
          <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 'clamp(1.8rem, 3vw, 2.6rem)', letterSpacing: '-0.02em', marginBottom: 16 }}>
            Jusqu'à <em style={{ color: 'var(--accent)', fontStyle: 'normal' }}>-40%</em> sur les smartphones
          </h2>
          <p style={{ color: 'var(--muted)', maxWidth: 400, lineHeight: 1.6, marginBottom: 32 }}>Profitez de nos meilleures offres sur une sélection de smartphones premium.</p>
          <button style={styles.btnPrimary} onClick={() => handleCategory('phone')}>Voir les offres</button>
        </div>
        <div style={{ fontSize: 100, opacity: 0.12, userSelect: 'none' }}>📱</div>
      </div>

      {/* ── FOOTER ── */}
      <footer style={styles.footer}>
        <div style={styles.footerGrid}>
          <div>
            <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '1.4rem' }}>
              TECH<span style={{ color: 'var(--accent)' }}>NOVA</span>
            </div>
            <p style={{ color: 'var(--muted)', fontSize: '0.9rem', lineHeight: 1.7, marginTop: 16, maxWidth: 280 }}>
              Votre destination premium pour l'électronique & les nouvelles technologies.
            </p>
          </div>
          {[['Boutique', ['Nouveautés', 'Meilleures ventes', 'Promotions']], ['Service', ['Livraison', 'Retours', 'Support']], ['Contact', ['contact@technova.shop', '+212 6 00 000 000', 'Marrakesh, Maroc']]].map(([title, links]) => (
            <div key={title}>
              <h4 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, marginBottom: 20 }}>{title}</h4>
              <ul style={{ listStyle: 'none' }}>
                {links.map(l => <li key={l} style={{ marginBottom: 12 }}><a href="#" style={{ color: 'var(--muted)', textDecoration: 'none', fontSize: '0.9rem' }}>{l}</a></li>)}
              </ul>
            </div>
          ))}
        </div>
        <div style={styles.footerBottom}>
          <p style={{ color: 'var(--muted)', fontSize: '0.85rem' }}>© 2025 TechNova. Tous droits réservés.</p>
          <p style={{ color: 'var(--muted)', fontSize: '0.85rem' }}>Politique de confidentialité · CGV</p>
        </div>
      </footer>
    </main>
  );
}

const styles = {
  hero: { minHeight: '100vh', display: 'grid', gridTemplateColumns: '1fr 1fr', alignItems: 'center', padding: '120px 48px 80px', gap: 48, position: 'relative', overflow: 'hidden' },
  heroGlow1: { position: 'absolute', top: -200, right: -200, width: 600, height: 600, background: 'radial-gradient(circle, rgba(232,255,0,0.08) 0%, transparent 70%)', pointerEvents: 'none' },
  heroGlow2: { position: 'absolute', bottom: -100, left: 200, width: 400, height: 400, background: 'radial-gradient(circle, rgba(0,212,255,0.06) 0%, transparent 70%)', pointerEvents: 'none' },
  heroText: { animation: 'fadeUp .8s ease both' },
  heroTag: { display: 'inline-block', background: 'rgba(232,255,0,0.1)', color: 'var(--accent)', padding: '6px 16px', borderRadius: 40, fontSize: '0.8rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 24, border: '1px solid rgba(232,255,0,0.2)' },
  h1: { fontFamily: 'Syne, sans-serif', fontSize: 'clamp(2.8rem, 5vw, 5rem)', fontWeight: 800, lineHeight: 1.0, letterSpacing: '-0.03em', marginBottom: 24 },
  heroSub: { color: 'var(--muted)', fontSize: '1.1rem', lineHeight: 1.7, maxWidth: 440, marginBottom: 40 },
  heroCta: { display: 'flex', gap: 16, flexWrap: 'wrap' },
  statsRow: { display: 'flex', gap: 40, marginTop: 60 },
  statNum: { fontFamily: 'Syne, sans-serif', fontSize: '1.8rem', fontWeight: 800 },
  statLabel: { color: 'var(--muted)', fontSize: '0.85rem' },
  heroVisual: { display: 'flex', justifyContent: 'center', alignItems: 'center' },
  showcase: { width: '100%', maxWidth: 420, background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 24, padding: 40, position: 'relative', overflow: 'hidden' },
  section: { padding: '100px 48px', background: 'var(--surface)' },
  sectionLabel: { color: 'var(--accent)', fontSize: '0.8rem', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 12 },
  sectionTitle: { fontFamily: 'Syne, sans-serif', fontSize: 'clamp(2rem, 3.5vw, 3rem)', fontWeight: 800, letterSpacing: '-0.02em', marginBottom: 48 },
  catGrid: { display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 16 },
  catCard: { background: 'var(--bg)', border: '1px solid var(--border)', borderRadius: 16, padding: '32px 24px', cursor: 'pointer', transition: 'all .2s', textAlign: 'center' },
  catActive: { borderColor: 'var(--accent)' },
  productsGrid: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 },
  loadingState: { textAlign: 'center', padding: '80px 0' },
  promo: { margin: '0 48px 80px', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 24, padding: 60, display: 'grid', gridTemplateColumns: '1fr auto', alignItems: 'center', gap: 40, position: 'relative', overflow: 'hidden' },
  promoGlow: { position: 'absolute', right: -80, top: -80, width: 300, height: 300, background: 'radial-gradient(circle, rgba(232,255,0,0.1), transparent 70%)', pointerEvents: 'none' },
  footer: { background: 'var(--surface)', borderTop: '1px solid var(--border)', padding: '60px 48px 32px' },
  footerGrid: { display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: 48, marginBottom: 48 },
  footerBottom: { borderTop: '1px solid var(--border)', paddingTop: 24, display: 'flex', justifyContent: 'space-between' },
  btnPrimary: { background: 'var(--accent)', color: '#000', padding: '14px 32px', borderRadius: 40, fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '0.95rem', cursor: 'pointer', border: 'none', textDecoration: 'none', display: 'inline-block' },
  btnGhost: { background: 'transparent', color: 'var(--text)', padding: '14px 32px', borderRadius: 40, fontFamily: 'DM Sans, sans-serif', fontWeight: 500, fontSize: '0.95rem', cursor: 'pointer', border: '1px solid var(--border)', textDecoration: 'none', display: 'inline-block' },
};
