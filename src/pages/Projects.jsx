import {
  ExternalLink,
  Store,
  HeartPulse,
  Scale,
  Sprout,
  CheckCircle2,
} from "lucide-react";

import { FaGithub } from "react-icons/fa";

function Projects() {
  const projects = [
    {
      title: "DukaanLink",
      category: "WhatsApp Storefront Builder",
      description:
        "A no-code storefront builder for small Indian sellers. Sellers can publish a shareable store link and QR code, manage products, and allow customers to order through pre-filled WhatsApp messages.",

      features: [
        "Create digital storefronts",
        "Product management with photo compression",
        "WhatsApp ordering system",
        "PWA with dark mode",
        "English, Hindi and Marathi support",
      ],

      technologies: [
        "React",
        "Vite",
        "Firebase",
        "Firestore",
        "PWA",
      ],

      icon: <Store size={35} />,

      github: "https://github.com/Aditi-Kamble/dukaanlink",

      live: "https://dukaanlink-288fa.web.app",
    },

    {
      title: "MedFusion AI",
      category: "Healthcare AI Application",

      description:
        "A multi-modal heart disease risk prediction system combining clinical data and ECG images using deep learning models to estimate heart disease risk.",

      features: [
        "Heart disease risk prediction",
        "Clinical data analysis",
        "ECG image classification",
        "Explainable AI using SHAP and Grad-CAM",
        "Automated PDF risk reports",
      ],

      technologies: [
        "Python",
        "PyTorch",
        "FastAPI",
        "SHAP",
        "Grad-CAM",
        "Docker",
      ],

      icon: <HeartPulse size={35} />,

      github: "https://github.com/Aditi-Kamble/medfusion-ai",

      live: "",
    },

    {
      title: "LegalLens",
      category: "Legal Technology",

      description:
        "A legal clause simplifier and risk detector that analyzes uploaded contracts, identifies risky clauses and generates easy-to-understand legal risk scores.",

      features: [
        "Contract document analysis",
        "Automatic risky clause detection",
        "Plain-English risk scores",
        "Secure user authentication",
        "Admin panel",
      ],

      technologies: [
        "PHP",
        "MySQL",
        "AngularJS",
        "jQuery",
        "REST API",
      ],

      icon: <Scale size={35} />,

      github: "https://github.com/Aditi-Kamble/legallens",

      live: "",
    },

    {
      title: "Agriculture Disease Detection",
      category: "AI Agriculture Project",

      description:
        "An AI-powered agriculture platform combining drought prediction, rainfall forecasting, crop disease detection and an NLP chatbot to support farmers.",

      features: [
        "CNN-based crop disease detection",
        "AI-based drought prediction",
        "Rainfall forecasting using LSTM",
        "Multilingual farmer support",
        "Crop advisory system",
      ],

      technologies: [
        "Python",
        "Scikit-learn",
        "PyTorch",
        "LSTM",
        "CNN",
        "NLP",
        "Streamlit",
      ],

      icon: <Sprout size={35} />,

      github: "https://github.com/Aditi-Kamble/drought-predictor",

      live: "",
    },
  ];

  return (
    <section className="projects-section">

      <div className="section-heading">
        <p className="section-subtitle">MY RECENT WORK</p>

        <h1>
          My <span>Projects</span>
        </h1>

        <p>
          Explore the applications and solutions I have developed.
        </p>
      </div>

      <div className="projects-grid">

        {projects.map((project) => (

          <div className="project-card" key={project.title}>

            <div className="project-top">

              <div className="project-icon">
                {project.icon}
              </div>

              <span className="project-category">
                {project.category}
              </span>

            </div>

            <h2>{project.title}</h2>

            <p className="project-description">
              {project.description}
            </p>

            <h3>Key Features</h3>

            <ul className="project-features">

              {project.features.map((feature) => (
                <li key={feature}>
                  <CheckCircle2 size={16} />
                  {feature}
                </li>
              ))}

            </ul>

            <h3>Technologies Used</h3>

            <div className="project-technologies">

              {project.technologies.map((technology) => (
                <span key={technology}>
                  {technology}
                </span>
              ))}

            </div>

            <div className="project-links">

              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="project-link"
              >
                <FaGithub size={18} />
                GitHub
              </a>

              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                  className="project-link"
                >
                  <ExternalLink size={18} />
                  Live Demo
                </a>
              )}

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Projects;