require("dotenv").config();
const express = require("express");
const cors = require("cors");
const dbConnect = require("./config/db");
const { register } = require("./controllers/registerController");
const loginController = require("./controllers/loginController");
const userOtp = require("./controllers/userVerify");
const forgotPasswordController = require("./controllers/forgotPasswordController");
const resetPasswordController = require("./controllers/resetPasswordController");

const app = express();

//middleware
app.use(express.json());
app.use(cors());

//register Api
app.post("/registration", register);

// verify =====
app.post("/otp-verify", userOtp);

//login Api=====
app.post("/login", loginController);

// forgot password Api
app.post("/forgot/password/:email", forgotPasswordController);

// reset password Api
app.post("/reset/password/:token", resetPasswordController);

// Connect database before starting server
const startServer = async () => {
  await dbConnect();

  app.listen(5000, () => {
    console.log("Server Running on Port 5000");
  });
};

startServer();
