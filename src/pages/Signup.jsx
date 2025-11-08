import React from "react";
import { Link } from "react-router-dom";
import "./Signup.css";

function Signup() {
  return (
    <div className="login-container">
      <div className="login-content">
        <img src="/logo.png" alt="Logo" className="logo" />

        <h2 style={{ color: "white", marginBottom: "20px" }}>Create Account</h2>

        <input type="number" placeholder="Enter ID.." />
        <input type="password" placeholder="Password" />
        <input type="password" placeholder="Confirm Password" />

        <button>Sign Up</button>

        <p className="signup-text">
          Already have an account?{" "}
          <Link to="/login" className="signup-link">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Signup;
