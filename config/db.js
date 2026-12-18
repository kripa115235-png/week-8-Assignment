const mongoose = require("mongoose");

// This function connects the Task Manager application to MongoDB.
const connectDB = async () => {
  try {
    // Read the MongoDB connection URL from the environment variables.
    await mongoose.connect(process.env.MONGODB_URI);

    // Display a message when the database connection is successful.
    console.log("MongoDB connected successfully.");
  } catch (error) {
    // Display the error message if the database connection fails.
    console.error("MongoDB connection failed:", error.message);

    // Stop the application if it cannot connect to the database.
    process.exit(1);
  }
};

// Export the function so server.js can use it.
module.exports = connectDB;