const UserApi = require("../models/userModels");
const emailSender = require("../utils/nodemailer");

const userOtp = async (req, res) => {
  // Get data from req.body
  let { otp } = req.body;

  // Check OTP
  if (!otp) {
    return res.status(400).json({
      success: false,
      message: "Please Enter Your OTP",
    });
  }

  // Find user with OTP
  let validOtp = await UserApi.findOne({ otp: otp });

  // Check valid OTP
  if (!validOtp) {
    return res.status(400).json({
      success: false,
      message: "Invalid OTP",
    });
  }

  // Verify user
  await UserApi.findByIdAndUpdate(validOtp._id, {
    otp: "",
    isVerify: true,
  });

  // Send registration successful email
  await emailSender(validOtp.email, "register");

  // Send response
  return res.status(200).json({
    success: true,
    message: "Account verified successfully. Please login.",
  });
};

module.exports = userOtp;
