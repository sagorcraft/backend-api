const mongoose = require("mongoose");
const { Schema } = mongoose;

const todoSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
    },
    priority: {
      type: String,
      enum: ["low", "medium", "high"],
      default: "medium",
    },
    date: {
      type: Date,
      default: Date.now,
    },
    checklist: [
      {
        subtask: {
          type: String,
        },
        isCompleted: {
          type: Boolean,
          default: false,
        },
      },
    ],
    status: {
      type: String,
      enum: ["pending", "in progress", "completed"],
      default: "pending",
    },
    category: {
      type: Schema.Types.ObjectId,
      ref: "Category",
      required: true,
    },
    owner: {
      type: Schema.Types.ObjectId,
      ref: "UserApi",
      required: true,
    },
    image: String,
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("Todo", todoSchema);
