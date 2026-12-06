const nodemailer = require("nodemailer");

// Create a transporter using SMTP
const transporter = nodemailer.createTransport({
  service: "gmail",
  port: 587,
  secure: false, // use STARTTLS (upgrade connection to TLS after connecting)
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

const emailSender = async (email,userOtp) => {
  try {
    const info = await transporter.sendMail({
      from: `"Sagor Enterprices" <${process.env.SMTP_USER}>`, // sender address
      to:email, // list of recipients
      subject: "Hello Mr", // subject line
      html: `<b>Registration Successful</b>
      ${userOtp}
      `, // HTML body
    });
    // Preview URL is only available when using an Ethereal test account
    console.log("Preview URL: %s", nodemailer.getTestMessageUrl(info));
  } catch (err) {
     console.log("Email Error:", err.message);
    throw err;
  }
};

module.exports = emailSender;
