const AppError = require("../utils/AppError");
const apiResponse = require("../utils/apiResponse");
const recordService = require("../services/recordService");

const createRecord = async (req, res, next) => {
  try {
    const { userId, amount, type, category, date, note } = req.body;

    const record = await recordService.createRecord({
      userId,
      amount,
      type,
      category,
      date,
      note
    });

    res.status(201).json(apiResponse("Record created successfully", record));
  } catch (error) {
    next(error);
  }
};

const getRecords = async (req, res, next) => {
  try {
    const data = await recordService.getRecords(req.query);

    res.status(200).json(apiResponse("Records fetched successfully", data));
  } catch (error) {
    next(error);
  }
};

const updateRecord = async (req, res, next) => {
  try {
    const { id } = req.params;
    const record = await recordService.updateRecord(id, req.body);

    if (!record) {
      throw new AppError("Record not found", 404);
    }

    res.status(200).json(apiResponse("Record updated successfully", record));
  } catch (error) {
    next(error);
  }
};

const deleteRecord = async (req, res, next) => {
  try {
    const { id } = req.params;
    const record = await recordService.softDeleteRecord(id);

    if (!record) {
      throw new AppError("Record not found", 404);
    }

    res.status(200).json(apiResponse("Record deleted successfully", record));
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createRecord,
  getRecords,
  updateRecord,
  deleteRecord
};
