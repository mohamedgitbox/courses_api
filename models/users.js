const { required, string } = require("joi");
const mongoose = require("mongoose");
const validator = require("validator");
const userRoles = require("../utils/userRoles");

const userSchema = new mongoose.Schema({
  firstname: {
    type: String,
    minlength: 2,
    required: true,
  },
  lastname: {
    type: String,
    minlength: 2,
    required: true,
  },
  email: {
    type: String,
    unique: true,
    required: true,
    validate: [validator.isEmail, "Email is required"],
  },
  password: {
    type: String,
    required: true,
  },
  age: {
    type: Number,
    required: true,
  },
  role: {
    type: String,
    enum: [userRoles.MANGER, userRoles.ADMIN, userRoles.USER],
    default: userRoles.USER
  },
  avatar: {
    type: String,
    default: 'uploads/profile.jpeg'
  },
  token: String,
});

module.exports = mongoose.model("User", userSchema);
