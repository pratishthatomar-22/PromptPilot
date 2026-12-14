const express = require("express");
const router = express.Router();

const SavedResult = require("../models/SavedResult");
const Generation = require("../models/Generation");
const protect = require("../middleware/auth.middleware");

// Save a generation
router.post("/", protect, async (req, res) => {
    try {
        const { generationId } = req.body; //obj destructuring

        if (!generationId) {
            return res.status(400).json({
                message: "Generation ID is required.",
            });
        }

        // Find the generation belonging to this user
        const generation = await Generation.findOne({
            _id: generationId, //Finds the requested generation
            user: req.user.id,
        });

        if (!generation) {
            return res.status(404).json({
                message: "Generation not found.",
            });
        }

        // Prevent duplicate saved results
        const alreadySaved = await SavedResult.findOne({
            user: req.user.id,
            generation: generationId,
        });

        if (alreadySaved) {
            return res.status(409).json({
                message: "This result is already saved.",
            });
        }

        const savedResult = await SavedResult.create({
            user: req.user.id,
            generation: generation._id,
            title: generation.prompt.slice(0, 35),
            tool: generation.tool,
            prompt: generation.prompt,
            response: generation.response,
        });

        res.status(201).json({
            message: "Result saved successfully.",
            savedResult,
        });

    } catch (error) {
        console.error("Save Result Error:", error.message);

        res.status(500).json({
            message: "Unable to save result.",
        });
    }
});

// Get logged-in user's saved results
router.get("/", protect, async (req, res) => {
    try {
        const savedResults = await SavedResult.find({
            user: req.user.id,
        }).sort({ createdAt: -1 });

        res.status(200).json({
            message: "Saved results fetched successfully.",
            savedResults,
        });

    } catch (error) {
        console.error("Fetch Saved Results Error:", error.message);

        res.status(500).json({
            message: "Unable to fetch saved results.",
        });
    }
});

// Remove a saved result
router.delete("/:id", protect, async (req, res) => {
    try {
        const deletedResult = await SavedResult.findOneAndDelete({
            _id: req.params.id,
            user: req.user.id,
        });

        if (!deletedResult) {
            return res.status(404).json({
                message: "Saved result not found.",
            });
        }

        res.status(200).json({
            message: "Saved result removed successfully.",
        });

    } catch (error) {
        console.error("Remove Saved Result Error:", error.message);

        res.status(500).json({
            message: "Unable to remove saved result.",
        });
    }
});

module.exports = router;
