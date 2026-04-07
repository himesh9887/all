const mongoose = require("mongoose");

const studentschema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    
    },
    lastname: {
      type: String,
      required: true,
     
    },
    rollnumber: {
      type: Number,
      required: true,
    },
    contact: {
      type: Number,
      required: true,
    },
    schoolname: {
      type: String,
      required: true,
    },
  },

);

const student = mongoose.model("student", studentschema);

module.exports = student;
