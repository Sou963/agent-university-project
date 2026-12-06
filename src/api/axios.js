// Central Axios instance with base URL from env and credentials enabled.
// Attach this once in index.js so interceptors run before any component fetches.
import axios from "axios";

const api = axios.create({
  baseURL:
    process.env.REACT_APP_API_BASE_URL ||
    "https://university-ai-costom.vercel.app",
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor: no extra work needed because cookies are sent automatically
// with withCredentials: true. If we ever switch to localStorage JWT, add header here.

// Response interceptor: surface 401/403 for auth guards to handle.
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Do not retry on 401/403 — let the app handle logout/redirect.
    return Promise.reject(error);
  }
);

export default api;