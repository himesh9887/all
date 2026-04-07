const student = require("../model/schema");
const user = require("../model/schemalogin");

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");


// Add student data
const addstudent = async (req, res) => {
  try {
    const { name, lastname, rollnumber, contact, schoolname } = req.body;

    const newstudent = await student.create({
      name,
      lastname,
      rollnumber,
      contact,
      schoolname,
    });

    res.status(201).json(newstudent);
  } catch (error) {
    res.status(500).json({ message: "error" });
  }
};

// get all
const getstudent = async (req, res) => {
  try {
    const students = await student.find();
    res.status(200).json(students);
  } catch (error) {
    res.status(500).json({ message: "error" });
  }
};

// Search students
const searchstudent = async (req, res) => {
  try {
    const query = req.query.q?.trim();

    if (!query) {
      return res.status(400).json({ message: "Search query is required" });
    }

    const regex = new RegExp(escapeRegex(query), "i");
    const searchConditions = [
      { name: regex },
      { lastname: regex },
      { schoolname: regex },
    ];

    if (!Number.isNaN(Number(query))) {
      const numericQuery = Number(query);
      searchConditions.push({ rollnumber: numericQuery });
      searchConditions.push({ contact: numericQuery });
    }

    const students = await student.find({ $or: searchConditions });

    res.status(200).json({
      count: students.length,
      students,
    });
  } catch (error) {
    res.status(500).json({ message: "error" });
  }
};

// get student by id
const getstudentbyid = async (req, res) => {
  try {
    const studentdata = await student.findById(req.params.id);

    if (!studentdata) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.status(200).json(studentdata);
  } catch (error) {
    res.status(500).json({ message: "error"});
  }
};

// Update student data
const update = async (req, res) => {
  try {
    const updatedstudent = await student.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!updatedstudent) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.status(200).json(updatedstudent);
  } catch (error) {
    res.status(500).json({ message: "error" });
  }
};

// Delete student data
const deletestudent = async (req, res) => {
  try {
    const deletedstudent = await student.findByIdAndDelete(req.params.id);

    if (!deletedstudent) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.status(200).json({ message: "Student deleted" });
  } catch (error) {
    res.status(500).json({ message: "error" });
  }
};

// Register api
const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existinguser = await user.findOne({ email });
    if (existinguser) {
      return res.status(400).json({ message: "User exist" });
    }

    const newuser = await user.create({
      name,
      email,
      password,
    });

    res.status(201).json({
      message: "User registered ",
    
    });
  } catch (error) {
    res.status(500).json({ message: "error"});
  }
};

// Login api
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const userlogin = await user.findOne({ email });
    if (!userlogin || userlogin.password !== password) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    res.status(200).json({
      message: "Login successful",
    });
  } catch (error) {
    res.status(500).json({ message: "error" });
  }
};

// Logout api
const logout = async (req, res) => {
  try {
    res.status(200).json({ message: "Logout" });
  } catch (error) {
    res.status(500).json({ message: "error"});
  }
};

module.exports = {
  addstudent,
  getstudent,
  searchstudent,
  getstudentbyid,
  update,
  deletestudent,
  register,
  login,
  logout,
};
