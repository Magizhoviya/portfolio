import React from "react";
import "./Skills.css";
import "bootstrap-icons/font/bootstrap-icons.css";

const Skills = () => {
  return (
    <section id="skills" className="skills-section">
      <div className="container">
        {/* Header */}
        <div className="section-header">
          <i className="bi bi-code-slash section-icon"></i>
          <h2 className="section-title">Skills & Technologies</h2>
          <p className="section-subtitle">
            My technical expertise across different domains
          </p>
        </div>

        {/* Skill Categories */}
        <div className="skills-grid">
          {/* Frontend */}
          <div className="skill-card">
            <i className="bi bi-brush-fill skill-icon"></i>
            <h3>Frontend Development</h3>
            <div className="badges">
              <span>React</span>
              <span>JavaScript</span>
              <span>HTML5</span>
              <span>CSS3</span>
              <span>Bootstrap</span>
              <span>Responsive Design</span>
            </div>
          </div>

          {/* Backend */}
          <div className="skill-card">
            <i className="bi bi-server skill-icon"></i>
            <h3>Backend Development</h3>
            <div className="badges">
              <span>Node.js</span>
              <span>Express.js</span>
              <span>PHP</span>
            </div>
          </div>

          <div className="skill-card">
            <i className="bi bi-server skill-icon"></i>
            <h3>Programming Language</h3>
            <div className="badges">
              <span>Java</span>
              <span>C</span>
            </div>
          </div>

          {/* Database */}
          <div className="skill-card">
            <i className="bi bi-database-fill skill-icon"></i>
            <h3>Database & Tools</h3>
            <div className="badges">
              <span>MongoDB</span>
              <span>MySQL</span>
              <span>Git</span>
              <span>GitHub</span>
              <span>Postman</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
