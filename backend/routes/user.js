const express = require('express');
const router = express.Router();
const User = require('../models/User');
const { auth,adminAuth } = require('../middleware/Auth');

router.get('/', auth, adminAuth, async (req, res) => {
    try{
        const users = await User.find({} ,"-password").sort({ createdAt: -1 });
        res.json(users);
    }
    catch(err){
        console.error("❌ Error fetching users:", err);
        res.status(500).json({ message: 'Server Error' });
    }
});

router.delete('/:id', auth, adminAuth, async (req, res) => {
    try{
        const user = await User.findByIdAndDelete(req.params.id);
        if(!user){
            return  res.status(404).json({ message: 'User not found' });
        }
        else{
            res.json({ msg: 'User deleted successfully' });
        }   
    }catch(err){
        console.error("❌ Error deleting user:", err);
        res.status(500).json({ message: 'Server Error' });
    }
    });

    router.put('/promote/:id', auth, adminAuth, async (req, res) => {
        try{
            
            const user = await User.findById(req.params.id);
            if(!user){
                return res.status(404).json({ message: 'User not found' });
            }   
            user.role = user.role === 'admin' ? 'user' : 'admin';
            await user.save();
            res.json({msg: `User role updated to ${user.role}`, user});
        }catch(err){
            console.error("❌ Error updating user role:", err);
            res.status(500).json({ message: 'Server Error' });
        }   
        });

module.exports = router;