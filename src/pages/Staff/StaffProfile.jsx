import React, { useState, useEffect } from "react";
import "./StaffProfile.css";

const StaffProfile = () => {
  const [profilePhoto, setProfilePhoto] = useState("/default-profile.png");
  const [coverPhoto, setCoverPhoto] = useState("/default-cover.jpg");
  const [userID, setUserID] = useState("Unknown");

  // 🧠 Get user ID from localStorage on load
  useEffect(() => {
    const storedID = localStorage.getItem("userID");
    if (storedID) {
      setUserID(storedID);
    }
  }, []);

  // 📸 Handle profile photo change
  const handleProfileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfilePhoto(URL.createObjectURL(file));
    }
  };

  // 🖼️ Handle cover photo change
  const handleCoverChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setCoverPhoto(URL.createObjectURL(file));
    }
  };

  return (
    <div className="profile-page">
      {/* ===== COVER SECTION ===== */}
      <div className="cover-photo-section">
        <img src={coverPhoto} alt="Cover" className="cover-photo" />
        <label htmlFor="coverUpload" className="upload-cover-btn">
          Change Cover
        </label>
        <input
          id="coverUpload"
          type="file"
          accept="image/*"
          onChange={handleCoverChange}
          style={{ display: "none" }}
        />
      </div>

      {/* ===== PROFILE INFO ===== */}
      <div className="profile-info">
        <div className="profile-pic-container">
          <img src={profilePhoto} alt="Profile" className="profile-pic" />
          <label htmlFor="profileUpload" className="upload-profile-btn">
            Change
          </label>
          <input
            id="profileUpload"
            type="file"
            accept="image/*"
            onChange={handleProfileChange}
            style={{ display: "none" }}
          />
        </div>

        <div className="user-details">
          <h2>
            User ID: <span>{userID}</span>
          </h2>
          <p className="user-role">Cordova Public College Event Tracker</p>
        </div>
      </div>
    </div>
  );
};

export default StaffProfile;
