const UserApi = require("../models/userModels");
const emailSender = require("../utils/nodemailer");
var jwt = require("jsonwebtoken");

const forgotPasswordController = async (req, res) => {
  let { email } = req.params;

  let isExistingUser = await UserApi.findOne({ email: email });

  if (!isExistingUser) {
    return res.status(400).json({
      success: false,
      message: "User Not Found!",
    });
  }

  //Token generator
  let token = jwt.sign(
    {
      email: email,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "1d",
    },
  );

  // email send================
  await emailSender(email,token);

  res.status(200).json({
    success: true,
    message: "Please check your email",
  });
};

module.exports = forgotPasswordController;
