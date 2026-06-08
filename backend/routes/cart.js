const express = require('express');
const router = express.Router();
const {
  getCartBySessionId,
  addToCart,
  updateCartItemQty,
  removeCartItem,
  clearCart,
} = require('../controllers/cartController');

// GET /api/cart/:sessionId
router.get('/:sessionId', getCartBySessionId);

// POST /api/cart/:sessionId/add
router.post('/:sessionId/add', addToCart);

// PUT /api/cart/:sessionId/item/:productId — update qty
router.put('/:sessionId/item/:productId', updateCartItemQty);

// DELETE /api/cart/:sessionId/item/:productId
router.delete('/:sessionId/item/:productId', removeCartItem);

// DELETE /api/cart/:sessionId — clear
router.delete('/:sessionId', clearCart);

module.exports = router;
