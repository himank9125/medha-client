const Student = require("../models/student");
const cloudinary = require("../config/cloudinary");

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
    const { name, email, phone, course } = req.body;

    if (!name || !email) {
      return res
        .status(400)
        .json({ success: false, message: "Name and email are required" });
    }

    if (!req.file) {
      return res
        .status(400)
        .json({ success: false, message: "Student photo is required" });
    }

    // Check if student with this email already exists
    const existingStudent = await Student.findOne({ email });
    if (existingStudent) {
      return res
        .status(409)
        .json({
          success: false,
          message: "Student with this email already exists",
        });
    }

    // Upload image to Cloudinary using stream from memory buffer
    const uploadResult = await uploadToCloudinary(req.file.buffer, "students");

    // Create student record in MongoDB
    const student = await Student.create({
      name,
      email,
      phone,
      course,
      photoUrl: uploadResult.secure_url,
      photoPublicId: uploadResult.public_id,
    });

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
