const express = require("express");
const router = express.Router();
const upload = require("../middlewares/upload");
const {
  registerStudent,
  getStudents,
} = require("../controllers/studentController");

router.post("/register", upload.single("photo"), registerStudent);
router.get("/", getStudents);

module.exports = router;
