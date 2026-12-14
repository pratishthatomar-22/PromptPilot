
const express = require("express");
const router = express.Router();

const Prompt = require("../models/Prompt");
const protect = require("../middleware/auth.middleware");

// CREATE PROMPT
router.post("/", protect, async (req, res) => {
    try {
        const { title, category, description, content } = req.body;

        if (!title?.trim() || !content?.trim()) {
            return res.status(400).json({
                message: "Title and prompt content are required.",
            });
        }

        const prompt = await Prompt.create({
            user: req.user.id,
            title,
            category,
            description,
            content,
        });

        res.status(201).json({
            message: "Prompt created successfully.",
            prompt,
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to create prompt.",
            error: error.message,
        });
    }
});


// GET ALL PROMPTS
router.get("/", protect, async (req, res) => {
    try {
        const prompts = await Prompt.find({
            user: req.user.id,
        }).sort({ createdAt: -1 });

        res.status(200).json({
            prompts,
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch prompts.",
            error: error.message,
        });
    }
});


// UPDATE PROMPT
router.put("/:id", protect, async (req, res) => {
    try {
        const { title, category, description, content } = req.body;

        if (!title?.trim() || !content?.trim()) {
            return res.status(400).json({
                message: "Title and prompt content are required.",
            });
        }

        const prompt = await Prompt.findOneAndUpdate(
            {
                _id: req.params.id,
                user: req.user.id,
            },
            {
                title,
                category,
                description,
                content,
            },
            {
                new: true,
                runValidators: true,
            }
        );

        if (!prompt) {
            return res.status(404).json({
                message: "Prompt not found.",
            });
        }

        res.status(200).json({
            message: "Prompt updated successfully.",
            prompt,
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to update prompt.",
            error: error.message,
        });
    }
});


// DELETE PROMPT
router.delete("/:id", protect, async (req, res) => {
    try {
        const prompt = await Prompt.findOneAndDelete({
            _id: req.params.id,
            user: req.user.id,
        });

        if (!prompt) {
            return res.status(404).json({
                message: "Prompt not found.",
            });
        }

        res.status(200).json({
            message: "Prompt deleted successfully.",
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to delete prompt.",
            error: error.message,
        });
    }
});

module.exports = router;
