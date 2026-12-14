import API from "./axios";

// Fetch saved results
export const getSavedResults = async () => {
    const response = await API.get("/saved");
    return response.data;
};

// Save a generation
export const saveGeneration = async (generationId) => {
    const response = await API.post("/saved", {
        generationId,
    });

    return response.data;
};

// Remove a saved result
export const removeSavedResult = async (id) => {
    const response = await API.delete(`/saved/${id}`);
    return response.data;
};