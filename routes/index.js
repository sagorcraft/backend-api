const express = require("express");
const router = express.Router();

const authRoutes = require("./authRoutes");
const categoryRoutes = require("./categoryRoutes");
const todoRoutes = require("./todoRoutes");

router.use("/", authRoutes);
router.use("/", categoryRoutes);
router.use("/", todoRoutes);

module.exports = router;
