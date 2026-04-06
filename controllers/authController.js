const AppError = require("../utils/AppError");
const User = require("../models/User");
const apiResponse = require("../utils/apiResponse");
const generateToken = require("../utils/generateToken");

const register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      throw new AppError("User already exists", 400);
    }

    const user = await User.create({
      name,
      email,
      password,
      role: "viewer",
      status: "active"
    });

    const token = generateToken(user._id);

    res.status(201).json(
      apiResponse("User registered successfully", {
        token,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
          status: user.status,
          createdAt: user.createdAt
        }
      })
    );
  } catch (error) {
    next(error);
  }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    if (!user || !(await user.matchPassword(password))) {
      throw new AppError("Invalid email or password", 401);
    }

    if (user.status !== "active") {
      throw new AppError("User account is inactive", 403);
    }

    const token = generateToken(user._id);

    res.status(200).json(
      apiResponse("Login successful", {
        token,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
          status: user.status,
          createdAt: user.createdAt
        }
      })
    );
  } catch (error) {
    next(error);
  }
};

module.exports = {
  register,
  login
};
