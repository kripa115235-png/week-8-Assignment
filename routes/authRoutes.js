const express = require("express");

// Import the signup and login functions.
const {
  signup,
  login,
} = require("../controllers/authController");

// Create an Express router for authentication.
const router = express.Router();

// Register a new user account.
router.post("/signup", signup);

// Log in an existing user.
router.post("/login", login);

// Export the router for use in server.js.
module.exports = router;