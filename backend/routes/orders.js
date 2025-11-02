const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const { auth} = require('../middleware/Auth');
const User = require('../models/User');


const orders = [
  { id: 1, customerName: "Alice", date: "2025-11-02", total: 120.5, status: "Delivered" },
  { id: 2, customerName: "Bob", date: "2025-11-01", total: 89.9, status: "Pending" },
  { id: 3, customerName: "Charlie", date: "2025-10-30", total: 45.0, status: "Cancelled" },
];

router.post('/', auth, async (req, res) => {
    try{
        const {items ,total} = req.body;
        const order = new Order({
            userId : req.user._id,
            items,
            total,
        });
        await order.save();
        res.json({ order, msg: 'Order placed successfully' });
    }catch(err){
        res.status(500).json({ message: 'Server Error' });
    }
});


router.get('/', auth, async (req, res) => {

    try{
         console.log("📦 Fetching orders for:", req.user?.email, "Role:", req.user?.role);

        let orders;
        if(req.user.role === 'admin'){
       orders = await Order.find().populate('userId', 'name email').sort({ createdAt: -1 });}
         else{
             orders = await Order.find({ userId: req.user._id }).sort({ createdAt: -1 });
         }
        res.json(orders);
    }
    catch(err){
         console.error("❌ Error fetching orders:", err);
        res.status(500).json({ message: 'Server Error',error: err.message });
    }
});

module.exports = router;