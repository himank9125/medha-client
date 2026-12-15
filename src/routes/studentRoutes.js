const express = require("express");
const router = express.Router();
const upload = require("../middlewares/upload");
const {
  registerStudent,
  getStudents,
} = require("../controllers/studentController");

router.post(
  "/register",
  upload.fields([
    { name: "photo", maxCount: 1 },
    { name: "paymentScreenshot", maxCount: 1 },
  ]),
  registerStudent
);
router.get("/", getStudents);

module.exports = router;
