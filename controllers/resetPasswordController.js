const UserApi = require("../models/userModels");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

const resetPasswordController = async (req, res) => {
  try {
    // Step 1: Get token from URL params
    let { token } = req.params;

    // Step 2: Get new password from request body
    let { newPassword } = req.body;

    // Step 3: Check new password
    if (!newPassword) {
      return res.status(400).json({
        success: false,
        message: "New Password is required!",
      });
    }

    // Step 4: Verify JWT token
    let decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Step 5: Find user by email
    let isExistingUser = await UserApi.findOne({
      email: decoded.email,
    });

    if (!isExistingUser) {
      return res.status(404).json({
        success: false,
        message: "User Not Found!",
      });
    }

    // Step 6: Hash new password
    let hashedPassword = await bcrypt.hash(newPassword, 10);

    // Step 7: Update user password
    isExistingUser.password = hashedPassword;

    await isExistingUser.save();

    // Step 8: Send success response
    return res.status(200).json({
      success: true,
      message: "Password Reset Successfully!",
    });
  } catch (error) {
    // Handle expired or invalid token
    if (
      error.name === "TokenExpiredError" ||
      error.name === "JsonWebTokenError"
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid or Expired Token!",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

module.exports = resetPasswordController;
