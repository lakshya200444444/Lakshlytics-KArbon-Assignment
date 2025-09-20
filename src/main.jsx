import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./index.css";
import App from "./App.jsx";
import SignInPage from "./components/SigninPage.jsx";
import AuthPage from "./components/AuthPage.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Router>
      <Routes>
        <Route path="/" element={<App />} />

        <Route path="/signin" element={<SignInPage />} />

        <Route path="/auth" element={<AuthPage />} />

        <Route path="/about" element={<div>About Page - Coming Soon</div>} />
        <Route
          path="/contact"
          element={<div>Contact Page - Coming Soon</div>}
        />

        <Route path="*" element={<div>Page Not Found - 404</div>} />
      </Routes>
    </Router>
  </StrictMode>
);
