const FinancialRecord = require("../models/FinancialRecord");
const User = require("../models/User");
const AppError = require("../utils/AppError");
const escapeRegex = require("../utils/escapeRegex");

const SORTABLE_FIELDS = ["date", "amount"];
const SORT_ORDERS = ["asc", "desc"];

const ensureUserExists = async (userId) => {
  const user = await User.findById(userId).select("_id");

  if (!user) {
    throw new AppError("Referenced user not found", 404);
  }
};

const buildFilters = ({ startDate, endDate, category, type, keyword }) => {
  const filters = { isDeleted: false };

  if (category) {
    filters.category = category;
  }

  if (type) {
    filters.type = type;
  }

  if (keyword) {
    filters.note = {
      $regex: escapeRegex(keyword),
      $options: "i"
    };
  }

  if (startDate || endDate) {
    filters.date = {};

    if (startDate) {
      filters.date.$gte = new Date(startDate);
    }

    if (endDate) {
      filters.date.$lte = new Date(endDate);
    }
  }

  return filters;
};

const getPagination = ({ page = 1, limit = 10 }) => {
  const parsedPage = Math.max(parseInt(page, 10) || 1, 1);
  const parsedLimit = Math.max(parseInt(limit, 10) || 10, 1);

  return {
    page: parsedPage,
    limit: parsedLimit,
    skip: (parsedPage - 1) * parsedLimit
  };
};

const getSortOptions = ({ sortBy = "date", sortOrder = "desc" }) => {
  const resolvedSortBy = SORTABLE_FIELDS.includes(sortBy) ? sortBy : "date";
  const resolvedSortOrder = SORT_ORDERS.includes(sortOrder) ? sortOrder : "desc";

  return {
    [resolvedSortBy]: resolvedSortOrder === "asc" ? 1 : -1,
    createdAt: -1
  };
};

const createRecord = async (payload) => {
  await ensureUserExists(payload.userId);
  return FinancialRecord.create(payload);
};

const getRecords = async (query) => {
  const filters = buildFilters(query);
  const { page, limit, skip } = getPagination(query);
  const sort = getSortOptions(query);

  const [records, totalRecords] = await Promise.all([
    FinancialRecord.find(filters)
      .populate("userId", "name email role")
      .sort(sort)
      .skip(skip)
      .limit(limit),
    FinancialRecord.countDocuments(filters)
  ]);

  return {
    records,
    pagination: {
      page,
      limit,
      totalRecords,
      totalPages: Math.ceil(totalRecords / limit) || 1
    }
  };
};

const updateRecord = async (recordId, payload) => {
  if (payload.userId) {
    await ensureUserExists(payload.userId);
  }

  return FinancialRecord.findOneAndUpdate(
    { _id: recordId, isDeleted: false },
    payload,
    {
      new: true,
      runValidators: true
    }
  ).populate("userId", "name email role");
};

const softDeleteRecord = async (recordId) =>
  FinancialRecord.findOneAndUpdate(
    { _id: recordId, isDeleted: false },
    { isDeleted: true },
    { new: true }
  );

module.exports = {
  createRecord,
  getRecords,
  updateRecord,
  softDeleteRecord
};
