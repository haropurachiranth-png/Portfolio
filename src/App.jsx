import "./App.css";
import { FaEnvelope, FaGithub, FaInstagram, FaLinkedin, FaExternalLinkAlt } from "react-icons/fa";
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
        <div className="hero-buttons">
          <button
            className="btn"
            onClick={() =>
              document.getElementById("projects").scrollIntoView({ behavior: "smooth" })
            }
          >
            View Projects
          </button>
          <a href="/resume.pdf" className="btn btn-outline" download>
            Download Resume
          </a>
        </div>
      </section>

      {/* About */}
      <section id="about-detail" className="section">
        <h2 className="section-title">About Me</h2>
        <p className="about-text">
          I'm a software developer focused on backend systems and AI-powered
          web apps. I enjoy turning messy real-world problems — routing,
          scheduling, automation — into clean, working systems. Currently
          exploring opportunities to build products that combine solid
          engineering with practical AI.
        </p>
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

        <div className="projects-grid">

        <div className="project-card">
          <h3>AI-Driven Trip Planner</h3>
          <p>
            A smart itinerary generator that suggests destinations, stays, and
            activities based on budget, dates, and interests — using a Flask
            backend, geolocation APIs, and Haversine-distance route optimization.
          </p>
          <div className="tech-tags">
            <span>Flask</span>
            <span>Python</span>
            <span>REST API</span>
            <span>Geolocation</span>
          </div>
          <div className="project-links">
            <a href="#" target="_blank" rel="noreferrer"><FaGithub /> Code</a>
            <a href="#" target="_blank" rel="noreferrer"><FaExternalLinkAlt /> Live Demo</a>
          </div>
          </div>

          <div className="project-card">
          <h3>Smart LED Motion Sensor</h3>
          <p>
            An energy-efficient lighting system that switches lights on when
            motion is detected and off after a set idle period — cutting
            wasted electricity in homes, offices, and public spaces.
          </p>
          <div className="tech-tags">
            <span>IoT</span>
            <span>Embedded C</span>
            <span>Sensors</span>
          </div>
          <div className="project-links">
            <a href="#" target="_blank" rel="noreferrer"><FaGithub /> Code</a>
          </div>
        </div>

        <div className="project-card">
          <h3>Employee Management System</h3>
          <p>
            A leave-management platform that streamlines requests, approvals,
            and policy tracking — built to balance employee needs with
            organizational efficiency through a clear, rules-based workflow.
          </p>
          <div className="tech-tags">
            <span>Python</span>
            <span>REST API</span>
            <span>SQL</span>
          </div>
          <div className="project-links">
            <a href="#" target="_blank" rel="noreferrer"><FaGithub /> Code</a>
          </div>
        </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="section">
  <h2 className="section-title">Contact</h2>

  <div className="contact-icons">
    <a href="mailto:chiranthharopura@gmail.com" aria-label="Email Chiranth">
      <FaEnvelope />
    </a>

    <a href="https://github.com/haropurachiranth-png" target="_blank" rel="noreferrer" aria-label="Chiranth's GitHub profile">
      <FaGithub />
    </a>

    <a href="https://www.linkedin.com/in/chiranth-h-c-4852ab26b?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" rel="noreferrer" aria-label="Chiranth's LinkedIn profile">
      <FaLinkedin />
    </a>
    <a href="https://www.instagram.com/_chiranth_an__?igsh=MW1iMWR0YmtqbHZ5aQ==" target="_blank" rel="noreferrer" aria-label="Chiranth's Instagram profile">
      <FaInstagram />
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