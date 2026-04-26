const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    brand: { type: String, required: true },
    description: { type: String, default: '' },
    price: { type: Number, required: true, min: 0 },
    oldPrice: { type: Number, default: null },
    icon: { type: String, default: '📦' },
    category: {
      type: String,
      enum: ['laptop', 'phone', 'audio', 'accessory'],
      required: true,
    },
    badge: {
      type: String,
      enum: ['new', 'sale', null],
      default: null,
    },
    stock: { type: Number, default: 0 },
    rating: { type: Number, default: 5, min: 0, max: 5 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Product', productSchema);
