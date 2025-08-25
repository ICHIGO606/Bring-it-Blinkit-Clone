
const mongoose = require('mongoose');
mongoose.connect("mongodb://localhost:27017/BringIt").then(() => {
    console.log("MongoDb Connect");
}).catch((err) => {
    console.log("Error in MongoDb Connection", err);
})
const userschema = mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true,
    },
    addTocart:{
        type:[
            {
                id:String,
                name: String,
                image: String,
                price: Number,
                mrp: Number,
                unit:Number
            }
        ],
        default: []
    },
})
const User = mongoose.model('User', userschema);
module.exports = User;