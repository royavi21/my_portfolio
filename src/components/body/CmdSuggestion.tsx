import { useContext } from "react";
import Context from "../../Context/Context";

const commands = [
  { cmd: "about",      icon: "◈", desc: "who am I" },
  { cmd: "skills",     icon: "⚡", desc: "tech stack" },
  { cmd: "projects",   icon: "◉", desc: "my work" },
  { cmd: "experience", icon: "◆", desc: "work history" },
  { cmd: "education",  icon: "◇", desc: "academic" },
  { cmd: "contact",    icon: "◎", desc: "reach out" },
  { cmd: "clear",      icon: "✕", desc: "clear" },
];

const CmdSuggestion = () => {
  const Ctx = useContext(Context);

  const handleClick = (cmd: string) => {
    if (cmd === "clear") {
      Ctx.setOutputs([]);
      return;
    }
    // Import is circular, so we'll dispatch a custom event
    const event = new CustomEvent("terminal-cmd", { detail: { cmd } });
    window.dispatchEvent(event);
  };

  return (
    <li className="w-full mt-3 mb-1">
      <div style={{ color: "rgba(100,116,139,0.5)", fontSize: "0.65rem", marginBottom: "8px", letterSpacing: "0.1em", textTransform: "uppercase" }}>
        quick commands
      </div>
      <div className="flex flex-wrap gap-2">
        {commands.map(({ cmd, icon, desc }) => (
          <button
            key={cmd}
            className="suggestion-pill"
            onClick={() => handleClick(cmd)}
          >
            <span style={{ fontSize: "0.7rem" }}>{icon}</span>
            <span style={{ fontFamily: "'JetBrains Mono', monospace" }}>{cmd}</span>
          </button>
        ))}
      </div>
    </li>
  );
};

export default CmdSuggestion;
