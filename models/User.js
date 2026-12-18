const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

// Define the structure of user information stored in MongoDB.
const userSchema = new mongoose.Schema(
  {
    // Store the user's name.
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },

    // Store the user's email address.
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
    },
    // Store the encrypted password.
    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: 6,
    },
  },
  {
    // Automatically create createdAt and updatedAt fields.
    timestamps: true,
  }
);

// Encrypt the password before saving a new user or an updated password.
userSchema.pre("save", async function () {
  if (!this.isModified("password")) {
    return;
  }
  // Generate a secure password hash.
  this.password = await bcrypt.hash(this.password, 10);
});
// Compare the entered password with the stored password hash.
userSchema.methods.comparePassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};
// Create and export the User model.
module.exports = mongoose.model("User", userSchema);