import "./App.css";
import { FaEnvelope, FaGithub, FaInstagram, FaLinkedin, FaPhone, FaTwitter, FaTwitterSquare } from "react-icons/fa";
import { useEffect } from "react";

function App() {
  useEffect(() => {
  const sections = document.querySelectorAll(".section");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
        }
      });
    },
    { threshold: 0.2 }
  );

  sections.forEach((section) => {
    observer.observe(section);
  });
}, []);
  return (
    <div className="container">
      <nav className="navbar">
  <div className="logo">Chiranth</div>
  <ul className="nav-links">
    <li><a href="#about">About</a></li>
    <li><a href="#skills">Skills</a></li>
    <li><a href="#projects">Projects</a></li>
    <li><a href="#contact">Contact</a></li>
  </ul>
</nav>
      {/* Hero Section */}
      <section className="hero">
        <section id="about" className="hero"></section>
        <h1>
          Hi, I'm <span>Chiranth</span>
        </h1>
        <h2>Software Developer</h2>
        <p>
          I build scalable backend systems and intelligent web applications.
          Passionate about AI, clean code, and solving real-world problems.
        </p>
        <button
  className="btn"
  onClick={() =>
    document.getElementById("projects").scrollIntoView({ behavior: "smooth" })
  }
>
  View Projects
</button>
      </section>

      {/* Skills */}
      <section className="section">
        <section id="skills" className="section"></section>
        <h2 className="section-title">Skills</h2>
        <div className="grid">
          <div className="card">Python</div>
          <div className="card">Flask</div>
          <div className="card">REST APIs</div>
          <div className="card">Git & GitHub</div>
          <div className="card">HTML</div>
          <div className="card">CSS</div>
          <div className="card">JavaScript</div>
        </div>
      </section>

      {/* Projects */}
      <section className="section">
        <section id="projects" className="section"></section>
        <h2 className="section-title">Projects</h2>

        <div className="project-grid">

        <div className="project-card">
          <h3>AI Driven Trip Planner</h3>

          <p>
            Smart itinerary generator using Flask backend, geolocation APIs,
            Haversine distance calculation, and time optimization algorithms.
            We present the AI Trip Planner, an intelligent and fully automated travel assistant powered by 
            artificial intelligent. The AI-Driven Trip Planner is a smart web application designed to help users plan personalized trips quickly and efficiently. The system uses intelligent recommendations to suggest destinations, accommodations, and activities based on user preferences such as budget, travel dates, and interests.
          </p>
          </div>
          
          <div className="project-card">
          <h3>Smart LED Motion Sensor</h3>
          <p>
            The Smart LED Motion Sensor System is an energy-efficient lighting solution that automatically turns the light ON when motion is detected and turns it OFF after a certain period of inactivity. This system is designed to enhance convenience, improve security, and reduce electricity consumption.
            The main objective of this project is to develop an automated lighting system that minimizes energy waste while providing smart and hands-free operation in homes, offices, and public spaces.
          </p>
        </div>

        <div className="project-card">
          <h3>Employee Management System</h3>
          <p>
            Employee Leave Management is a crucial component of human practices, ensuring that employees can balance their personal and 
            lives while maintaining organization efficiancy. This paper delves into the various dimensions of leave management,
            including the design and implementation of leave on policies.By analysing case study and current trends ,this project 
            provides a framework for developing effective leave management stategies that support both employee need and organization
            objectives.
          </p>
        </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="section">
  <h2 className="section-title">Contact</h2>

  <div className="contact-icons">
    <a href="mailto:chiranthharopura@gmail.com">
      <FaEnvelope />
    </a>

    <a href="https://github.com/haropurachiranth-png" target="_blank">
      <FaGithub />
    </a>

    <a href="https://www.linkedin.com/in/chiranth-h-c-4852ab26b?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank">
      <FaLinkedin />
    </a>
    <a href="https://www.instagram.com/_chiranth_an__?igsh=MW1iMWR0YmtqbHZ5aQ==">
      <FaInstagram />
    </a>
    <a href="twitter">
      <FaTwitterSquare />
    </a>
  </div>
</section>
      <footer className="footer">
  <p>© 2026 Chiranth. All Rights Reserved.</p>
</footer>
    </div>
  );
}

export default App;