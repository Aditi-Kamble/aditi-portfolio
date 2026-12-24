import {
  Code2,
  Server,
  Database,
  Wrench,
  Globe,
  Smartphone,
  Layers,
  Terminal,
} from "lucide-react";

function Skills() {
  const skillCategories = [
    {
      title: "Frontend Development",
      icon: <Code2 size={30} />,
      skills: ["HTML5", "CSS3", "JavaScript", "React.js", "AngularJS", "jQuery"],
    },
    {
      title: "Backend Development",
      icon: <Server size={30} />,
      skills: ["Python", "PHP", "Flask", "FastAPI", "Node.js", "REST APIs"],
    },
    {
      title: "Database",
      icon: <Database size={30} />,
      skills: ["MySQL", "MongoDB", "SQL"],
    },
    {
      title: "Tools & Technologies",
      icon: <Wrench size={30} />,
      skills: ["Git", "GitHub", "VS Code", "Postman"],
    },
  ];

  const highlights = [
    {
      icon: <Globe size={25} />,
      title: "Web Development",
      description: "Building responsive and user-friendly websites.",
    },
    {
      icon: <Smartphone size={25} />,
      title: "Responsive Design",
      description: "Creating websites for different screen sizes.",
    },
    {
      icon: <Layers size={25} />,
      title: "Problem Solving",
      description: "Writing clean code and solving programming problems.",
    },
    {
      icon: <Terminal size={25} />,
      title: "API Development",
      description: "Working with backend services and REST APIs.",
    },
  ];

  return (
    <section className="skills-section">

      <div className="section-heading">
        <p className="section-subtitle">MY EXPERTISE</p>

        <h1>
          My <span>Skills</span>
        </h1>

        <p>
          Technologies and tools I use to build web applications.
        </p>
      </div>

      {/* SKILL CATEGORIES */}

      <div className="skills-grid">

        {skillCategories.map((category) => (
          <div className="skill-card" key={category.title}>

            <div className="skill-icon">
              {category.icon}
            </div>

            <h2>{category.title}</h2>

            <div className="skill-tags">
              {category.skills.map((skill) => (
                <span key={skill}>
                  {skill}
                </span>
              ))}
            </div>

          </div>
        ))}

      </div>

      {/* SKILL HIGHLIGHTS */}

      <div className="highlights-section">

        <h2>What I Can Do</h2>

        <div className="highlights-grid">

          {highlights.map((item) => (
            <div className="highlight-card" key={item.title}>

              <div className="highlight-icon">
                {item.icon}
              </div>

              <h3>{item.title}</h3>

              <p>{item.description}</p>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default Skills;