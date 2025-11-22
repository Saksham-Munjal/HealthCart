const express = require('express');
const router = express.Router();
const { auth,adminAuth} = require('../middleware/Auth');
const Quote = require('../models/Quote');
const transporter = require("../utils/mailer");

router.post('/', auth, async (req, res) => {
    try{
        console.log('Received Quote Request:', req.body);

        const isBulk = req.body.type === "bulk";
        
        if(isBulk && req.body.products){
            req.body.products = req.body.products.map(p => ({
                _id : p.productId,
                name: p.name,
                quantity: p.quantity
            }));
        }
         if (!isBulk && req.body.product) {
            req.body.products = [{
                _id: req.body.product._id,
                name: req.body.product.name,
                quantity: req.body.quantity
            }];
            delete req.body.product;
            delete req.body.quantity;
        }
        const quote = new Quote(req.body);
        await quote.save();

        let emailHTML = "";

        if(isBulk){
            const productsListHtml = (req.body.products || []).map(p => {
                return `<li>${p.name || "N/A"} — Qty: ${p.quantity || "N/A"}</li>`;
           }).join("");
            emailHTML = `
        <h2>Hi ${req.body.name},</h2>
        <p>Your <strong>bulk order request</strong> has been received successfully.</p>

        <h3>Bulk Order Details:</h3>
        <p><strong>Company:</strong> ${req.body.company || "N/A"}</p>
        <p><strong>Quantity:</strong> ${req.body.quantity}</p>
        <p><strong>Phone:</strong> ${req.body.phone || "N/A"}</p>
        <p><strong>Message:</strong> ${req.body.message || "No message provided"}</p>

        <h4>Products:</h4>
    <ul>
      ${productsListHtml || "<li>No products provided</li>"}
    </ul>

        <br/>
        <p>Our team will contact you soon with pricing & order confirmation.</p>
        <p>Regards,<br/>HealthyWeb Team</p>
      `;
        }else{
             const productName =
        typeof req.body.product === "string"
          ? req.body.product
          : req.body.product?.name || "N/A";

      emailHTML = `
        <h2>Hi ${req.body.name},</h2>
        <p>Your <strong>quote request</strong> has been received successfully.</p>

        <h3>Quote Details:</h3>
        <p><strong>Product:</strong> ${productName}</p>
        <p><strong>Quantity:</strong> ${req.body.quantity}</p>
        <p><strong>Message:</strong> ${req.body.message || "No message provided"}</p>

        <br/>
        <p>Our team will contact you soon.</p>
        <p>Regards,<br/>HealthyWeb Team</p>
      `;
        }

        await transporter.sendMail({
            from: "HealthyWeb <munjalsaksham18@gmail.com>",
            to: req.body.email, 
            subject: isBulk ? "Bulk Order Request Received" : "Quote Request Received",
            html: emailHTML,
        });

        res.json({ quote, msg: 'Quote request submitted & email sent successfully' });
    }
    catch(err){
      console.error("Error creating quote:", err);
    return res.status(err.statusCode || 500).json({
        message: err.message || 'Server Error',
        stack: err.stack
    });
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
