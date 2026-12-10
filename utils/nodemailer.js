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
const emailSender = async (email, type, value) => {
  let subject = "";
  let html = "";

  // Step 3: Check email type
  if (type === "otp") {
    subject = "Your OTP Verification Code";

    html = `
      <h2>Email Verification</h2>
      <p>Your OTP is:</p>
      <h1>${value}</h1>
      <p>This OTP will expire in 5 minutes.</p>
    `;
  } else if (type === "reset") {
    const resetLink = `${process.env.CLIENT_URL}/reset-password/${value}`;

    subject = "Password Reset Request";

    html = `
      <h2>Password Reset Request</h2>
      <p>Click below to reset your password.</p>

      <a href="${resetLink}"
         style="background:#2563eb;
                color:white;
                padding:12px 20px;
                text-decoration:none;
                border-radius:5px;">
        Reset Password
      </a>

      <p>This link will expire in 15 minutes.</p>
    `;
  } else if (type === "register") {
    subject = "Registration Successful";

    html = `
      <h2>Welcome!</h2>
      <p>Your registration is successful.</p>
      <p>Thank you for joining us.</p>
    `;
  } else if (type === "reset-success") {
    subject = "Password Reset Successful";

    html = `
    <h2>Password Reset Successful</h2>
    <p>Your password has been changed successfully.</p>
    <p>If you did not make this change, please contact support immediately.</p>
  `;
  } else {
    throw new Error("Invalid email type!");
  }

  // Step 4: Send email
  const info = await transporter.sendMail({
    from: `"Sagor Enterprises" <${process.env.SMTP_USER}>`,
    to: email,
    subject,
    html,
  });

  console.log("Email sent:", info.messageId);

  return info;
};

module.exports = emailSender;
