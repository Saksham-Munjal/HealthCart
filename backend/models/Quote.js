const mongoose = require('mongoose');

const quoteSchema = new mongoose.Schema({
    name : { type: String, required: true },
    email : { type: String, required: true },
    company : { type: String },
    quantity : { type: Number, required: true },
    message : { type: String },
    product:{
        name: { type: String, required: true },
        price: Number, 
        image: String,
        productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true}
    },
    status:{
        type: String,
        enum: ['pending', 'replied'],
        default: 'pending'}
},
     { timestamps: true });


module.exports = mongoose.model('Quote', quoteSchema);
