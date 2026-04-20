const mongoose = require("mongoose");

const coursesSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    minlength: 2
  },

  price: {
    type: Number,
    required: true,
  },
});

const Course = mongoose.model('Course', coursesSchema)

module.exports = Course;