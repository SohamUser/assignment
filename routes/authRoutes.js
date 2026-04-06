const express = require("express");

const { login, register } = require("../controllers/authController");
const validate = require("../middleware/validateRequest");
const { validateLogin, validateRegister } = require("../middleware/validators");

const router = express.Router();

router.post("/register", validate(validateRegister), register);
router.post("/login", validate(validateLogin), login);

module.exports = router;
