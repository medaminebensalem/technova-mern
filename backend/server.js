const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const productRoutes = require('./routes/products');
const cartRoutes = require('./routes/cart');
const reportBug = require('./utils/bugReporter');

const app = express();

// ── Middleware ──
app.use(cors({
  origin: process.env.CLIENT_URL || '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
}));
app.use(express.json());

// ── Routes ──
app.use('/api/products', productRoutes);
app.use('/api/cart', cartRoutes);

app.get('/', (req, res) => res.json({ message: '🚀 TechNova API is running' }));


// Global error handler — toujours en dernier
app.use(async (err, req, res, next) => {
  await reportBug(err, req);
  res.status(500).json({ message: 'Internal Server Error' });
});
// ── MongoDB Connection ──
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log('✅ MongoDB connected');
    app.listen(process.env.PORT || 5000, () =>
      console.log(`🚀 Server running on port ${process.env.PORT || 5000}`)
    );
  })
  .catch((err) => console.error('❌ MongoDB error:', err));
