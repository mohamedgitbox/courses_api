const User = require("../models/users");
const httpStatusText = require("../utils/httpStatusText");
const asyncWrapper = require("../middlewares/asyncWrapper");
const appError = require("../utils/appError");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const generateToken = require("../utils/generateJWT");
require("dotenv").config();

exports.getAllUsers = asyncWrapper(async (req, res, next) => {
  let query = req.query;
  const limit = Number(query.limit) || 10;
  let page = Number(query.page) || 1;
  let skip = (page - 1) * limit;

  const users = await User.find({}, { __v: false, password: false })
    .limit(limit)
    .skip(skip);
  res.json({ status: httpStatusText.SUCCESS, data: { users } });
});

exports.register = asyncWrapper(async (req, res, next) => {
  const { firstname, lastname, email, password, age, role } = req.body;
  const hashedPassword = await bcrypt.hash(password, 8);
  const newUser = new User({
    firstname,
    lastname,
    email,
    password: hashedPassword,
    age,
    role,
    avatar: req.file.filename
  });

  const token = await generateToken({
    email: newUser.email,
    id: newUser._id,
    role: newUser.role,
  });
  newUser.token = token;
  await newUser.save();
  res
    .status(200)
    .json({ status: httpStatusText.SUCCESS, data: { user: newUser } });
});

exports.login = asyncWrapper(async (req, res, next) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return next(
      new appError("Email and password are required", 401, httpStatusText.FAIL),
    );
  }
  const user = await User.findOne({ email });
  if (!user) {
    return next(
      new appError("Invalid email or password", 401, httpStatusText.FAIL),
    );
  }
  const isPasswordMatch = await bcrypt.compare(password, user.password);

  if (!isPasswordMatch) {
    return next(
      new appError("Invalid email or password", 401, httpStatusText.FAIL),
    );
  }
  const token = await generateToken({ emil: user.email, id: user._id, role: user.role });
  res.status(200).json({
    status: httpStatusText.SUCCESS,
    data: {
      token: token,
    },
  });
});
