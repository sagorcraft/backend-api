const mongoose = require("mongoose");

const dbConnect = async () => {
  await mongoose.connect(process.env.MONGODB_URL).then(() => {
    console.log("Database Connected!");
  });
};

module.exports = dbConnect;
