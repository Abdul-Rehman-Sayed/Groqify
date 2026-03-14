import React from "react";
import { useNavigate } from "react-router-dom";
import "./LandingPage.css";
import logo from "../assets/logo.png";

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="landing">
      <nav className="land-nav">
        <div className="land-logo" onClick={() => navigate("/")}>
          <img src={logo} alt="Groqify" />
          <span>Groqify</span>
        </div>
      </nav>

      <section className="hero">
        <h1 className="hero-title">
          Groqify.
          <br />
          <span className="red">Ask anything.</span>
        </h1>
        <p className="hero-sub">
          A blazing-fast AI chat assistant that answers your questions, writes
          code, and sparks your ideas — all for free.
        </p>
        <button className="btn-primary" onClick={() => navigate("/auth")}>
          Get Started <i className="fa-solid fa-arrow-right"></i>
        </button>
      </section>
      <footer className="land-footer">
        <span>&copy; 2026 Groqify · By Abdul Rehman</span>
      </footer>
    </div>
  );
};

export default LandingPage;
