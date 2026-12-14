const { GoogleGenAI } = require("@google/genai"); //Imports Google's SDK class that allows Node.js to communicate with Gemini.

const ai = new GoogleGenAI({ //- new GoogleGenAI() creates a Gemini client.
    apiKey: process.env.GEMINI_API_KEY
});

module.exports = ai;
