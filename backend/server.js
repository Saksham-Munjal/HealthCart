const express = require('express');
const cors = require('cors');
require('dotenv').config();
const mongoose = require('mongoose');

const app = express();

// 1. CORS (First)
app.use(cors({ origin: 'http://localhost:5173' }));

// 2. Body Parsers (CRITICAL: Before everything else!)
app.use(express.json({ limit: '50mb' }));  // JSON parse (extended for objects)
app.use(express.urlencoded({ extended: true, limit: '50mb' }));  // Form data

// 3. Debug Middleware (Temporary: Log headers & body)
app.use((req, res, next) => {
  console.log('🔍 Request Method:', req.method);
  console.log('🔍 Request Path:', req.path);
  console.log('🔍 Content-Type Header:', req.headers['content-type']);  // Key: Header check
  console.log('📥 Raw Body (Before Parse):', req.body);  // Should be object after json()
  next();
});

// MongoDB Connect
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB Connected'))
  .catch(err => console.log('MongoDB Error:', err.message));

// 4. Routes (AFTER Middleware!)
app.use('/api/auth', require('./routes/auth'));
app.use('/api/products', require('./routes/products'));
app.use('/api/orders', require('./routes/orders'));

// Health check
app.get('/', (req, res) => res.json({ message: 'HealthCart Backend Running! 🚀' }));

// Error handler (Global)
app.use((err, req, res, next) => {
  console.error('Global Error:', err);
  res.status(500).json({ msg: 'Server error' });
});

// Listen
const PORT = process.env.PORT || 8080;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));