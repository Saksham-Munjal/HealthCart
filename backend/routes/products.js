const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const { auth, adminAuth } = require('../middleware/Auth');

router.get( '/', async (req, res) => {
    try{
        const products = await Product.find().sort({ createdAt: -1 });
        res.json(products);
    }
    catch(err){
        res.status(500).json({ message: 'Server Error' });
    }
});

router.post( '/', auth, adminAuth, async (req, res) => {

    console.log("🟢 Product add request received");
    console.log("📦 Request body:", req.body);
    console.log("👤 User:", req.user);
    try{

        
        const product = new Product(req.body);
        await product.save();
        res.json({product , msg: 'Product added successfully' });
    }
    catch(err){
        res.status(500).json({ message: 'Server Error' });
    }
});

router.delete( '/:id', auth, adminAuth, async (req, res) => {
    try{
        const product = await Product.findByIdAndDelete(req.params.id);
        if(!product){
            return res.status(404).json({ message: 'Product not found' });
        }
        else{
            res.json({ msg: 'Product deleted successfully' });
        }
    }
        catch(err){
        res.status(500).json({ message: 'Server Error' });
    }
    });

    module.exports = router;