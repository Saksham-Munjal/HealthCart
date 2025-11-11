const express = require('express');
const router = express.Router();
const { auth,adminAuth} = require('../middleware/Auth');
const Quote = require('../models/Quote');

router.post('/', auth, async (req, res) => {
    try{
        console.log('Received Quote Request:', req.body);
        console.log('Quote Request Body:', req.body);   
        console.log('User ID from Auth Middleware:', req.user.id);


        const quote = new Quote(req.body);
        await quote.save();
        res.json({ quote, msg: 'Quote request submitted successfully' });
    }
    catch(err){
        res.status(500).json({ message: 'Server Error' });
    }
});

router.get('/', auth, async (req, res) => {
    const quotes = await Quote.find().sort({ createdAt: -1 });
    res.json(quotes);
});

router.put('/:id/status', auth, adminAuth, async (req, res) => {
    try {
        const { status } = req.body;
        if (!['pending', 'approved', ].includes(status)) {
      return res.status(400).json({ message: 'Invalid status value' });
    }
        const quote = await Quote.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true }
        );
        if (!quote) {
            return res.status(404).json({ message: 'Quote not found' });
        }
        res.json({ quote, msg: 'Quote status updated to ${status}' });
    } catch (err) {
        res.status(500).json({ message: 'Server Error' });
    }   
});

router.delete('/:id',auth,adminAuth,async(req,res) =>{
    try{
        const quote = await Quote.findByIdAndDelete(req.params.id);
        if(!quote){
            return res.status(404).json({ message : 'Quote Not Found'});
        }
        res.json({ msg: 'Quote Deleted Successfully'})
    }
    catch(err){
        console.error('Error Deleting Quote ', err.message)
        res.status(500).json({message: 'Server Error', error: err.message})
    }
});

module.exports = router;    
