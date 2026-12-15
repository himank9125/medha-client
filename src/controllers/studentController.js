const Student = require("../models/student");
const cloudinary = require("../config/cloudinary");
const { sendRegistrationConfirmation } = require("../services/emailService");

const uploadToCloudinary = (buffer, folder = "students") => {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder,
        resource_type: "image",
      },
      (error, result) => {
        if (error) return reject(error);
        resolve(result);
      },
    );
    uploadStream.end(buffer);
  });
};

exports.registerStudent = async (req, res) => {
  try {
    const {
      candidateName,
      fatherName,
      motherName,
      gender,
      facultyStream,
      studentClass,
      medium,
      academicSession,
      schoolName,
      address,
      mobileNumber,
      whatsappNumber,
      emailId,
    } = req.body;

    const requiredFields = {
      candidateName,
      fatherName,
      motherName,
      gender,
      facultyStream,
      studentClass,
      medium,
      academicSession,
      schoolName,
      address,
      mobileNumber,
      whatsappNumber,
      emailId,
    };

    const missingFields = Object.entries(requiredFields)
      .filter(([, value]) => !value || String(value).trim() === "")
      .map(([key]) => key);

    if (missingFields.length > 0) {
      return res.status(400).json({
        success: false,
        message: `Missing required fields: ${missingFields.join(", ")}`,
      });
    }

    if (!req.file) {
      return res
        .status(400)
        .json({ success: false, message: "Student photo is required" });
    }

    const uploadResult = await uploadToCloudinary(req.file.buffer, "students");

    const student = await Student.create({
      candidateName,
      fatherName,
      motherName,
      gender,
      facultyStream,
      studentClass,
      medium,
      academicSession,
      schoolName,
      address,
      mobileNumber,
      whatsappNumber,
      emailId,
      photoUrl: uploadResult.secure_url,
      photoPublicId: uploadResult.public_id,
    });

    try {
      await sendRegistrationConfirmation(student);
    } catch (emailError) {
      console.error("Failed to send confirmation email:", emailError);
    }

    return res.status(201).json({
      success: true,
      message: "Student registered successfully",
      data: student,
    });
  } catch (error) {
    console.error("Student registration error:", error);
    return res.status(500).json({
      success: false,
      message: error.message || "Server error occurred during registration",
    });
  }
};

exports.getStudents = async (req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    return res
      .status(200)
      .json({ success: true, count: students.length, data: students });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
