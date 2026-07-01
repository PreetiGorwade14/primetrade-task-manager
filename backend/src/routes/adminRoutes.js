const express = require("express");
const router = express.Router();

const { getAdminStats } = require("../controllers/adminController");

const { protect } = require("../middleware/auth");
const authorize = require("../middleware/authorize");

// ONLY ADMIN CAN ACCESS
router.get("/dashboard", protect, authorize("admin"), getAdminStats);

module.exports = router;