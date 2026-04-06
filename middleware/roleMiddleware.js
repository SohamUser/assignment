const AppError = require("../utils/AppError");

const VALID_ROLES = ["viewer", "analyst", "admin"];

const authorize = (roles = []) => {
  const allowedRoles = Array.isArray(roles)
    ? roles.filter((role) => VALID_ROLES.includes(role))
    : [];

  return (req, res, next) => {
    if (!req.user) {
      return next(new AppError("Unauthorized", 401));
    }

    if (!allowedRoles.includes(req.user.role)) {
      return next(new AppError("Forbidden: insufficient role", 403));
    }

    next();
  };
};

module.exports = authorize;
