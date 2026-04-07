const mongoose = require("mongoose");

const connect = () => {
  mongoose
    .connect("mongodb://localhost:27017/product")
    .then(() => {
      console.log("mongodb connected");
    })
    .catch(() => {
      console.log("mongodb not connected");
    });
};

module.exports = { connect };
