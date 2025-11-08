import React from "react";
import "./StaffHome.css";

function Home() {
  const userID = localStorage.getItem("userID") || "Unknown";

  return (
    <div className="main-content">
      <div className="about-container">
        <h1>About Us</h1><br />
        <p>
          Welcome to the <strong>Cordova Public College Event Tracking System</strong> — your all-in-one platform to stay updated with events and programs happening throughout the academic year.
        </p><br />
        <p>
          Our mission is to keep students, faculty, and staff informed and involved in every important celebration, announcement, and school activity.
        </p><br />
        <p>
          Whether you’re checking upcoming events or reviewing past ones, we make sure you’re always connected with the CPC community.
        </p>
      </div>
    </div>
  );
}

export default Home;
