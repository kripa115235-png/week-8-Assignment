const mongoose = require("mongoose");

// Define the structure of each task stored in MongoDB.
const taskSchema = new mongoose.Schema(
  {
    // Store the title of the task.
    title: {
      type: String,
      required: [true, "Task title is required"],
      trim: true,
      maxlength: 100,
    },

    // Store additional information about the task.
    description: {
      type: String,
      default: "",
      trim: true,
    },

    // Store the task deadline.
    dueDate: {
      type: Date,
      default: null,
    },

    // Track whether the task has been completed.
    isCompleted: {
      type: Boolean,
      default: false,
    },

    // Connect each task to the user who created it.
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    // Automatically record when a task is created or updated.
    timestamps: true,
  }
);

// Create and export the Task model.
module.exports = mongoose.model("Task", taskSchema);