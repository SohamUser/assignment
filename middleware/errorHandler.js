const AppError = require("../utils/AppError");

const errorHandler = (err, req, res, next) => {
  let statusCode = err.statusCode || res.statusCode;
  let message = err.message || "Internal Server Error";

  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    statusCode = 400;
    message = "Invalid JSON payload";
  }

  if (err.name === "ValidationError") {
    statusCode = 400;
    message = Object.values(err.errors)
      .map((error) => error.message)
      .join(", ");
  }

  if (err.name === "CastError") {
    statusCode = 400;
    message = `Invalid ${err.path}`;
  }

  if (err.code === 11000) {
    statusCode = 400;
    message = `${Object.keys(err.keyValue).join(", ")} already exists`;
  }

  if (!statusCode || statusCode < 400) {
    statusCode = 500;
  }

  res.status(statusCode).json({
    success: false,
    message,
    ...(process.env.NODE_ENV === "production"
      ? {}
      : {
          stack: err.stack,
          errorType: err instanceof AppError ? "AppError" : err.name || "Error"
        })
  });
};

module.exports = errorHandler;
