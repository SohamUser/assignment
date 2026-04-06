const getHealthStatus = () => ({
  message: "Service is healthy",
  timestamp: new Date().toISOString()
});

module.exports = {
  getHealthStatus
};
