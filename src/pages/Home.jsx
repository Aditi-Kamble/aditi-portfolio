import { Link } from "react-router-dom";

import {
  ArrowRight,
  Download,
  Code2,
} from "lucide-react";

import { FaGithub, FaLinkedin } from "react-icons/fa";

function Home() {
  return (
    <section className="home-section">

      {/* LEFT CONTENT */}
      <div className="home-content">

        <p className="welcome-text">
          HELLO, WELCOME TO MY PORTFOLIO
        </p>

        <h1>
          Hi, I'm <span>Aditi Kamble</span>
        </h1>

        <h2>
          Aspiring Web Developer
        </h2>

        <p className="home-description">
          I'm a passionate developer pursuing MCA, interested in
          building modern, responsive and user-friendly web applications.
          I love turning creative ideas into functional digital experiences.
        </p>

        {/* BUTTONS */}
        <div className="home-buttons">

          <Link to="/projects" className="primary-btn">
            Explore My Work
            <ArrowRight size={18} />
          </Link>

          <a
            href="/Aditi_CV.pdf"
            download="Aditi_Kamble_CV.pdf"
            className="secondary-btn"
          >
            Download CV
            <Download size={18} />
          </a>

        </div>

        {/* SOCIAL LINKS */}
        <div className="social-links">

          <a
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <FaGithub size={22} />
          </a>

          <a
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <FaLinkedin size={22} />
          </a>

        </div>

      </div>

      {/* RIGHT CONTENT */}
      <div className="home-image">
        <div className="profile-circle">
            <img src="/profile.jpeg" alt="Aditi Kamble" />
        </div>

      </div>

    </section>
  );
}

export default Home;