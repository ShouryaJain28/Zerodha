import axios from "axios";

const API_BASE_URL = process.env.REACT_APP_API_URL ||
  (process.env.NODE_ENV === "development" ? "http://localhost:3002" : "");

if (!API_BASE_URL) {
  throw new Error("REACT_APP_API_URL must be set before deploying the dashboard.");
}

const api = axios.create({
  baseURL: API_BASE_URL.replace(/\/+$/, ""),
  withCredentials: true,
});

export default api;
