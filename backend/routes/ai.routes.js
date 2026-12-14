const express = require("express");

const router = express.Router(); //Create router, Creates a separate router for AI-related API endpoints.

// Import AI controller
const {
    generateAIResponse
} = require("../controllers/ai.controller");

// Import authentication middleware
const protect = require("../middleware/auth.middleware");

// Protected AI generation route
router.post("/generate", protect, generateAIResponse);

module.exports = router;
