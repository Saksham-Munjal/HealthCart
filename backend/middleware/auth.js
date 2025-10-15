const jwt = require('jsonwebtoken');
const User = require('../models/User');

const auth = async (req, res, next) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    if (!token) return res.status(401).json({ msg: 'No token, authorization denied' });

    const decoded = jwt.verify(token, process.env.JWT_SECRET);  // Key line – Secret match?
    const user = await User.findById(decoded.id);
    if (!user) return res.status(401).json({ msg: 'Token is not valid' });

    req.user = user;
    next();
  } catch (error) {
    console.error('Auth Error:', error.message);  // Add this for logs
    res.status(401).json({ msg: 'Token is not valid', error: error.message });
  }
};

const adminAuth = (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ msg: 'Admin access required' });
  }
  next();
};

module.exports = { auth, adminAuth };