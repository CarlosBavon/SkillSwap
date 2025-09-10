// src/pages/Profile.js
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { usersAPI } from "../api/users";
import { sessionsAPI } from "../api/sessions";

const Profile = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [editData, setEditData] = useState({});
  const [newSkillOffered, setNewSkillOffered] = useState({
    name: "",
    category: "",
    proficiency: "Intermediate",
    description: "",
  });
  const [newSkillWanted, setNewSkillWanted] = useState({
    name: "",
    category: "",
    proficiency: "Intermediate",
  });

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await usersAPI.getById(user._id);
        setProfile(response.data);
        setEditData(response.data);
      } catch (error) {
        console.error("Failed to fetch profile:", error);
      }
    };

    const fetchSessions = async () => {
      try {
        const response = await sessionsAPI.getMySessions();
        setSessions(response.data);
      } catch (error) {
        console.error("Failed to fetch sessions:", error);
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      fetchProfile();
      fetchSessions();
    }
  }, [user]);

  const handleSaveProfile = async () => {
    try {
      const response = await usersAPI.updateProfile(editData);
      setProfile(response.data.user);
      setEditing(false);
    } catch (error) {
      console.error("Failed to update profile:", error);
    }
  };

  const handleAddSkillOffered = async () => {
    try {
      await usersAPI.addSkillOffered(newSkillOffered);

      // Refresh profile
      const response = await usersAPI.getById(user._id);
      setProfile(response.data);
      setNewSkillOffered({
        name: "",
        category: "",
        proficiency: "Intermediate",
        description: "",
      });
    } catch (error) {
      console.error("Failed to add skill:", error);
    }
  };

  const handleAddSkillWanted = async () => {
    try {
      await usersAPI.addSkillWanted(newSkillWanted);

      // Refresh profile
      const response = await usersAPI.getById(user._id);
      setProfile(response.data);
      setNewSkillWanted({
        name: "",
        category: "",
        proficiency: "Intermediate",
      });
    } catch (error) {
      console.error("Failed to add skill:", error);
    }
  };

  if (!user) {
    return (
      <div
        className="container"
        style={{ padding: "60px 20px", textAlign: "center" }}
      >
        <h2>Please log in to view your profile</h2>
        <Link
          to="/auth"
          className="btn btn-primary"
          style={{ marginTop: "20px" }}
        >
          Login / Signup
        </Link>
      </div>
    );
  }

  if (loading || !profile) {
    return (
      <div
        className="container"
        style={{ padding: "60px 20px", textAlign: "center" }}
      >
        Loading profile...
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: "40px 20px", marginTop: "100px" }}>
      <div
        style={{
          backgroundColor: "white",
          borderRadius: "8px",
          padding: "30px",
          boxShadow: "0 4px 15px rgba(0, 0, 0, 0.1)",
          marginBottom: "30px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "20px",
            marginBottom: "30px",
          }}
        >
          <div
            style={{
              width: "100px",
              height: "100px",
              borderRadius: "50%",
              backgroundColor: "#e9f5f3",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "2.5rem",
              fontWeight: "bold",
              color: "#2a9d8f",
            }}
          >
            {profile.name.charAt(0).toUpperCase()}
          </div>
          <div>
            {editing ? (
              <input
                type="text"
                value={editData.name || ""}
                onChange={(e) =>
                  setEditData({ ...editData, name: e.target.value })
                }
                className="search-input"
                style={{ marginBottom: "10px" }}
              />
            ) : (
              <h1>{profile.name}</h1>
            )}
            <p style={{ color: "#666" }}>{profile.email}</p>
          </div>
        </div>

        <div style={{ marginBottom: "20px" }}>
          <h3>Bio</h3>
          {editing ? (
            <textarea
              value={editData.bio || ""}
              onChange={(e) =>
                setEditData({ ...editData, bio: e.target.value })
              }
              className="search-input"
              rows="3"
            />
          ) : (
            <p>{profile.bio || "No bio yet."}</p>
          )}
        </div>

        <div style={{ display: "flex", gap: "20px", marginBottom: "30px" }}>
          {editing ? (
            <>
              <button onClick={handleSaveProfile} className="btn btn-primary">
                Save Changes
              </button>
              <button
                onClick={() => setEditing(false)}
                className="btn btn-outline"
              >
                Cancel
              </button>
            </>
          ) : (
            <button
              onClick={() => setEditing(true)}
              className="btn btn-primary"
            >
              Edit Profile
            </button>
          )}
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "30px",
        }}
      >
        <div
          style={{
            backgroundColor: "white",
            borderRadius: "8px",
            padding: "25px",
            boxShadow: "0 4px 15px rgba(0, 0, 0, 0.1)",
          }}
        >
          <h3 style={{ marginBottom: "20px", color: "#2a9d8f" }}>
            Skills I Offer
          </h3>
          <ul style={{ listStyle: "none" }}>
            {profile.skillsOffered &&
              profile.skillsOffered.map((skill, index) => (
                <li
                  key={index}
                  style={{ padding: "10px 0", borderBottom: "1px solid #eee" }}
                >
                  <span style={{ fontWeight: "500" }}>{skill.name}</span>
                  <span style={{ float: "right", color: "#666" }}>
                    {skill.proficiency}
                  </span>
                </li>
              ))}
            <li style={{ padding: "10px 0" }}>
              <div style={{ marginBottom: "10px" }}>
                <input
                  type="text"
                  placeholder="Skill name"
                  value={newSkillOffered.name}
                  onChange={(e) =>
                    setNewSkillOffered({
                      ...newSkillOffered,
                      name: e.target.value,
                    })
                  }
                  className="search-input"
                  style={{ marginBottom: "10px" }}
                />
                <input
                  type="text"
                  placeholder="Category"
                  value={newSkillOffered.category}
                  onChange={(e) =>
                    setNewSkillOffered({
                      ...newSkillOffered,
                      category: e.target.value,
                    })
                  }
                  className="search-input"
                  style={{ marginBottom: "10px" }}
                />
                <select
                  value={newSkillOffered.proficiency}
                  onChange={(e) =>
                    setNewSkillOffered({
                      ...newSkillOffered,
                      proficiency: e.target.value,
                    })
                  }
                  className="search-input"
                  style={{ marginBottom: "10px" }}
                >
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced</option>
                  <option value="Expert">Expert</option>
                </select>
                <input
                  type="text"
                  placeholder="Description (optional)"
                  value={newSkillOffered.description}
                  onChange={(e) =>
                    setNewSkillOffered({
                      ...newSkillOffered,
                      description: e.target.value,
                    })
                  }
                  className="search-input"
                  style={{ marginBottom: "10px" }}
                />
                <button
                  onClick={handleAddSkillOffered}
                  className="btn btn-primary"
                  style={{ width: "100%" }}
                  disabled={!newSkillOffered.name || !newSkillOffered.category}
                >
                  + Add Skill Offered
                </button>
              </div>
            </li>
          </ul>
        </div>

        <div
          style={{
            backgroundColor: "white",
            borderRadius: "8px",
            padding: "25px",
            boxShadow: "0 4px 15px rgba(0, 0, 0, 0.1)",
          }}
        >
          <h3 style={{ marginBottom: "20px", color: "#2a9d8f" }}>
            Skills I Want to Learn
          </h3>
          <ul style={{ listStyle: "none" }}>
            {profile.skillsWanted &&
              profile.skillsWanted.map((skill, index) => (
                <li
                  key={index}
                  style={{ padding: "10px 0", borderBottom: "1px solid #eee" }}
                >
                  <span style={{ fontWeight: "500" }}>{skill.name}</span>
                  <span style={{ float: "right", color: "#666" }}>
                    {skill.proficiency}
                  </span>
                </li>
              ))}
            <li style={{ padding: "10px 0" }}>
              <div style={{ marginBottom: "10px" }}>
                <input
                  type="text"
                  placeholder="Skill name"
                  value={newSkillWanted.name}
                  onChange={(e) =>
                    setNewSkillWanted({
                      ...newSkillWanted,
                      name: e.target.value,
                    })
                  }
                  className="search-input"
                  style={{ marginBottom: "10px" }}
                />
                <input
                  type="text"
                  placeholder="Category"
                  value={newSkillWanted.category}
                  onChange={(e) =>
                    setNewSkillWanted({
                      ...newSkillWanted,
                      category: e.target.value,
                    })
                  }
                  className="search-input"
                  style={{ marginBottom: "10px" }}
                />
                <select
                  value={newSkillWanted.proficiency}
                  onChange={(e) =>
                    setNewSkillWanted({
                      ...newSkillWanted,
                      proficiency: e.target.value,
                    })
                  }
                  className="search-input"
                  style={{ marginBottom: "10px" }}
                >
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced</option>
                </select>
                <button
                  onClick={handleAddSkillWanted}
                  className="btn btn-primary"
                  style={{ width: "100%" }}
                  disabled={!newSkillWanted.name || !newSkillWanted.category}
                >
                  + Add Skill Wanted
                </button>
              </div>
            </li>
          </ul>
        </div>
      </div>

      <div
        style={{
          backgroundColor: "white",
          borderRadius: "8px",
          padding: "25px",
          boxShadow: "0 4px 15px rgba(0, 0, 0, 0.1)",
          marginTop: "30px",
        }}
      >
        <h3 style={{ marginBottom: "20px", color: "#2a9d8f" }}>
          Create Global Skill
        </h3>
        <p style={{ marginBottom: "15px" }}>
          Create a skill that will appear in the global skills catalog:
        </p>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "15px",
          }}
        >
          <input
            type="text"
            placeholder="Skill name"
            className="search-input"
          />
          <input type="text" placeholder="Category" className="search-input" />
          <input
            type="text"
            placeholder="Icon (emoji)"
            className="search-input"
          />
          <textarea
            placeholder="Description"
            className="search-input"
            rows="3"
          />
        </div>
        <button className="btn btn-primary" style={{ marginTop: "15px" }}>
          Create Global Skill
        </button>
      </div>

      <div
        style={{
          backgroundColor: "white",
          borderRadius: "8px",
          padding: "25px",
          boxShadow: "0 4px 15px rgba(0, 0, 0, 0.1)",
          marginTop: "30px",
        }}
      >
        <h3 style={{ marginBottom: "20px", color: "#2a9d8f" }}>
          Upcoming Sessions
        </h3>
        {sessions && sessions.length > 0 ? (
          <ul style={{ listStyle: "none" }}>
            {sessions.map((session) => (
              <li
                key={session._id}
                style={{ padding: "15px 0", borderBottom: "1px solid #eee" }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <div>
                    <h4>{session.skill}</h4>
                    <p>
                      With:{" "}
                      {session.teacher && session.teacher._id === user._id
                        ? session.student.name
                        : session.teacher.name}
                    </p>
                    <p>Date: {new Date(session.date).toLocaleString()}</p>
                    <p>
                      Status:{" "}
                      <span
                        style={{
                          color:
                            session.status === "confirmed"
                              ? "green"
                              : session.status === "pending"
                              ? "orange"
                              : session.status === "completed"
                              ? "blue"
                              : "red",
                        }}
                      >
                        {session.status}
                      </span>
                    </p>
                  </div>
                  <button className="btn btn-outline">View Details</button>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p style={{ textAlign: "center", padding: "20px", color: "#666" }}>
            No upcoming sessions scheduled
          </p>
        )}
        <button className="btn btn-primary" style={{ marginTop: "20px" }}>
          Schedule New Session
        </button>
      </div>
    </div>
  );
};

export default Profile;
