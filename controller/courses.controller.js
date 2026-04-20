const Course = require("../models/courses");
const validateCourse = require("../middlewares/validator");
const asyncWrapper = require("../middlewares/asyncWrapper");
const httpStatusText = require("../utils/httpStatusText");
const appError = require("../utils/appError");

exports.getAllCourses = async (req, res) => {
  let query = req.query;
  const limit = Number(query.limit) || 10;
  let page = Number(query.page) || 1;
  let skip = (page - 1) * limit;

  const courses = await Course.find({}, { __v: false }).limit(limit).skip(skip);
  res.json({ status: httpStatusText.SUCCESS, data: { courses } });
};

exports.getSingleCourseById = asyncWrapper(async (req, res, next) => {
  const courseId = req.params.courseId;
  const course = await Course.findById(courseId);
  if (!course) {
    return next(new appError("course not found", 404, httpStatusText.FAIL));
  }
  return res
    .status(200)
    .json({ status: httpStatusText.SUCCESS, data: { course } });
});

exports.createCourse = asyncWrapper(async (req, res, next) => {
  const { error } = validateCourse(req.body);
  if (error) {
    return next(new appError(error.details[0].message, 400, httpStatusText.FAIL));
  }
  const course = new Course({
    title: req.body.title,
    price: req.body.price,
  });

  await course.save();

  res.status(201).json({ status: httpStatusText.SUCCESS, data: { course } });
});

exports.editCourse = asyncWrapper(async (req, res, next) => {
  const courseId = req.params.courseId;
  const course = await Course.findByIdAndUpdate(courseId, req.body, {
    new: true,
    runValidators: true,
  });
  if (!course) {
    return next(new appError("course not found", 404, httpStatusText.FAIL));
  }

  res.status(200).json({ status: httpStatusText.SUCCESS, data: { course } });
});

exports.deleteCourse = asyncWrapper(async (req, res, next) => {
  const result = await Course.deleteOne({ _id: req.params.courseId });

  if (result.deletedCount === 0) {
    return next(new appError("course not found", 404, httpStatusText.FAIL));
  }

  res.status(200).json({
    status: httpStatusText.SUCCESS,
    data: null,
  });
});