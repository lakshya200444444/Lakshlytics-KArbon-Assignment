import React from "react";
import { Link, useLocation } from "react-router-dom";

function Nav() {
  const location = useLocation();
  const isHomePage = location.pathname === "/";

  return (
    <header className="nav-header">
      <div className="nav-container">
        <div className="nav-logo">
          <Link to="/">
            <span className="logo">Lakshlytics</span>
            <span className="oval">•</span>
          </Link>
        </div>
        <nav className="nav-links">
          {isHomePage && (
            <div className="nav-links">
              <a href="#home">Home</a>
              <a href="#features">Features</a>
              <a href="#about">About</a>
              <a href="#contact">Contact</a>
            </div>
          )}
          <div className="nav-auth">
            <Link to="/auth" className="login-buttons">
              Login
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}

export default Nav;
