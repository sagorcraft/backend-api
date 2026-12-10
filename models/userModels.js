const mongoose = require("mongoose");
const { Schema } = mongoose;

const userSchema = new Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      lowercase: true,
      unique: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
      minlength: 8,
    },
    terms: {
      type: Boolean,
      default: false,
      required: true,
    },
    otp: {
      type: String,
      default: undefined,
    },
    isVerify: {
      type: Boolean,
      required: true,
      default: false,
    },
    role: {
      type: String,
      enum: ["admin", "viewer", "editor"],
      default: "viewer",
    },
  },
  {
    timeseries: true,
  },
);

module.exports = mongoose.model("UserApi", userSchema);
