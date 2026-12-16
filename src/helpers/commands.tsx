import { useContext, useState, type CSSProperties } from "react";
import Context from "../Context/Context";
import Projects, { type ProjectType } from "../assets/data/projects";
import { bscProgram, otherEducation } from "../assets/data/education";
import { commands } from "../assets/data/command";

/* ─────────────────────────── command dispatch ─────────────────────────── */

const CheckCommand = (command: string) => {
  const parts = command.trim().toLowerCase().split(/\s+/);
  const name = parts[0];
  if (!commands.some((c) => c.cmd === name)) return false;
  if (name === "theme") {
    if (parts.length === 1) return true;
    return parts.length === 2 && (parts[1] === "ink" || parts[1] === "retro");
  }
  return parts.length === 1;
};

const CheckCommandAndExecute = (command: string) => {
  const cmd = command.trim().toLowerCase();
  const [name, ...args] = cmd.split(/\s+/);

  switch (name) {
    case "help":
    case "ls":
      return <HelpCommand />;
    case "about":
      return <AboutCommand />;
    case "contact":
      return <ContactCommand />;
    case "projects":
      return <ProjectsCommand />;
    case "skills":
      return <SkillsCommand />;
    case "education":
      return <EducationCommand />;
    case "experience":
      return <ExperienceCommand />;
    case "theme":
      return <ThemeCommand arg={args[0]} />;
    default:
      return <UnknownCommand command={command} />;
  }
};

const UnknownCommand = ({ command }: { command: string }) => (
  <div className="fade-in-up cmd-block">
    <div>
      <span className="cmd-error">command not found: </span>
      <span className="cmd-text">{command}</span>
    </div>
    <div className="cmd-muted" style={{ marginTop: 4 }}>
      Type <span className="accent-ink">help</span> to see available commands.
    </div>
  </div>
);

/* ─────────────────────────────── help ─────────────────────────────────── */

const HelpCommand = () => (
  <div className="fade-in-up cmd-block">
    <div className="section-heading">Available Commands</div>
    <div className="help-grid">
      {commands
        .filter((c) => c.cmd !== "ls")
        .map(({ cmd, desc }) => (
          <div key={cmd} className="help-row">
            <span className="help-cmd">{cmd}</span>
            <span className="cmd-muted">— {desc}</span>
          </div>
        ))}
    </div>
    <div className="cmd-hint" style={{ marginTop: 10 }}>
      Tip: ↑↓ arrow keys browse history · Tab autocompletes · try “projects”,
      “theme retro” or “education”
    </div>
  </div>
);

/* ─────────────────────────────── about ────────────────────────────────── */

const AboutCommand = () => (
  <div className="fade-in-up cmd-block">
    <div className="section-heading">About Me</div>
    <p className="about-lead">
      👋 Hey! I'm <span className="accent-ink">Avijit Roy</span> — a full stack
      developer &amp; cybersecurity enthusiast.
    </p>
    <p className="cmd-text">
      I started coding in 7th grade with Java, then went deep in December 2021.
      Since then I've been on a rapid journey across the tech stack:
    </p>
    <div className="about-list">
      {[
        { icon: "🌐", text: "Web Development — my entry point and core strength" },
        { icon: "📱", text: "App Development with Flutter, Dart & Kotlin" },
        { icon: "🔐", text: "Cybersecurity analysis and threat monitoring" },
        { icon: "🔗", text: "Blockchain — Solidity, Smart Contracts, Ethereum" },
        { icon: "🐹", text: "GoLang for high-performance backend systems" },
        { icon: "☁️", text: "Cloud infra with AWS, Docker & serverless architectures" },
      ].map(({ icon, text }) => (
        <div key={text} className="about-item">
          <span>{icon}</span>
          <span className="cmd-text">{text}</span>
        </div>
      ))}
    </div>
    <div className="about-quote">
      Currently pursuing my BSc in CSE — always chasing the next challenge.
      Let's build something extraordinary. 💻✨
    </div>
  </div>
);

/* ────────────────────────────── contact ───────────────────────────────── */

const ContactCommand = () => {
  const links = [
    { label: "Email", href: "mailto:avijitroy9987@gmail.com", value: "avijitroy9987@gmail.com", icon: "◎" },
    { label: "GitHub", href: "https://github.com/royavi21", value: "github.com/royavi21", icon: "◈" },
    { label: "LinkedIn", href: "https://linkedin.com/in/gray-hat-avi", value: "linkedin.com/in/gray-hat-avi", icon: "◆" },
    { label: "X / Twitter", href: "https://x.com/alyehandro", value: "x.com/alyehandro", icon: "◇" },
    { label: "Instagram", href: "https://instagram.com/_aviroy_", value: "instagram.com/_aviroy_", icon: "◉" },
    { label: "Telegram", href: "https://t.me/avijitport", value: "t.me/avijitport", icon: "✈" },
  ];

  return (
    <div className="fade-in-up cmd-block">
      <div className="section-heading">Contact</div>
      <div className="contact-list">
        {links.map(({ label, href, value, icon }) => (
          <div key={label} className="contact-row">
            <span className="contact-icon">{icon}</span>
            <span className="contact-label">{label}</span>
            <a href={href} target="_blank" rel="noopener noreferrer" className="cmd-link">
              {value}
            </a>
          </div>
        ))}
        <div className="contact-row">
          <span className="contact-icon">◌</span>
          <span className="contact-label">Based in</span>
          <span className="cmd-muted">Dhaka, Bangladesh · open to freelance &amp; full-time</span>
        </div>
      </div>
    </div>
  );
};

/* ────────────────────────────── projects ──────────────────────────────── */

const PROJECT_FILTERS: Array<"All" | ProjectType> = [
  "All",
  "Website",
  "App",
  "Game",
  "Backend",
  "Tool",
  "Practice",
];

const ProjectsCommand = () => {
  const [filter, setFilter] = useState<"All" | ProjectType>("All");
  const visible =
    filter === "All"
      ? Projects
      : Projects.filter((project) => project.type === filter);

  return (
    <div className="fade-in-up cmd-block">
      <div className="section-heading">
        Projects{" "}
        <span className="heading-count">
          ({Projects.length} total)
        </span>
      </div>
      <div className="cmd-muted" style={{ marginBottom: 8 }}>
        Pulled from{" "}
        <a
          href="https://github.com/royavi21?tab=repositories"
          target="_blank"
          rel="noopener noreferrer"
          className="cmd-link"
        >
          github.com/royavi21
        </a>{" "}
        and my earlier work — filter by type:
      </div>

      <div className="filter-row">
        {PROJECT_FILTERS.map((type) => {
          const count =
            type === "All"
              ? Projects.length
              : Projects.filter((p) => p.type === type).length;
          if (count === 0) return null;
          return (
            <button
              key={type}
              type="button"
              className={`filter-pill ${filter === type ? "active" : ""}`}
              onClick={() => setFilter(type)}
            >
              {type} <span className="filter-count">{count}</span>
            </button>
          );
        })}
      </div>

      {visible.map((project) => (
        <div key={project.id} className="project-card">
          <div className="project-head">
            <h3 className="project-name">{project.name}</h3>
            <span className="project-type">{project.type}</span>
          </div>
          <p className="project-desc">{project.description}</p>
          <div className="flex flex-wrap gap-1.5 mb-2">
            {project.technologies.map((tech, i) => (
              <span key={i} className="tech-badge">
                {tech.name}
              </span>
            ))}
          </div>
          <div className="flex flex-wrap gap-3 mt-2">
            {project.githubLink && (
              <a
                href={project.githubLink}
                target="_blank"
                rel="noopener noreferrer"
                className="project-link"
              >
                ◈ GitHub
              </a>
            )}
            {project.webLink && (
              <a
                href={project.webLink}
                target="_blank"
                rel="noopener noreferrer"
                className="project-link live"
              >
                ↗ Live Demo
              </a>
            )}
          </div>
        </div>
      ))}

      <div className="cmd-hint">
        Showing {visible.length} of {Projects.length} projects
      </div>
    </div>
  );
};

/* ─────────────────────────────── skills ───────────────────────────────── */

const SkillsCommand = () => {
  const skillGroups = [
    {
      title: "Languages",
      color: "var(--accent-2)",
      skills: ["JavaScript", "TypeScript", "Go", "Python", "Java", "Kotlin", "Dart", "C / C++", "Solidity"],
    },
    {
      title: "Frontend & Apps",
      color: "var(--accent-4)",
      skills: ["React", "Next.js", "Flutter", "Jetpack Compose", "Tailwind CSS", "Three.js", "HTML/CSS"],
    },
    {
      title: "Backend & Data",
      color: "var(--accent-3)",
      skills: ["Node.js", "Express", "Gin (Go)", "MongoDB", "PostgreSQL", "AWS", "Docker", "WebSockets"],
    },
    {
      title: "Tools & Platforms",
      color: "var(--accent)",
      skills: ["Git / GitHub", "Vite", "Figma", "Hardhat", "Razorpay", "SST", "yt-dlp", "PWA"],
    },
  ];

  return (
    <div className="fade-in-up cmd-block">
      <div className="section-heading">Tech Stack</div>
      <div className="skill-grid">
        {skillGroups.map(({ title, color, skills }) => (
          <div key={title} className="skill-category">
            <div className="skill-title" style={{ color }}>
              {title}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="skill-chip"
                  style={{ "--chip-color": color } as CSSProperties}
                >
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

/* ────────────────────────────── education ─────────────────────────────── */

const EducationCommand = () => {
  const completed = [...bscProgram.semesters].sort(
    (a, b) => a.semester - b.semester
  );
  const totalCredits = completed.reduce(
    (sum, s) => sum + (s.credits ?? 0),
    0
  );
  const creditWeighted =
    completed.length > 0 &&
    completed.every((s) => typeof s.credits === "number" && s.credits > 0);
  const cgpa =
    completed.length === 0
      ? 0
      : creditWeighted
        ? completed.reduce(
            (sum, s) => sum + s.gpa * (s.credits ?? 0),
            0
          ) / totalCredits
        : completed.reduce((sum, s) => sum + s.gpa, 0) / completed.length;

  const latestCompleted = completed.reduce(
    (latest, s) => Math.max(latest, s.semester),
    0
  );

  return (
    <div className="fade-in-up cmd-block">
      <div className="section-heading">Education</div>

      {/* BSc — semester results live in src/assets/data/education.ts */}
      <div className="edu-card">
        <div className="edu-head">
          <div>
            <div className="edu-title">{bscProgram.degree}</div>
            <div className="edu-institution">
              {bscProgram.institution}, {bscProgram.location}
            </div>
          </div>
          <span className="badge-status current">{bscProgram.year}</span>
        </div>

        <div className="cgpa-row">
          <div>
            <span className="cgpa-label">CGPA</span>
            <span className="cgpa-value">{cgpa.toFixed(2)}</span>
            <span className="cgpa-total">/ 4.00</span>
          </div>
          <span className="cmd-muted cgpa-meta">
            {completed.length} of {bscProgram.totalSemesters} semesters completed
            {creditWeighted ? " · credit-weighted" : " · semester average"}
          </span>
        </div>

        <div className="semester-grid">
          {Array.from({ length: bscProgram.totalSemesters }, (_, i) => i + 1).map(
            (num) => {
              const result = completed.find((s) => s.semester === num);
              return (
                <div
                  key={num}
                  className={`semester-cell ${result ? "done" : ""} ${
                    result && num === latestCompleted ? "highlight" : ""
                  }`}
                >
                  <div className="sem-label">SEM {String(num).padStart(2, "0")}</div>
                  <div className="sem-gpa">
                    {result ? result.gpa.toFixed(2) : "—"}
                  </div>
                </div>
              );
            }
          )}
        </div>

        <div className="cmd-hint" style={{ marginTop: 10 }}>
          To update results, edit{" "}
          <span className="mono-inline">src/assets/data/education.ts</span>
        </div>
      </div>

      {/* Other education */}
      {otherEducation.map((edu) => (
        <div key={edu.degree} className="edu-card">
          <div className="edu-head">
            <div>
              <div className="edu-title">{edu.degree}</div>
              <div className="edu-institution">
                {edu.institution}, {edu.location}
              </div>
            </div>
            <span className="badge-status">{edu.year}</span>
          </div>
          <div className="edu-grade">◈ {edu.grade}</div>
        </div>
      ))}
    </div>
  );
};

/* ────────────────────────────── experience ────────────────────────────── */

const ExperienceCommand = () => {
  const experience = [
    {
      company: "Agradut United Club",
      role: "Full Stack Web Developer",
      period: "November 2019 — Present",
      description:
        "Managed backend operations, oversaw multiple websites, troubleshot errors, devised innovative solutions, and led an intern team.",
      current: true,
    },
    {
      company: "Info Guard",
      role: "Cybersecurity Analyst",
      period: "August 2022 — October 2022",
      description:
        "Monitored systems for threats, investigated security incidents, and implemented protective measures to keep networks and data secure.",
      current: false,
    },
  ];

  return (
    <div className="fade-in-up cmd-block">
      <div className="section-heading">Work Experience</div>
      {experience.map((exp) => (
        <div key={exp.company} className="exp-card">
          <div className="flex items-start justify-between gap-2">
            <div className="exp-company">{exp.company}</div>
            {exp.current && (
              <span className="active-pill">
                <span className="active-dot" />
                Active
              </span>
            )}
          </div>
          <div className="exp-role">{exp.role}</div>
          <div className="exp-period">⏱ {exp.period}</div>
          <div className="exp-desc">{exp.description}</div>
        </div>
      ))}
    </div>
  );
};

/* ─────────────────────────────── theme ────────────────────────────────── */

const THEMES = [
  {
    id: "ink" as const,
    name: "Ink & Lines",
    desc: "Hand-drawn wireframe sketchbook — the default look.",
  },
  {
    id: "retro" as const,
    name: "Retro CRT",
    desc: "Dark glass terminal with neon glow and scanlines.",
  },
];

const ThemeCommand = ({ arg }: { arg?: string }) => {
  const Ctx = useContext(Context);
  const invalid = arg !== undefined && arg !== "ink" && arg !== "retro";

  return (
    <div className="fade-in-up cmd-block">
      <div className="section-heading">Theme</div>
      {invalid ? (
        <div className="cmd-error">
          unknown theme “{arg}”. Available: <span className="accent-ink">ink</span>,{" "}
          <span className="accent-ink">retro</span>.
        </div>
      ) : (
        <div className="cmd-muted" style={{ marginBottom: 8 }}>
          Current theme: <span className="accent-ink">{Ctx.theme}</span>. Pick one
          below — your choice is remembered.
        </div>
      )}
      <div className="theme-grid">
        {THEMES.map((theme) => (
          <button
            key={theme.id}
            type="button"
            className={`theme-option ${Ctx.theme === theme.id ? "active" : ""}`}
            onClick={() => Ctx.setTheme(theme.id)}
          >
            <div className={`theme-swatch ${theme.id}`}>
              <span />
              <span />
              <span />
            </div>
            <div className="theme-name">{theme.name}</div>
            <div className="theme-desc">{theme.desc}</div>
            {Ctx.theme === theme.id && (
              <span className="theme-check">✓ active</span>
            )}
          </button>
        ))}
      </div>
      <div className="cmd-hint" style={{ marginTop: 8 }}>
        Shortcuts: “theme ink” · “theme retro” · “theme” toggles · or click the
        ◐ button in the title bar
      </div>
    </div>
  );
};

export { CheckCommand, CheckCommandAndExecute };
