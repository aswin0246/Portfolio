import React from "react";

function Projects() {
  return (
    <section id="projects" className="section">
      <h1>Projects</h1>

      <div className="card">
        <h2>Smart Inventory Management System</h2>
        <p>
          MERN stack project with authentication, CRUD operations,
          and full backend API integration.
        </p>
      </div>

      <div className="card">
        <h2>Workforce Management System</h2>
        <p>
          Node.js + Express + MySQL system for managing employee data
          and backend operations.
        </p>
      </div>
    </section>
  );
}

export default Projects;