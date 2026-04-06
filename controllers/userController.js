const AppError = require("../utils/AppError");
const apiResponse = require("../utils/apiResponse");
const userService = require("../services/userService");

const listUsers = async (req, res, next) => {
  try {
    const users = await userService.listUsers();

    res.status(200).json(apiResponse("Users fetched successfully", users));
  } catch (error) {
    next(error);
  }
};

const updateUserRole = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { role } = req.body;
    const user = await userService.updateUserRole(id, role);

    if (!user) {
      throw new AppError("User not found", 404);
    }

    res.status(200).json(apiResponse("User role updated successfully", user));
  } catch (error) {
    next(error);
  }
};

const updateUserStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const user = await userService.updateUserStatus(id, status);

    if (!user) {
      throw new AppError("User not found", 404);
    }

    res.status(200).json(apiResponse("User status updated successfully", user));
  } catch (error) {
    next(error);
  }
};

module.exports = {
  listUsers,
  updateUserRole,
  updateUserStatus
};
