const nodemailer = require("nodemailer");

// Step 1: Create SMTP transporter
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

// Step 2: Create email sender function
const emailSender = async (email, token) => {
  try {
    // Step 3: Create password reset link
    const resetLink = `${process.env.CLIENT_URL}/reset-password/${token}`;

    // Step 4: Send email
    const info = await transporter.sendMail({
      from: `"Sagor Enterprises" <${process.env.SMTP_USER}>`,
      to: email,
      subject: "Password Reset Request",

      // Step 5: Email HTML content
      html: `
        <h2>Password Reset Request</h2>

        <p>Click the button below to reset your password.</p>

        <a href="${resetLink}"
           style="background: #2563eb;
                  color: white;
                  padding: 12px 20px;
                  text-decoration: none;
                  border-radius: 5px;">
          Reset Password
        </a>

        <p>This link will expire in 15 minutes.</p>
      `,
    });

    console.log("Email sent:", info.messageId);
  } catch (error) {
    console.log("Email Error:", error.message);
    throw error;
  }
};

module.exports = emailSender;
