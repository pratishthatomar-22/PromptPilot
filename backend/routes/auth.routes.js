const express = require("express");

const { registerUser, loginUser, getProfile }= require("../controllers/auth.controller");
const protect = require("../middleware/auth.middleware");

const router = express.Router();

router.post("/register", registerUser);  //registerUser is the controller function that handles the request.
router.post("/login", loginUser);
router.get("/profile", protect, getProfile);


module.exports = router;
