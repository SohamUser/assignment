const mongoose = require("mongoose");

const isNonEmptyString = (value) => typeof value === "string" && value.trim().length > 0;

const isValidEmail = (value) =>
  isNonEmptyString(value) && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

const isValidDate = (value) => !Number.isNaN(new Date(value).getTime());

const isValidObjectId = (value) => mongoose.Types.ObjectId.isValid(value);

module.exports = {
  isNonEmptyString,
  isValidEmail,
  isValidDate,
  isValidObjectId
};
