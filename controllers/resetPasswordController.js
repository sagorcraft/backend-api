const UserApi = require("../models/userModels");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const emailSender = require("../utils/nodemailer");

const resetPasswordController = async (req, res) => {
  // Get token from URL params
  let { token } = req.params;

  // Get new password
  let { newPassword } = req.body;

  // Validate password
  if (!newPassword) {
    return res.status(400).json({
      success: false,
      message: "New Password is required!",
    });
  }

  // Verify JWT token
  let decoded = jwt.verify(token, process.env.JWT_SECRET);

  // Find user
  let isExistingUser = await UserApi.findOne({
    email: decoded.email,
  });

  if (!isExistingUser) {
    return res.status(404).json({
      success: false,
      message: "User Not Found!",
    });
  }

  // Hash new password
  let hashedPassword = bcrypt.hashSync(newPassword, 10);

  // Update password
  await UserApi.findByIdAndUpdate(
    isExistingUser._id,
    {
      $set: {
        password: hashedPassword,
      },
    },
    {
      new: true,
      runValidators: true,
    },
  );

  // Send password reset successful email
  await emailSender(isExistingUser.email, "reset-success");

  // Send response
  return res.status(200).json({
    success: true,
    message: "Password Reset Successfully!",
  });
};

module.exports = resetPasswordController;
