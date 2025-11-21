const express = require('express');
const router = express.Router();
const { auth,adminAuth} = require('../middleware/Auth');
const Quote = require('../models/Quote');
const transporter = require("../utils/mailer");

router.post('/', auth, async (req, res) => {
    try{
        console.log('Received Quote Request:', req.body);

        const quote = new Quote(req.body);
        await quote.save();

        await transporter.sendMail({
            from: "HealthyWeb <munjalsaksham18@gmail.com>",
            to: req.body.email, 
            subject: "Quote Request Received",
            html: `
                <h2>Hi ${req.body.name},</h2>
                <p>Your quote request has been received successfully.</p>

                <h3>Quote Details:</h3>
                <p><strong>Product:</strong> ${req.body.product?.name}</p>
                <p><strong>Quantity:</strong> ${req.body.quantity}</p>
                <p><strong>Message:</strong> ${req.body.message}</p>

                <br/>
                <p>Our team will contact you soon.</p>
                <p>Regards,<br/>HealthyWeb Team</p>
            `
        });

        res.json({ quote, msg: 'Quote request submitted & email sent successfully' });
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
