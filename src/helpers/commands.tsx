import Projects from "../assets/data/projects";

const CheckCommand = (command: string) => {
  const commands = ["ls","help","skills","projects","experience","education","about","contact","clear","cls","exit"];
  return commands.includes(command.trim().toLowerCase());
};

const CheckCommandAndExecute = (command: string) => {
  const cmd = command.trim().toLowerCase();
  if (cmd === "help" || cmd === "ls") return HelpCommand();
  if (cmd === "about")      return AboutCommand();
  if (cmd === "contact")    return ContactCommand();
  if (cmd === "projects")   return ProjectsCommand();
  if (cmd === "skills")     return SkillsCommand();
  if (cmd === "education")  return EducationCommand();
  if (cmd === "experience") return ExperienceCommand();
  return (
    <div className="fade-in-up" style={{ padding: "6px 0" }}>
      <span className="cmd-error">command not found: </span>
      <span style={{ color: "#e2e8f0" }}>{command}</span>
      <div style={{ color: "rgba(148,163,184,0.6)", marginTop: "4px" }}>
        Type <span style={{ color: "var(--accent-green)" }}>help</span> to see available commands.
      </div>
    </div>
  );
};

const HelpCommand = () => (
  <div className="fade-in-up" style={{ paddingTop: "6px", paddingBottom: "4px" }}>
    <div className="section-heading">Available Commands</div>
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4px 24px" }}>
      {[
        { cmd: "about",      desc: "Who I am & my journey" },
        { cmd: "skills",     desc: "Languages, frameworks & tools" },
        { cmd: "projects",   desc: "Things I've built" },
        { cmd: "experience", desc: "Where I've worked" },
        { cmd: "education",  desc: "Academic background" },
        { cmd: "contact",    desc: "Get in touch" },
        { cmd: "clear",      desc: "Clear the terminal" },
        { cmd: "exit",       desc: "Minimize window" },
      ].map(({ cmd, desc }) => (
        <div key={cmd} className="flex items-start gap-2" style={{ padding: "3px 0" }}>
          <span style={{ color: "var(--accent-cyan)", minWidth: "90px", fontWeight: 600 }}>{cmd}</span>
          <span style={{ color: "rgba(148,163,184,0.65)" }}>— {desc}</span>
        </div>
      ))}
    </div>
    <div style={{ marginTop: "10px", color: "rgba(100,116,139,0.6)", fontSize: "0.7rem" }}>
      Tip: Use ↑↓ arrow keys to browse history · Tab to autocomplete
    </div>
  </div>
);

const AboutCommand = () => (
  <div className="fade-in-up" style={{ paddingTop: "6px", paddingBottom: "4px" }}>
    <div className="section-heading">About Me</div>
    <div style={{ marginBottom: "12px" }}>
      <span style={{ color: "#e2e8f0" }}>
        👋 Hey! I'm <span style={{ color: "var(--accent-cyan)", fontWeight: 700 }}>Avijit Roy</span> — a passionate Full Stack Developer and Cybersecurity enthusiast.
      </span>
    </div>
    <div style={{ color: "rgba(148,163,184,0.8)", lineHeight: 1.8 }}>
      I started coding in 7th grade with Java, then went deep in December 2021. Since then, I've been on a rapid journey across the tech stack:
    </div>
    <div style={{ marginTop: "10px", display: "flex", flexDirection: "column", gap: "6px" }}>
      {[
        { icon: "🌐", text: "Web Development — my entry point and core strength" },
        { icon: "📱", text: "App Development with Flutter & Dart" },
        { icon: "🔐", text: "Cybersecurity analysis and threat monitoring" },
        { icon: "🔗", text: "Blockchain — Solidity, Smart Contracts, Ethereum" },
        { icon: "🐹", text: "GoLang for high-performance backend systems" },
        { icon: "☁️", text: "Cloud infra with AWS, Docker & serverless architectures" },
      ].map(({ icon, text }) => (
        <div key={text} className="flex items-start gap-2">
          <span>{icon}</span>
          <span style={{ color: "rgba(148,163,184,0.8)" }}>{text}</span>
        </div>
      ))}
    </div>
    <div style={{ marginTop: "12px", borderLeft: "2px solid rgba(0,245,255,0.2)", paddingLeft: "12px", color: "rgba(148,163,184,0.6)", fontStyle: "italic", fontSize: "0.78rem" }}>
      Always chasing the next challenge. Let's build something extraordinary. 💻✨
    </div>
  </div>
);

const ContactCommand = () => (
  <div className="fade-in-up" style={{ paddingTop: "6px", paddingBottom: "4px" }}>
    <div className="section-heading">Contact</div>
    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
      {[
        { label: "Email",     href: "mailto:avijitroy9987@gmail.com", value: "avijitroy9987@gmail.com",      icon: "◎" },
        { label: "GitHub",    href: "https://github.com/royavi21",         value: "github.com/royavi21",          icon: "◈" },
        { label: "LinkedIn",  href: "https://linkedin.com/in/gray-hat-avi",value: "linkedin.com/in/gray-hat-avi", icon: "◆" },
        { label: "X / Twitter",href:"https://x.com/alyehandro",            value: "x.com/alyehandro",             icon: "◇" },
        { label: "Instagram", href: "https://instagram.com/_aviroy_",       value: "instagram.com/_aviroy_",       icon: "◉" },
      ].map(({ label, href, value, icon }) => (
        <div key={label} className="flex items-center gap-3">
          <span style={{ color: "var(--accent-cyan)", minWidth: "10px" }}>{icon}</span>
          <span style={{ color: "rgba(100,116,139,0.8)", minWidth: "80px", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>{label}</span>
          <a href={href} target="_blank" rel="noopener noreferrer" className="cmd-link">
            {value}
          </a>
        </div>
      ))}
    </div>
  </div>
);

const ProjectsCommand = () => (
  <div className="fade-in-up" style={{ paddingTop: "6px", paddingBottom: "4px" }}>
    <div className="section-heading">Projects <span style={{ color: "rgba(100,116,139,0.5)", fontSize: "0.7rem", fontFamily: "'JetBrains Mono'" }}>({Projects.length} total)</span></div>
    {[...Projects].reverse().map((project, index) => (
      <div key={"proj" + index} className="project-card">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 style={{ color: "#e2e8f0", fontWeight: 600, fontSize: "0.85rem" }}>{project.name}</h3>
          <span style={{
            fontSize: "0.62rem", padding: "1px 8px", borderRadius: "3px",
            background: "rgba(124,58,237,0.12)", border: "1px solid rgba(124,58,237,0.25)",
            color: "#c4b5fd", whiteSpace: "nowrap", flexShrink: 0
          }}>{project.type}</span>
        </div>
        <p style={{ color: "rgba(148,163,184,0.7)", fontSize: "0.78rem", marginBottom: "8px", lineHeight: 1.6 }}>
          {project.description}
        </p>
        <div className="flex flex-wrap gap-1 mb-2">
          {project.technologies.map((tech: { name: string }, i: number) => (
            <span key={i} className="tech-badge">{tech.name}</span>
          ))}
        </div>
        <div className="flex gap-3 mt-2">
          {project.githubLink && (
            <a href={project.githubLink} target="_blank" rel="noopener noreferrer"
              style={{ color: "rgba(148,163,184,0.5)", fontSize: "0.72rem", textDecoration: "none", transition: "color 0.2s" }}
              onMouseEnter={e => (e.currentTarget.style.color = "var(--accent-cyan)")}
              onMouseLeave={e => (e.currentTarget.style.color = "rgba(148,163,184,0.5)")}
            >
              ◈ GitHub
            </a>
          )}
          {project.isWebsite && project.webLink && (
            <a href={project.webLink} target="_blank" rel="noopener noreferrer"
              style={{ color: "rgba(148,163,184,0.5)", fontSize: "0.72rem", textDecoration: "none", transition: "color 0.2s" }}
              onMouseEnter={e => (e.currentTarget.style.color = "var(--accent-green)")}
              onMouseLeave={e => (e.currentTarget.style.color = "rgba(148,163,184,0.5)")}
            >
              ↗ Live Demo
            </a>
          )}
        </div>
      </div>
    ))}
  </div>
);

const SkillsCommand = () => {
  const skillGroups = [
    {
      title: "Languages",
      color: "var(--accent-cyan)",
      skills: ["JavaScript", "TypeScript", "GoLang", "Python", "C++", "C#", "Dart", "Solidity"],
    },
    {
      title: "Frontend",
      color: "#a78bfa",
      skills: ["React", "Next.js", "Flutter", "Tailwind CSS", "HTML/CSS"],
    },
    {
      title: "Backend",
      color: "var(--accent-green)",
      skills: ["Node.js", "Express", "Gin (Go)", "MongoDB", "PostgreSQL", "AWS", "Docker", "WebSockets"],
    },
    {
      title: "Tools",
      color: "#fbbf24",
      skills: ["GitHub", "Figma", "VS Code", "HardHat", "Razorpay", "SST"],
    },
  ];

  return (
    <div className="fade-in-up" style={{ paddingTop: "6px", paddingBottom: "4px" }}>
      <div className="section-heading">Tech Stack</div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
        {skillGroups.map(({ title, color, skills }) => (
          <div key={title} className="skill-category">
            <div style={{ color, fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "8px" }}>
              {title}
            </div>
            <div className="flex flex-wrap gap-1">
              {skills.map(skill => (
                <span key={skill} style={{
                  fontSize: "0.72rem", padding: "2px 8px", borderRadius: "4px",
                  background: `${color}10`, border: `1px solid ${color}25`, color
                }}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const EducationCommand = () => (
  <div className="fade-in-up" style={{ paddingTop: "6px", paddingBottom: "4px" }}>
    <div className="section-heading">Education</div>
    {[
      {
        degree: "BSc in Computer Science & Engineering",
        institution: "Northern University of Business and Technology",
        location: "Khulna",
        grade: "4.0/4.0 CGPA (1st Semester)",
        year: "Ongoing",
        status: "current",
      },
      {
        degree: "Diploma in Computer Science & Engineering",
        institution: "Faridpur Polytechnic Institute",
        location: "Faridpur",
        grade: "3.96 / 4.0",
        year: "2024",
        status: "done",
      },
      {
        degree: "Secondary School Certificate (10th)",
        institution: "Khan Saheb S. Mosarorof H. School and College",
        location: "Tungipara",
        grade: "4.72 / 5.0",
        year: "2020",
        status: "done",
      },
    ].map((edu, i) => (
      <div key={i} className="edu-card">
        <div className="flex items-start justify-between gap-2">
          <div style={{ color: "#e2e8f0", fontWeight: 600, fontSize: "0.85rem" }}>{edu.degree}</div>
          <span style={{
            fontSize: "0.62rem", padding: "1px 8px", borderRadius: "3px", whiteSpace: "nowrap", flexShrink: 0,
            background: edu.status === "current" ? "rgba(0,245,255,0.1)" : "rgba(255,255,255,0.04)",
            border: `1px solid ${edu.status === "current" ? "rgba(0,245,255,0.3)" : "rgba(255,255,255,0.1)"}`,
            color: edu.status === "current" ? "var(--accent-cyan)" : "rgba(148,163,184,0.5)",
          }}>
            {edu.year}
          </span>
        </div>
        <div style={{ color: "rgba(148,163,184,0.65)", fontSize: "0.78rem", marginTop: "3px" }}>
          {edu.institution}, {edu.location}
        </div>
        <div style={{ color: "var(--accent-green)", fontSize: "0.74rem", marginTop: "4px" }}>
          ◈ {edu.grade}
        </div>
      </div>
    ))}
  </div>
);

const ExperienceCommand = () => (
  <div className="fade-in-up" style={{ paddingTop: "6px", paddingBottom: "4px" }}>
    <div className="section-heading">Work Experience</div>
    {[
      {
        company: "Agradut United Club",
        role: "Full Stack Web Developer",
        period: "November 2019 — Present",
        description: "Managed backend operations, oversaw multiple websites, troubleshot errors, devised innovative solutions, and led an intern team.",
        color: "rgba(124,58,237,0.4)",
        hoverColor: "#7c3aed",
        current: true,
      },
      {
        company: "Info Guard",
        role: "Cybersecurity Analyst",
        period: "August 2022 — October 2022",
        description: "Monitored systems for threats, investigated security incidents, and implemented protective measures to keep networks and data secure.",
        color: "rgba(0,245,255,0.25)",
        hoverColor: "var(--accent-cyan)",
        current: false,
      },
    ].map((exp, i) => (
      <div key={i} className="exp-card">
        <div className="flex items-start justify-between gap-2">
          <div style={{ color: "#e2e8f0", fontWeight: 600, fontSize: "0.85rem" }}>{exp.company}</div>
          {exp.current && (
            <span style={{
              fontSize: "0.62rem", padding: "1px 8px", borderRadius: "20px",
              background: "rgba(0,255,136,0.08)", border: "1px solid rgba(0,255,136,0.25)",
              color: "var(--accent-green)", display: "flex", alignItems: "center", gap: "4px", flexShrink: 0
            }}>
              <span style={{ width: "5px", height: "5px", borderRadius: "50%", background: "var(--accent-green)", display: "inline-block" }} />
              Active
            </span>
          )}
        </div>
        <div style={{ color: "#c4b5fd", fontSize: "0.78rem", marginTop: "3px" }}>{exp.role}</div>
        <div style={{ color: "rgba(148,163,184,0.6)", fontSize: "0.74rem", marginTop: "3px" }}>⏱ {exp.period}</div>
        <div style={{ color: "rgba(148,163,184,0.7)", fontSize: "0.78rem", marginTop: "6px", lineHeight: 1.6 }}>
          {exp.description}
        </div>
      </div>
    ))}
  </div>
);

export { CheckCommand, CheckCommandAndExecute };
