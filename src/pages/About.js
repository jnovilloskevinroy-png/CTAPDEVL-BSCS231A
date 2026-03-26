import React from "react";

const About = () => {
  return (
    <main>
      <h1 className="page-title">About Us</h1>

      <div className="card">
        <p>
          The Notes System is a web application developed using the MERN stack 
          (MongoDB, Express, React, Node.js).
        </p>
        <p>
          It allows users to manage their notes in a simple and organized way.
        </p>
      </div>

      <div className="card" style={{ marginTop: "20px" }}>
        <h2>Our Goal</h2>
        <p>
          Our goal is to provide a clean and efficient platform for users 
          to keep track of their ideas, tasks, and important information.
        </p>
      </div>

      <div className="card" style={{ marginTop: "20px" }}>
        <h2>Technologies Used</h2>
        <ul>
          <li>React (Frontend)</li>
          <li>Node.js & Express (Backend)</li>
          <li>MongoDB (Database)</li>
        </ul>
      </div>
    </main>
  );
};

export default About;