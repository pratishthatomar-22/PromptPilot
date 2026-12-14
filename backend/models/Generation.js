const mongoose = require("mongoose");

//it defines how generated AI content will be stored in MongoDB.
const generationSchema = new mongoose.Schema(
    {
        user: {   //This field identifies which user created the AI generation.
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",   //This tells Mongoose that the ObjectId refers to a document in the User model.
            required: true,  //This means every generation must have an associated user.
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

const Generation = mongoose.model("Generation", generationSchema);

module.exports = Generation;