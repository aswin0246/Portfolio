import React from "react";

function Skills() {
  return (
    <section id="skills" className="section">
      <h1>Skills</h1>

      <div className="card">
        <h3>Frontend</h3>
        <p>HTML • CSS • JavaScript • React.js</p>
      </div>

      <div className="card">
        <h3>Programming Language</h3>
        <p>JavaScript • C • Java • Python</p>
      </div>


      <div className="card">
        <h3>Backend</h3>
        <p>Node.js • Express.js • REST APIs</p>
      </div>

      <div className="card">
        <h3>Database</h3>
        <p>MongoDB • MySQL</p>
      </div>

      <div className="card">
        <h3>Authentication</h3>
        <p>JWT • bcrypt • Secure Login Systems</p>
      </div>
    </section>
  );
}

export default Skills;