const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/auth.middleware");
const analyticsController = require("../controllers/analytics.controller");

router.get("/summary", authMiddleware, analyticsController.getSummary);

module.exports = router;
