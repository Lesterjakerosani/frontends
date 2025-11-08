import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Hero from "./components/Hero";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Calendar from "./pages/Calendar";
import StaffChat from "./pages/StaffChat";
import Profile from "./pages/Profile";
import Layout from "./components/Layout"; // for users
import StaffLayout from "./components/StaffLayout"; // for staff

// ✅ Import your Staff pages here
import StaffHome from "./pages/Staff/StaffHome";
import StaffDashboard from "./pages/Staff/StaffDashboard";
import StaffCalendar from "./pages/Staff/StaffCalendar";
import StaffConcerns from "./pages/Staff/StaffConcerns";
import StaffProfile from "./pages/Staff/StaffProfile";

function App() {
  return (
    <Router>
      <Routes>
        {/* 🌐 Public Routes */}
        <Route path="/" element={<Hero />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* 👩‍🎓 USER ROUTES */}
        <Route element={<Layout />}>
          <Route path="/home" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/calendar" element={<Calendar />} />
          <Route path="/staff" element={<StaffChat />} />
          <Route path="/profile" element={<Profile />} />
        </Route>

        {/* 👨‍💼 STAFF ROUTES */}
        <Route element={<StaffLayout />}>
          <Route path="/staff/home" element={<StaffHome />} />
          <Route path="/staff/dashboard" element={<StaffDashboard />} />
          <Route path="/staff/calendar" element={<StaffCalendar />} />
          <Route path="/staff/concerns" element={<StaffConcerns />} />
          <Route path="/staff/profile" element={<StaffProfile />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
