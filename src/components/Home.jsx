import React, { useEffect, useState } from "react";
import "../App.css";

function Home() {
  const [resume, setResume] = useState(null);

  useEffect(() => {
    fetch("http://localhost:5000/api/resume")
      .then((res) => res.json())
      .then((data) => setResume(data))
      .catch((err) => console.error("Error fetching resume:", err));
  }, []);

  return (
    <div className="home-container">
      {resume ? (
        <>
          <h2>Hello, I'm {resume.name}</h2>
          <p>{resume.title}</p>
          <p className="summary">
            {resume.summary || "I’m passionate about building modern web applications using the MERN stack."}
          </p>
        </>
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
}

export default Home;
