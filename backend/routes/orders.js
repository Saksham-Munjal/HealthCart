const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const { auth} = require('../middleware/Auth');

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
        const orders = await Order.find({ userId: req.user._id }).sort({ createdAt: -1 });
        res.json(orders);
    }
    catch(err){
        res.status(500).json({ message: 'Server Error' });
    }
});

module.exports = router;