const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/auth.middleware");
const jobsController = require("../controllers/jobs.controller");

router.post("/", authMiddleware, jobsController.createJob);
router.get("/", authMiddleware, jobsController.getJobs);

module.exports = router;
