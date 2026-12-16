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
      studentDob,
      gender,
      facultyStream,
      facultySubjects,
      studentClass,
      medium,
      academicSession,
      schoolName,
      address,
      mobileNumber,
      whatsappNumber,
      emailId,
      transactionNumber,
    } = req.body;

    const requiredFields = {
      candidateName,
      fatherName,
      motherName,
      studentDob,
      gender,
      facultyStream,
      facultySubjects,
      studentClass,
      medium,
      academicSession,
      schoolName,
      address,
      mobileNumber,
      whatsappNumber,
      emailId,
      transactionNumber,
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

    const photoFile = req.files?.photo?.[0];
    const paymentScreenshotFile = req.files?.paymentScreenshot?.[0];

    if (!photoFile) {
      return res
        .status(400)
        .json({ success: false, message: "Student photo is required" });
    }

    if (!paymentScreenshotFile) {
      return res
        .status(400)
        .json({ success: false, message: "Payment screenshot is required" });
    }

    const [photoUploadResult, paymentUploadResult] = await Promise.all([
      uploadToCloudinary(photoFile.buffer, "students"),
      uploadToCloudinary(paymentScreenshotFile.buffer, "payments"),
    ]);

    const student = await Student.create({
      candidateName,
      fatherName,
      motherName,
      studentDob,
      gender,
      facultyStream,
      facultySubjects,
      studentClass,
      medium,
      academicSession,
      schoolName,
      address,
      mobileNumber,
      whatsappNumber,
      emailId,
      transactionNumber,
      photoUrl: photoUploadResult.secure_url,
      photoPublicId: photoUploadResult.public_id,
      paymentScreenshotUrl: paymentUploadResult.secure_url,
      paymentScreenshotPublicId: paymentUploadResult.public_id,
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
