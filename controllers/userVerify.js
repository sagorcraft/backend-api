const jwt = require("jsonwebtoken");
const UserApi = require("../models/userModels");
const emailSender = require("../utils/nodemailer");

const userOtp = async (req, res) => {
  try {
    let { otp } = req.body;
    let token = req.headers.authorization;

    if (!otp || !token) {
      return res.status(400).json({
        success: false,
        message: "OTP and Token are required",
      });
    }

    let decoded = jwt.verify(token, process.env.JWT_SECRET);

    let validOtp = await UserApi.findOne({
      _id: decoded.id,
      otp: otp,
    });

    if (!validOtp) {
      return res.status(400).json({
        success: false,
        message: "Invalid OTP",
      });
    }

    await UserApi.findByIdAndUpdate(validOtp._id, {
      otp: "",
      isVerify: true,
    });

    await emailSender(validOtp.email, "register");

    return res.status(200).json({
      success: true,
      message: "Account verified successfully. Please login.",
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: "Invalid or expired token",
    });
  }
};

module.exports = userOtp;
