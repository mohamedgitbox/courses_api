const express = require("express");
const router = express.Router();
const controller = require("../controller/courses.controller");
// const { verify } = require("jsonwebtoken");
const verifyToken = require("../middlewares/verifyToken");
const userRoles = require("../utils/userRoles");
const allowedTo = require("../middlewares/allowedRole");

router.get(
  "/",
  verifyToken,
  allowedTo(userRoles.MANGER, userRoles.ADMIN),
  controller.getAllCourses,
);
router.get("/:courseId", controller.getSingleCourseById);
router.post(
  "/",
  verifyToken,
  allowedTo(userRoles.MANGER),
  controller.createCourse,
);
router.patch("/:courseId", controller.editCourse);
router.delete(
  "/:courseId",
  verifyToken,
  allowedTo(userRoles.MANGER, userRoles.ADMIN),
  controller.deleteCourse,
);

module.exports = router;
