const express = require('express');
const router = express.Router();
const {
  getProducts,
  getProductById,
  getProductsByCategory,
  createProduct,
  updateProduct,
  deleteProduct,
  seedDemoProducts,
} = require('../controllers/productsController');
module.exports = router;
