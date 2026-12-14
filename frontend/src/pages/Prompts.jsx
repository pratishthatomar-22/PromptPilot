import { useState, useEffect } from "react";
import { getPrompts } from "../api/promptApi";
import {
    createPrompt,
    updatePrompt,
    deletePrompt
} from "../api/promptApi";
import { useNavigate } from "react-router-dom";

import {
  Sparkles,
  Search,
  Plus,
  FileText,
  Pencil,
  Trash2,
  X,
  Save
} from "lucide-react";



const Prompts = () => {
const navigate = useNavigate();
  const [prompts, setPrompts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [apiError, setApiError] = useState("");

  const [search, setSearch] = useState("");

  const [showForm, setShowForm] = useState(false);

  const [editingId, setEditingId] = useState(null);

  const [title, setTitle] = useState("");

  const [category, setCategory] = useState("Writing");

  const [description, setDescription] = useState("");

  const [content, setContent] = useState("");

  const [errors, setErrors] = useState({});
const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    const fetchPrompts = async () => {
      try {
        setIsLoading(true);
        setApiError("");

        const data = await getPrompts();

        setPrompts(data.prompts || []);

      } catch (error) {
        console.error(
          "Fetch Prompts Error:",
          error.response?.data || error.message
        );

        setApiError("Unable to load your prompts.");

      } finally {
        setIsLoading(false);
      }
    };

    fetchPrompts();
  }, []);

  // Open form for creating a new prompt
  const handleCreate = () => {

    setEditingId(null);

    setTitle("");
    setCategory("Writing");
    setDescription("");
    setContent("");

    setErrors({});

    setShowForm(true);

  };


  // Save a new prompt or update an existing prompt
 

const handleSave = async (e) => {
    e.preventDefault();

    const newErrors = {};

    if (!title.trim()) {
        newErrors.title = "Please enter a prompt title.";
    }

    if (!content.trim()) {
        newErrors.content = "Please enter prompt content.";
    }

    if (Object.keys(newErrors).length > 0) {
        setErrors(newErrors);
        return;
    }

    setErrors({});
    setApiError("");

    const promptData = {
        title: title.trim(),
        category,
        description: description.trim(),
        content: content.trim(),
    };

    try {
        setIsSaving(true);

        if (editingId !== null) {
            // Update existing prompt
            const data = await updatePrompt(editingId, promptData);

            setPrompts((previousPrompts) =>
                previousPrompts.map((prompt) =>
                    prompt._id === editingId
                        ? data.prompt
                        : prompt
                )
            );

        } else {
            // Create new prompt
            const data = await createPrompt(promptData);

            setPrompts((previousPrompts) => [
                data.prompt,
                ...previousPrompts,
            ]);
        }

        setShowForm(false);
        setEditingId(null);

    } catch (error) {
        console.error(
            "Save Prompt Error:",
            error.response?.data || error.message
        );

        setApiError(
            error.response?.data?.message ||
            "Unable to save prompt. Please try again."
        );

    } finally {
        setIsSaving(false);
    }
};


  // Open form with existing prompt data
 
const handleEdit = (prompt) => {
    setEditingId(prompt._id);

    setTitle(prompt.title);
    setCategory(prompt.category);
    setDescription(prompt.description);
    setContent(prompt.content);

    setErrors({});
    setApiError("");

    setShowForm(true);
};

  // Delete a prompt
 const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
        "Are you sure you want to delete this prompt?"
    );

    if (!confirmDelete) return;

    try {
        setApiError("");

        await deletePrompt(id);

        setPrompts((previousPrompts) =>
            previousPrompts.filter(
                (prompt) => prompt._id !== id
            )
        );

    } catch (error) {
        console.error(
            "Delete Prompt Error:",
            error.response?.data || error.message
        );

        setApiError(
            error.response?.data?.message ||
            "Unable to delete prompt. Please try again."
        );
    }
};

  // Search prompts
  const filteredPrompts = prompts.filter((prompt) => {

    const searchText = search.toLowerCase();

    return (
      prompt.title.toLowerCase().includes(searchText) ||
      prompt.category.toLowerCase().includes(searchText) ||
      prompt.description.toLowerCase().includes(searchText)
    );

  });


  return (

    <div className="text-white space-y-8 select-none">

      {/* Page Heading */}

      <div className="flex flex-wrap justify-between items-center gap-4">

        <div>
          <h1 className="text-2xl sm:text-3xl font-bold">
            Prompt Library
          </h1>

          <p className="text-gray-400 mt-2">
            Create, organize and manage your favorite prompts.
          </p>
        </div>

        <button
          onClick={handleCreate}
          className="flex w-full sm:w-auto items-center justify-center gap-2 bg-violet-600 hover:bg-violet-700 px-5 py-3 rounded-lg transition"
        >
          <Plus size={18} />
          Create Prompt
        </button>

      </div>


      {/* Search Bar */}

      <div className="relative">

        <Search
          size={20}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
        />

        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search prompts..."
          className="w-full bg-[#1E1E2E] border border-gray-800 rounded-xl pl-12 pr-4 py-4 text-white outline-none focus:border-violet-500"
        />

      </div>


      {/* Create / Edit Form */}

      {showForm && (

        <form
          onSubmit={handleSave}
          className="bg-[#1E1E2E] border border-violet-500/40 rounded-xl p-4 sm:p-6 space-y-5"
        >

          <div className="flex justify-between items-center gap-3">

            <h2 className="text-xl font-semibold">
              {editingId !== null ? "Edit Prompt" : "Create New Prompt"}
            </h2>

            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="text-gray-400 hover:text-white"
            >
              <X size={20} />
            </button>

          </div>


          <div>
            <label className="block text-sm mb-2">
              Prompt Title
            </label>

            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter prompt title"
              className="w-full bg-[#151522] border border-gray-700 rounded-lg p-3 outline-none focus:border-violet-500"
            />

            {errors.title && (
              <p className="text-red-400 text-sm mt-1">
                {errors.title}
              </p>
            )}
          </div>


          <div>
            <label className="block text-sm mb-2">
              Category
            </label>

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full bg-[#151522] border border-gray-700 rounded-lg p-3 outline-none focus:border-violet-500"
            >
              <option>Writing</option>
              <option>Business</option>
              <option>Marketing</option>
              <option>Productivity</option>
              <option>Other</option>
            </select>
          </div>


          <div>
            <label className="block text-sm mb-2">
              Description (optional)
            </label>

            <input
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe your prompt"
              className="w-full bg-[#151522] border border-gray-700 rounded-lg p-3 outline-none focus:border-violet-500"
            />
          </div>


          <div>
            <label className="block text-sm mb-2">
              Prompt Content
            </label>

            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Write your prompt here..."
              rows={5}
              className="w-full bg-[#151522] border border-gray-700 rounded-lg p-3 outline-none focus:border-violet-500 resize-none"
            />

            {errors.content && (
              <p className="text-red-400 text-sm mt-1">
                {errors.content}
              </p>
            )}
          </div>


         <button
    type="submit"
    disabled={isSaving}
    className="flex w-full sm:w-auto items-center justify-center gap-2 bg-violet-600 hover:bg-violet-700 disabled:opacity-50 px-5 py-3 rounded-lg transition"
>
    <Save size={18} />

    {isSaving
        ? "Saving..."
        : editingId !== null
            ? "Update Prompt"
            : "Save Prompt"}
</button>

        </form>

      )}


      {/* Prompt Cards */}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">

        {filteredPrompts.map((prompt) => (

          <div
            key={prompt._id}
            className="bg-[#1E1E2E] border border-gray-800 rounded-xl p-5 hover:border-violet-500 transition"
          >

            <div className="flex justify-between items-start">

              <div className="bg-violet-500/10 p-3 rounded-lg">
                <FileText
                  size={23}
                  className="text-violet-400"
                />
              </div>

              <span className="text-xs bg-violet-500/10 text-violet-300 px-3 py-1 rounded-full">
                {prompt.category}
              </span>

            </div>


            <h3 className="text-lg font-semibold mt-5">
              {prompt.title}
            </h3>

            <p className="text-gray-400 text-sm mt-2 leading-6">
              {prompt.description}
            </p>


            {/* Original Prompt */}
            <div className="bg-[#151522] rounded-lg p-3 mt-4">
              <p className="text-xs text-violet-400 mb-2">
                Original Prompt
              </p>

              <p className="text-gray-400 text-sm line-clamp-2">
                {prompt.content}
              </p>
            </div>

            {/* Saved AI Response */}
            {prompt.response && (
              <div className="bg-[#151522] rounded-lg p-3 mt-3">
                <p className="text-xs text-green-400 mb-2">
                  AI Response
                </p>

                <p className="text-gray-300 text-sm line-clamp-3 whitespace-pre-wrap">
                  {prompt.response}
                </p>
              </div>
            )}


            <div className="flex flex-wrap justify-end gap-3 mt-5">
<button
    type="button"
    onClick={() =>
        navigate("/tools", {
            state: {
                savedPrompt: prompt.content,
            },
        })
    }
    className="flex items-center gap-2 text-sm text-violet-400 hover:text-violet-300 transition"
>
    <Sparkles size={16} />
    Use Prompt
</button>
              <button
                onClick={() => handleEdit(prompt)}
                className="flex items-center gap-2 text-sm text-gray-400 hover:text-violet-400 transition"
              >
                <Pencil size={16} />
                Edit
              </button>

              <button
                onClick={() => handleDelete(prompt._id)}
                className="flex items-center gap-2 text-sm text-gray-400 hover:text-red-400 transition"
              >
                <Trash2 size={16} />
                Delete
              </button>

            </div>

          </div>

        ))}

      </div>
      {isLoading ? (
        <p className="text-gray-400 text-center py-10">
          Loading your prompts...
        </p>
      ) : apiError ? (
        <p className="text-red-400 text-center py-10">
          {apiError}
        </p>
      ) : (
        <>

          {/* Empty State */}

          {filteredPrompts.length === 0 && (

            <div className="text-center py-12 sm:py-16 px-4 bg-[#1E1E2E] rounded-xl border border-gray-800">

              <FileText
                size={35}
                className="text-gray-500 mx-auto mb-4"
              />

              <h3 className="text-white font-semibold">
                No prompts found
              </h3>

              <p className="text-gray-400 text-sm mt-2">
                Try another search or create a new prompt.
              </p>

            </div>
          )}
        </>

      )}

    </div>

  );

};

export default Prompts;
