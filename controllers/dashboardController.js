const apiResponse = require("../utils/apiResponse");
const dashboardService = require("../services/dashboardService");

const getSummary = async (req, res, next) => {
  try {
    const summary = await dashboardService.getSummary();

    res.status(200).json(apiResponse("Dashboard summary fetched successfully", summary));
  } catch (error) {
    next(error);
  }
};

const getCategoryBreakdown = async (req, res, next) => {
  try {
    const categories = await dashboardService.getCategoryBreakdown();

    res.status(200).json(apiResponse("Dashboard category breakdown fetched successfully", categories));
  } catch (error) {
    next(error);
  }
};

const getMonthlyTrends = async (req, res, next) => {
  try {
    const trends = await dashboardService.getMonthlyTrends();

    res.status(200).json(apiResponse("Dashboard trends fetched successfully", trends));
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getSummary,
  getCategoryBreakdown,
  getMonthlyTrends
};
