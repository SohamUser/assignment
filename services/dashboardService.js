const FinancialRecord = require("../models/FinancialRecord");

const baseMatch = {
  isDeleted: false
};

const getSummary = async () => {
  const [summary = {}] = await FinancialRecord.aggregate([
    { $match: baseMatch },
    {
      $group: {
        _id: null,
        totalIncome: {
          $sum: {
            $cond: [{ $eq: ["$type", "income"] }, "$amount", 0]
          }
        },
        totalExpense: {
          $sum: {
            $cond: [{ $eq: ["$type", "expense"] }, "$amount", 0]
          }
        }
      }
    },
    {
      $project: {
        _id: 0,
        totalIncome: 1,
        totalExpense: 1,
        netBalance: { $subtract: ["$totalIncome", "$totalExpense"] }
      }
    }
  ]);

  return {
    totalIncome: summary.totalIncome || 0,
    totalExpense: summary.totalExpense || 0,
    netBalance: summary.netBalance || 0
  };
};

const getCategoryBreakdown = async () =>
  FinancialRecord.aggregate([
    { $match: baseMatch },
    {
      $group: {
        _id: "$category",
        total: { $sum: "$amount" }
      }
    },
    {
      $project: {
        _id: 0,
        category: "$_id",
        total: 1
      }
    },
    { $sort: { total: -1, category: 1 } }
  ]);

const getMonthlyTrends = async () =>
  FinancialRecord.aggregate([
    { $match: baseMatch },
    {
      $group: {
        _id: {
          year: { $year: "$date" },
          month: { $month: "$date" }
        },
        income: {
          $sum: {
            $cond: [{ $eq: ["$type", "income"] }, "$amount", 0]
          }
        },
        expense: {
          $sum: {
            $cond: [{ $eq: ["$type", "expense"] }, "$amount", 0]
          }
        }
      }
    },
    {
      $project: {
        _id: 0,
        year: "$_id.year",
        month: "$_id.month",
        income: 1,
        expense: 1
      }
    },
    { $sort: { year: 1, month: 1 } }
  ]);

module.exports = {
  getSummary,
  getCategoryBreakdown,
  getMonthlyTrends
};
