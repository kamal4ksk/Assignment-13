import React, { useEffect, useState } from "react";
import "../App.css";

function About() {
  const [resume, setResume] = useState(null);

  useEffect(() => {
    fetch("http://localhost:5000/api/resume")
      .then((res) => res.json())
      .then((data) => setResume(data))
      .catch((err) => console.error("Error fetching resume:", err));
  }, []);

  if (!resume) return <p>Loading...</p>;

  return (
    <div className="about-container">
      <h2>About Me</h2>
      <p><strong>Name:</strong> {resume.name}</p>
      <p><strong>Title:</strong> {resume.title}</p>
      <h3>Education</h3>
      <ul>
        {resume.education?.map((edu, index) => (
          <li key={index}>
            {edu.degree} — {edu.institution} ({edu.year})
          </li>
        ))}
      </ul>

      <h3>Skills</h3>
      <ul className="skills-list">
        {resume.skills?.map((skill, index) => <li key={index}>{skill}</li>)}
      </ul>
    </div>
  );
}

export default About;
