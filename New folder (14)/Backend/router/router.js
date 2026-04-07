const express = require("express");
const {
  addstudent,
  getstudent,
  searchstudent,
  getstudentbyid,
  update,
  deletestudent,
  register,
  login,
  logout,
} = require("../controlls/api");

const router = express.Router();

router.get("/", (req, res) => {
  res.status(200).json({ message: "API is running" });
});

router.post("/students", addstudent);
router.get("/students", getstudent);
router.get("/students/search", searchstudent);
router.get("/students/:id", getstudentbyid);
router.put("/students/:id", update);
router.delete("/students/:id", deletestudent);

router.post("/register", register);
router.post("/login", login);
router.post("/logout", logout);

module.exports = router;
