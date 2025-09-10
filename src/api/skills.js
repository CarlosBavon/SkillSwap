// src/api/skills.js
import api from "./auth";

export const skillsAPI = {
  getAll: (params = {}) => {
    return api.get("/skills", { params });
  },

  getById: (id) => {
    return api.get(`/skills/${id}`);
  },

  create: (skillData) => {
    return api.post("/skills", skillData);
  },

  update: (id, skillData) => {
    return api.put(`/skills/${id}`, skillData);
  },

  delete: (id) => {
    return api.delete(`/skills/${id}`);
  },
};
