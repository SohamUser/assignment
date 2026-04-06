const express = require("express");

const {
  getCategoryBreakdown,
  getMonthlyTrends,
  getSummary
} = require("../controllers/dashboardController");
const authMiddleware = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");

const router = express.Router();

router.use(authMiddleware);

router.get("/summary", authorize(["viewer", "analyst", "admin"]), getSummary);
router.get("/category", authorize(["analyst", "admin"]), getCategoryBreakdown);
router.get("/trends", authorize(["analyst", "admin"]), getMonthlyTrends);

module.exports = router;
