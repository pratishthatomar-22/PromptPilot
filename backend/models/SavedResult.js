const mongoose = require("mongoose");

const savedResultSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        generation: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Generation",
            required: true,
        },

        title: {
            type: String,
            required: true,
        },

        tool: {
            type: String,
            required: true,
        },

        prompt: {
            type: String,
            required: true,
        },

        response: {
            type: String,
            required: true,
        },
    },
    {
        timestamps: true,
    }
);

const SavedResult = mongoose.model("SavedResult", savedResultSchema);

module.exports = SavedResult;