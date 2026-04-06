const express = require("express");

const {
  createRecord,
  deleteRecord,
  getRecords,
  updateRecord
} = require("../controllers/recordController");
const authMiddleware = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");
const validate = require("../middleware/validateRequest");
const {
  validateMongoIdParam,
  validateRecordPayload,
  validateRecordQuery,
  validateRecordUpdatePayload
} = require("../middleware/validators");

const router = express.Router();

router.use(authMiddleware);

router
  .route("/")
  .post(authorize(["admin"]), validate(validateRecordPayload), createRecord)
  .get(authorize(["viewer", "analyst", "admin"]), validate(validateRecordQuery), getRecords);

router
  .route("/:id")
  .put(authorize(["admin"]), validate(validateMongoIdParam), validate(validateRecordUpdatePayload), updateRecord)
  .delete(authorize(["admin"]), validate(validateMongoIdParam), deleteRecord);

module.exports = router;
