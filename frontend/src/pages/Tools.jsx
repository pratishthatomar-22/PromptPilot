import { useState, useEffect } from "react";
import { generateAIResponse } from "../api/aiApi";
import { useLocation } from "react-router-dom";
import { saveGeneration } from "../api/savedApi";

import {
    PenLine,
    Mail,
    FileText,
    RefreshCw,
    Sparkles,
    Copy,
    RotateCcw,
    WandSparkles,
    LoaderCircle,
    Bookmark,
    Check,
} from "lucide-react";

const aiTools = [
    {
        id: "writer",
        title: "AI Writer",
        description: "Generate engaging content.",
        icon: PenLine,
    },
    {
        id: "email",
        title: "Email Writer",
        description: "Write professional emails.",
        icon: Mail,
    },
    {
        id: "summarizer",
        title: "Summarizer",
        description: "Summarize lengthy content.",
        icon: FileText,
    },
    {
        id: "rewriter",
        title: "AI Rewriter",
        description: "Improve your existing content.",
        icon: RefreshCw,
    },
];

const Tools = () => {
    const location = useLocation();
    const [selectedTool, setSelectedTool] = useState("writer");
    const [prompt, setPrompt] = useState("");
    const [response, setResponse] = useState("");

    const [isGenerating, setIsGenerating] = useState(false);
    const [error, setError] = useState("");
    const [copyMessage, setCopyMessage] = useState("");
    const [isSaved, setIsSaved] = useState(false);
    const [generationId, setGenerationId] = useState(null);
    const [isSaving, setIsSaving] = useState(false);
    useEffect(() => {
        const savedPrompt = location.state?.savedPrompt;

        if (savedPrompt) {
            setPrompt(savedPrompt);
            setSelectedTool("writer");

            // Clear navigation state so it doesn't refill on refresh
            window.history.replaceState({}, document.title);
        }
    }, [location.state]);
    // Generate AI response
    const handleGenerate = async () => {
        if (!prompt.trim()) {
            setError("Please enter a prompt first.");
            setResponse("");
            return;
        }

        // Include the selected tool's purpose in the AI instructions
        const finalPrompt = `You are PromptPilot's ${currentTool.title}.
Follow the user's request according to this tool.

User request:
${prompt.trim()}`;

        if (finalPrompt.length > 5000) {
            setError("Prompt is too long. Please shorten it.");
            return;
        }


        setError("");
        setCopyMessage("");
        setIsSaved(false);
        setResponse("");
        setIsGenerating(true);

        try {
            // Call the real Gemini API through our backend
            const data = await generateAIResponse(finalPrompt, currentTool.title);
            const generatedResponse = data.result;

            setResponse(generatedResponse);
            setGenerationId(data.generationId);
        } catch (error) {
            console.error("AI Generation Error:", error.response?.data || error.message);
            setError(error.response?.data?.message || "Something went wrong. Please try again.");
        } finally {
            setIsGenerating(false);
        }
    };

    // Clear prompt and response
    const handleClear = () => {
        setPrompt("");
        setResponse("");
        setError("");
        setCopyMessage("");
        setIsSaved(false);
        setGenerationId(null);
    };

    // Copy AI response
    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(response);
            setCopyMessage("Copied successfully!");
        } catch (error) {
            setCopyMessage("Unable to copy. Please try again.");
        }
    };

    // Save AI response to Saved Results

    const handleSave = async () => {
        if (!generationId) {
            setCopyMessage("Unable to save. Please generate again.");
            return;
        }

        try {
            setIsSaving(true);
            setCopyMessage("");

            await saveGeneration(generationId);

            setIsSaved(true);

            setCopyMessage("Saved successfully!");

        } catch (error) {
            console.error(
                "Save Result Error:",
                error.response?.data || error.message
            );

            setCopyMessage(
                error.response?.data?.message ||
                "Unable to save. Please try again."
            );

        } finally {
            setIsSaving(false);
        }
    };


    // Find selected tool
    const currentTool = aiTools.find(
        (tool) => tool.id === selectedTool
    );

    return (
        <div className="text-white space-y-8 select-none">

            {/* Page Heading */}
            <div>
                <h1 className="text-2xl sm:text-3xl font-bold">
                    AI workspace
                </h1>

                <p className="text-gray-400 mt-2">
                    Choose an AI tool and bring your ideas to life.
                </p>
            </div>

            {/* AI Tool Selection */}
            <div>
                <h2 className="text-lg font-semibold mb-4">
                    Select an AI Tool
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                    {aiTools.map((tool) => {
                        const Icon = tool.icon;
                        const isSelected = selectedTool === tool.id;

                        return (
                            <button
                                key={tool.id}
                                disabled={isGenerating}
                                onClick={() => {
                                    setSelectedTool(tool.id);
                                    setResponse("");
                                    setError("");
                                    setCopyMessage("");
                                    setIsSaved(false);
                                }}
                                className={`text-left p-5 rounded-xl border transition disabled:opacity-50 ${isSelected
                                    ? "bg-violet-600/15 border-violet-500"
                                    : "bg-[#1E1E2E] border-gray-800 hover:border-violet-500"
                                    }`}
                            >
                                <Icon
                                    size={25}
                                    className="text-violet-400 mb-4"
                                />

                                <h3 className="font-semibold">
                                    {tool.title}
                                </h3>

                                <p className="text-gray-400 text-sm mt-2">
                                    {tool.description}
                                </p>
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Prompt Input Section */}
            <div className="bg-[#1E1E2E] border border-gray-800 rounded-xl p-4 sm:p-6">

                <div className="flex items-center gap-3 mb-5">
                    <div className="bg-violet-500/10 p-3 rounded-lg">
                        <WandSparkles
                            className="text-violet-400"
                            size={23}
                        />
                    </div>

                    <div>
                        <h2 className="font-semibold text-lg">
                            {currentTool.title}
                        </h2>

                        <p className="text-gray-400 text-sm">
                            Enter your instructions below.
                        </p>
                    </div>
                </div>

                <textarea
                    value={prompt}
                    onChange={(e) => {
                        setPrompt(e.target.value);
                        setError("");
                    }}
                    placeholder="Describe what you want AI to generate..."
                    rows={6}
                    disabled={isGenerating}
                    className="w-full bg-[#151522] border border-gray-700 rounded-lg p-4 text-white placeholder-gray-500 outline-none focus:border-violet-500 resize-none disabled:opacity-50"
                />

                {error && (
                    <p className="text-red-400 text-sm mt-2">
                        {error}
                    </p>
                )}

                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 mt-4">

                    <p className="text-gray-500 text-sm">
                        {prompt.length} characters
                    </p>

                    <div className="flex w-full sm:w-auto gap-3">
                        <button
                            onClick={handleClear}
                            disabled={isGenerating}
                            className="flex flex-1 sm:flex-none items-center justify-center gap-2 px-4 py-2 rounded-lg border border-gray-700 text-gray-300 hover:bg-gray-800 transition disabled:opacity-50"
                        >
                            <RotateCcw size={16} />
                            Clear
                        </button>

                        <button
                            onClick={handleGenerate}
                            disabled={isGenerating}
                            className="flex flex-1 sm:flex-none items-center justify-center gap-2 px-5 py-2 rounded-lg bg-violet-600 hover:bg-violet-700 transition font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isGenerating ? (
                                <>
                                    <LoaderCircle
                                        size={17}
                                        className="animate-spin"
                                    />
                                    Generating...
                                </>
                            ) : (
                                <>
                                    <Sparkles size={17} />
                                    Generate
                                </>
                            )}
                        </button>
                    </div>
                </div>
            </div>

            {/* AI Response Section */}
            <div className="bg-[#1E1E2E] border border-gray-800 rounded-xl p-4 sm:p-6">

                <div className="flex flex-wrap items-center justify-between gap-3 mb-5">

                    <div className="flex items-center gap-2">
                        <Sparkles className="text-violet-400" />

                        <h2 className="text-lg font-semibold">
                            AI Response
                        </h2>
                    </div>

                    {response && (
                        <div className="flex items-center gap-4">

                            <button
                                onClick={handleCopy}
                                className="flex items-center gap-2 text-gray-400 hover:text-white text-sm"
                            >
                                <Copy size={16} />
                                Copy
                            </button>

                            <button
                                onClick={handleSave}
                                disabled={isSaved || isSaving}
                                className="flex items-center gap-2 text-sm text-violet-400 hover:text-violet-300 disabled:cursor-default"
                            >
                                {isSaving ? (
                                    <>
                                        <LoaderCircle size={16} className="animate-spin" />
                                        Saving...
                                    </>
                                ) : isSaved ? (
                                    <>
                                        <Check size={16} />
                                        Saved
                                    </>
                                ): (
                                    <>
                                    <Bookmark size={16} />
                                    Save
                                    </>
                                )}
                            </button>

                        </div>
                    )}
                </div>

                {copyMessage && (
                    <p className={`text-sm mb-3 ${copyMessage.includes("Unable")
                        ? "text-red-400"
                        : "text-green-400"
                        }`}>
                        {copyMessage}
                    </p>
                )}

                {isGenerating ? (
                    <div className="text-center py-12">
                        <LoaderCircle
                            size={35}
                            className="text-violet-400 mx-auto mb-4 animate-spin"
                        />

                        <h3 className="text-gray-300 font-medium">
                            Generating your response...
                        </h3>

                        <p className="text-gray-500 text-sm mt-2">
                            Please wait while we process your prompt.
                        </p>
                    </div>
                ) : response ? (
                    <div className="bg-[#151522] rounded-lg p-3 sm:p-5">

                        <p className="text-gray-300 leading-7 whitespace-pre-wrap">
                            {response}
                        </p>

                        <p className="text-xs text-violet-400 mt-5">
                            Generated by Gemini AI
                        </p>
                    </div>
                ) : error ? (
                    <div className="text-center py-12">
                        <h3 className="text-red-400 font-medium">
                            Unable to generate response
                        </h3>

                        <p className="text-gray-500 text-sm mt-2">
                            Please check your prompt and try again.
                        </p>
                    </div>
                ) : (
                    <div className="text-center py-12">
                        <Sparkles
                            size={35}
                            className="text-gray-600 mx-auto mb-4"
                        />

                        <h3 className="text-gray-300 font-medium">
                            Your response will appear here
                        </h3>

                        <p className="text-gray-500 text-sm mt-2">
                            Select a tool, enter your prompt and click Generate.
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Tools;
