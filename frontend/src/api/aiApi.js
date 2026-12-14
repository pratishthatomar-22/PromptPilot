import API from "./axios";

export const generateAIResponse = async (prompt, tool) => {
    const response = await API.post("/ai/generate", {
        prompt,
        tool,
    });

    return response.data;
};