const UserApi = require("../models/userModels");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const loginController = async (req, res) => {
  let { email, password } = req.body;

  //  Check email
  if (!email) {
    return res.status(400).json({
      success: false,
      message: "Please Enter Your Email",
    });
  }

  //  Check password
  if (!password) {
    return res.status(400).json({
      success: false,
      message: "Please Enter Your Password",
    });
  }

  // Find existing user
  const userExist = await UserApi.findOne({ email });

  if (!userExist) {
    return res.status(404).json({
      success: false,
      message: "User Not Found! Please Register First",
    });
  }

  // Check email verification
  if (!userExist.isVerify) {
    return res.status(403).json({
      success: false,
      message: "Please Verify Your Email First",
    });
  }

  // Compare password
  let isMatch = bcrypt.compareSync(password, userExist.password);

  if (!isMatch) {
    return res.status(400).json({
      success: false,
      message: "Please Enter valid Email Or Password",
    });
  }

  // Generate JWT token
  let token = jwt.sign(
    {
      id: userExist._id,
      email: userExist.email,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "1d",
    },
  );

  // Send response
  return res.status(200).json({
    success: true,
    message: "Login successful",
    token,
  });
};

module.exports = loginController;
