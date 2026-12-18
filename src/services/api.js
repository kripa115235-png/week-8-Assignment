import axios from "axios";

// Create a reusable Axios instance for backend API requests.
const api = axios.create({
  // Connect React to the Express backend.
  baseURL: "http://localhost:5000/api",

  // Set the default request format to JSON.
  headers: {
    "Content-Type": "application/json",
  },
});

// Add the JWT token to requests when a user is logged in.
api.interceptors.request.use((config) => {
  // Read the token from session storage.
  const token = sessionStorage.getItem("token");

  // Attach the token to the Authorization header.
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// Export the API instance for use throughout the application.
export default api;