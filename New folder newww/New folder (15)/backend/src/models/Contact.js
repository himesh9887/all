const mongoose = require("mongoose");

const contact = mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    address: {
        type: {
            city: { type: String, required: true },
            state: { type: String, required: true }
        },
        required: true,
        default: {}
    },
    company: {
        type: String,
        required: true
    },
})

const contactProfile = mongoose.model("contactProfile", contact);

module.exports = { contactProfile }