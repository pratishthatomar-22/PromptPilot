import { useState, useEffect } from "react";
import API from "../api/axios";
import PageHeader from "../components/PageHeader";
import { upgradeToPro } from "../api/subscriptionApi";
import { Check, Zap, Crown } from "lucide-react";

const Subscription = () => {
  const [billing, setBilling] = useState("monthly");
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [isUpgrading, setIsUpgrading] = useState(false);
  const [upgradeMessage, setUpgradeMessage] = useState("");
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setIsLoading(true);
        setError("");

        const response = await API.get("/auth/profile");

        setUser(response.data.user);

      } catch (error) {
        console.error("Profile Error:", error);

        setError(
          error.response?.data?.message ||
          "Unable to load subscription details."
        );

      } finally {
        setIsLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const handleUpgrade = async () => {
    try {
      setIsUpgrading(true);
      setUpgradeMessage("");

      await upgradeToPro();

      // Fetch updated user information
      const response = await API.get("/auth/profile");
      setUser(response.data.user);

      setUpgradeMessage("Successfully upgraded to Pro!");

    } catch (error) {
      setUpgradeMessage(
        error.response?.data?.message ||
        "Unable to upgrade. Please try again."
      );
    } finally {
      setIsUpgrading(false);
    }
  };

  const currentPlan = user?.plan || "free";
  const monthlyUsage = user?.monthlyUsage || 0;

  const monthlyLimit = currentPlan === "pro" ? 1000 : 100;

  const remaining = Math.max(monthlyLimit - monthlyUsage, 0);

  const usagePercentage = Math.min((monthlyUsage / monthlyLimit) * 100, 100);

  const plans = [
    {
      name: "Free",
      icon: Zap,
      monthlyPrice: 0,
      yearlyPrice: 0,
      description: "Perfect for getting started.",
      features: [
        "100 AI credits per month",
        "Basic AI tools",
        "Save generated results",
        "Create personal prompts",
      ],
      current: currentPlan === "free",
    },
    {
      name: "Pro",
      icon: Crown,
      monthlyPrice: 199,
      yearlyPrice: 499,
      description: "For users who need more AI power.",
      features: [
        "1,000 AI credits per month",
        "Access to all AI tools",
        "Unlimited saved results",
        "Unlimited personal prompts",
        "Priority AI generation",
      ],
      current: currentPlan === "pro",
    },
  ];

  return (
    <div className="select-none">
      <PageHeader
        title="Subscription Plans"
        description="Choose a plan that works best for you."
      />

      {/* Billing Toggle */}
      <div className="flex justify-center mb-6 sm:mb-8">
        <div className="bg-[#1e1e2e] p-1 rounded-xl flex gap-1 sm:gap-2">
          <button
            type="button"
            onClick={() => setBilling("monthly")}
            className={`px-4 sm:px-5 py-2 rounded-lg text-sm ${billing === "monthly"
                ? "bg-violet-600 text-white"
                : "text-gray-400"
              }`}
          >
            Monthly
          </button>

          <button
            type="button"
            onClick={() => setBilling("yearly")}
            className={`px-4 sm:px-5 py-2 rounded-lg text-sm ${billing === "yearly"
                ? "bg-violet-600 text-white"
                : "text-gray-400"
              }`}
          >
            Yearly
          </button>
        </div>
      </div>
{upgradeMessage && (
    <p className="text-center text-sm text-green-400 mb-5">
        {upgradeMessage}
    </p>
)}
      {/* Pricing Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 max-w-4xl mx-auto">
        {plans.map((plan) => {
          const Icon = plan.icon;

          const price =
            billing === "monthly"
              ? plan.monthlyPrice
              : plan.yearlyPrice;

          const priceUnit =
            plan.name === "Free"
              ? "month"
              : billing === "monthly"
                ? "month"
                : "year";

          return (
            <div
              key={plan.name}
              className="bg-[#1e1e2e] border border-gray-800 hover:border-violet-500 rounded-2xl p-5 sm:p-7 min-w-0 transition-all duration-200"
            >
              <div className="flex flex-wrap justify-between items-center gap-3 mb-5">
                <div className="flex items-center gap-3">
                  <div className="bg-violet-600/20 p-3 rounded-xl shrink-0">
                    <Icon size={22} className="text-violet-400" />
                  </div>

                  <h2 className="text-lg sm:text-xl font-semibold text-white">
                    {plan.name}
                  </h2>
                </div>

                {plan.current && (
                  <span className="text-xs bg-green-500/20 text-green-400 px-3 py-1 rounded-full">
                    Current Plan
                  </span>
                )}
              </div>

              <p className="text-gray-400 text-sm mb-5 sm:mb-6">
                {plan.description}
              </p>

              <div className="mb-5 sm:mb-6">
                <span className="text-3xl sm:text-4xl font-bold text-white">
                  ₹{price}
                </span>

                <span className="text-gray-400 text-sm">
                  {" "}/ {priceUnit}
                </span>

                {plan.name === "Pro" && billing === "yearly" && (
                  <p className="text-green-400 text-xs mt-2">
                    Billed once annually
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={handleUpgrade}
                disabled={plan.current || isUpgrading}
                className={`w-full py-3 rounded-xl font-medium mb-6 sm:mb-7 ${plan.current
                    ? "bg-gray-700 text-gray-400 cursor-not-allowed"
                    : "bg-violet-600 hover:bg-violet-700 text-white"
                  }`}
              >
                {plan.current ? "Current Plan" : isUpgrading ? "Upgrading..." : "Upgrade to Pro"}
              </button>

              <h3 className="text-white font-medium mb-4">
                What's included:
              </h3>

              <div className="space-y-4">
                {plan.features.map((feature) => (
                  <div
                    key={feature}
                    className="flex items-start gap-3 text-gray-300 text-sm"
                  >
                    <Check
                      size={17}
                      className="text-green-400 shrink-0 mt-0.5"
                    />

                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
      <div className="bg-[#1e1e2e] border border-gray-800 rounded-2xl p-4 sm:p-6 mt-6 sm:mt-8">

        <h2 className="text-white font-semibold text-base sm:text-lg mb-2">
          Your Current Usage
        </h2>

            <p className="text-gray-400 text-sm mb-4">
              You've used {monthlyUsage} out of {monthlyLimit} monthly AI credits.
            </p>

            <div className="w-full bg-gray-700 rounded-full h-3">
              <div
                className="bg-violet-500 h-3 rounded-full transition-all duration-500"
                style={{ width: `${usagePercentage}%` }}
              />
            </div>

            <p className="text-gray-500 text-xs mt-2">
              {remaining} credits remaining
            </p>
        
        
          <p className="text-gray-400 text-sm">
            You've used {monthlyUsage} AI generations on your Pro plan.
          </p>
        

      </div>
    </div>
  );
};

export default Subscription;
