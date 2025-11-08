import React, { useState } from "react";
import "./StaffChat.css";

const StudentChat = () => {
  const [messages, setMessages] = useState([]); // 🟢 start blank
  const [newMessage, setNewMessage] = useState("");

  // 💬 Send message handler
  const handleSendMessage = () => {
    if (newMessage.trim() === "") return;

    const newMsg = { sender: "student", text: newMessage.trim() };
    setMessages((prev) => [...prev, newMsg]);
    setNewMessage("");

    // TODO: integrate socket.io or backend API here later
  };

  const staffInfo = { name: "Staff" };

  return (
    <div className="chat-wrapper">
      {/* Sidebar */}
      <div className="sidebar">
        <div className="sidebar-header">
          <h2 className="messages">Messages</h2>
        </div>

        <div className="student-list">
          <div className="student-item active">
            <div className="avatar">
              {staffInfo.name.charAt(0).toUpperCase()}
            </div>
            <div className="student-info">
              <div className="student-name">{staffInfo.name}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Chat Area */}
      <div className="chat-area">
        <div className="chat-header">
          <div className="chat-header-info">
            <div className="avatar large">
              {staffInfo.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <h3>{staffInfo.name}</h3>
            </div>
          </div>
        </div>

        {/* Chat Body */}
        <div className="chat-body">
          {messages.length === 0 ? (
            <p style={{ textAlign: "center", color: "#888" }}></p>
          ) : (
            messages.map((msg, index) => (
              <div
                key={index}
                className={`message-bubble ${
                  msg.sender === "student" ? "sent" : "received"
                }`}
              >
                {msg.text}
              </div>
            ))
          )}
        </div>

        {/* Chat Input */}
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

export default StudentChat;
