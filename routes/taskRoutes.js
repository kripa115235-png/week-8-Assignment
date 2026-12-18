const express = require("express");

// Import the task controller functions.
const {
  createTask,
  getTasks,
  getTask,
  updateTask,
  deleteTask,
} = require("../controllers/taskController");

// Import authentication middleware.
const protect = require("../middleware/authMiddleware");

// Create an Express router for task operations.
const router = express.Router();

// Protect every task route so only authenticated users can access them.
router.use(protect);

// Create a new task.
router.post("/", createTask);

// Get all tasks belonging to the logged-in user.
router.get("/", getTasks);

// Get one task using its ID.
router.get("/:id", getTask);

// Update an existing task.
router.put("/:id", updateTask);

// Also allow partial task updates.
router.patch("/:id", updateTask);

// Delete a task.
router.delete("/:id", deleteTask);

// Export the router for use in server.js.
module.exports = router;