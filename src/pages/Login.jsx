import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {
  const navigate = useNavigate();

  const [id, setId] = useState("");
  const [password, setPassword] = useState("");

  // 🎓 Student test account
  const studentAccount = {
    id: "student",
    password: "1234",
    role: "student",
  };

  // 👨‍🏫 Staff/Admin test account
  const adminAccount = {
    id: "staff",
    password: "1234",
    role: "staff",
  };

  const handleLogin = (e) => {
    e.preventDefault(); // Prevent page refresh

    let account = null;

    // ✅ Check which account matches
    if (id === studentAccount.id && password === studentAccount.password) {
      account = studentAccount;
    } else if (id === adminAccount.id && password === adminAccount.password) {
      account = adminAccount;
    }

    if (account) {
      alert(`Login successful! Welcome, ${account.role}.`);

      // ✅ Save ID and Role to localStorage
      localStorage.setItem("userID", account.id);
      localStorage.setItem("role", account.role);

      // 🎯 Redirect based on role
      if (account.role === "staff") {
        navigate("/staff/home"); // Admin/Staff UI
      } else {
        navigate("/home"); // Student/User UI
      }
    } else {
      alert("Invalid ID or Password. Try again.");
    }
  };

  return (
    <div className="login-container">
      <div className="login-content">
        {/* Logo */}
        <img src="/logo.png" alt="Logo" className="logo" />

        {/* Form — pressing Enter triggers handleLogin */}
        <form onSubmit={handleLogin}>
          <input
            type="text"
            placeholder="Enter ID..."
            value={id}
            onChange={(e) => setId(e.target.value)}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit">Login</button>
        </form>

        {/* Signup text */}
        <p className="signup-text">
          Don’t have an account?{" "}
          <a href="/signup" className="signup-link">
            Sign up
          </a>
        </p>

        {/* 🧪 Test account hints */}
        <div className="test-accounts">
          <p><strong>Test Accounts:</strong></p>
          <ul>
            <li>🎓 Student — ID: <code>student</code> / Pass: <code>1234</code></li>
            <li>👨‍🏫 Staff — ID: <code>staff</code> / Pass: <code>1234</code></li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Login;
