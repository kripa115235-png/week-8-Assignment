const Task = require("../models/Task");

// Create a new task for the logged-in user.
const createTask = async (req, res, next) => {
  try {
    // Get task details from the frontend request.
    const { title, description, dueDate } = req.body;

    // Make sure the task has a title.
    if (!title || !title.trim()) {
      return res.status(400).json({
        message: "Task title is required.",
      });
    }

    // Create the task and connect it to the logged-in user.
    const task = await Task.create({
      title,
      description,
      dueDate: dueDate || null,
      user: req.user.id,
    });

    // Return the newly created task.
    res.status(201).json({
      message: "Task created successfully.",
      task,
    });
  } catch (error) {
    // Forward errors to the error-handling middleware.
    next(error);
  }
};

// Get all tasks belonging to the logged-in user.
const getTasks = async (req, res, next) => {
  try {
    // Find only tasks created by the current user.
    const tasks = await Task.find({ user: req.user.id }).sort({
      createdAt: -1,
    });

    // Return the user's tasks.
    res.status(200).json({
      count: tasks.length,
      tasks,
    });
  } catch (error) {
    next(error);
  }
};

// Get one task using its ID.
const getTask = async (req, res, next) => {
  try {
    // Find the task by ID and verify its owner.
    const task = await Task.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    // Return an error if the task does not exist or belongs to another user.
    if (!task) {
      return res.status(404).json({
        message: "Task not found.",
      });
    }

    // Return the requested task.
    res.status(200).json({ task });
  } catch (error) {
    next(error);
  }
};

// Update an existing task.
const updateTask = async (req, res, next) => {
  try {
    // Allow only the task fields that can be updated.
    const allowedFields = ["title", "description", "dueDate", "isCompleted"];
    const updates = {};
    // Copy only permitted fields from the request.
    allowedFields.forEach((field) => {
      if (Object.prototype.hasOwnProperty.call(req.body, field)) {
        updates[field] = req.body[field];
      }
    });
    // Check that the updated title is not empty.
    if (updates.title !== undefined && !updates.title.trim()) {
      return res.status(400).json({
        message: "Task title cannot be empty.",
      });
    }
    // Find and update the task only if it belongs to the logged-in user.
    const task = await Task.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user.id,
      },
      updates,
      {
        new: true,
        runValidators: true,
      }
    );
    // Return an error if the task cannot be found.
    if (!task) {
      return res.status(404).json({
        message: "Task not found.",
      });
    }

    // Return the updated task.
    res.status(200).json({
      message: "Task updated successfully.",
      task,
    });
  } catch (error) {
    next(error);
  }
};
// Delete a task from the database.
const deleteTask = async (req, res, next) => {
  try {
    // Find and delete the task only if it belongs to the logged-in user.
    const task = await Task.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id,
    });
    // Check whether the task was found.
    if (!task) {
      return res.status(404).json({
        message: "Task not found.",
      });
    }
    // Confirm successful deletion.
    res.status(200).json({
      message: "Task deleted successfully.",
    });
  } catch (error) {
    next(error);
  }
};
// Export all task controller functions for use in the routes.
module.exports = {
  createTask,
  getTasks,
  getTask,
  updateTask,
  deleteTask,
};