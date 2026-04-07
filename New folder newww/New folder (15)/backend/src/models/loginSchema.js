const mongoose = require("mongoose")

const Register = mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    password: {

        type: String,
        required: true
    },
    Email: {
        type: String,
        required: true,
        unique: true
    },

})
const Login = mongoose.model("Login", Register)
module.exports = { Login }