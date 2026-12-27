require("dotenv").config();
const express = require("express");
const cors = require("cors");
const dbConnect = require("./config/db");

const routes = require("./routes");

const app = express();

// Middleware
app.use(express.json());
app.use(cors());
app.use("/uploads", express.static("uploads"));

app.use("/", routes);

// Connect database before starting server
const startServer = async () => {
  await dbConnect();

  app.listen(5000, () => {
    console.log("Server Running on Port 5000");
  });
};

startServer();
