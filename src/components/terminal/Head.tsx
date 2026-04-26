import { useContext } from "react";
import Context from "../../Context/Context";

interface HeadProps {
  onMouseDown: (e: { clientX: number; clientY: number }) => void;
  onMouseMove: (e: { clientX: number; clientY: number }) => void;
  onMouseUp: () => void;
}

const Head: React.FC<HeadProps> = ({ onMouseDown, onMouseMove, onMouseUp }) => {
  const Ctx = useContext(Context);

  return (
    <div
      className="terminal-header h-11 flex items-center px-4 rounded-t-2xl justify-between select-none"
      onMouseDown={onMouseDown}
      onMouseMove={onMouseMove}
      onMouseUp={onMouseUp}
      style={{ cursor: "grab" }}
    >
      {/* Traffic lights */}
      <div className="flex items-center gap-2">
        <div
          className="traffic-light traffic-red"
          title="Reset"
          onClick={() => Ctx.setIsNew(true)}
        />
        <div
          className="traffic-light traffic-yellow"
          title="Minimize"
          onClick={() => Ctx.handleClose(true)}
        />
        <div
          className="traffic-light traffic-green"
          title="Maximize"
          onClick={() => Ctx.handleMaximizeToggle(!Ctx.maximized)}
        />
      </div>

      {/* Title bar */}
      <div className="flex items-center gap-2 absolute left-1/2 -translate-x-1/2">
        <span style={{ color: "rgba(100,116,139,0.6)", fontSize: "0.72rem" }}>
          avijit@portfolio
        </span>
        <span style={{ color: "rgba(0,245,255,0.3)", fontSize: "0.7rem" }}>—</span>
        <span style={{ color: "rgba(100,116,139,0.5)", fontSize: "0.7rem" }}>
          zsh
        </span>
      </div>

      {/* Right: external link */}
      <a
        href="https://royavi21.github.io/Avijit_Portfolio/"
        target="_blank"
        rel="noopener noreferrer"
        style={{
          color: "rgba(0,245,255,0.6)",
          fontSize: "0.68rem",
          fontFamily: "'JetBrains Mono', monospace",
          letterSpacing: "0.04em",
          textDecoration: "none",
          border: "1px solid rgba(0,245,255,0.2)",
          padding: "2px 10px",
          borderRadius: "20px",
          transition: "all 0.2s ease",
          display: "flex",
          alignItems: "center",
          gap: "5px",
        }}
        onMouseEnter={e => {
          const el = e.currentTarget as HTMLElement;
          el.style.color = "rgba(0,245,255,1)";
          el.style.borderColor = "rgba(0,245,255,0.5)";
          el.style.boxShadow = "0 0 12px rgba(0,245,255,0.15)";
        }}
        onMouseLeave={e => {
          const el = e.currentTarget as HTMLElement;
          el.style.color = "rgba(0,245,255,0.6)";
          el.style.borderColor = "rgba(0,245,255,0.2)";
          el.style.boxShadow = "none";
        }}
      >
        <span>↗</span>
        <span>visual</span>
      </a>
    </div>
  );
};

export default Head;
