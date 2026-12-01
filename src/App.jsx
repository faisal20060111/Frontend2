import { useState } from "react";
import { Routes, Route, Link, Navigate, useNavigate } from "react-router-dom";
import Home from "./Home";
import Login from "./Login";
import Register from "./Register";
import Courses from "./Courses";
import "./index.css";

export default function App() {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("user");
    return saved ? JSON.parse(saved) : null;
  });

  const navigate = useNavigate();

  const handleAuthSuccess = (userData, token) => {
    localStorage.setItem("user", JSON.stringify(userData));
    if (token) {
      localStorage.setItem("token", token);
    }
    setUser(userData);
    navigate("/courses");
  };

  const handleSignOff = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    setUser(null);
    navigate("/login");
  };

  return (
    <div className="app-wrapper">
      <header className="navbar">
        <Link to="/" className="logo">
          Tech <span>4</span> Youth
        </Link>

        <nav className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/courses">Courses</Link>

          {user ? (
            <>
              <span className="user-tag">Hi, {user.name}</span>
              <button type="button" className="nav-btn" onClick={handleSignOff}>
              Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </>
          )}
        </nav>
      </header>

      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home user={user} />} />
          <Route
            path="/login"
            element={<Login onAuthSuccess={handleAuthSuccess} />}
          />
          <Route
            path="/register"
            element={<Register onAuthSuccess={handleAuthSuccess} />}
          />
          <Route
            path="/courses"
            element={
              user ? (
                <Courses />
              ) : (
                <Navigate to="/login" state={{ fromCourses: true }} replace />
              )
            }
          />
        </Routes>
      </main>

      <footer className="end-footer">
        <div className="footer">
           © 2026 Tech for Youth. All rights reserved.
        </div>
      </footer>
    </div>
  );
}