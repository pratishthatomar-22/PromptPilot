
const express = require("express");
const router = express.Router();

const protect = require("../middleware/auth.middleware");

const {
    upgradeToPro
} = require("../controllers/subscription.controller");

// Development-only Pro upgrade
router.post("/upgrade", protect, upgradeToPro);

module.exports = router;
