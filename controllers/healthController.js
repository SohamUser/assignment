const healthService = require("../services/healthService");
const apiResponse = require("../utils/apiResponse");

const getHealthStatus = (req, res) => {
  const health = healthService.getHealthStatus();

  res.status(200).json(apiResponse("Health check successful", health));
};

module.exports = {
  getHealthStatus
};
