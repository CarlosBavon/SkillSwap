// src/api/users.js
import api from "./auth";

export const usersAPI = {
  getAll: () => {
    return api.get("/users");
  },

  getById: (id) => {
    return api.get(`/users/${id}`);
  },

  updateProfile: (userData) => {
    return api.put("/users/profile", userData);
  },

  addSkillOffered: (skillData) => {
    return api.post("/users/skills/offered", skillData);
  },

  addSkillWanted: (skillData) => {
    return api.post("/users/skills/wanted", skillData);
  },

  findMatches: () => {
    return api.get("/users/matches");
  },

  // New function to get users by skill
  getBySkill: (skillName) => {
    return api.get("/users", {
      params: {
        skill: skillName,
      },
    });
  },
};
