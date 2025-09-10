// src/api/auth.js
import axios from "axios";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000/api";

const api = axios.create({
  baseURL: API_URL,
});

// Add token to requests
export const setAuthToken = (token) => {
  if (token) {
    api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  } else {
    delete api.defaults.headers.common["Authorization"];
  }
};

export const authAPI = {
  setToken: setAuthToken,

  removeToken: () => {
    delete api.defaults.headers.common["Authorization"];
  },

  register: (userData) => {
    return api.post("/auth/register", userData);
  },

  login: (credentials) => {
    return api.post("/auth/login", credentials);
  },

  getProfile: () => {
    return api.get("/auth/me");
  },
};

export default api;
