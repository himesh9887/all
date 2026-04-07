const { Login } = require("../models/loginSchema");
const { User } = require("../models/schema");
const jwt = require('jsonwebtoken')
const bcrypt = require('bcrypt');
const { contactProfile } = require("../models/Contact");



const add = async (req, res) => {
  try {
    const { name, salary, email, company } = await req.body;

    const addedData = await User.create({
      name,
      salary,
      email,
      company,
    });

    res
      .status(200)
      .json({ message: "Employee data added successfully", addedData });
  } catch (error) {
    res.status(500).json({ message: "Error adding employee data", error });
  }
};


const get = async (req, res) => {
  try {
    const data = await User.find({});

    res
      .status(200)
      .json({ message: "Employee data retrieved successfully", data });
  } catch (error) {
    res.status(500).json({ message: "Error retrieving employee data", error });
  }
};


const getOne = async (req, res) => {
  try {
    const { id } = req.params;
    const data = await User.findById(id);

    if (!data) {
      return res.status(404).json({ message: "Employee not found" });
    }

    res
      .status(200)
      .json({ message: "Employee retrieved successfully", data });
  } catch (error) {
    res.status(500).json({ message: "Error retrieving employee data", error });
  }
};


const update = async (req, res) => {
  try {
    const { id } = req.params;

    const updatedData = await User.findByIdAndUpdate(
      id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedData) {
      return res.status(404).json({
        message: "Employee not found"
      });
    }

    res.status(200).json({
      message: "Employee updated successfully",
      data: updatedData
    });

  } catch (error) {
    console.log("Update Error:", error);
    res.status(500).json({
      message: "Error updating employee data",
      error: error.message
    });
  }
};



const del = async (req, res) => {
  try {
    const { id } = req.params.id;

    const deletedData = await User.findOneAndDelete(id);

    if (!deletedData) {
      return res.status(404).json({ message: "Employee not found" });
    }

    res.status(200).json({ message: "Employee deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting employee data", error });
  }
};


const Register = async (req, res) => {
  try {
    const { name, password, Email } = req.body;

    const hashpassword = await bcrypt.hash(password, 13)

    const user = await Login.create({
      name,
      password: hashpassword,
      Email
    });

    const token = jwt.sign({ id: user._id }, "mayant", { expiresIn: "1h" })

    res.status(200).json({
      message: "Login data added successfully",
      token, user
    });

  } catch (error) {
    res.status(500).json({
      message: "Error adding Login data",
      error: error.message
    });
  }
};


const LoginUser = async (req, res) => {
  try {
    const { Email, password } = req.body;

    const user = await Login.findOne({ Email });

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    const valid = await bcrypt.compare(password, user.password)

    if (!valid) {
      return res.status(400).json({
        message: "Invalid password"
      });
    }

    res.status(200).json({
      message: "Login successful",
      data: user
    });

  } catch (error) {
    res.status(500).json({
      message: "Login error",
      error: error.message
    });
  }
};


const LogoutUser = async (req, res) => {
  try {

    Login.findOneAndUpdate({ token: null })

    res.status(200).json({
      message: "Logout successful"
    });

  } catch (error) {
    res.status(500).json({
      message: "Logout error",
      error: error.message
    });
  }
};




const add_1 = async (req, res) => {
  try {
    const { name, email, address, company } = await req.body;

    const addedData = await contactProfile.create({
      name,
      email,
      address,
      company,
    });

    res
      .status(200)
      .json({ message: "Employee data added successfully", addedData });
  } catch (error) {
    res.status(500).json({ message: "Error adding employee data", error });
  }
};


const get_1 = async (req, res) => {
  try {
    const data = await contactProfile.find({});

    res
      .status(200)
      .json({ message: "Employee data retrieved successfully", data });
  } catch (error) {
    res.status(500).json({ message: "Error retrieving employee data", error });
  }
};


const update_1 = async (req, res) => {
  try {
    const { id } = req.params;

    const updatedData = await contactProfile.findByIdAndUpdate(
      id,
      req.body,
      // { new: true, runValidators: true }
    );

    if (!updatedData) {
      return res.status(404).json({
        message: "Employee not found"
      });
    }

    res.status(200).json({
      message: "Employee updated successfully",
      data: updatedData
    });

  } catch (error) {
    console.log("Update Error:", error);
    res.status(500).json({
      message: "Error updating employee data",
      error: error.message
    });
  }
};



const del_1 = async (req, res) => {
  try {
    const { id } = req.params.id;

    const deletedData = await contactProfile.findOneAndDelete(id);

    if (!deletedData) {
      return res.status(404).json({ message: "Employee not found" });
    }

    res.status(200).json({ message: "Employee deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting employee data", error });
  }
};



const SearchProduct = async (req, res) => {
  try {
    const { query } = req.query;
    const results = await contactProfile.find({
      $or: [
        { name: { $regex: query, $options: 'i' } },
        { email: { $regex: query, $options: 'i' } },
        { company: { $regex: query, $options: 'i' } },
        { 'address.city': { $regex: query, $options: 'i' } },
        { 'address.state': { $regex: query, $options: 'i' } } 
  
      ]
    });

    res.status(200).json({ message: "Search results retrieved successfully", data: results });
  } catch (error) {
    res.status(500).json({ message: "Error retrieving search results", error });
  }}






module.exports = {
  add,
  get,
  getOne,
  update,
  del,
  Register,
  LoginUser,
  LogoutUser,
  add_1,
  get_1,
  update_1,
  del_1,
  SearchProduct

};
