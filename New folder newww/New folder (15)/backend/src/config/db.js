const mongoose = require('mongoose')

const connect = () => {
    mongoose.connect("mongodb://localhost:27017/office").then(() => {
        console.log("MongoDB Connected");
    }).catch(() => {
        console.log("MongoDB not Connected");
    })
}

module.exports = { connect }; 