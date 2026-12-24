import {
  GraduationCap,
  Award,
  FileText,
  Download,
  Calendar,
  BookOpen,
} from "lucide-react";

function Resume() {
  const education = [
    {
      degree: "Master of Computer Applications (MCA)",
      college: "Progressive Education Society's Modern College of Engineering, Pune",
      year: "Expected 2027",
    },
    {
      degree: "Bachelor of Computer Applications (BCA)",
      college: "Ganpatrao Arwade College of Commerce, Sangli",
      year: "2022 - 2025",
    },
  ];

  const certifications = [
    "Robotics Fundamentals: AI and IoT Integrated - EduSkills Academy",
    "AI-ML Virtual Internship - AICTE / EduSkills",
    "SQL and Database Management Systems - EduSkills Academy",
    "Python for Data Science - IBM SkillsBuild",
    "Web Development - MSBSVET",
    "Deloitte Technology Job Simulation - Forage",
    "Tata Group Job Simulation - Forage",
  ];

  return (
    <section className="resume-section">

      {/* HEADING */}

      <div className="section-heading">
        <p className="section-subtitle">MY QUALIFICATIONS</p>

        <h1>
          My <span>Resume</span>
        </h1>

        <p>
          My educational background, certifications and achievements.
        </p>

        <a
          href="/Aditi_CV.pdf"
          download="Aditi_Kamble_CV.pdf"
          className="primary-btn resume-download"
        >
          <Download size={19} />
          Download My CV
        </a>
      </div>

      {/* EDUCATION */}

      <div className="resume-content">

        <div className="resume-block">

          <div className="resume-title">
            <GraduationCap size={27} />
            <h2>Education</h2>
          </div>

          <div className="timeline">

            {education.map((item) => (
              <div className="timeline-item" key={item.degree}>

                <div className="timeline-dot"></div>

                <div className="timeline-card">

                  <span className="timeline-year">
                    <Calendar size={15} />
                    {item.year}
                  </span>

                  <h3>{item.degree}</h3>

                  <p>{item.college}</p>

                </div>

              </div>
            ))}

          </div>

        </div>

        {/* CERTIFICATIONS */}

        <div className="resume-block">

          <div className="resume-title">
            <Award size={27} />
            <h2>Certifications</h2>
          </div>

          <div className="certifications-list">

            {certifications.map((certificate, index) => (
              <div className="certificate-card" key={index}>

                <Award size={21} />

                <p>{certificate}</p>

              </div>
            ))}

          </div>

        </div>

        {/* PUBLICATION */}

        <div className="resume-block publication-block">

          <div className="resume-title">
            <BookOpen size={27} />
            <h2>Research Publication</h2>
          </div>

          <div className="publication-card">

            <FileText size={30} />

            <div>
              <h3>Research Paper on Satellite Image Change Detection</h3>

              <p>
                Co-authored a research paper on satellite image
                change detection using deep learning.
              </p>

              <span>
                IJSREM | Volume 10 | Issue 10 | October 2026
              </span>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Resume;