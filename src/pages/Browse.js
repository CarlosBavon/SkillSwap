// src/pages/Browse.js
import React, { useState, useEffect } from "react";
import SkillCard from "../components/SkillCard";
import { skillsAPI } from "../api/skills";
import { usersAPI } from "../api/users";

const Browse = () => {
  const [globalSkills, setGlobalSkills] = useState([]);
  const [userSkills, setUserSkills] = useState([]);
  const [filteredSkills, setFilteredSkills] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("global"); // 'global' or 'users'

  const categories = [
    "All",
    "Music",
    "Culinary",
    "Technology",
    "Arts",
    "Wellness",
    "Language",
    "Academic",
    "Other",
  ];

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch global skills
        const skillsResponse = await skillsAPI.getAll();
        setGlobalSkills(skillsResponse.data);

        // Fetch all users to get their skills
        const usersResponse = await usersAPI.getAll();

        // Extract skills from all users
        const allUserSkills = [];
        usersResponse.data.forEach((user) => {
          if (user.skillsOffered && user.skillsOffered.length > 0) {
            user.skillsOffered.forEach((skill) => {
              allUserSkills.push({
                ...skill,
                createdBy: {
                  _id: user._id,
                  name: user.name,
                  email: user.email,
                },
                isUserSkill: true,
              });
            });
          }
        });

        setUserSkills(allUserSkills);
        setFilteredSkills(skillsResponse.data); // Default to showing global skills
      } catch (error) {
        console.error("Failed to fetch data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    let results = activeTab === "global" ? globalSkills : userSkills;

    if (searchTerm) {
      results = results.filter(
        (skill) =>
          skill.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          skill.category.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedCategory !== "All") {
      results = results.filter((skill) => skill.category === selectedCategory);
    }

    setFilteredSkills(results);
  }, [searchTerm, selectedCategory, globalSkills, userSkills, activeTab]);

  return (
    <div
      className="container"
      style={{ paddingTop: "140px", paddingBottom: "60px" }}
    >
      <h1 style={{ textAlign: "center", marginBottom: "10px" }}>
        Browse All Skills
      </h1>
      <p style={{ textAlign: "center", marginBottom: "40px", color: "#666" }}>
        Find the perfect skill exchange partner
      </p>

      {/* Tab Navigation */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          marginBottom: "30px",
        }}
      >
        <div
          style={{
            display: "flex",
            backgroundColor: "#f0f0f0",
            borderRadius: "8px",
            padding: "4px",
          }}
        >
          <button
            onClick={() => setActiveTab("global")}
            style={{
              padding: "10px 20px",
              borderRadius: "6px",
              border: "none",
              backgroundColor:
                activeTab === "global" ? "var(--teal)" : "transparent",
              color: activeTab === "global" ? "white" : "var(--dark-gray)",
              cursor: "pointer",
              fontWeight: "500",
            }}
          >
            Global Skills
          </button>
          <button
            onClick={() => setActiveTab("users")}
            style={{
              padding: "10px 20px",
              borderRadius: "6px",
              border: "none",
              backgroundColor:
                activeTab === "users" ? "var(--teal)" : "transparent",
              color: activeTab === "users" ? "white" : "var(--dark-gray)",
              cursor: "pointer",
              fontWeight: "500",
            }}
          >
            User Skills
          </button>
        </div>
      </div>

      <div className="search-section">
        <div className="search-container">
          <input
            type="text"
            placeholder="Search for skills..."
            className="search-input"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <select
            className="search-input"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            style={{ maxWidth: "200px" }}
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>
      </div>

      {loading ? (
        <div style={{ textAlign: "center", padding: "40px" }}>
          Loading skills...
        </div>
      ) : (
        <>
          <p
            style={{ textAlign: "center", marginBottom: "20px", color: "#666" }}
          >
            Showing {filteredSkills.length}{" "}
            {activeTab === "global" ? "global" : "user"} skills
          </p>

          <div className="skills-grid">
            {filteredSkills.length > 0 ? (
              filteredSkills.map((skill) => (
                <SkillCard
                  key={skill._id || `${skill.name}-${skill.createdBy._id}`}
                  skill={skill}
                />
              ))
            ) : (
              <div
                style={{
                  gridColumn: "1 / -1",
                  textAlign: "center",
                  padding: "40px",
                }}
              >
                <h3>No skills found matching your criteria</h3>
                <p>Try adjusting your search or browse all categories</p>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default Browse;
