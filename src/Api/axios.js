import axios from "axios";

const API = axios.create({
  baseURL: "https://localhost:7175/api"
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`; // ✅ correct
  }

  return config;
});

export default API;