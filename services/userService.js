const User = require("../models/User");

const listUsers = async () =>
  User.find({}, "name email role status createdAt").sort({ createdAt: -1 });

const updateUserRole = async (userId, role) =>
  User.findByIdAndUpdate(
    userId,
    { role },
    {
      new: true,
      runValidators: true
    }
  ).select("name email role status createdAt");

const updateUserStatus = async (userId, status) =>
  User.findByIdAndUpdate(
    userId,
    { status },
    {
      new: true,
      runValidators: true
    }
  ).select("name email role status createdAt");

module.exports = {
  listUsers,
  updateUserRole,
  updateUserStatus
};
