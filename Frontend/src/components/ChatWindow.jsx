import React, { useContext, useEffect, useState } from "react";
import Chat from "./Chat";
import "./ChatWindow.css";
import { MyContext } from "../context/MyContext";
import { SyncLoader } from "react-spinners";
import { useNavigate } from "react-router-dom";
import SettingsModal from "../modals/SettingsModal";
import UpgradeModal from "../modals/UpgradeModal";

const ChatWindow = () => {
  const {
    prompt,
    setPrompt,
    reply,
    setReply,
    currThreadId,
    setPrevChats,
    setNewChat,
    theme,
    toggleTheme,
    setSidebarOpen,
  } = useContext(MyContext);

  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showUpgrade, setShowUpgrade] = useState(false);
  const [chatError, setChatError] = useState("");
  const navigate = useNavigate();

  let user = {};
  try {
    user = JSON.parse(localStorage.getItem("user") || "{}");
  } catch {
    user = {};
  }

  const getReply = async () => {
    if (!prompt.trim() || loading) return;
    setLoading(true);
    setNewChat(false);
    setChatError("");
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ message: prompt, threadId: currThreadId }),
      });
      if (response.status === 401) {
        navigate("/auth");
        return;
      }
      const res = await response.json();
      if (!response.ok) {
        setChatError(res.error || "Something went wrong. Please try again.");
        return;
      }
      setReply(res.reply);
    } catch {
      setChatError("Network error. Please check your connection.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (prompt && reply) {
      setPrevChats((prev) => [
        ...prev,
        { role: "user", content: prompt },
        { role: "assistant", content: reply },
      ]);
      setPrompt("");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reply]);

  const handleLogout = async () => {
    await fetch(`${import.meta.env.VITE_API_URL}/api/auth/logout`, {
      method: "POST",
      credentials: "include",
    });
    localStorage.removeItem("user");
    navigate("/auth");
  };

  const openSettings = () => {
    setIsOpen(false);
    setShowSettings(true);
  };
  const openUpgrade = () => {
    setIsOpen(false);
    setShowUpgrade(true);
  };

  return (
    <div className="chatWindow">
      <div className="navbar">
        <div className="navbar-left">
          <button
            className="menu-btn"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open sidebar"
          >
            <i className="fa-solid fa-bars"></i>
          </button>
          <span className="navbar-title">
            Groqify <i className="fa-solid fa-angle-down"></i>
          </span>
        </div>
        <button className="user-icon" onClick={() => setIsOpen(!isOpen)}>
          <i className="fa-solid fa-user"></i>
        </button>
        {isOpen && (
          <div className="dropDown">
            {user.name && (
              <div className="dropDown-user">
                <p className="dropDown-name">{user.name}</p>
                <p className="dropDown-email">{user.email}</p>
              </div>
            )}
            <div className="dropDown-item" onClick={openUpgrade}>
              <i className="fa-solid fa-tag"></i> Upgrade Plan
            </div>
            <div className="dropDown-item" onClick={openSettings}>
              <i className="fa-solid fa-gear"></i> Settings
            </div>
            <div className="theme-toggle" onClick={toggleTheme}>
              <div className="theme-toggle-left">
                <i
                  className={`fa-solid ${theme === "dark" ? "fa-moon" : "fa-sun"}`}
                ></i>
                {theme === "dark" ? "Dark Mode" : "Light Mode"}
              </div>
              <div className={`toggle-switch ${theme === "light" ? "on" : ""}`}>
                <div className="toggle-knob"></div>
              </div>
            </div>
            <div className="dropDown-item logout" onClick={handleLogout}>
              <i className="fa-solid fa-arrow-right-from-bracket"></i> Log out
            </div>
          </div>
        )}
      </div>

      <div className="chat-area">
        <div className="chat-inner">
          <Chat />
          {chatError && <p className="chat-fetch-error">{chatError}</p>}
          {loading && (
            <div className="loader-wrap">
              <SyncLoader color="#e53935" size={6} loading={loading} />
            </div>
          )}
        </div>
      </div>

      <div className="chatInput">
        <div className="userInput">
          <input
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && !loading && getReply()}
            value={prompt}
            placeholder="Ask anything..."
          />
          <button id="submit" onClick={getReply} disabled={loading}>
            <i className="fa-solid fa-arrow-up"></i>
          </button>
        </div>
        <p className="info">Groqify can make mistakes. Check important info.</p>
      </div>

      {showSettings && <SettingsModal onClose={() => setShowSettings(false)} />}
      {showUpgrade && <UpgradeModal onClose={() => setShowUpgrade(false)} />}
    </div>
  );
};

export default ChatWindow;
