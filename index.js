require("dotenv").config();
const express = require("express");
const cors = require("cors");
const dbConnect = require("./config/db");
const { register } = require("./controllers/registerController");
const loginController = require("./controllers/loginController");
const userOtp = require("./controllers/userVerify");
const forgotPasswordController = require("./controllers/forgotPasswordController");
const resetPasswordController = require("./controllers/resetPasswordController");
const todoCreateController = require("./controllers/todoCreateController");
const adminMiddleware = require("./middleware/adminMiddleware");
const categoryController = require("./controllers/categoryController");

const app = express();

//middleware
app.use(express.json());
app.use(cors());

//registration route
app.post("/registration", register);

// verify route
app.post("/otp-verify", userOtp);

//login route
app.post("/login", loginController);

// forgot route
app.post("/forgot/password/:email", forgotPasswordController);

// reset password route
app.post("/reset/password/:token", resetPasswordController);

//  create todo route
app.post("/create/todo", adminMiddleware, todoCreateController);
app.post("/create/category", adminMiddleware, categoryController);

// Connect database before starting server
const startServer = async () => {
  await dbConnect();

  app.listen(5000, () => {
    console.log("Server Running on Port 5000");
  });
};

startServer();
