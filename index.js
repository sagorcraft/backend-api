require("dotenv").config();
const express = require("express");
const cors = require("cors");
const dbConnect = require("./config/db");
const { register } = require("./controllers/regitsterController");
const loginConteroller = require('./controllers/loginController');

const app = express();

//middleware
app.use(express.json());
app.use(cors());

//register Api

app.post("/registration", register);

//login Api=====

app.post('/login',loginConteroller);

//database connected
dbConnect();

//server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log("Server running");
});
