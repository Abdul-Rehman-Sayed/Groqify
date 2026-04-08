import React, { useContext, useEffect } from "react";
import "./Sidebar.css";
import { MyContext } from "../context/MyContext";
import { v1 as uuidv1 } from "uuid";
import { useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";
import logoWhite from "../assets/logo-white.jpg";

const Sidebar = () => {
  const {
    allThreads,
    setAllThreads,
    currThreadId,
    setNewChat,
    setPrompt,
    setReply,
    setCurrThreadId,
    setPrevChats,
    reply,
    theme,
    sidebarOpen,
    setSidebarOpen,
  } = useContext(MyContext);

  const navigate = useNavigate();

  const fetchOptions = { credentials: "include" };

  const getAllThreads = async () => {
    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/thread`,
        fetchOptions,
      );
      if (response.status === 401) {
        navigate("/auth");
        return;
      }
      const res = await response.json();
      setAllThreads(res.map((t) => ({ threadId: t.threadId, title: t.title })));
    } catch {
      //
    }
  };

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    getAllThreads();
  }, [currThreadId, reply]);

  const createNewChat = () => {
    setNewChat(true);
    setPrompt("");
    setReply(null);
    setCurrThreadId(uuidv1());
    setPrevChats([]);
    setSidebarOpen(false);
  };

  const changeThread = async (newThreadId) => {
    setCurrThreadId(newThreadId);
    setSidebarOpen(false);
    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/thread/${newThreadId}`,
        fetchOptions,
      );
      const res = await response.json();
      setPrevChats(res);
      setNewChat(false);
      setReply(null);
    } catch {
      //
    }
  };

  const deleteThread = async (threadId) => {
    try {
      await fetch(`${import.meta.env.VITE_API_URL}/api/thread/${threadId}`, {
        method: "DELETE",
        credentials: "include",
      });
      setAllThreads((prev) => prev.filter((t) => t.threadId !== threadId));
      if (threadId === currThreadId) createNewChat();
    } catch {
      //
    }
  };

  return (
    <section className={`sidebar${sidebarOpen ? " open" : ""}`}>
      <div className="sidebar-top">
        <img
          className="logo"
          src={theme === "light" ? logoWhite : logo}
          alt="Groqify"
        />
        <div className="sidebar-top-actions">
          <button className="new-chat-btn" onClick={createNewChat}>
            <i className="fa-solid fa-pen-to-square"></i>
          </button>
          <button
            className="sidebar-close-btn"
            onClick={() => setSidebarOpen(false)}
          >
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>
      </div>

      <p className="history-label">Recent</p>

      <ul className="history">
        {allThreads?.map((thread) => (
          <li
            key={thread.threadId}
            className={`history-item ${thread.threadId === currThreadId ? "highlighted" : ""}`}
            onClick={() => changeThread(thread.threadId)}
          >
            <span className="thread-title">{thread.title}</span>
            <i
              className="fa-solid fa-trash trash-icon"
              onClick={(e) => {
                e.stopPropagation();
                deleteThread(thread.threadId);
              }}
            ></i>
          </li>
        ))}
      </ul>

      <div className="sign">
        <p>By Abdul Rehman</p>
      </div>
    </section>
  );
};

export default Sidebar;
