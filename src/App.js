import React, { useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Training from "./components/Training";
import Cursor from "./components/Cursor";

function App() {

  useEffect(() => {
    const sections = document.querySelectorAll(".section");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.opacity = 1;
            entry.target.style.transform = "translateY(0px)";
          }
        });
      },
      { threshold: 0.2 }
    );

    sections.forEach((section) => {
      section.style.opacity = 0;
      section.style.transform = "translateY(60px)";
      section.style.transition = "all 0.8s ease";
      observer.observe(section);
    });

  }, []);

  return (
    <div>
      <Cursor />
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Training />
    </div>
  );
}

export default App;