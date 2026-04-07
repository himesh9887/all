const mongoose = require('mongoose');

const schema = new mongoose.Schema({
    name:{
        type : String,
        required : true
    },
    email:{
        type : String,
        required : true,
        unique : true
    },
    company:{
        type : String,
        required : true

    },
   address: {
        city: {
            type: String,
            required: true
        },
        state: {
            type: String,
            required: true
        }
    }
    
})

const User = mongoose.model("User", schema);

module.exports = { User };  