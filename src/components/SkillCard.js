// src/components/SkillCard.js
import React from "react";
import { useAuth } from "../context/AuthContext";

const SkillCard = ({ skill }) => {
  const { user } = useAuth();

  const handleConnect = () => {
    if (!user) {
      alert("Please login to connect with this user");
      return;
    }

    if (skill.isUserSkill) {
      // This is a user skill - connect with the user
      alert(`Connecting with ${skill.createdBy.name} about ${skill.name}`);
      // Here you would implement the actual connection logic
    } else {
      // This is a global skill
      alert(`Learning ${skill.name} from the community`);
    }
  };

  return (
    <div className="skill-card">
      <div className="skill-icon">{skill.icon || "🌟"}</div>
      <div className="skill-content">
        <h3 className="skill-title">{skill.name}</h3>
        <p className="skill-category">{skill.category}</p>
        {skill.description && <p>{skill.description}</p>}
        {skill.proficiency && <p>Proficiency: {skill.proficiency}</p>}
        <div className="skill-user">
          <div className="user-avatar">
            {skill.createdBy?.name?.charAt(0) || "U"}
          </div>
          <span>{skill.createdBy?.name || "Community Skill"}</span>
        </div>
        <button
          className="btn btn-primary"
          style={{ width: "100%", marginTop: "15px" }}
          onClick={handleConnect}
        >
          Connect & Learn
        </button>
      </div>
    </div>
  );
};

export default SkillCard;
