import React from "react";
import { useNavigate } from "react-router-dom";
import "./Header.css";

const Header = () => {
  const navigate = useNavigate();
  const user = localStorage.getItem("name") || "Learner";

  return (
    <header className="header">
      <div className="welcome-message">
        <span className="welcome-badge">C-Suite Academy</span>
        <h1>Welcome Back, {user}!</h1>
        <p>
          Pick up where you left off, track your executive learning progress,
          and explore curated courses built for leaders.
        </p>
        <div className="welcome-actions">
          <button
            type="button"
            className="welcome-primary-btn"
            onClick={() => navigate("/home/courses")}
          >
            Explore Courses
          </button>
          <button
            type="button"
            className="welcome-secondary-btn"
            onClick={() => navigate("/home/enrolled")}
          >
            My Courses
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
