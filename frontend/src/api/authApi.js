import API from "./axios";

export const registerUser = async (userData) => {   //userData is the information received from the registration form.
    const response = await API.post("/auth/register", userData);

    return response.data;  //data sent by the backend.
};

export const loginUser = async (userData) => {
    const response = await API.post("/auth/login", userData);

    return response.data;
};