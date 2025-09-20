import React from "react";
import { Link } from "react-router-dom";
import "../styles/authpage.css";
const AuthPage = () => {
  return (
    <div className="auth-page-container">
      <main className="auth-main">
        <div className="auth-content">
          <div className="back-link">
            <Link to="/" className="back-button">
              ← Back to Home
            </Link>
          </div>

          <div className="auth-container">
            <div className="auth-wrapper">
              <div className="auth-header">
                <h2>Welcome to Lakshlytics</h2>
                <p>Choose an option to continue</p>
              </div>

              <div className="auth-buttons">
                <Link to="/signin" className="auth-button signin-button">
                  Sign In
                </Link>
                <Link
                  to="/signin"
                  className="auth-button create-account-button"
                >
                  Create Account
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AuthPage;
