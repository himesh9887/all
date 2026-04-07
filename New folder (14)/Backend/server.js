const express = require("express");
const cors = require("cors");
const { connect } = require("./config/db");
const router = require("./router/router");

const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({ message: "Server is running" });
});

app.use("/api", router);

const startServer = async () => {
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
  connect();
};

startServer();

module.exports = { app };
