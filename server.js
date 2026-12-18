// Load environment variables from the backend .env file.
require("dotenv").config({
  path: require("path").join(__dirname, ".env"),
});

const express = require("express");
const cors = require("cors");

// Import the database connection function.
const connectDB = require("./config/db");

// Import API routes.
const authRoutes = require("./routes/authRoutes");
const taskRoutes = require("./routes/taskRoutes");

// Import the error-handling middleware.
const errorHandler = require("./middleware/errorHandler");

// Create the Express application.
const app = express();

// Allow requests from the React frontend.
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
  })
);

// Allow the server to receive JSON data.
app.use(express.json());

// Basic route to check whether the backend is running.
app.get("/", (req, res) => {
  res.status(200).json({
    message: "Week 8 Task Manager API is running.",
  });
});

// Connect authentication routes.
app.use("/api/auth", authRoutes);

// Connect task management routes.
app.use("/api/tasks", taskRoutes);

// Handle requests to routes that do not exist.
app.use((req, res) => {
  res.status(404).json({
    message: "API route not found.",
  });
});

// Handle application errors.
app.use(errorHandler);

// Set the server port from the environment variables.
const PORT = process.env.PORT || 5000;

// Connect to MongoDB before starting the server.
const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`Week 8 backend running at http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

// Start the backend application.
startServer();