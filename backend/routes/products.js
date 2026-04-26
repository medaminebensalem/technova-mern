const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// GET /api/products — all products, with optional ?category= filter
router.get('/', async (req, res) => {
  try {
    const filter = {};
    if (req.query.category) filter.category = req.query.category;
    const products = await Product.find(filter).sort({ createdAt: -1 });
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/products/:id
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Produit non trouvé' });
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/products — create
router.post('/', async (req, res) => {
  try {
    const product = new Product(req.body);
    await product.save();
    res.status(201).json(product);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PUT /api/products/:id — update
router.put('/:id', async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!product) return res.status(404).json({ message: 'Produit non trouvé' });
    res.json(product);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE /api/products/:id
router.delete('/:id', async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: 'Produit supprimé' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/products/seed — seed demo data
router.post('/seed/demo', async (req, res) => {
  try {
    await Product.deleteMany({});
    const demo = [
      { name: 'MacBook Air M3', brand: 'Apple', price: 1299, icon: '💻', category: 'laptop', badge: 'new', stock: 10, description: '13" · Apple M3 · 8 Go RAM · 256 Go SSD', rating: 5 },
      { name: 'iPhone 16 Pro', brand: 'Apple', price: 1199, oldPrice: 1399, icon: '📱', category: 'phone', badge: 'sale', stock: 25, description: '6.1" · A18 Pro · 256 Go', rating: 5 },
      { name: 'Sony WH-1000XM5', brand: 'Sony', price: 349, oldPrice: 399, icon: '🎧', category: 'audio', badge: 'sale', stock: 15, description: 'Réduction de bruit · 30h autonomie', rating: 4 },
      { name: 'Samsung Galaxy S25', brand: 'Samsung', price: 899, icon: '📱', category: 'phone', badge: 'new', stock: 30, description: '6.2" · Snapdragon 8 Elite · 128 Go', rating: 5 },
      { name: 'Dell XPS 15', brand: 'Dell', price: 1699, icon: '💻', category: 'laptop', badge: null, stock: 8, description: '15" · Intel i9 · 32 Go RAM · 1 To SSD', rating: 4 },
      { name: 'Logitech MX Keys', brand: 'Logitech', price: 109, oldPrice: 129, icon: '⌨️', category: 'accessory', badge: 'sale', stock: 50, description: 'Clavier sans fil · Rétroéclairage intelligent', rating: 5 },
      { name: 'iPad Pro M4', brand: 'Apple', price: 1099, icon: '📱', category: 'phone', badge: 'new', stock: 12, description: '11" · Apple M4 · 256 Go · Wi-Fi', rating: 5 },
      { name: 'AirPods Pro 3', brand: 'Apple', price: 279, icon: '🎧', category: 'audio', badge: null, stock: 40, description: 'ANC · Audio spatial · Boîtier MagSafe', rating: 4 },
      { name: 'Razer DeathAdder V3', brand: 'Razer', price: 79, oldPrice: 99, icon: '🖱️', category: 'accessory', badge: 'sale', stock: 60, description: 'Souris gaming · 30 000 DPI · Ultra-légère', rating: 5 },
    ];
    const inserted = await Product.insertMany(demo);
    res.json({ message: `${inserted.length} produits insérés`, products: inserted });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
