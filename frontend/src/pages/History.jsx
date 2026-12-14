
import { useState, useEffect } from "react";
import {
    saveGeneration,
    getSavedResults,
    removeSavedResult,
} from "../api/savedApi";

import {
  Search,
  History as HistoryIcon,
  Trash2,
  FileText,
  Clock,
  Bookmark,
  Check,
} from "lucide-react";

import {
  getGenerationHistory,
  deleteGeneration,
} from "../api/generationApi";

const History = () => {
  const [history, setHistory] = useState([]);
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
const [savedIds, setSavedIds] = useState([]);
const [savedResultMap, setSavedResultMap] = useState({});


const fetchSavedStatus = async () => {
    try {
        const data = await getSavedResults();

        const savedMap = {};

        data.savedResults.forEach((item) => {
            savedMap[item.generation] = item._id;
        });

        setSavedResultMap(savedMap);
        setSavedIds(Object.keys(savedMap));

    } catch (error) {
        console.error("Fetch Saved Status Error:", error);
    }
};

useEffect(() => {
    fetchSavedStatus();
}, []);

  // Fetch History from MongoDB
  const fetchHistory = async () => {
    try {
      setIsLoading(true);
      setError("");

      const data = await getGenerationHistory();

      const formattedHistory = data.generations.map((item) => ({
        id: item._id,
        title:
          item.prompt.length > 35
            ? `${item.prompt.slice(0, 35)}...`
            : item.prompt,
        tool: item.tool,
        date: new Date(item.createdAt).toLocaleString("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric",
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
        }),
        content: item.prompt,
        response: item.response,
      }));

      setHistory(formattedHistory);

    } catch (error) {
      console.error(
        "History Fetch Error:",
        error.response?.data || error.message
      );

      setError(
        error.response?.data?.message ||
        "Unable to load history. Please try again."
      );

    } finally {
      setIsLoading(false);
    }
  };

  // Load history when page opens
  useEffect(() => {
    fetchHistory();
  }, []);

  // Delete History from MongoDB
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this history item?"
    );

    if (!confirmDelete) return;

    try {
      await deleteGeneration(id);

      setHistory((prev) =>
        prev.filter((item) => item.id !== id)
      );

    } catch (error) {
      console.error(
        "History Delete Error:",
        error.response?.data || error.message
      );

      setError(
        error.response?.data?.message ||
        "Unable to delete history. Please try again."
      );
    }
  };

  // Save / Unsave Result
  const handleToggleSave = async (item) => {
    try {
        const generationId = item.id;

        // If already saved, remove it
        if (savedIds.includes(generationId)) {
            const savedResultId = savedResultMap[generationId];

            await removeSavedResult(savedResultId);

            setSavedIds((prev) =>
                prev.filter((id) => id !== generationId)
            );

            setSavedResultMap((prev) => {
                const updated = { ...prev };
                delete updated[generationId];
                return updated;
            });

            return;
        }

        // Otherwise, save it in MongoDB
        const data = await saveGeneration(generationId);

        setSavedIds((prev) => [...prev, generationId]);

        setSavedResultMap((prev) => ({
            ...prev,
            [generationId]: data.savedResult._id,
        }));

    } catch (error) {
        console.error(
            "Toggle Save Error:",
            error.response?.data || error.message
        );

        setError(
            error.response?.data?.message ||
            "Unable to update saved results."
        );
    }
};
  // Search History
  const filteredHistory = history.filter((item) => {
    const searchText = search.trim().toLowerCase();

    return (
      item.title.toLowerCase().includes(searchText) ||
      item.tool.toLowerCase().includes(searchText) ||
      item.content.toLowerCase().includes(searchText) ||
      item.response.toLowerCase().includes(searchText)
    );
  });

  return (
    <div className="text-white space-y-6 sm:space-y-8 select-none">

      {/* Heading */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold">
          Generation History
        </h1>

        <p className="text-gray-400 mt-2 text-sm sm:text-base">
          View and manage your previous AI generations.
        </p>
      </div>

      {/* Search */}
      <div className="relative">
        <Search
          size={20}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
        />

        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search your history..."
          className="w-full bg-[#1E1E2E] border border-gray-800 rounded-xl pl-12 pr-4 py-3 sm:py-4 text-white outline-none focus:border-violet-500"
        />
      </div>

      {/* Error Message */}
      {error && (
        <div className="flex items-center justify-between gap-3">
          <p className="text-red-400 text-sm">{error}</p>

          <button
            onClick={fetchHistory}
            className="text-violet-400 hover:text-violet-300 text-sm"
          >
            Retry
          </button>
        </div>
      )}

      {/* Loading State */}
      {isLoading ? (
        <div className="text-center py-16 bg-[#1E1E2E] rounded-xl border border-gray-800">
          <p className="text-gray-400">
            Loading your history...
          </p>
        </div>
      ) : (

        <>
          {/* History List */}
          <div className="space-y-4">

            {filteredHistory.map((item) => (

              <div
                key={item.id}
                className="bg-[#1E1E2E] border border-gray-800 rounded-xl p-4 sm:p-5 hover:border-violet-500 transition"
              >

                {/* Card Header */}
                <div className="flex justify-between items-start gap-3 sm:gap-4">

                  <div className="flex gap-3 sm:gap-4 min-w-0">

                    <div className="bg-violet-500/10 p-3 rounded-lg h-fit shrink-0">
                      <FileText
                        className="text-violet-400"
                        size={22}
                      />
                    </div>

                    <div className="min-w-0">
                      <h3 className="font-semibold text-base sm:text-lg break-words">
                        {item.title}
                      </h3>

                      <p className="text-violet-400 text-sm mt-1">
                        {item.tool}
                      </p>
                    </div>

                  </div>

                  {/* Card Actions */}
                  <div className="flex items-center gap-3 shrink-0">

                    <button
                      type="button"
                      onClick={() => handleToggleSave(item)}
                      className={`flex items-center gap-1.5 text-sm transition ${
                        savedIds.includes(item.id)
                          ? "text-green-400 hover:text-red-400 cursor-pointer"
                          : "text-violet-400 hover:text-violet-300 cursor-pointer"
                      }`}
                      title={
                        savedIds.includes(item.id)
                          ? "Remove from Saved Results"
                          : "Save result"
                      }
                    >
                      {savedIds.includes(item.id) ? (
                        <Check size={17} />
                      ) : (
                        <Bookmark size={17} />
                      )}

                      <span className="hidden sm:inline">
                        {savedIds.includes(item.id)
                          ? "Saved"
                          : "Save"}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDelete(item.id)}
                      className="text-gray-400 hover:text-red-400 transition"
                      title="Delete history"
                      aria-label={`Delete ${item.title}`}
                    >
                      <Trash2 size={19} />
                    </button>

                  </div>
                </div>

                {/* Prompt Preview */}
                <p className="text-gray-400 text-sm mt-4 sm:mt-5 leading-6 break-words">
                  {item.content}
                </p>

                {/* Date */}
                <div className="flex flex-wrap justify-between items-center gap-2 mt-4 sm:mt-5">
                  <div className="flex items-center gap-2 text-gray-500 text-xs">
                    <Clock size={14} />
                    {item.date}
                  </div>
                </div>

              </div>
            ))}

          </div>

          {/* Empty States */}
          {filteredHistory.length === 0 && (

            <div className="text-center py-12 sm:py-16 px-4 bg-[#1E1E2E] rounded-xl border border-gray-800">

              <HistoryIcon
                size={35}
                className="text-gray-500 mx-auto mb-4"
              />

              {history.length === 0 && search.trim() === "" ? (

                <>
                  <h3 className="text-white font-semibold">
                    No history yet
                  </h3>

                  <p className="text-gray-400 text-sm mt-2">
                    Your AI generations will appear here once you start creating.
                  </p>
                </>

              ) : (

                <>
                  <h3 className="text-white font-semibold">
                    No history found
                  </h3>

                  <p className="text-gray-400 text-sm mt-2">
                    Try another search or generate new content.
                  </p>
                </>

              )}

            </div>
          )}

        </>
      )}

    </div>
  );
};

export default History;
