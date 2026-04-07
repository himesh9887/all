const mongoose = require('mongoose');

const authschema = mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    }
});

const auth = mongoose.model("auth", authschema);
module.exports = { auth };
