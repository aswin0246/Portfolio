import React from "react";
import { TypeAnimation } from "react-type-animation";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <h3>Hello 👋 I'm</h3>
        <h1>Aswin Ragav</h1>

        <TypeAnimation
          sequence={[
            "FULL STACK DEVELOPER",
            2000,
            "CLOUD ENGINEER",
            2000,
            "ASPIRING DEVOPS ENGINEER",
            2000,
          ]}
          wrapper="h2"
          speed={50}
          repeat={Infinity}
          className="typing"
        />

        <p>
          I build full-stack web applications with authentication,
          databases and REST APIs.
        </p>

        <a href="#projects" className="btn">Explore My Projects</a>
      </div>
    </section>
  );
}

export default Hero;