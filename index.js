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

const multer = require("multer");
const getAllTodoController = require("./controllers/getAllTodoController");
const deleteTodoController = require("./controllers/deleteTodoController");
const updateTodoController = require("./controllers/updateTodoController");

const app = express();

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "./uploads");
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage: storage });

//middleware
app.use(express.json());
app.use(cors());
app.use("/uploads", express.static("uploads"));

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
app.post(
  "/create/todo",
  adminMiddleware,
  upload.single("photo"),
  todoCreateController,
);

//  create Category route
app.post("/create/category", adminMiddleware, categoryController);

// get all todo route
app.get("/alltodo", getAllTodoController);

// delete todo route 
app.delete('/delete/todo/:id',deleteTodoController)

// update todo route
app.post('/update/todo/:id', updateTodoController)

// Connect database before starting server
const startServer = async () => {
  await dbConnect();

  app.listen(5000, () => {
    console.log("Server Running on Port 5000");
  });
};

startServer();
