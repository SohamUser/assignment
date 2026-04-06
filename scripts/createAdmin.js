const dotenv = require("dotenv");
const bcrypt = require("bcrypt");

const connectDB = require("../config/db");
const User = require("../models/User");

dotenv.config();

const createAdmin = async () => {
  const name = process.env.ADMIN_NAME || "Admin User";
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;

  if (!email || !password) {
    throw new Error("ADMIN_EMAIL and ADMIN_PASSWORD are required to seed an admin user");
  }

  const existingUser = await User.findOne({ email });

  if (existingUser) {
    existingUser.name = name;
    existingUser.role = "admin";
    existingUser.status = "active";

    if (!(await bcrypt.compare(password, existingUser.password))) {
      existingUser.password = password;
    }

    await existingUser.save();
    console.log(`Admin user updated: ${existingUser.email}`);
    return;
  }

  const adminUser = await User.create({
    name,
    email,
    password,
    role: "admin",
    status: "active"
  });

  console.log(`Admin user created: ${adminUser.email}`);
};

const run = async () => {
  try {
    await connectDB();
    await createAdmin();
    process.exit(0);
  } catch (error) {
    console.error(error.message);
    process.exit(1);
  }
};

run();
