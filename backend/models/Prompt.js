
const mongoose = require("mongoose");

const promptSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    title: {
      type: String,
      required: true,
      trim: true,
    },

    category: {
      type: String,
      required: true,
      default: "Writing",
    },

    description: {
      type: String,
      default: "",
      trim: true,
    },

    content: {
      type: String,
      required: true,
      trim: true,
    },

    response: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);

const Prompt = mongoose.model("Prompt", promptSchema);

module.exports = Prompt;
