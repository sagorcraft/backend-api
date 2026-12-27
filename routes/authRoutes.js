const express = require("express");
const router = express.Router();

const { register } = require("../controllers/registerController");
const loginController = require("../controllers/loginController");
const userOtp = require("../controllers/userVerify");
const forgotPasswordController = require("../controllers/forgotPasswordController");
const resetPasswordController = require("../controllers/resetPasswordController");

router.post("/registration", register);
router.post("/otp-verify", userOtp);
router.post("/login", loginController);
router.post("/forgot/password/:email", forgotPasswordController);
router.post("/reset/password/:token", resetPasswordController);

module.exports = router;