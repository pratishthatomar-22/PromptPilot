import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:5000/api",
    headers: {
        "Content-Type": "application/json"
    }
});

// Request Interceptor
API.interceptors.request.use(
    (config) => {  //containing the configuration of the HTTP request.it can contain URL, headers, request body, etc.
        const token = localStorage.getItem("token");

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;   //If a token exists, Axios automatically adds it to the request headers.
        }

        return config; //Axios needs the updated configuration to continue sending the request.
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response Interceptor
API.interceptors.response.use(
    (response) => {   //contains the response received from your backend.
        return response;
    },
    (error) => {
        const requestUrl = error.config?.url;  //- url gives us the endpoint that was requested.

        if (
            error.response?.status === 401 &&  //he if condition means: "If the backend returns 401, and the request was neither login nor registration, execute the logout logic."
            requestUrl !== "/auth/login" &&
            requestUrl !== "/auth/register"
        ) {
            localStorage.removeItem("token");
            localStorage.removeItem("isLoggedIn");
            localStorage.removeItem("user");

            if (window.location.pathname !== "/login") {
                window.location.assign("/login");  //window.location.assign() performs browser navigation and loads the page again.
            }
        }

        return Promise.reject(error);
    }
);


export default API;
