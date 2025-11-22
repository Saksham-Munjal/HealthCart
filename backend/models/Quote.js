const mongoose = require('mongoose');

const quoteSchema = new mongoose.Schema({
    name : { type: String, required: true },
    email : { type: String, required: true },
    company : { type: String },
    message : { type: String },
    phone : {type: Number},

    products:[
        {
        _id: { type: mongoose.Schema.Types.ObjectId, 
            ref: 'Product', 
            required: true
        },
         name: { type: String , required: true},
         quantity: { type: Number, required : true},
    },
],


    status:{
        type: String,
        enum: ['pending', 'approved'],
        default: 'pending'
    }
},
     { timestamps: true }
    );


module.exports = mongoose.model('Quote', quoteSchema);
