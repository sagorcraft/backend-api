const express = require("express");
const router = express.Router();

const adminMiddleware = require("../middleware/adminMiddleware");
const categoryController = require("../controllers/categoryController");

router.post("/create/category", adminMiddleware, categoryController);

module.exports = router;
