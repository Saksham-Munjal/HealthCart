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

router.put('/:id/status', auth, async (req, res) => {
    try{
        const { status } = req.body;
        const validStatuses = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'];

        if(!validStatuses.includes(status)){
            return res.status(400).json({ message: 'Invalid status value' });
        }
        const order = await Order.findById(req.params.id);
        if(!order){
            return res.status(404).json({ message: 'Order not found' });
        }
        order.status = status;
        await order.save();
        res.json({  msg: `Order status updated to ${status}`, order });
    }catch(err){
        res.status(500).json({ message: 'Server Error' });
    }
});

router.put('/:id/cancel', auth, async (req, res) => {
    try{
        const order = await Order.findOne({ _id: req.params.id, userId: req.user._id });
        if(!order){
            return res.status(404).json({ message: 'Order not found' });
        }
       if(order.status!=='pending' ){
            return res.status(400).json({ message: 'Only pending orders can be cancelled' });
        }
        order.status = 'cancelled';
        await order.save();
        res.json({ msg: 'Order cancelled successfully', order });
    }catch(err){
        res.status(500).json({ message: 'Server Error' });
       }
    });
        

module.exports = router;