import React from "react";
import "./Projects.css";

const Projects = () => {
  return (
    <section className="projects-section" id="projects">
      {/* ===== Title ===== */}
      <h2 className="projects-title">
        <svg
          width="48"
          height="48"
          viewBox="0 0 24 18"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M3 6.5C3 5.12 4.12 4 5.5 4H9L11 6H18.5C19.88 6 21 7.12 21 8.5V17.5C21 18.88 19.88 20 18.5 20H5.5C4.12 20 3 18.88 3 17.5V6.5Z"
            stroke="#8B5CF6"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>
        <span>Projects</span>
      </h2>

      {/* ===================== MAJOR PROJECTS ===================== */}
      <h3 className="projects-subtitle">🚀 Major Projects</h3>

      <div className="projects-grid">
        {/* Project 1 */}
        <div className="project-card">
          <img src="./src/assets/ga2.jpg" alt="GreenAssure" />

          <div className="project-content">
            <h3>GreenAssure – Agri Contract Based Website</h3>
            <p>
              A contract-based agriculture platform connecting farmers with buyers,
              ensuring secure agreements and fair pricing.
            </p>

            <div className="tech-stack">
              <span>HTML</span>
              <span>CSS</span>
              <span>JS</span>
              <span>PHP</span>
              <span>MySQL</span>
            </div>

            <div className="project-buttons">
              <a
                href="https://github.com/Magizhoviya/GreenAssure-Contract-Based-Agricultural-Product-Sale"
                target="_blank"
                rel="noopener noreferrer"
                className="btn code"
              >
                Code
              </a>
            </div>
          </div>
        </div>

        {/* Project 2 */}
        <div className="project-card">
          <img src="./src/assets/eventease.webp" alt="EventEase" />

          <div className="project-content">
            <h3>EventEase – Smart Event Management App</h3>
            <p>
              A responsive event management application that allows users to explore,
              register, and manage events efficiently.
            </p>

            <div className="tech-stack">
              <span>HTML</span>
              <span>CSS</span>
              <span>JS</span>
              <span>Bootstrap</span>
              <span>MySQL</span>
            </div>

            <div className="project-buttons">
              <a
                href="https://github.com/Magizhoviya/EventEase-Smart-Event-Management-System"
                target="_blank"
                rel="noopener noreferrer"
                className="btn code"
              >
                Code
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ===================== MINI PROJECTS ===================== */}
      <h3 className="projects-subtitle">✨ Mini Projects</h3>

      <div className="projects-grid">
        <div className="project-card small">
          <div className="project-content">
            <h3>Memory App</h3>
            <p>
              Memory App is an engaging game where players match pairs of cards by remembering their positions. 
            </p>

            <div className="tech-stack">
              <span>HTML</span>
              <span>CSS</span>
              <span>JS</span>
            </div>

            <div className="project-buttons">
              <a
                href="https://github.com/Magizhoviya/memory-app"
                target="_blank"
                className="btn code"
              >
                Code
              </a>
            </div>
          </div>
        </div>

        <div className="project-card small">
          <div className="project-content">
            <h3>To-Do List
            </h3>
            <p>
              To-Do List is a simple and user-friendly app that helps users organize and manage their tasks efficiently. 
            </p>

            <div className="tech-stack">
              <span>HTML</span>
              <span>CSS</span>
              <span>JS</span>
            </div>

            <div className="project-buttons">
              <a
                href="https://github.com/Magizhoviya/todo-app"
                target="_blank"
                className="btn code"
              >
                Code
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ===================== CONSOLE PROJECTS ===================== */}
      <h3 className="projects-subtitle">🖥️ Console Projects</h3>

      <div className="projects-grid">
        <div className="project-card small">
          <div className="project-content">
            <h3>Student Management System</h3>
            <p>
              Console-based Java application using OOP concepts to manage students.
            </p>

            <div className="tech-stack">
              <span>Java</span>
              <span>OOP</span>
              <span>Collections</span>
              <span>MySql</span>
            </div>

            <div className="project-buttons">
              <a
                href="https://github.com/Magizhoviya/Student-Result-Management-System-console-"
                target="_blank"
                className="btn code"
              >
                Code
              </a>
            </div>
          </div>
        </div>

        <div className="project-card small">
          <div className="project-content">
            <h3>Role Based Access System</h3>
            <p>
              A console-based system that manages user access based on roles. 
              It ensures secure operations by restricting actions according to user privileges.
            </p>

            <div className="tech-stack">
              <span>Java</span>
              <span>OOPS</span>
              <span>Collections</span>
              <span>MySql</span>
            </div>

            <div className="project-buttons">
              <a
                href="https://github.com/Magizhoviya/RoleBasedAccess-console-"
                target="_blank"
                className="btn code"
                
              >
                Code
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
