import Navbar from "../components/Navbar";
import { useEffect, useState } from "react";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";
import { getGenerationHistory } from "../api/generationApi";
import { getSavedResults } from "../api/savedApi";

import {
    FileText,
    History,
    Bookmark,
    ArrowUpRight,
    PenLine,
    Mail,
    RefreshCw,
    FileSearch,
    Clock,
    ArrowRight
} from "lucide-react";




const aiTools = [
    {
        title: "AI Writer",
        description: "Generate engaging content using AI.",
        icon: PenLine,
    },
    {
        title: "Email Writer",
        description: "Create professional emails in seconds.",
        icon: Mail,
    },
    {
        title: "Text Summarizer",
        description: "Summarize lengthy text instantly.",
        icon: FileSearch,
    },
    {
        title: "AI Rewriter",
        description: "Rewrite and improve your content.",
        icon: RefreshCw,
    },
];





const Dashboard = () => {

    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [profileError, setProfileError] = useState("");
    const [activities, setActivities] = useState([]);
    const [activityLoading, setActivityLoading] = useState(true);
const [generationRecords, setGenerationRecords] = useState([]);
const [savedResultsCount, setSavedResultsCount] = useState(0);
    useEffect(() => {
        const fetchProfile = async () => {
            try {
                setIsLoading(true);
                setProfileError("");

                const response = await API.get("/auth/profile");

                setUser(response.data.user);

            } catch (error) {
                console.error(
                    "Profile API Error:",
                    error.response?.data || error.message
                );

                setProfileError("Unable to load usage information.");

            } finally {
                setIsLoading(false);
            }
        };

        fetchProfile();
    }, []);

    useEffect(() => {
    const fetchActivities = async () => {
        try {
            setActivityLoading(true);

            const [generationData, savedData] = await Promise.all([
    getGenerationHistory(),
    getSavedResults(),
]);

const generations = generationData.generations || [];
const savedResults = savedData.savedResults || [];

setGenerationRecords(generations);
setSavedResultsCount(savedResults.length);

            const formattedActivities = generations.slice(0, 5).map((item) => ({
                id: item._id,
                title: item.prompt,
                type: item.tool,
                time: new Date(item.createdAt).toLocaleString("en-IN", {
                    day: "2-digit",
                    month: "short",
                    hour: "2-digit",
                    minute: "2-digit",
                }),
            }));

            setActivities(formattedActivities);
        } catch (error) {
            console.error(
                "Recent Activity Error:",
                error.response?.data || error.message
            );
        } finally {
            setActivityLoading(false);
        }
    };

    fetchActivities();
}, []);

    const currentPlan = user?.plan || "free";

    const monthlyUsage = user?.monthlyUsage || 0;

    const monthlyLimit = currentPlan === "pro" ? 1000 : 100;

    const remaining = Math.max(monthlyLimit - monthlyUsage, 0)
    

    const usagePercentage = Math.min((monthlyUsage / monthlyLimit) * 100, 100);

    const resetDate = user?.usageResetDate
        ? new Date(user.usageResetDate).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
        })
        : "Next month";

        const toolCounts = generationRecords.reduce((counts, item) => {
    counts[item.tool] = (counts[item.tool] || 0) + 1;
    return counts;
}, {});

const mostUsedTool = Object.entries(toolCounts).sort(
    (a, b) => b[1] - a[1]
)[0]?.[0] || "No activity";

const dashboardStats = [
    {
        title: "Most Used Tool",
        value: mostUsedTool,
        icon: PenLine,
        path: "/analytics#ai-tools-usage",
    },
    {
        title: "Saved Results",
        value: savedResultsCount,
        icon: Bookmark,
        path: "/saved",
    },
    {
        title: "Total Generations",
        value: generationRecords.length,
        icon: FileText,
        path: "/history",
    },
    {
        title: "Monthly Usage",
        value: monthlyUsage,
        icon: Clock,
    },
];

    return (
        <>
            <Navbar />

            <div className="text-white space-y-8 select-none">

                {/* Statistics Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 ">

                    {dashboardStats.length > 0 ? (

                        dashboardStats.map((item) => {
                            const Icon = item.icon;

                            return (
                                <button
                                    type="button"
                                    key={item.title}
                                    onClick={() => navigate(item.path)}
                                    className="w-full text-left bg-[#1E1E2E] border border-gray-800 rounded-xl p-5 hover:border-violet-500 hover:-translate-y-1 hover:shadow-lg hover:shadow-violet-500/5 transition-all duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-violet-500"
                                >

                                    <div className="flex justify-between items-center">

                                        <div className="bg-violet-500/10 p-3 rounded-lg">
                                            <Icon
                                                className="text-violet-400"
                                                size={22}
                                            />
                                        </div>

                                    </div>

                                    <h2 className="text-2xl font-bold mt-5">
                                        {item.value}
                                    </h2>

                                    <div className="flex justify-between items-center mt-1">

                                        <p className="text-gray-400 text-sm">
                                            {item.title}
                                        </p>


                                    </div>

                                </button>
                            );
                        })

                    ) : (

                        <div className="col-span-full bg-[#1E1E2E] border border-gray-800 rounded-xl p-8 text-center">
                            <p className="text-gray-400">
                                No statistics available yet.
                            </p>
                        </div>

                    )}

                </div>


                {/* Usage and Subscription */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">

                    <div className="lg:col-span-2 bg-gradient-to-r from-violet-700 to-purple-600 rounded-xl p-6">

                        <h2 className="text-xl font-semibold">
                            Your AI Usage
                        </h2>

                        {isLoading ? (
                            <p className="text-violet-100 text-sm mt-3">
                                Loading your usage...
                            </p>
                        ) : profileError ? (
                            <p className="text-red-200 text-sm mt-3">
                                {profileError}
                            </p>
                        ) : (
                            <>
                                <p className="text-violet-100 text-sm mt-2">
                                    {monthlyLimit !== null
                                        ? `You've used ${monthlyUsage} out of ${monthlyLimit} monthly credits.`
                                        : `You've used ${monthlyUsage} AI generations.`}
                                </p>

                                {monthlyLimit !== null && (
                                    <>
                                        <div className="w-full bg-white/20 h-3 rounded-full mt-6">
                                            <div
                                                className="bg-white h-3 rounded-full transition-all duration-500"
                                                style={{ width: `${usagePercentage}%` }}
                                            />
                                        </div>

                                        <div className="flex justify-between mt-3 text-sm">
                                            <span>{monthlyUsage} credits used</span>
                                            <span>{remaining} remaining</span>
                                        </div>

                                        <p className="text-violet-100 text-xs mt-3">
                                            Resets on {resetDate}
                                        </p>
                                    </>
                                )}
                            </>
                        )}

                    </div>


                    <div className="bg-[#1E1E2E] border border-gray-800 rounded-xl p-6">

                        <p className="text-gray-400 text-sm">
                            Current Plan
                        </p>

                        <h2 className="text-2xl font-bold mt-3">
                            {isLoading
                                ? "Loading..."
                                : `${currentPlan.charAt(0).toUpperCase()}${currentPlan.slice(1)} Plan`}
                        </h2>

                        <p className="text-gray-400 text-sm mt-2">
                            {currentPlan === "free"
                                ? "100 monthly credits"
                                : "Unlimited monthly generations"}
                        </p>

                        <button
                            type="button"
                            onClick={() => navigate("/subscription")}
                            className="mt-6 bg-violet-600 hover:bg-violet-700 active:scale-95 px-4 py-2 rounded-lg text-sm transition-all duration-200 cursor-pointer"
                        >
                            Upgrade Plan
                            <ArrowUpRight size={16} className="inline ml-2" />
                        </button>

                    </div>

                </div>


                {/* AI Tools */}
                <div>

                    <div className="flex justify-between items-center mb-5">

                        <div>
                            <h2 className="text-xl font-semibold">
                                Explore AI Tools
                            </h2>

                            <p className="text-gray-400 text-sm mt-1">
                                Choose a tool and start creating
                            </p>
                        </div>

                        <button
                            type="button"
                            onClick={() => {
                                window.scrollTo(0, 0);
                                navigate("/tools")
                            }
                            }
                            className="text-violet-400 text-sm hover:text-violet-300 transition cursor-pointer"
                        >
                            View All
                            <ArrowRight size={16} className="inline ml-1" />
                        </button>

                    </div>


                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                        {aiTools.length > 0 ? (

                            aiTools.slice(0, 2).map((tool) => {
                                const Icon = tool.icon;

                                return (
                                    <button
                                        type="button"
                                        key={tool.title}
                                        className="w-full text-left bg-[#1E1E2E] border border-gray-800 rounded-xl p-5"
                                    >

                                        <div className="bg-violet-500/10 w-fit p-3 rounded-lg">
                                            <Icon
                                                size={24}
                                                className="text-violet-400"
                                            />
                                        </div>

                                        <h3 className="font-semibold mt-5">
                                            {tool.title}
                                        </h3>

                                        <p className="text-gray-400 text-sm mt-2">
                                            {tool.description}
                                        </p>

                                    </button>
                                );
                            })

                        ) : (

                            <div className="col-span-full bg-[#1E1E2E] border border-gray-800 rounded-xl p-8 text-center">
                                <p className="text-gray-400">
                                    No AI tools available right now.
                                </p>
                            </div>

                        )}

                    </div>

                </div>


                {/* Recent Activity */}
                <div className="bg-[#1E1E2E] border border-gray-800 rounded-xl p-4 sm:p-6">

                    <div className="flex justify-between items-center mb-5">

                        <h2 className="text-xl font-semibold">
                            Recent Activity
                        </h2>

                        <History className="text-gray-400" />

                    </div>

                   {activityLoading ? (
    <p className="text-gray-400 text-sm py-5 text-center">
        Loading recent activity...
    </p>
) : activities.length > 0 ? (
    <div className="space-y-5">
        {activities.map((activity) => (
            <div
                key={activity.id}
                className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 border-b border-gray-800 pb-4 last:border-0 last:pb-0"
            >
                <div>
                    <h3 className="text-sm font-medium">
                        {activity.title.length > 60
                            ? `${activity.title.slice(0, 60)}...`
                            : activity.title}
                    </h3>

                    <p className="text-gray-400 text-xs mt-1">
                        {activity.type}
                    </p>
                </div>

                <span className="text-gray-500 text-xs whitespace-nowrap">
                    {activity.time}
                </span>
            </div>
        ))}
    </div>
) : (
    <div className="text-center py-10">
        <History
            size={35}
            className="text-gray-500 mx-auto mb-4"
        />

        <h3 className="font-medium text-gray-300">
            No recent activity
        </h3>

        <p className="text-gray-500 text-sm mt-2">
            Your recent AI generations will appear here.
        </p>
    </div>
)}
                </div>

            </div>
        </>
    );
};

export default Dashboard;
