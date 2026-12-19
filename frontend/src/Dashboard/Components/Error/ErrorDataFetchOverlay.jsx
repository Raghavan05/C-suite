import React from "react";
import { useNavigate } from "react-router-dom";
import "./ErrorDataFetchOverlay.css";

const ErrorDataFetchOverlay = () => {
  const navigate = useNavigate();

  const handleRedirect = () => {
    navigate("/home");
  };

  const handleRedirectProfile = () => {
    navigate("/home/profile");
  };

  const handleReload = () => {
    window.location.reload();
  };

  return (
    <div className="error-overlay">
      <div className="error-card">
        <div className="error-icon" aria-hidden="true">!</div>
        <h2 className="error-title">Unable to load data</h2>
        <p className="error-message">
          Unable to fetch data from the server. Make sure the backend server is
          running on port 5000, or try reloading.
        </p>
        <div className="button-group">
          <button
            type="button"
            className="reload-button"
            onClick={handleReload}
          >
            Try Again
          </button>
          <button
            type="button"
            className="error-button"
            onClick={handleRedirect}
          >
            Go to Home
          </button>
          <button
            type="button"
            className="error-button"
            onClick={handleRedirectProfile}
          >
            Go to Profile
          </button>
        </div>
      </div>
    </div>
  );
};

export default ErrorDataFetchOverlay;
