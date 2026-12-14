
import API from "./axios";

// GET ALL PROMPTS
export const getPrompts = async () => {
    const response = await API.get("/prompts");
    return response.data;
};

// CREATE PROMPT
export const createPrompt = async (promptData) => {
    const response = await API.post("/prompts", promptData);
    return response.data;
};

// UPDATE PROMPT
export const updatePrompt = async (id, promptData) => {
    const response = await API.put(`/prompts/${id}`, promptData);
    return response.data;
};

// DELETE PROMPT
export const deletePrompt = async (id) => {
    const response = await API.delete(`/prompts/${id}`);
    return response.data;
};
