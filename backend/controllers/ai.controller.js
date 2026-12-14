const ai = require("../config/gemini");
const Generation = require("../models/Generation");
const User = require("../models/User");

const FREE_MONTHLY_LIMIT = 100;
const PRO_MONTHLY_LIMIT = 1000;

// Get the first day of next month (UTC)
const getNextResetDate = () => {
    const now = new Date();

    return new Date(
        Date.UTC(
            now.getUTCFullYear(),
            now.getUTCMonth() + 1,
            1
        )
    );
};

const generateAIResponse = async (req, res) => {
    let usageReserved = false;

    try {
        const { prompt, tool } = req.body;

        // Validate prompt
        if (!prompt || typeof prompt !== "string" || !prompt.trim()) {
            return res.status(400).json({
                message: "Please enter a valid prompt.",
            });
        }

        // Limit prompt length
        if (prompt.length > 5000) {
            return res.status(400).json({
                message: "Prompt cannot exceed 5000 characters.",
            });
        }

        // Find logged-in user
        const user = await User.findById(req.user.id);

        if (!user) {
            return res.status(404).json({
                message: "User not found.",
            });
        }

        const userId = user._id;
        const currentPlan = user.plan || "free";
        const monthlyLimit =
    currentPlan === "pro"
        ? PRO_MONTHLY_LIMIT
        : FREE_MONTHLY_LIMIT;

        // Initialize usage for existing users
        await User.updateOne(
            {
                _id: userId,
                monthlyUsage: { $exists: false },
            },
            {
                $set: { monthlyUsage: 0 },
            }
        );

        // Reset usage when the reset date has arrived
        const now = new Date();

        await User.updateOne(
            {
                _id: userId,
                $or: [
                    { usageResetDate: { $exists: false } },
                    { usageResetDate: { $lte: now } },
                ],
            },
            {
                $set: {
                    monthlyUsage: 0,
                    usageResetDate: getNextResetDate(),
                },
            }
        );

        let updatedUser;
// Enforce monthly generation limit for both plans

            updatedUser = await User.findOneAndUpdate(
                {
                    _id: userId,
                    monthlyUsage: { $lt: monthlyLimit },
                },
                {
                    $inc: { monthlyUsage: 1 },
                },
                {
                    new: true,
                }
            );

            // Monthly limit reached
            if (!updatedUser) {
                return res.status(429).json({
                    message: "Monthly AI generation limit reached. Upgrade your plan or wait until your usage resets.",
                    plan: currentPlan,
                    monthlyLimit,
                });
            }

        usageReserved = true;

        // Send prompt to Gemini
        const response = await ai.models.generateContent({
            model: "gemini-3.8-flash",
            contents: prompt.trim(),
        });

        const generatedText = response.text;

        if (!generatedText) {
            throw new Error("AI returned an empty response.");
        }

        // Save generation in MongoDB
        const generation = await Generation.create({
            user: userId,
            tool: tool || "AI Writer",
            prompt: prompt.trim(),
            response: generatedText,
        });

        const remaining = Math.max(
            monthlyLimit - updatedUser.monthlyUsage,
            0
        );

        return res.status(200).json({
            message: "AI response generated successfully",
            result: generatedText,
            generationId: generation._id,
            usage: {
                plan: currentPlan,
                used: updatedUser.monthlyUsage,
                limit: monthlyLimit,
                remaining,
                resetDate: updatedUser.usageResetDate,
            },
        });

    } catch (error) {
        console.error("Gemini API Error:", error.message);

        // Return reserved usage if generation failed
        if (usageReserved) {
            try {
                await User.updateOne(
                    { _id: req.user.id },
                    { $inc: { monthlyUsage: -1 } }
                );
            } catch (rollbackError) {
                console.error(
                    "Usage Rollback Error:",
                    rollbackError.message
                );
            }
        }

        return res.status(500).json({
            message: "Failed to generate AI response. Please try again.",
        });
    }
};

module.exports = { generateAIResponse };
