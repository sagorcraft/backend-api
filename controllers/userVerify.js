const UserApi = require("../models/userModels");
const emailSender = require("../utils/nodemailer");

const userOtp = async (req, res) => {
  let { otp } = req.body;

  // Step 1: Check OTP
  if (!otp) {
    return res.status(400).json({
      success: false,
      message: "Please Enter Your OTP",
    });
  }

  // Step 2: Find user with OTP
  let validOtp = await UserApi.findOne({ otp: otp });

  // Step 3: Check valid OTP
  if (!validOtp) {
    return res.status(400).json({
      success: false,
      message: "Invalid OTP",
    });
  }

  // Step 4: Verify user
  await UserApi.findByIdAndUpdate(validOtp._id, {
    otp: "",
    isVerify: true,
  });

  // Step 5: Send registration successful email
  await emailSender(validOtp.email, "register");

  // Step 6: Send response
  return res.status(200).json({
    success: true,
    message: "Verification Successful",
  });
};

module.exports = userOtp;
