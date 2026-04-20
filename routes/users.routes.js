const express = require("express");
const router = express.Router();
const userController = require("../controller/users.controller");
const verifyToken = require("../middlewares/verifyToken");
const appError = require("../utils/appError");

const multer = require("multer");
const diskStorage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads");
  },
  filename: function (req, file, cb) {
    const ext = file.mimetype.split("/")[1];
    const fileName = `user-${Date.now()}.${ext}`;
    cb(null, fileName);
  },
});
const fileFilter = (req, file, cb) => {
  const imageType = file.mimetype.split("/")[0];
  const ext = file.mimetype.split("/")[1];
  const allowedExt = ["png", "jpg", "jpeg"];
  if (imageType === "image" && allowedExt.includes(ext)) {
    return cb(null, true);
  } else {
    return cb(
      new appError("file type must be image (png or jpg only)", 400, false),
      false,
    );
  }
};
const upload = multer({
  storage: diskStorage,
  fileFilter: fileFilter,
  limits: {fileSize: 2* 1024* 1024}
});
router.route("/").get(verifyToken, userController.getAllUsers);

router
  .route("/register")
  .post(upload.single("avatar"), userController.register);

router.route("/login").post(userController.login);

module.exports = router;
