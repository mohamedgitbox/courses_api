const appError = require("../utils/appError");
const httpStatusText = require("../utils/httpStatusText");
const allowedTo = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.currentUser.role)) {
      return next(
        new appError("This role is not authorized to access this route", 403, httpStatusText.FAIL),
      );
    }
    next();
  };
};

module.exports = allowedTo;
