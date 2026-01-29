// AboutMe.jsx
import React from "react";
import "./AboutMe.css";

const AboutMe = () => {
  return (
    <div id="about" className="about-container">
      <div className="about-card">
        <div className="about-header">
          <span className="about-icon">👤</span>
          <h2>About Me</h2>
        </div>
        <p>
         Hi, I’m Magizh Oviya, an enthusiastic Information Technology student passionate about creating innovative web and software solutions. 
         I love exploring front-end and back-end development, working on projects with real-world impact, and continuously learning the latest technologies in the field.

        </p>
        <p>
          When I’m not coding, I enjoy problem-solving, reading tech blogs, and experimenting with small projects that enhance my skills.
        </p>
      </div>
    </div>
  );
};

export default AboutMe;
