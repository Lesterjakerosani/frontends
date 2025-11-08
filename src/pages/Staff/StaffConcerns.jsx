import React, { useState } from "react";
import "./StaffConcerns.css";

const StaffConcerns = () => {
  // ✅ One student only (for testing or actual connection later)
  const students = [
    { id: 1, name: "Student User", lastMessage: "Hi Sir, good morning!" },
  ];

  const [selectedStudent, setSelectedStudent] = useState(students[0]);
  const [messages, setMessages] = useState([
    { sender: "student", text: "Hi Sir, good morning!" },
  ]);
  const [newMessage, setNewMessage] = useState("");

  // 💬 Send message handler
  const handleSendMessage = () => {
    if (newMessage.trim() === "") return;

    const newMsg = { sender: "staff", text: newMessage.trim() };
    setMessages((prev) => [...prev, newMsg]);
    setNewMessage("");

    // TODO: Integrate socket.io emit() here for live chat
  };

  return (
    <div className="chat-wrapper">
      {/* Sidebar */}
      <div className="sidebar">
        <div className="sidebar-header">
          <h2>Messages</h2>
          <input type="text" placeholder="Search" className="search-bar" />
        </div>

        <div className="student-list">
          <div
            className={`student-item active`}
            onClick={() => setSelectedStudent(students[0])}
          >
            <div className="avatar">
              {students[0].name.charAt(0).toUpperCase()}
            </div>
            <div className="student-info">
              <div className="student-name">{students[0].name}</div>
              <div className="last-message">{students[0].lastMessage}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Chat Area */}
      <div className="chat-area">
        <div className="chat-header">
          <div className="chat-header-info">
            <div className="avatar large">
              {selectedStudent.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <h3>{selectedStudent.name}</h3>
              <span className="status">Online</span>
            </div>
          </div>
        </div>

        <div className="chat-body">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`message-bubble ${
                msg.sender === "staff" ? "sent" : "received"
              }`}
            >
              {msg.text}
            </div>
          ))}
        </div>

        <div className="chat-footer">
          <input
            type="text"
            placeholder="Type a message..."
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
          />
          <button onClick={handleSendMessage}>Send</button>
        </div>
      </div>
    </div>
  );
};

export default StaffConcerns;
