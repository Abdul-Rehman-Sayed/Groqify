import React, { useState } from "react";
import "./Modal.css";

const SettingsModal = ({ onClose }) => {
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const [name, setName] = useState(user.name || "");
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSave = async () => {
    if (!name.trim()) return setError("Name cannot be empty");
    setLoading(true);
    setError("");
    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/auth/update`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({ name }),
        },
      );
      const data = await response.json();
      if (!response.ok) {
        setError(data.error || "Failed to update");
      } else {
        localStorage.setItem(
          "user",
          JSON.stringify({ ...user, name: data.name }),
        );
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
      }
    } catch (err) {
      setError("Server error. Try again.");
    }
    setLoading(false);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Settings</h2>
          <button className="modal-close" onClick={onClose}>
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>
        <div className="modal-body">
          <div className="settings-section">
            <p className="settings-label">Account</p>
            <div className="settings-row">
              <label>Display Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setError("");
                }}
                placeholder="Your name"
              />
            </div>
            <div className="settings-row">
              <label>Email</label>
              <input type="email" value={user.email || ""} disabled />
            </div>
          </div>
          <div className="settings-section">
            <p className="settings-label">Model</p>
            <div className="settings-row">
              <label>Current Model</label>
              <div className="settings-badge">llama-3.3-70b-versatile</div>
            </div>
          </div>
          {error && (
            <p className="settings-error">
              <i className="fa-solid fa-circle-exclamation"></i> {error}
            </p>
          )}
        </div>
        <div className="modal-footer">
          <button className="modal-btn-ghost" onClick={onClose}>
            Cancel
          </button>
          <button
            className="modal-btn-primary"
            onClick={handleSave}
            disabled={loading}
          >
            {saved ? (
              <>
                <i className="fa-solid fa-check"></i> Saved!
              </>
            ) : loading ? (
              "Saving..."
            ) : (
              "Save Changes"
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;
