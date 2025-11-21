const mongoose = require('mongoose');

const quoteSchema = new mongoose.Schema({
    name : { type: String, required: true },
    email : { type: String, required: true },
    company : { type: String },
    quantity : { type: Number, required: true },
    message : { type: String },
    phone : {type: Number},
    product:{
        _id: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true},
         name: { type: String, required: true },
        price: Number, 
        image: String,
        description: String,
    },
    status:{
        type: String,
        enum: ['pending', 'approved'],
        default: 'pending'}
},
     { timestamps: true });


module.exports = mongoose.model('Quote', quoteSchema);
