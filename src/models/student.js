const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema(
  {
    candidateName: {
      type: String,
      required: [true, "Candidate's Name is required"],
      trim: true,
    },
    fatherName: {
      type: String,
      required: [true, "Father's Name is required"],
      trim: true,
    },
    motherName: {
      type: String,
      required: [true, "Mother's Name is required"],
      trim: true,
    },
    studentDob: {
      type: String,
      required: [true, "Student's Date of Birth is required"],
      trim: true,
    },
    emailId: {
      type: String,
      required: [true, "Email Id is required"],
      trim: true,
    },
    gender: {
      type: String,
      required: [true, "Gender is required"],
      trim: true,
    },
    facultyStream: {
      type: String,
      required: [true, "Faculty / Stream is required"],
      enum: ["Arts", "Science", "Commerce"],
      trim: true,
    },
    facultySubjects: {
      type: [String],
      required: [true, "Faculty / Stream is required"],
      trim: true,
    },
    studentClass: {
      type: String,
      required: [true, "Class is required"],
      default: "12th",
      trim: true,
    },
    medium: {
      type: String,
      required: [true, "Medium is required"],
      enum: ["Hindi", "English"],
      trim: true,
    },
    academicSession: {
      type: String,
      required: [true, "Academic Session is required"],
      default: "2026-2027",
      trim: true,
    },
    schoolName: {
      type: String,
      required: [true, "Name of School of Study is required"],
      trim: true,
    },
    address: {
      type: String,
      required: [true, "Address is required"],
      trim: true,
    },
    mobileNumber: {
      type: String,
      required: [true, "Mobile Number is required"],
      trim: true,
    },
    whatsappNumber: {
      type: String,
      required: [true, "WhatsApp Number is required"],
      trim: true,
    },
    email: {
      type: String,
      lowercase: true,
      trim: true,
    },
    photoUrl: {
      type: String,
      required: [true, "Student photo is required"],
    },
    photoPublicId: {
      type: String,
    },
    transactionNumber: {
      type: String,
      required: [true, "Transaction/UTR number is required"],
      trim: true,
    },
    paymentScreenshotUrl: {
      type: String,
      required: [true, "Payment screenshot is required"],
    },
    paymentScreenshotPublicId: {
      type: String,
    },
    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },
    statusRemark: {
      type: String,
      default: "",
      trim: true,
    },
    rollNumber: {
      type: Number,
      default: null,
      unique: true,
      sparse: true,
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Student", studentSchema);
