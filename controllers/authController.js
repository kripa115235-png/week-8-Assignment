const User = require("../models/User");
const jwt = require("jsonwebtoken");

// Generate a JWT token after successful authentication.
const generateToken = (userId) => {
  return jwt.sign(
    { id: userId },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || "1d" }
  );
};

// Register a new user account.
const signup = async (req, res, next) => {
  try {
    // Get the registration details from the request body.
    const { name, email, password } = req.body;

    // Check whether all required fields are provided.
    if (!name || !email || !password) {
      return res.status(400).json({
        message: "Please provide name, email, and password.",
      });
    }

    // Check whether the password meets the minimum length.
    if (password.length < 6) {
      return res.status(400).json({
        message: "Password must contain at least 6 characters.",
      });
    }

    // Check whether an account already exists with this email.
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(409).json({
        message: "An account with this email already exists.",
      });
    }

    // Create a new user. The User model hashes the password before saving.
    const user = await User.create({
      name,
      email,
      password,
    });

    // Generate an authentication token for the new user.
    const token = generateToken(user._id);

    // Return the user information and token without exposing the password.
    res.status(201).json({
      message: "Account created successfully.",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    // Forward unexpected errors to the error-handling middleware.
    next(error);
  }
};

// Log in an existing user.
const login = async (req, res, next) => {
  try {
    // Get the email and password entered by the user.
    const { email, password } = req.body;

    // Check that both login fields are provided.
    if (!email || !password) {
      return res.status(400).json({
        message: "Please provide email and password.",
      });
    }

    // Find the account using the submitted email address.
    const user = await User.findOne({ email });

    // Check whether the account exists and the password is correct.
    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({
        message: "Invalid email or password.",
      });
    }

    // Generate a JWT token after successful login.
    const token = generateToken(user._id);

    // Send the token and basic user information to the frontend.
    res.status(200).json({
      message: "Login successful.",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    // Forward unexpected errors to the error-handling middleware.
    next(error);
  }
};

// Export the authentication functions for the routes.
module.exports = {
  signup,
  login,
};