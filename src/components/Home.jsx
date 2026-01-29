// Home.jsx
import React from "react";
import "./Home.css";

export default function Home() {

  const handleClick = () => {
    const contactSection = document.getElementById("contact");
    contactSection?.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <div id="home" style={{ paddingTop: "80px" }}>
      <section className="home">
        <div className="home-content">

          <div className="welcome">👋 Welcome to my portfolio</div>

          <h1>
            Hi, I'm <span className="pink">Magizhoviya</span>
          </h1>

          <p className="role">Full Stack Developer | MERN Stack</p>

          <p className="desc">
            Crafting beautiful, functional web experiences with modern technologies.
            Passionate about clean code and exceptional user experiences.
          </p>

          <div className="buttons">
            {/* Scroll button */}
            <a href="#projects" className="btn primary">View My Work</a>
              <button className="btn outline" onClick={handleClick}> Get In Touch</button>
          </div>

          <div className="icons">
            <a href="https://github.com/Magizhoviya" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-github"></i>
            </a>
            <a href="https://www.linkedin.com/in/magizh-oviya-4bb826293/" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-linkedin"></i>
            </a>
            <a href="mailto:magizhoviya@gmail.com">
              <i className="fas fa-envelope"></i>
            </a>
          </div>

        </div>
      </section>
    </div>
  );
}
