import axios from "axios";

// Course Service
export const courseApi = axios.create({
    baseURL:
        import.meta.env.VITE_COURSE_API_URL ||
        "http://localhost:8081/api",

    headers: {
        "Content-Type": "application/json"
    },

    timeout: 15000
});

// Enrollment Service
export const enrollmentApi = axios.create({
    baseURL:
        import.meta.env.VITE_ENROLLMENT_API_URL ||
        "http://localhost:8082/api",

    headers: {
        "Content-Type": "application/json"
    },

    timeout: 15000
});

// Check public endpoints
const isPublicRequest = (config) => {

    const url = (config.url || "").split("?")[0];
    const method = config.method?.toLowerCase();

    return (
        url === "/auth/login" ||
        url === "/auth/register" ||
        (
            method === "get" &&
            /^\/courses(?:\/[^/]+)?$/.test(url)
        )
    );
};

// Attach JWT token
const attachToken = (config) => {

    const token = localStorage.getItem("token");

    if (token && !isPublicRequest(config)) {

        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
};

// Request interceptors
courseApi.interceptors.request.use(attachToken);
enrollmentApi.interceptors.request.use(attachToken);

// Handle API errors
const handleResponseError = (error) => {

    const status = error.response?.status;

    const currentToken = localStorage.getItem("token");

    const requestToken =
        error.config?.headers?.Authorization;

    if (
        status === 401 &&
        currentToken &&
        requestToken === `Bearer ${currentToken}` &&
        !isPublicRequest(error.config || {})
    ) {

        // Clear expired or invalid session
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        // Store message for login page
        sessionStorage.setItem(
            "authMessage",
            "Your session has expired. Please login again."
        );

        // Reload application and redirect
        window.location.replace("/login");
    }

    return Promise.reject(error);
};

// Response interceptors
courseApi.interceptors.response.use(
    response => response,
    handleResponseError
);

enrollmentApi.interceptors.response.use(
    response => response,
    handleResponseError
);