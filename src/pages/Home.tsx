import { useContext, useRef, useState } from "react";
import Head from "../components/terminal/Head";
import Body from "../components/terminal/Body";
import Context from "../Context/Context";

const Home = () => {
  const Ctx = useContext(Context);
  const inputRef = useRef<HTMLInputElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  const handleMouseDown = (e: { clientX: number; clientY: number }) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX - position.x, y: e.clientY - position.y });
  };
  const handleMouseMove = (e: { clientX: number; clientY: number }) => {
    if (isDragging) setPosition({ x: e.clientX - dragStart.x, y: e.clientY - dragStart.y });
  };
  const handleMouseUp = () => setIsDragging(false);

  const onNewSubmit = (cmd: string) => {
    if (cmd === "y") {
      Ctx.setIsNew(false);
    } else {
      window.location.href = "https://royavi21.github.io/Avijit_Portfolio/";
    }
  };

  return (
    <div className="w-screen h-screen bg-main scanlines" style={{ fontFamily: "'JetBrains Mono', monospace" }}>

      {/* Intro modal */}
      {Ctx.isNew ? (
        <div className="w-screen h-screen flex justify-center items-center">
          <div className="intro-modal p-8 flex flex-col gap-5 items-center text-center" style={{ maxWidth: "420px", width: "92vw" }}>
            <div style={{ width: "48px", height: "48px", borderRadius: "12px", background: "rgba(0,245,255,0.1)", border: "1px solid rgba(0,245,255,0.3)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.4rem" }}>
              ⌨️
            </div>
            <div>
              <p style={{ color: "#e2e8f0", fontWeight: 700, fontSize: "1.1rem", marginBottom: "8px", fontFamily: "'Syne', sans-serif" }}>
                This portfolio is a terminal
              </p>
              <p style={{ color: "rgba(148,163,184,0.65)", fontSize: "0.82rem", lineHeight: 1.7 }}>
                Are you familiar with command-line interfaces?<br />
                <span style={{ color: "rgba(100,116,139,0.6)", fontSize: "0.75rem" }}>
                  (If not, you'll be redirected to my visual portfolio)
                </span>
              </p>
            </div>
            <div className="flex gap-3">
              <button className="btn-yes" onClick={() => onNewSubmit("y")}>
                Yes, I know
              </button>
              <button className="btn-no" onClick={() => onNewSubmit("n")}>
                Show visual
              </button>
            </div>
          </div>
        </div>
      ) : (
        <>
          {/* Minimized icon */}
          {Ctx.closed && (
            <div
              className="fixed"
              style={{ bottom: "1.5rem", left: "50%", transform: "translateX(-50%)", zIndex: 100, display: "flex", flexDirection: "column", alignItems: "center", gap: "6px" }}
            >
              <div
                onClick={() => Ctx.handleClose(false)}
                style={{
                  width: "52px", height: "52px",
                  borderRadius: "14px",
                  background: "rgba(10,15,30,0.9)",
                  border: "1px solid rgba(0,245,255,0.25)",
                  boxShadow: "0 0 30px rgba(0,245,255,0.1), 0 8px 32px rgba(0,0,0,0.5)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  cursor: "pointer", fontSize: "1.4rem",
                  backdropFilter: "blur(20px)",
                  transition: "all 0.2s ease",
                }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.boxShadow = "0 0 40px rgba(0,245,255,0.2), 0 8px 32px rgba(0,0,0,0.6)"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.boxShadow = "0 0 30px rgba(0,245,255,0.1), 0 8px 32px rgba(0,0,0,0.5)"; }}
              >
                ⌨️
              </div>
              <span style={{ color: "rgba(0,245,255,0.5)", fontSize: "0.65rem", letterSpacing: "0.08em" }}>click to open</span>
            </div>
          )}

          {/* Terminal window */}
          <div
            className="terminal-window fixed flex flex-col"
            style={{
              maxWidth: Ctx.maximized ? "100%" : "900px",
              maxHeight: Ctx.maximized ? "100%" : "580px",
              width: !Ctx.closed ? (Ctx.maximized ? "100%" : "92vw") : "52px",
              height: !Ctx.closed ? (Ctx.maximized ? "100%" : "92vh") : "52px",
              bottom: Ctx.closed ? "1.5rem" : "unset",
              top: Ctx.closed ? "unset" : Ctx.maximized ? "50%" : `calc(${position.y}px + 50%)`,
              transform: Ctx.closed ? "translateX(-50%)" : "translate(-50%,-50%)",
              left: Ctx.closed ? "50%" : Ctx.maximized ? "50%" : `calc(${position.x}px + 50%)`,
              zIndex: 50,
              cursor: isDragging ? "grabbing" : "default",
              borderRadius: Ctx.maximized ? "0" : "16px",
              overflow: "hidden",
              display: Ctx.closed ? "none" : "flex",
            }}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
          >
            {/* Mac-style title bar */}
            <Head
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
            />

            {/* Terminal body */}
            <Body inputRef={inputRef} />

            {/* Status bar */}
            <div className="status-bar">
              <div className="flex items-center gap-2">
                <span className="status-dot" />
                <span>ready</span>
              </div>
              <span>zsh — avijit@portfolio</span>
              <span style={{ marginLeft: "auto" }}>
                avijit-roy-portfolio
              </span>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Home;
