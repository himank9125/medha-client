const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
    },
    phone: {
      type: String,
      trim: true,
    },
    course: {
      type: String,
      trim: true,
    },
    photoUrl: {
      type: String,
      required: [true, "Student photo is required"],
    },
    photoPublicId: {
      type: String,
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Student", studentSchema);
