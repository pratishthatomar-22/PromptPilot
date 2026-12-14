
import API from "./axios";

export const upgradeToPro = async () => {
    const response = await API.post("/subscription/upgrade");
    return response.data;
};
