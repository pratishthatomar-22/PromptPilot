
const User = require("../models/User");

// Development-only Pro upgrade
const upgradeToPro = async (req, res) => {
    try {
        // Prevent this test endpoint from working in production
        if (process.env.NODE_ENV === "production") {
            return res.status(403).json({
                message: "Development upgrade is not available."
            });
        }

        const user = await User.findById(req.user.id);

        if (!user) {
            return res.status(404).json({
                message: "User not found."
            });
        }

        if (user.plan === "pro") {
            return res.status(400).json({
                message: "You already have a Pro plan."
            });
        }

        user.plan = "pro";
        user.monthlyUsage = 0;
        user.usageResetDate = new Date(
            Date.UTC(
                new Date().getUTCFullYear(),
                new Date().getUTCMonth() + 1,
                1
            )
        );

        await user.save();

        res.status(200).json({
            message: "Development Pro upgrade successful.",
            plan: user.plan,
            monthlyUsage: user.monthlyUsage
        });

    } catch (error) {
        console.error("Subscription Upgrade Error:", error);

        res.status(500).json({
            message: "Unable to upgrade subscription."
        });
    }
};

module.exports = { upgradeToPro };
