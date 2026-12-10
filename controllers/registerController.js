const UserApi = require("../models/userModels");
const emailPatterns = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const bcrypt = require("bcrypt");
const emailSender = require("../utils/nodemailer");
const otp = require("../utils/otp");

const register = async (req, res) => {
  let { fullName, email, password, confirmPassword, terms } = req.body;

  // Step 1: Check all fields
  if (!fullName || !email || !password || !confirmPassword || !terms) {
    return res.status(400).json({
      success: false,
      message: "Please Fill the all field!",
    });
  }

  // Step 2: Validate email
  if (!emailPatterns.test(email)) {
    return res.status(400).json({
      success: false,
      message: "Enter Your Valid Email!",
    });
  }

  // Step 3: Check existing user
  const isExisting = await UserApi.findOne({ email });

  if (isExisting) {
    return res.status(409).json({
      success: false,
      message: "User already exists!",
    });
  }

  // Step 4: Confirm password
  if (password !== confirmPassword) {
    return res.status(400).json({
      success: false,
      message: "Passwords do not match!",
    });
  }

  // Step 5: Hash password
  const hashedPassword = bcrypt.hashSync(password, 10);

  // Step 6: Generate OTP
  const userOtp = otp();

  // Step 7: Create user
  const data = await UserApi.create({
    fullName,
    email,
    password: hashedPassword,
    terms,
    otp: userOtp,
  });

  // Step 8: Send OTP email
  await emailSender(email, "otp", userOtp);

  // Step 9: Send response
  return res.status(201).json({
    success: true,
    message: "Registration Successful. Please verify your email.",
    data: {
      userId: data._id,
      fullName: data.fullName,
      email: data.email,
    },
  });
};

module.exports = { register };
