// src/components/Header.js
import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Header = () => {
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
  };

  return (
    <header>
      <div className="container">
        <div className="header-content">
          <Link to="/" className="logo">
            🌱 SkillSwap
          </Link>
          <nav className="nav-links">
            <Link to="/">Home</Link>
            <Link to="/browse">Browse Skills</Link>
            {user ? (
              <>
                <Link to="/profile">My Profile</Link>
                <button onClick={handleLogout} className="btn btn-outline">
                  Logout
                </button>
              </>
            ) : (
              <Link to="/auth" className="btn btn-primary">
                Login / Signup
              </Link>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
