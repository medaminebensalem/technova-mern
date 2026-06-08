const express = require('express');
const router = express.Router();
const {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  seedDemoProducts,
} = require('../controllers/productsController');

// GET /api/products — all products, with optional ?category= filter
router.get('/', getProducts);

// GET /api/products/:id
router.get('/:id', getProductById);

// POST /api/products — create
router.post('/', createProduct);

// PUT /api/products/:id — update
router.put('/:id', updateProduct);

// DELETE /api/products/:id
router.delete('/:id', deleteProduct);

// POST /api/products/seed — seed demo data
router.post('/seed/demo', seedDemoProducts);

module.exports = router;
