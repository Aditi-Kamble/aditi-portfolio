import {
  GraduationCap,
  Code,
  Lightbulb,
  Target,
  ArrowRight,
} from "lucide-react";

import { Link } from "react-router-dom";

function About() {
  return (
    <section className="about-section">

      {/* PAGE HEADING */}
      <div className="section-heading">
        <p className="section-subtitle">GET TO KNOW ME</p>
        <h1>About <span>Me</span></h1>
        <p>
          A little introduction about who I am and what I do.
        </p>
      </div>

      {/* ABOUT CONTENT */}
      <div className="about-container">

        <div className="about-image">
          <div className="about-image-box">
            <Code size={100} strokeWidth={1.2} />
            <h3>Creative Thinker</h3>
            <p>Turning ideas into digital experiences.</p>
          </div>
        </div>

        <div className="about-content">

          <h2>Hello! I'm Aditi Kamble</h2>

          <h3>Aspiring Web Developer</h3>

          <p>
            I'm currently pursuing my Master of Computer Applications
            (MCA) and passionate about web development and modern
            technologies.
          </p>

          <p>
            I enjoy developing responsive and user-friendly websites
            and applications. I have worked with technologies like
            HTML, CSS, JavaScript, React, Python and MySQL.
          </p>

          <p>
            My goal is to continuously improve my technical skills,
            learn new technologies and build meaningful digital
            solutions.
          </p>

          <Link to="/skills" className="primary-btn">
            Explore My Skills <ArrowRight size={18} />
          </Link>

        </div>

      </div>

      {/* INFORMATION CARDS */}
      <div className="about-cards">

        <div className="about-card">
          <GraduationCap size={35} />
          <h3>Education</h3>
          <p>Master of Computer Applications (MCA)</p>
        </div>

        <div className="about-card">
          <Code size={35} />
          <h3>Development</h3>
          <p>Interested in Frontend and Full Stack Development.</p>
        </div>

        <div className="about-card">
          <Lightbulb size={35} />
          <h3>Learning</h3>
          <p>Always exploring new tools and technologies.</p>
        </div>

        <div className="about-card">
          <Target size={35} />
          <h3>Career Goal</h3>
          <p>To become a skilled and creative software developer.</p>
        </div>

      </div>

    </section>
  );
}

export default About;