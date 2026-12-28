const express = require("express");
const router = express.Router();
const upload = require("../middlewares/upload");
const {
  registerStudent,
  getStudents,
  updateStudentStatus,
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
router.patch("/:id/status", updateStudentStatus);

module.exports = router;
