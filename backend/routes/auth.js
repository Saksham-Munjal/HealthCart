const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');  

// Register Route
router.post('/register', async (req, res) => {
  try {
    const { username, email,password, role } = req.body;

    if (!email) return res.status(400).json({ message: "Email is required" });
    if (!password || password.length < 6) {
      return res.status(400).json({ message: "Password must be at least 6 characters long" });
    }

     let emailExists = await User.findOne({ email });
    if (emailExists) {
      return res.status(400).json({ message: "Email already registered" });
    }

    // Check if user exists
    let user = await User.findOne({ username });
    if (user) {
      return res.status(400).json({ message: 'User  already exists' });
    }

    // Create user
    user = new User({ username,email, password, role: role || 'user' });
    await user.save();

    // Generate token
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '24h' });

    res.json({
      token,
      role: user.role,
      message: 'User  registered successfully'
    });
  } catch (error) {
    console.error('Register Error:', error.message);  // Debug log
    res.status(500).json({ message: 'Server error' });
  }
});

// Login Route
router.post('/login', async (req, res) => {
  try {
    const { identifier, password } = req.body;

    // Validation
    if (!identifier || !password) {
      return res.status(400).json({ message: 'Username/Email and password required' });
    }

    const isEmail = identifier.includes("@");
    const user = await User.findOne(isEmail ? { email: identifier } : { username: identifier });

    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    // Check password
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials' });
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
      email: user.email,
      message: 'Login successful'
    });
  } catch (error) {
    console.error('Login Error:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
});


router.post('/logout', (req, res) => {
  res.clearCookie('token', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax'
  });
  res.json({ message: 'Logged out successfully' });
});


router.post('/forgot-password', async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ message: "Email is required" });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "User is  not found with this email" });
    }
    const resetToken = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "15m" }
    );

    user.resetToken = resetToken;
    user.resetTokenExpire = Date.now() + 15 * 60 * 1000; // 15 minutes
    await user.save();
    console.log("PASSWORD RESET LINK:");
    console.log(`http://localhost:5173/reset-password/${resetToken}`);

    res.json({ message: "Password reset link sent to your email (simulated)" });

  } catch (error) {
    console.error("Forgot Password Error:", error.message);
    res.status(500).json({ message: "Server error" });
  }
});


router.post('/reset-password/:token', async(req,res) =>
{
  try{
    const resetToken = req.params.token;
    const {password} = req.body;
    
    if (!password || password.length < 6) {
      return res.status(400).json({ message: "Password must be at least 6 characters long" });
    }
    let decoded;
    try {
      decoded = jwt.verify(resetToken, process.env.JWT_SECRET);
    } catch (err) {
      return res.status(400).json({ message: "Invalid or expired token" });
    }
    
    const user = await User.findById(decoded.id);

    if (!user || user.resetToken !== resetToken || user.resetTokenExpire < Date.now()) {
      return res.status(400).json({ message: "Token expired or invalid" });
    }
    user.password = password;
    user.resetToken = undefined;
    user.resetTokenExpire = undefined;
    await user.save();
    
     res.json({ message: "Password reset successful" });

  } catch (error) {
    console.error("Reset Password Error:", error.message);
    res.status(500).json({ message: "Server error" });
  }
});
  

module.exports = router;  