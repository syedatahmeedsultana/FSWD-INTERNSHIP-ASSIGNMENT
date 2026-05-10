const express = require("express");
const mongoose = require("mongoose");

const authRoutes = require("./routes/authRoutes");
const authMiddleware = require("./middleware/authMiddleware");

const app = express();

app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/mydb")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

app.use("/", authRoutes);

app.get("/admin", authMiddleware, (req, res) => {
  res.send("Welcome Admin");
});

app.listen(3000, () => {
  console.log("Server running");
});