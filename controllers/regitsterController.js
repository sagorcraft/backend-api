const UserApi = require("../models/userModels");
const emailPatterns = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const bcrypt = require("bcrypt");
const emailSender = require("../utils/nodemailer");
const otp = require('../utils/otp');

const register = async (req, res) => {
  let { fullName, email, password, confirmPassword, terms } = req.body;

  // all filed check
  if (!fullName || !email || !password || !confirmPassword || !terms) {
    return res.status(400).json({
      success: false,
      message: "Please Fill the all field!",
    });
  }
  //email patterns check
  if (!emailPatterns.test(email)) {
    return res.status(400).json({
      success: false,
      message: "Enter Your Valid Email!",
    });
  }

  // user existing check
  const isExisting = await UserApi.findOne({ email });

  if (isExisting) {
    return res.status(409).json({
      success: false,
      message: "User allready exists!",
    });
  }

  //confirmPassword check
  if (password !== confirmPassword) {
    return res.status(400).json({
      success: false,
      message: "Passwords do not match!",
    });
  }

  // hashed password
  const hashedPassword = bcrypt.hashSync(password, 10);
   
    // otp create ======
  const userOtp = otp();

  const hashOtp = bcrypt.hashSync(userOtp,10);

  // user  create
  const data = await UserApi.create({
    fullName,
    email,
    password: hashedPassword,
    terms,
    otp : hashOtp,

  });
  // email send================
  await emailSender(email,userOtp);

  res.status(201).json({
    success: true,
    message: "Registration Successful",
    data: {
      userId: data._id,
      fullName: data.fullName,
      email: data.email,
    },
  });
   
  
   

};

module.exports = { register };
