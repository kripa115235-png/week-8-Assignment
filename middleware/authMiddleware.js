const jwt = require("jsonwebtoken");
const User = require("../models/User");

// Verify the JWT token before allowing access to protected routes.
const protect = async (req, res, next) => {
  try {
    // Read the Authorization header from the request.
    const authHeader = req.headers.authorization;

    // Check whether the header contains a Bearer token.
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        message: "Access denied. Please log in first.",
      });
    }

    // Extract the token from the Authorization header.
    const token = authHeader.split(" ")[1];

    // Verify the token using the secret key stored in the environment file.
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Find the user associated with the token.
    const user = await User.findById(decoded.id).select("-password");

    // Check whether the user account still exists.
    if (!user) {
      return res.status(401).json({
        message: "User account not found.",
      });
    }

    // Attach the authenticated user's information to the request.
    req.user = user;

    // Continue to the requested controller.
    next();
  } catch (error) {
    // Reject invalid or expired tokens.
    return res.status(401).json({
      message: "Invalid or expired authentication token.",
    });
  }
};

// Export the middleware for protected routes.
module.exports = protect;