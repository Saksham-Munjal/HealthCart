const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');  // Path to User model

// Register Route
router.post('/register', async (req, res) => {
  try {
    const { username, password, role } = req.body;

    // Validation
    if (!username || !password) {
      return res.status(400).json({ msg: 'Username and password required' });
    }

    // Check if user exists
    let user = await User.findOne({ username });
    if (user) {
      return res.status(400).json({ msg: 'User  already exists' });
    }

    // Create user
    user = new User({ username, password, role: role || 'user' });
    await user.save();

    // Generate token
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '24h' });

    res.json({
      token,
      role: user.role,
      msg: 'User  registered successfully'
    });
  } catch (error) {
    console.error('Register Error:', error.message);  // Debug log
    res.status(500).json({ msg: 'Server error' });
  }
});

// Login Route
router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;

    // Validation
    if (!username || !password) {
      return res.status(400).json({ msg: 'Username and password required' });
    }

    // Find user
    const user = await User.findOne({ username });
    if (!user) {
      return res.status(400).json({ msg: 'Invalid credentials' });
    }

    // Check password
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(400).json({ msg: 'Invalid credentials' });
    }

    // Generate token
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '24h' });

    res.cookie('token', token, { 
      httpOnly: true,
       secure: process.env.NODE_ENV === 'production',
      sameSite:'lax',
      maxAge: 7 * 24 * 60 * 60 * 1000,
     });

    res.json({
      role: user.role,
      username: user.username, 
      msg: 'Login successful'
    });
  } catch (error) {
    console.error('Login Error:', error.message);
    res.status(500).json({ msg: 'Server error' });
  }
});


router.post('/logout', (req, res) => {
  res.clearCookie('token', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax'
  });
  res.json({ msg: 'Logged out successfully' });
});


module.exports = router;  