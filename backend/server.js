const express = require('express');
const cors = require('cors');
require('dotenv').config();
const mongoose = require('mongoose');
const cookieParser=require('cookie-parser');

const app = express();


app.use(cors({ origin: 'http://localhost:5173',
  credentials: true 
}));


app.use(express.json({ limit: '50mb' })); 
app.use(cookieParser()); 
app.use(express.urlencoded({ extended: true, limit: '50mb' }));  


mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB Connected'))
  .catch(err => console.log('MongoDB Error:', err.message));

// 4. Routes (AFTER Middleware!)
app.use('/api/auth', require('./routes/auth'));
app.use('/api/products', require('./routes/products'));
app.use('/api/orders', require('./routes/orders'));
app.use('/api/users', require('./routes/user'));
app.use('/api/quotes', require('./routes/quoteRoutes'));
app.use('/api/contact', require('./routes/contactRoutes'));

app.get('/', (req, res) => res.json({ message: 'HealthCart Backend Running! 🚀' }));

// Error handler (Global)
app.use((err, req, res, next) => {
  console.error('Global Error:', err);
  res.status(500).json({ msg: 'Server error' });
});

// Listen
const PORT = process.env.PORT || 8080;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));