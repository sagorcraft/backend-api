const UserApi = require("../models/userModels");
const emailPatterns = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const bcrypt = require("bcrypt");
const emailSender = require("../utils/nodemailer");
const otp = require("../utils/otp");
const jwt = require("jsonwebtoken");

const register = async (req, res) => {
  // Get data from req.body
  let { fullName, email, password, confirmPassword, terms, role } = req.body;

  // Check all fields
  if (!fullName || !email || !password || !confirmPassword || !terms) {
    return res.status(400).json({
      success: false,
      message: "Please Fill the all field!",
    });
  }

  // Validate email
  if (!emailPatterns.test(email)) {
    return res.status(400).json({
      success: false,
      message: "Enter Your Valid Email!",
    });
  }

  // Check existing user
  const isExisting = await UserApi.findOne({ email });

  if (isExisting) {
    return res.status(409).json({
      success: false,
      message: "User already exists!",
    });
  }

  // Confirm password
  if (password !== confirmPassword) {
    return res.status(400).json({
      success: false,
      message: "Passwords do not match!",
    });
  }

  // Hash password
  const hashedPassword = bcrypt.hashSync(password, 10);

  // Generate OTP
  const userOtp = otp();

  // Create user
  const data = await UserApi.create({
    fullName,
    email,
    password: hashedPassword,
    terms,
    otp: userOtp,
    role,
  });

  // Send OTP email
  await emailSender(email, "otp", userOtp);

  const token = jwt.sign(
    {
      id: data.id,
      email: data.email,
      role: data.role,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "1d",
    },
  );

  // Send response
  return res.status(201).json({
    success: true,
    message: "Please Check your email.",
    token: token,
  });
};

module.exports = { register };
