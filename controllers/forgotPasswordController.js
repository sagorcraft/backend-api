const UserApi = require("../models/userModels");
const emailSender = require("../utils/nodemailer");
const jwt = require("jsonwebtoken");

const forgotPasswordController = async (req, res) => {
  // Step 1: Get email from params
  let { email } = req.params;

  // Step 2: Find existing user
  let isExistingUser = await UserApi.findOne({ email });

  if (!isExistingUser) {
    return res.status(404).json({
      success: false,
      message: "User Not Found!",
    });
  }

  // Step 3: Generate reset token
  let token = jwt.sign(
    {
      email: isExistingUser.email,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "15m",
    },
  );

  // Step 4: Send password reset email
  await emailSender(isExistingUser.email, "reset", token);

  // Step 5: Send response
  return res.status(200).json({
    success: true,
    message: "Please check your email",
  });
};

module.exports = forgotPasswordController;
