import React, { useState } from "react";
import { FaPlus, FaEdit, FaTrash } from "react-icons/fa";
import "./StaffDashboard.css";

const Dashboard = () => {
  const [events, setEvents] = useState([
    { date: "2025-09-28", items: ["Basketball", "Badminton", "Table Tennis", "Dance Contest"] },
    { date: "2025-09-29", items: ["Music Festival", "Art Exhibit", "Science Fair", "Food Bazaar"] },
  ]);

  const [newEvent, setNewEvent] = useState({ date: "", items: "" });
  const [editingIndex, setEditingIndex] = useState(null);

  const colors = [
    "#E3F2FD", "#FFF3E0", "#E8F5E9", "#F3E5F5",
    "#FFEBEE", "#E0F7FA", "#FFF8E1", "#FCE4EC",
  ];

  // Add New Event
  const handleAddEvent = () => {
    if (!newEvent.date || !newEvent.items) return alert("Please fill out all fields!");
    const itemsArray = newEvent.items.split(",").map(item => item.trim());
    setEvents([...events, { date: newEvent.date, items: itemsArray }]);
    setNewEvent({ date: "", items: "" });
  };

  // Edit Event
  const handleEditEvent = (index) => {
    setEditingIndex(index);
    setNewEvent({
      date: events[index].date,
      items: events[index].items.join(", "),
    });
  };

  // Save Edited Event
  const handleSaveEdit = () => {
    const itemsArray = newEvent.items.split(",").map(item => item.trim());
    const updated = [...events];
    updated[editingIndex] = { date: newEvent.date, items: itemsArray };
    setEvents(updated);
    setNewEvent({ date: "", items: "" });
    setEditingIndex(null);
  };

  // Delete Event
  const handleDeleteEvent = (index) => {
    if (window.confirm("Are you sure you want to delete this event?")) {
      setEvents(events.filter((_, i) => i !== index));
    }
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-title">
        <h1>Dashboard</h1>
      </div>

      <div className="dashboard-card">
        <h2 className="dashboard-subtitle">Upcoming Events</h2>

        <div className="event-list">
          {events.map((event, index) => (
            <div
              key={index}
              className="event-column"
              style={{ backgroundColor: colors[index % colors.length] }}
            >
              <h3>{event.date}</h3>
              <ul>
                {event.items.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>

              <div className="event-buttons">
                <button className="icon-btn edit-icon" onClick={() => handleEditEvent(index)}>
                  <FaEdit />
                </button>
                <button className="icon-btn delete-icon" onClick={() => handleDeleteEvent(index)}>
                  <FaTrash />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* ===== Add or Edit Form ===== */}
        <div className="add-event-form">
          <h3>{editingIndex !== null ? "Edit Event" : "Add New Event"}</h3>

          <input
            type="date"
            value={newEvent.date}
            onChange={(e) => setNewEvent({ ...newEvent, date: e.target.value })}
          />

          <input
            type="text"
            placeholder="Items (comma separated)"
            value={newEvent.items}
            onChange={(e) => setNewEvent({ ...newEvent, items: e.target.value })}
          />

          {editingIndex !== null ? (
            <button className="icon-btn save-icon" onClick={handleSaveEdit}>
              <FaEdit />
            </button>
          ) : (
            <button className="icon-btn add-icon" onClick={handleAddEvent}>
              <FaPlus />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
