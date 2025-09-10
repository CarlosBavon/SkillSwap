// src/api/sessions.js
import api from "./auth";

export const sessionsAPI = {
  getAll: () => {
    return api.get("/sessions");
  },

  getMySessions: () => {
    return api.get("/sessions/my-sessions");
  },

  create: (sessionData) => {
    return api.post("/sessions", sessionData);
  },

  update: (id, sessionData) => {
    return api.put(`/sessions/${id}`, sessionData);
  },

  delete: (id) => {
    return api.delete(`/sessions/${id}`);
  },
};
