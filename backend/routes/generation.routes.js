const express = require("express");
const router = express.Router();

const Generation = require("../models/Generation");
const SavedResult = require("../models/SavedResult");
const protect = require("../middleware/auth.middleware");

// Get logged-in user's generation history
router.get("/history", protect, async (req, res) => {
    try {
        const generations = await Generation.find({  //Finds documents in the MongoDB collection that match the given condition.
            user: req.user.id,
        }).sort({ createdAt: -1 }); //We use -1 because we want the latest generated results at the top.

        res.status(200).json({
            message: "Generation history fetched successfully",
            generations,
        });

    } catch (error) {
        console.error("History Fetch Error:", error.message);

        res.status(500).json({
            message: "Unable to fetch generation history",
        });
    }
});

// Delete a generation from the logged-in user's history


// Delete a generation and its associated saved result
router.delete("/:id", protect, async (req, res) => {
    try {
        const deletedGeneration = await Generation.findOneAndDelete({
            _id: req.params.id,
            user: req.user.id,
        });

        if (!deletedGeneration) {
            return res.status(404).json({
                message: "Generation not found.",
            });
        }

        // Also remove the saved result linked to this generation
        await SavedResult.deleteMany({
            generation: deletedGeneration._id,
            user: req.user.id,
        });

        res.status(200).json({
            message: "Generation and associated saved result deleted successfully.",
        });

    } catch (error) {
        console.error("History Delete Error:", error.message);

        res.status(500).json({
            message: "Unable to delete generation.",
        });
    }
});

module.exports = router;