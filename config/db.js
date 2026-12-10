const mongoose = require("mongoose");

const dbConnect = async () => {
  // Connect MongoDB database
  await mongoose.connect(process.env.MONGODB_URL);

  // Show success message
  console.log("Database Connected!");
};

module.exports = dbConnect;
