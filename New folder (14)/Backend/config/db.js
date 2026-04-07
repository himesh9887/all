const mongoose = require("mongoose");

const connect = async () => {
  try {
   mongoose.connect("mongodb://localhost:27017/a")
    console.log("Connected to database");
  } catch (error) {
    console.log("Db not connected:");
   
  }
};

module.exports = { connect };
