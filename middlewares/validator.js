const joi = require("joi");

const courseSchema = joi.object({
  title: joi.string().min(2).required(),
  price: joi.number().required(),
});

function validateCourse(data) {
  return courseSchema.validate(data);
}

module.exports = validateCourse;
