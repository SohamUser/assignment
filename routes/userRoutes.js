const express = require("express");

const {
  listUsers,
  updateUserRole,
  updateUserStatus
} = require("../controllers/userController");
const authMiddleware = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");
const validate = require("../middleware/validateRequest");
const {
  validateMongoIdParam,
  validateRoleUpdate,
  validateStatusUpdate
} = require("../middleware/validators");

const router = express.Router();

router.use(authMiddleware);
router.use(authorize(["admin"]));

router.get("/", listUsers);
router.patch("/:id/role", validate(validateMongoIdParam), validate(validateRoleUpdate), updateUserRole);
router.patch("/:id/status", validate(validateMongoIdParam), validate(validateStatusUpdate), updateUserStatus);

module.exports = router;
