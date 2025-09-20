import React, { useState } from "react";
import { Link } from "react-router-dom";
import { signIn, signUp } from "../lib/supabase";
import "../styles/signin.css";

const SignInPage = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [isSignup, setIsSignup] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const action = isSignup ? signUp : signIn;
      const { data, error } = await action(formData.email, formData.password);

      if (error) {
        setMessage(`Error: ${error.message}`);
        setMessageType("error");
      } else {
        setMessage(
          `${isSignup ? "Signup" : "Login"} successful! Redirecting...`
        );
        setMessageType("success");

        setTimeout(() => {
          window.location.href = "/";
        }, 1500);
      }
    } catch (error) {
      setMessage("An unexpected error occurred. Please try again.");
      setMessageType("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page-container">
      <main className="login-main">
        <div className="login-content">
          <div className="back-link">
            <Link to="/" className="back-button">
              ← Back to Home
            </Link>
          </div>

          <div className="login-container">
            <div className="login-form-wrapper">
              <div className="login-header">
                <h2>{isSignup ? "Create Account" : "Welcome Back"}</h2>
                <p>
                  {isSignup
                    ? "Sign up to get started"
                    : "Sign in to your account"}
                </p>
              </div>

              <form onSubmit={handleSubmit} className="login-form">
                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    placeholder="Enter your email"
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="password">Password</label>
                  <input
                    type="password"
                    id="password"
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    required
                    placeholder="Enter your password"
                    className="form-input"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="login-button"
                >
                  {loading
                    ? isSignup
                      ? "Creating Account..."
                      : "Signing In..."
                    : isSignup
                    ? "Sign Up"
                    : "Sign In"}
                </button>
              </form>

              {message && (
                <div className={`message ${messageType}`}>{message}</div>
              )}

              <div className="signup-link">
                <p>
                  {isSignup
                    ? "Already have an account?"
                    : "Don't have an account?"}{" "}
                  <button
                    type="button"
                    onClick={() => setIsSignup(!isSignup)}
                    className="toggle-button"
                  >
                    {isSignup ? "Sign In" : "Create Account"}
                  </button>
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default SignInPage;
