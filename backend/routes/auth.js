const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');  
const transporter = require("../utils/mailer");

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
    const otp = Math.floor(100000 + Math.random() * 900000);

    user.otp = otp;
    user.otpExpire = Date.now() + 10 * 60 * 1000;
    await user.save();
    
    
    await transporter.sendMail({
      from: "HealthyCart <saksham244001@gmail.com>",
      to: email,
      subject: "Password Reset OTP",
      text: `Your OTP is: ${otp}`,
      html: `<h2>Your OTP: <b>${otp}</b></h2><p>Valid for 10 minutes.</p>`
    });

    res.json({ message: "OTP sent successfully" });

    } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server Error" });
  }
});


router.post('/verify-otp', async(req,res) =>
{
  try{
    const{email , otp } = req.body;
    
    const user = await User.findOne({email});
    if (!user) return res.status(400).json({ message: "User not found" });

    
    if (user.otp !== otp) {
      return res.status(400).json({ message: "Invalid OTP" });
    }

    if (user.otpExpire < Date.now()) {
      return res.status(400).json({ message: "OTP expired" });
    }
    user.otp=null;
    await user.save();
    
     
    res.json({ message: "OTP Verified" });
  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
});

router.post("/reset-password", async(req , res) => {
  try{
    console.log("Reset Password Request Body:", req.body); // Debug log 
    const {email,newPassword} = req.body;

    if(newPassword.length <6){
      return res.status(400).json({message: "Password must be 6 characters long" })
    }
    const user= await User.findOne({email});
    if(!user){
      return res.status(400).json({message : "User not found"});
    }
    user.password = newPassword;
    await user.save();
    
    res.json({message: "Password reset successful"});
  }
  catch(error){
    res.status(500).json({message: "Server error"});
  }
});
  

module.exports = router;  