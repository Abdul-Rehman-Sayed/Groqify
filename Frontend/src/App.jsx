import React, { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar.jsx";
import ChatWindow from "./components/ChatWindow.jsx";
import { MyContext } from "./context/MyContext.jsx";
import { v1 as uuidv1 } from "uuid";
import "./App.css";

const App = () => {
  const [prompt, setPrompt] = useState("");
  const [reply, setReply] = useState(null);
  const [currThreadId, setCurrThreadId] = useState(uuidv1());
  const [prevChats, setPrevChats] = useState([]);
  const [allThreads, setAllThreads] = useState([]);
  const [newChat, setNewChat] = useState(true);
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "dark");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("light", theme === "light");
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const providerValues = {
    prompt,
    setPrompt,
    reply,
    setReply,
    currThreadId,
    setCurrThreadId,
    prevChats,
    setPrevChats,
    allThreads,
    setAllThreads,
    newChat,
    setNewChat,
    theme,
    toggleTheme,
    sidebarOpen,
    setSidebarOpen,
  };

  return (
    <div className="main">
      <MyContext.Provider value={providerValues}>
        <div
          className={`sidebar-overlay ${sidebarOpen ? "visible" : ""}`}
          onClick={() => setSidebarOpen(false)}
        />
        <Sidebar />
        <ChatWindow />
      </MyContext.Provider>
    </div>
  );
};

export default App;
