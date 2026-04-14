const express = require("express");
const router = express.Router();

// GET /health
router.get("/", (req, res) => {
  res.status(200).json({
    status: "UP",
    timestamp: new Date().toISOString(),
    version: "1.0.0",
  });
});

module.exports = router;
