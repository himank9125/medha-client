const SibApiV3Sdk = require("sib-api-v3-sdk");

const defaultClient = SibApiV3Sdk.ApiClient.instance;
const apiKey = defaultClient.authentications["api-key"];
apiKey.apiKey = process.env.BREVO_API_KEY;

const apiInstance = new SibApiV3Sdk.TransactionalEmailsApi();

/**
 * Send a registration confirmation email via Brevo.
 * @param {Object} student - The registered student document.
 */
exports.sendRegistrationConfirmation = async (student) => {
  if (!process.env.BREVO_API_KEY) {
    console.warn("BREVO_API_KEY is not set; skipping confirmation email.");
    return null;
  }

  const recipientEmail = student.emailId || student.email;
  if (!recipientEmail) {
    console.warn("Student email not provided; skipping confirmation email.");
    return null;
  }

  const sendSmtpEmail = new SibApiV3Sdk.SendSmtpEmail();
  sendSmtpEmail.subject = "Student Registration Confirmation";
  sendSmtpEmail.sender = {
    name: process.env.BREVO_SENDER_NAME || "Medha",
    email: process.env.BREVO_SENDER_EMAIL || "noreply@medha.com",
  };
  sendSmtpEmail.to = [{ email: recipientEmail, name: student.candidateName }];
  sendSmtpEmail.htmlContent = `
    <h2>Registration Confirmed</h2>
    <p>Dear ${student.candidateName},</p>
    <p>Your registration for <strong>${student.studentClass} (${student.facultyStream})</strong> for the academic session <strong>${student.academicSession}</strong> has been successfully completed.</p>
    <p>Thank you for registering with us.</p>
  `;

  return apiInstance.sendTransacEmail(sendSmtpEmail);
};
