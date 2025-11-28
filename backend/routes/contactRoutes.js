const express = require('express');
const router = express.Router();
const Contact = require('../models/Contact');

router.post("/", async(req, res) => {
    try{
        const { name, email, message } = req.body;

        if(!name || !email || !message){
            return  res.status(400).json({ msg: 'All fields are required' });
        }
         const newMessage = new Contact({
      name,
      email,
      message
    });

    await newMessage.save();
        res.status(201).json({ msg: 'Message sent successfully' });
    }

    catch(err){
        console.error('Contact Error:', err);
        res.status(500).json({ msg: 'Server error' });
    }
});

router.get("/", async (req, res) => {
    const messages = await Contact.find().sort({ createdAt: -1 });
    res.json(messages);
});

module.exports = router;