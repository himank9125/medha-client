const express = require("express");
const cors = require("cors");
const userRoutes = require("./routes/userRoutes");
const studentRoutes = require("./routes/studentRoutes");

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => res.send("API running"));
app.use("/api/users", userRoutes);
app.use("/api/students", studentRoutes);

module.exports = app;
