import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import API from "../api/axios";
import { getGenerationHistory } from "../api/generationApi";
import { getSavedResults } from "../api/savedApi";
import PageHeader from "../components/PageHeader";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

import {
  Activity,
  Zap,
  Bookmark,
  PenLine,
} from "lucide-react";

const Analytics = () => {
  const location = useLocation();  //React Router ka useLocation current URL ki information deta hai.
  const [generations, setGenerations] = useState([]);
  const [savedCount, setSavedCount] = useState(0);
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  // Scroll to AI Tools Usage chart when navigated from Dashboard
  useEffect(() => {
    if (location.hash === "#ai-tools-usage") {  //location.hash We are checking the hash portion of the URL.
      document
        .getElementById("ai-tools-usage")
        ?.scrollIntoView({  //?. is called Optional Chaining If the element exists, scrollIntoView() executes.
          behavior: "smooth",
          block: "start",
        });
    }
  }, [location.hash]);  //This is the dependency array of useEffect. It tells React when to execute the effect again.

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        setIsLoading(true);
        setError("");

        const [generationData, savedData, profileData] =
          await Promise.all([
            getGenerationHistory(),
            getSavedResults(),
            API.get("/auth/profile"),
          ]);

        setGenerations(generationData.generations || []);

        setSavedCount(
          (savedData.savedResults || []).length
        );

        setUser(profileData.data.user);

      } catch (error) {
        console.error(
          "Analytics API Error:",
          error.response?.data || error.message
        );

        setError("Unable to load analytics data.");

      } finally {
        setIsLoading(false);
      }
    };

    fetchAnalytics();
  }, []);
  const monthlyUsage = user?.monthlyUsage || 0;

  const toolCounts = generations.reduce((counts, item) => {
    counts[item.tool] = (counts[item.tool] || 0) + 1;

    return counts;
  }, {});

  const mostUsedTool = Object.entries(toolCounts).sort(
    (a, b) => b[1] - a[1]
  )[0]?.[0] || "No activity";

  const stats = [
    {
      title: "Total Generations",
      value: generations.length,
      change: "All-time generations",
      icon: Zap,
    },
    {
      title: "AI Credits Used",
      value: monthlyUsage,
      change: "Current month",
      icon: Activity,
    },
    {
      title: "Saved Results",
      value: savedCount,
      change: "Your saved content",
      icon: Bookmark,
    },
    {
      title: "Most Used Tool",
      value: mostUsedTool,
      change: "Based on all generations",
      icon: PenLine,
    },
  ];


  const weeklyData = Array.from({ length: 7 }, (_, index) => {
    const date = new Date();

    date.setHours(0, 0, 0, 0);
    date.setDate(date.getDate() - (6 - index));

    const dayGenerations = generations.filter((item) => {
      const createdDate = new Date(item.createdAt);

      return (
        createdDate.getFullYear() === date.getFullYear() &&
        createdDate.getMonth() === date.getMonth() &&
        createdDate.getDate() === date.getDate()
      );
    });

    return {
      day: date.toLocaleDateString("en-IN", {
        weekday: "short",
      }),
      generations: dayGenerations.length,
    };
  });

  const totalGenerations = generations.length;

  const toolData = Object.entries(toolCounts).map(
    ([name, count]) => ({
      name,
      value: Number(
        ((count / totalGenerations) * 100).toFixed(1)
      ),
    })
  );

  const COLORS = ["#8b5cf6", "#06b6d4", "#f59e0b", "#10b981"];

  return (
    <div className="min-w-0 select-none">
      <PageHeader
        title="Analytics"
        description="Track your AI usage and productivity."
      />

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5 mb-6 sm:mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className={"bg-[#1E1E2E] border rounded-xl p-4 sm:p-5 min-w-0"}
            >
              <div className="flex justify-between items-center gap-2 mb-4">
                <p className="text-gray-400 text-xs sm:text-sm">
                  {stat.title}
                </p>

                <Icon size={21} className="text-violet-400 shrink-0" />
              </div>

              <h2 className="text-white text-2xl font-bold">
                {stat.value}
              </h2>

              <p className="text-green-400 text-xs mt-2">
                {stat.change}
              </p>
            </div>
          );
        })}
      </div>

      {isLoading ? (
        <p className="text-gray-400 text-center py-10">
          Loading analytics...
        </p>
      ) : error ? (
        <p className="text-red-400 text-center py-10">
          {error}
        </p>
      ) : (
        <>

          {/* Weekly Usage Chart */}
          <div className="bg-[#1E1E2E] border border-gray-800 rounded-xl p-4 sm:p-6 mb-6 sm:mb-8 min-w-0">
            <h2 className="text-white text-base sm:text-lg font-semibold mb-5 sm:mb-6">
              Weekly AI Generations
            </h2>

            <div className="w-full h-64 sm:h-72 min-w-0">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={weeklyData}
                  margin={{ top: 5, right: 5, left: -20, bottom: 5 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="#374151"
                  />

                  <XAxis
                    dataKey="day"
                    stroke="#9ca3af"
                    tick={{ fontSize: 12 }}
                  />

                  <YAxis
                    stroke="#9ca3af"
                    tick={{ fontSize: 12 }}
                    width={40}
                  />

                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#151522",
                      border: "1px solid #374151",
                      borderRadius: "8px",
                      color: "#ffffff",
                    }}
                  />

                  <Bar
                    dataKey="generations"
                    fill="#8b5cf6"
                    radius={[6, 6, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Tool Usage Chart */}
          <div
            id="ai-tools-usage"
            className="bg-[#1E1E2E] border border-gray-800 rounded-xl p-4 sm:p-6 min-w-0 scroll-mt-6"
          >
            <h2 className="text-white text-base sm:text-lg font-semibold mb-5 sm:mb-6">
              AI Tools Usage
            </h2>

            <div className="w-full h-64 sm:h-72 min-w-0">
              {toolData.length > 0 ? (
                <div className="w-full h-64 sm:h-72 min-w-0">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={toolData}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="45%"
                        outerRadius="65%"
                        label={({ value }) => `${value}%`}
                      >
                        {toolData.map((entry, index) => (
                          <Cell
                            key={entry.name}
                            fill={COLORS[index % COLORS.length]}
                          />
                        ))}
                      </Pie>

                      <Tooltip />

                      <Legend
                        wrapperStyle={{
                          fontSize: "12px",
                          paddingTop: "8px",
                        }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              ) : (
                <p className="text-gray-400 text-center py-20">
                  No AI generations available yet.
                </p>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Analytics;
