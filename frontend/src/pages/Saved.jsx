
import { useState, useEffect } from "react";
import {
    getSavedResults,
    removeSavedResult,
} from "../api/savedApi";
import {
    Bookmark,
    Trash2,
    Search,
    Copy,
    FileText,
    X,
    Clock,
    Check
} from "lucide-react";
const Saved = () => {
    const [savedResults, setSavedResults] = useState([]);
    const [search, setSearch] = useState("");
    const [selectedItem, setSelectedItem] = useState(null);
    const [copiedId, setCopiedId] = useState(null);
    const [removingId, setRemovingId] = useState(null);

    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState("");

   const fetchSavedResults = async () => {
    try {
        setIsLoading(true);
        setError("");

        const data = await getSavedResults();

        const formattedResults = data.savedResults.map((item) => ({
            id: item._id,
            title: item.title,
            tool: item.tool,
            content: item.prompt,
            response: item.response,
            date: new Date(item.createdAt).toLocaleString("en-IN", {
                day: "2-digit",
                month: "short",
                year: "numeric",
                hour: "numeric",
                minute: "2-digit",
                hour12: true,
            }),
        }));

        setSavedResults(formattedResults);

    } catch (error) {
        console.error("Fetch Saved Results Error:", error);

        setError(
            error.response?.data?.message ||
            "Unable to load saved results."
        );

    } finally {
        setIsLoading(false);
    }
};

useEffect(() => {
    fetchSavedResults();
}, []);


    // Remove saved result
   const handleRemove = async (id) => {
    setRemovingId(id);

    try {
        await removeSavedResult(id);

        setSavedResults((prev) =>
            prev.filter((item) => item.id !== id)
        );

        if (selectedItem?.id === id) {
            setSelectedItem(null);
        }

    } catch (error) {
        console.error("Remove Saved Result Error:", error);

        setError(
            error.response?.data?.message ||
            "Unable to remove saved result."
        );

    } finally {
        setRemovingId(null);
    }
};

    // Copy saved content
    const handleCopy = async (content, id) => {
        try {
            await navigator.clipboard.writeText(content);

            setCopiedId(id);

            setTimeout(() => {
                setCopiedId(null);
            }, 1000);

        } catch (error) {
            console.error("Unable to copy content:", error);
        }
    };


    // Search saved results
    const filteredResults = savedResults.filter((item) => {
        const searchText = search
            .replace(/\s+/g, " ") //convert multiple spaces into single one, new lines into single spacec, remove extra whitespaces
            .trim()
            .toLowerCase();

        const normalizeText = (text) =>
            (text || "")
                .replace(/\s+/g, " ")
                .trim()
                .toLowerCase();

        return (
            normalizeText(item.title).includes(searchText) ||
            normalizeText(item.tool).includes(searchText) ||
            normalizeText(item.content).includes(searchText) ||
            normalizeText(item.response).includes(searchText)
        );
    });


    return (

        <div className="text-white space-y-6 sm:space-y-8 select-none">

            {/* Heading */}
            <div>

                <h1 className="text-2xl sm:text-3xl font-bold">
                    Saved Results
                </h1>

                <p className="text-gray-400 mt-2 text-sm sm:text-base">
                    Access your favorite AI-generated content.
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
                    placeholder="Search saved results..."
                    className="w-full bg-[#1E1E2E] border border-gray-800 rounded-xl pl-12 pr-4 py-3 sm:py-4 text-white outline-none focus:border-violet-500"
                />

            </div>


            {/* Saved Result Cards */}
            {error && (
    <div className="flex items-center justify-between gap-3">
        <p className="text-red-400 text-sm">{error}</p>

        <button
            onClick={fetchSavedResults}
            className="text-violet-400 text-sm hover:text-violet-300"
        >
            Retry
        </button>
    </div>
)}

{isLoading ? (
    <div className="text-center py-16 bg-[#1E1E2E] rounded-xl border border-gray-800">
        <p className="text-gray-400">Loading saved results...</p>
    </div>
) : (
    <>
        {/* Keep your existing Saved Result Cards grid here */}

        {/* Keep your existing Empty States here */}
    
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5">

                {filteredResults.map((item) => (

                    <div
                        key={item.id}
                        className="bg-[#1E1E2E] border border-gray-800 rounded-xl p-4 sm:p-5 hover:border-violet-500 transition min-w-0"
                    >

                        {/* Card Header */}
                        <div className="flex justify-between items-center gap-3">

                            <div className="bg-violet-500/10 p-3 rounded-lg shrink-0">
                                <Bookmark
                                    size={22}
                                    className="text-violet-400"
                                />
                            </div>

                            <span className="text-xs text-violet-300 bg-violet-500/10 px-3 py-1 rounded-full text-center">
                                {item.tool}
                            </span>

                        </div>


                        {/* Clickable Content */}
                        <button
                            type="button"
                            onClick={() => setSelectedItem(item)}
                            className="text-left w-full"
                        >

                            <h3 className="text-base sm:text-lg font-semibold mt-5 break-words hover:text-violet-400 transition">
                                {item.title}
                            </h3>

                            <div className="bg-[#151522] rounded-lg p-3 sm:p-4 mt-4">

                                <p className="text-gray-400 text-sm leading-6 line-clamp-4 break-words">
                                    {item.response || item.content}
                                </p>

                            </div>



                        </button>





                        {/* Card Actions */}
                        <div className="flex flex-wrap justify-end gap-4 mt-5">

                            <button
                                type="button"
                                onClick={() => handleCopy(item.response || item.content, item.id)}
                                className="flex items-center gap-2 text-sm text-gray-400 hover:text-violet-400 transition"
                            >
                                {copiedId === item.id ? (
                                    <>
                                        <Check size={16} />
                                        Copied
                                    </>
                                ) : (
                                    <>
                                        <Copy size={16} />
                                        Copy
                                    </>

                                )}
                            </button>

                            <button
                                type="button"
                                onClick={() => handleRemove(item.id)}
                                disabled={removingId === item.id}
                                className="flex items-center gap-2 text-sm text-gray-400 hover:text-red-400 transition disabled:cursor-default"
                            >
                                {removingId === item.id ? (
                                    <>
                                        <Check size={16} />
                                        Removed
                                    </>
                                ) : (
                                    <>
                                        <Trash2 size={16} />
                                        Remove
                                    </>
                                )}
                            </button>

                        </div>

                    </div>

                ))}

            </div>


            {/* Empty States */}
            {filteredResults.length === 0 && (

                <div className="text-center py-12 sm:py-16 px-4 bg-[#1E1E2E] rounded-xl border border-gray-800">

                    <FileText
                        size={35}
                        className="text-gray-500 mx-auto mb-4"
                    />

                    {savedResults.length === 0 && search.trim() === "" ? (

                        <>
                            <h3 className="text-white font-semibold">
                                No saved results yet
                            </h3>

                            <p className="text-gray-400 text-sm mt-2">
                                Save your favorite AI responses to access them here.
                            </p>
                        </>

                    ) : (

                        <>
                            <h3 className="text-white font-semibold">
                                No matching results
                            </h3>

                            <p className="text-gray-400 text-sm mt-2">
                                Try another search to find your saved content.
                            </p>
                        </>

                    )}

                </div>

            )}
            </>
    )}



            {/* Saved Result Details Modal */}
            {selectedItem && (

                <div
                    className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4"
                    onClick={() => setSelectedItem(null)}
                >

                    <div
                        className="bg-[#1E1E2E] border border-gray-700 rounded-2xl w-full max-w-2xl max-h-[85vh] overflow-y-auto p-5 sm:p-7"
                        onClick={(e) => e.stopPropagation()}
                    >

                        {/* Modal Header */}
                        <div className="flex justify-between items-start gap-4">

                            <div className="min-w-0">

                                <h2 className="text-xl sm:text-2xl font-bold break-words">
                                    {selectedItem.title}
                                </h2>

                                <p className="text-violet-400 text-sm mt-2">
                                    {selectedItem.tool}
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={() => setSelectedItem(null)}
                                className="text-gray-400 hover:text-white transition shrink-0"
                                aria-label="Close modal"
                            >
                                <X size={22} />
                            </button>

                        </div>


                        {/* Original Prompt */}
                        <div className="mt-6">

                            <h3 className="font-semibold text-white mb-3">
                                Original Prompt
                            </h3>

                            <div className="bg-[#151522] rounded-xl p-4">
                                <p className="text-gray-300 text-sm leading-7 whitespace-pre-wrap break-words">
                                    {selectedItem.content}
                                </p>
                            </div>

                        </div>


                        {/* Complete AI Response */}
                        <div className="mt-6">

                            <h3 className="font-semibold text-white mb-3">
                                AI Response
                            </h3>

                            <div className="bg-[#151522] rounded-xl p-4">
                                <p className="text-gray-300 text-sm leading-7 whitespace-pre-wrap break-words">
                                    {selectedItem.response || selectedItem.content}
                                </p>
                            </div>

                        </div>


                        {/* Modal Actions */}
                        <div className="flex flex-wrap justify-end gap-3 mt-6">


                            <button
                                type="button"
                                onClick={() =>
                                    handleCopy(
                                        selectedItem.response || selectedItem.content,
                                        selectedItem.id
                                    )
                                }
                                className="flex items-center gap-2 bg-violet-600 hover:bg-violet-700 text-white px-4 py-2.5 rounded-lg text-sm transition"
                            >
                                {copiedId === selectedItem.id ? (
                                    <>
                                        <Check size={16} />
                                        Copied
                                    </>
                                ) : (
                                    <>
                                        <Copy size={16} />
                                        Copy Response
                                    </>
                                )}
                            </button>
                            <button
                                type="button"
                                onClick={() => handleRemove(selectedItem.id)}
                                disabled={removingId === selectedItem.id}
                                className="flex items-center gap-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 px-4 py-2.5 rounded-lg text-sm transition"
                            >
                                {removingId === selectedItem.id ? (
                                    <>
                                        <Check size={16} />
                                        Removed
                                    </>
                                ) : (
                                    <>
                                        <Trash2 size={16} />
                                        Remove
                                    </>
                                )}
                            </button>

                        </div>

                    </div>

                </div>

            )}

        </div>

    );

};

export default Saved;
