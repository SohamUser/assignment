const { isNonEmptyString, isValidDate, isValidEmail, isValidObjectId } = require("../utils/validation");

const VALID_ROLES = ["viewer", "analyst", "admin"];
const VALID_STATUSES = ["active", "inactive"];
const VALID_RECORD_TYPES = ["income", "expense"];
const VALID_RECORD_SORT_FIELDS = ["date", "amount"];
const VALID_SORT_ORDERS = ["asc", "desc"];

const validateRegister = (req) => {
  const { name, email, password, role, status } = req.body;

  if (!isNonEmptyString(name)) {
    return "Name is required";
  }

  if (!isValidEmail(email)) {
    return "A valid email is required";
  }

  if (!isNonEmptyString(password) || password.trim().length < 6) {
    return "Password must be at least 6 characters long";
  }

  if (role && !VALID_ROLES.includes(role)) {
    return "Role must be one of viewer, analyst, or admin";
  }

  if (status && !VALID_STATUSES.includes(status)) {
    return "Status must be either active or inactive";
  }

  return null;
};

const validateLogin = (req) => {
  const { email, password } = req.body;

  if (!isValidEmail(email)) {
    return "A valid email is required";
  }

  if (!isNonEmptyString(password)) {
    return "Password is required";
  }

  return null;
};

const validateRecordPayload = (req) => {
  const { userId, amount, type, category, date, note } = req.body;

  if (!isValidObjectId(userId)) {
    return "A valid userId is required";
  }

  if (typeof amount !== "number" || Number.isNaN(amount)) {
    return "Amount must be a valid number";
  }

  if (!VALID_RECORD_TYPES.includes(type)) {
    return "Type must be either income or expense";
  }

  if (!isNonEmptyString(category)) {
    return "Category is required";
  }

  if (!isValidDate(date)) {
    return "A valid date is required";
  }

  if (note !== undefined && typeof note !== "string") {
    return "Note must be a string";
  }

  return null;
};

const validateRecordUpdatePayload = (req) => {
  const { userId, amount, type, category, date, note } = req.body;

  if (Object.keys(req.body).length === 0) {
    return "At least one field is required to update the record";
  }

  if (userId !== undefined && !isValidObjectId(userId)) {
    return "userId must be a valid user id";
  }

  if (amount !== undefined && (typeof amount !== "number" || Number.isNaN(amount))) {
    return "Amount must be a valid number";
  }

  if (type !== undefined && !VALID_RECORD_TYPES.includes(type)) {
    return "Type must be either income or expense";
  }

  if (category !== undefined && !isNonEmptyString(category)) {
    return "Category must be a non-empty string";
  }

  if (date !== undefined && !isValidDate(date)) {
    return "Date must be valid";
  }

  if (note !== undefined && typeof note !== "string") {
    return "Note must be a string";
  }

  return null;
};

const validateRecordQuery = (req) => {
  const { startDate, endDate, category, type, page, limit, keyword, sortBy, sortOrder } = req.query;

  if (startDate && !isValidDate(startDate)) {
    return "startDate must be a valid date";
  }

  if (endDate && !isValidDate(endDate)) {
    return "endDate must be a valid date";
  }

  if (category !== undefined && !isNonEmptyString(category)) {
    return "category must be a non-empty string";
  }

  if (type !== undefined && !VALID_RECORD_TYPES.includes(type)) {
    return "type must be either income or expense";
  }

  if (keyword !== undefined && !isNonEmptyString(keyword)) {
    return "keyword must be a non-empty string";
  }

  if (sortBy !== undefined && !VALID_RECORD_SORT_FIELDS.includes(sortBy)) {
    return "sortBy must be either date or amount";
  }

  if (sortOrder !== undefined && !VALID_SORT_ORDERS.includes(sortOrder)) {
    return "sortOrder must be either asc or desc";
  }

  if (page !== undefined && (!Number.isInteger(Number(page)) || Number(page) < 1)) {
    return "page must be a positive integer";
  }

  if (limit !== undefined && (!Number.isInteger(Number(limit)) || Number(limit) < 1)) {
    return "limit must be a positive integer";
  }

  return null;
};

const validateRoleUpdate = (req) => {
  const { role } = req.body;

  if (!VALID_ROLES.includes(role)) {
    return "Role must be one of viewer, analyst, or admin";
  }

  return null;
};

const validateStatusUpdate = (req) => {
  const { status } = req.body;

  if (!VALID_STATUSES.includes(status)) {
    return "Status must be either active or inactive";
  }

  return null;
};

const validateMongoIdParam = (req) => {
  if (!isValidObjectId(req.params.id)) {
    return "A valid resource id is required";
  }

  return null;
};

module.exports = {
  validateRegister,
  validateLogin,
  validateRecordPayload,
  validateRecordUpdatePayload,
  validateRecordQuery,
  validateRoleUpdate,
  validateStatusUpdate,
  validateMongoIdParam
};
