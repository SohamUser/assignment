const AppError = require("../utils/AppError");

const validate = (validator) => (req, res, next) => {
  const message = validator(req);

  if (message) {
    return next(new AppError(message, 400));
  }

  next();
};

module.exports = validate;
