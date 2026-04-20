const { verify } = require("jsonwebtoken");
const appError = require("../utils/appError");
const httpStatusText = require("../utils/httpStatusText");

const verifyToken = (req, res, next) => {
  const authHeaders =
    req.headers["Authorization"] || req.headers["authorization"];
  if (!authHeaders) {
    return next(
      new appError("Token is required", 401, httpStatusText.FAIL),
    );
  }
  const token = authHeaders.split(" ")[1];

  try {
    const decodedToken = verify(token, process.env.JWT_SECRET_KEY);
    req.currentUser = decodedToken;
    next();
  } catch (err) {
    return next(
      new appError("Invalid token", 401, httpStatusText.ERROR),
    );
  }
};

module.exports = verifyToken;
