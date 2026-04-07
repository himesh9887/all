const { add } = require("../models/schema");
const { auth } = require("../models/auth");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");

const addProduct = async (req, res) => {
  try {
    const { name, price, description, category } = await req.body;

    const adddata = await add.create({
      name,
      price,
      description,
      category,
    });

    res
      .status(200)
      .json({ message: "Product added successfully", product: adddata });
  } catch (error) {
    res.status(500).json({ message: "Error adding product", error });
  }
};

const getAllProducts = async (req, res) => {
  try {
    const products = await add.find({});
    res
      .status(200)
      .json({ message: "Products retrieved successfully", products });
  } catch (error) {
    res.status(500).json({ message: "Error retrieving products", error });
  }
};

const getProductById = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await add.findById(id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res
      .status(200)
      .json({ message: "Product retrieved successfully", product });
  } catch (error) {
    res.status(500).json({ message: "Error retrieving product", error });
  }
};

const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, price, description, category } = req.body;

    const updatedProduct = await add.findByIdAndUpdate(
      id,
      { name, price, description, category },
      { new: true },
    );

    if (!updatedProduct) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json({
      message: "Product updated successfully",
      product: updatedProduct,
    });
  } catch (error) {
    res.status(500).json({ message: "Error updating product", error });
  }
};

const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedProduct = await add.findByIdAndDelete(id);

    if (!deletedProduct) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json({ message: "Product deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting product", error });
  }
};

const searchProducts = async (req, res) => {
  try {
    const { search } = req.query;
    if (!search) {
      const products = await add.find({});
      return res.status(200).json({ message: "All products retrieved", products });
    }
    const searchRegex = new RegExp(search, 'i');
    const products = await add.find({
      $or: [
        { name: { $regex: searchRegex } },
        { description: { $regex: searchRegex } },
        { category: { $regex: searchRegex } }
      ]
    });
    res.status(200).json({ message: "Products found", products });
  } catch (error) {
    res.status(500).json({ message: "Error searching products", error });
  }
};

const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(422).json({ message: "Please fill all required fields." });
    }

    const saltValue = 10;
    const hashedPassword = await bcrypt.hash(password, saltValue);

    const user = await auth.create({
      name,
      email,
      password: hashedPassword,
    });

    const token = jwt.sign({ id: user._id }, "secret_key", { expiresIn: "1d" });

    res.status(201).json({ message: "User registered successfully", user, token });
  } catch (error) {
    res.status(500).json({ message: "Registration error", error: error.message });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await auth.findOne({ email });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const validPassword = await bcrypt.compare(password, user.password);

    if (!validPassword) {
      return res.status(401).json({ message: "Invalid password" });
    }

    const token = jwt.sign({ id: user._id }, "secret_key", { expiresIn: "1d" });

    res.status(200).json({ message: "Login successful", token });
  } catch (error) {
    res.status(500).json({ message: "Login error", error: error.message });
  }
};

const logout = async (req, res) => {
  try {
    // Simple logout - clear token client-side, server stateless
    res.status(200).json({ message: "Logout successful" });
  } catch (error) {
    res.status(500).json({ message: "Logout error", error: error.message });
  }
};

module.exports = {
  addProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
  searchProducts,
  register,
  login,
  logout
};
