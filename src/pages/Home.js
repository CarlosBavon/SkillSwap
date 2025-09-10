// src/pages/Home.js
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import SkillCard from "../components/SkillCard";
import { skillsAPI } from "../api/skills";
import { usersAPI } from "../api/users";

const Home = () => {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSkills = async () => {
      try {
        // Fetch global skills
        const skillsResponse = await skillsAPI.getAll({ limit: 3 });

        // Fetch users to get their skills
        const usersResponse = await usersAPI.getAll();

        // Extract some user skills
        const userSkills = [];
        usersResponse.data.slice(0, 3).forEach((user) => {
          if (user.skillsOffered && user.skillsOffered.length > 0) {
            user.skillsOffered.slice(0, 1).forEach((skill) => {
              userSkills.push({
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

        // Combine both types of skills
        const combinedSkills = [...skillsResponse.data, ...userSkills];

        // Shuffle and take 6
        const shuffled = combinedSkills.sort(() => 0.5 - Math.random());
        setSkills(shuffled.slice(0, 6));
      } catch (error) {
        console.error("Failed to fetch skills:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchSkills();
  }, []);

  return (
    <div>
      <section className="hero">
        <div className="container">
          <h1>Learn Anything. Teach Anything.</h1>
          <p>
            Exchange skills with others without money. Share your knowledge and
            learn from experts in various fields.
          </p>
          <Link to="/browse" className="btn btn-secondary">
            Explore Skills
          </Link>
        </div>
      </section>

      <section className="container">
        <h2 style={{ textAlign: "center", margin: "40px 0 20px" }}>
          Popular Skills
        </h2>
        <p style={{ textAlign: "center", marginBottom: "40px", color: "#666" }}>
          Discover the most sought-after skills in our community
        </p>

        {loading ? (
          <div style={{ textAlign: "center", padding: "40px" }}>
            Loading skills...
          </div>
        ) : (
          <>
            <div className="skills-grid">
              {skills.map((skill) => (
                <SkillCard
                  key={skill._id || `${skill.name}-${skill.createdBy._id}`}
                  skill={skill}
                />
              ))}
            </div>
            <div style={{ textAlign: "center", margin: "40px 0" }}>
              <Link to="/browse" className="btn btn-primary">
                View All Skills
              </Link>
            </div>
          </>
        )}
      </section>

      <section style={{ backgroundColor: "#f8f9fa", padding: "60px 0" }}>
        <div className="container">
          <h2 style={{ textAlign: "center", marginBottom: "40px" }}>
            How It Works
          </h2>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-around",
              gap: "30px",
            }}
          >
            <div
              style={{
                flex: "1",
                minWidth: "250px",
                textAlign: "center",
                padding: "20px",
              }}
            >
              <div style={{ fontSize: "3rem", marginBottom: "20px" }}>1</div>
              <h3>Create Your Profile</h3>
              <p>List the skills you can teach and what you want to learn</p>
            </div>
            <div
              style={{
                flex: "1",
                minWidth: "250px",
                textAlign: "center",
                padding: "20px",
              }}
            >
              <div style={{ fontSize: "3rem", marginBottom: "20px" }}>2</div>
              <h3>Find Matches</h3>
              <p>
                Our smart matching system connects you with perfect skill
                exchange partners
              </p>
            </div>
            <div
              style={{
                flex: "1",
                minWidth: "250px",
                textAlign: "center",
                padding: "20px",
              }}
            >
              <div style={{ fontSize: "3rem", marginBottom: "20px" }}>3</div>
              <h3>Start Learning & Teaching</h3>
              <p>Schedule sessions and begin your skill exchange journey</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
