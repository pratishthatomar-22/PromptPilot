import API from "./axios";

// Fetch logged-in user's history
export const getGenerationHistory = async () => {
    const response = await API.get("/generations/history");
    return response.data;
};

// Delete a generation
export const deleteGeneration = async (id) => {
    const response = await API.delete(`/generations/${id}`);
    return response.data;
};