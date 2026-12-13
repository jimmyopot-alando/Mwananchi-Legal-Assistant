// frontend/src/utils/apiClient.js

import axios from "axios";

// Create an Axios instance with default settings
const apiClient = axios.create({
  baseURL:
    process.env.NODE_ENV === "production"
      ? "https://mwananchi-backend.onrender.com"
      : "http://localhost:5000",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor (optional: add auth tokens, logging, etc.)
apiClient.interceptors.request.use(
  (config) => {
    // Example: attach token if available
    const token = localStorage.getItem("authToken");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor (optional: handle errors globally)
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("API Error:", error.response || error.message);
    return Promise.reject(error);
  }
);

export default apiClient;
