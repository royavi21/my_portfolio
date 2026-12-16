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
    if (isDragging)
      setPosition({ x: e.clientX - dragStart.x, y: e.clientY - dragStart.y });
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
    <div className="w-screen h-screen bg-main scanlines relative overflow-hidden">
      {/* Hand-drawn doodles — only visible in the ink theme on wide screens */}
      <div className="doodle doodle-note" aria-hidden="true">
        <span>hello, world!</span>
        <small>try typing help</small>
      </div>
      <svg
        className="doodle doodle-arrow"
        width="110"
        height="70"
        viewBox="0 0 110 70"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M6 8c22 2 44 16 62 36" />
        <path d="M68 44l10 8-12 1" />
      </svg>
      <svg
        className="doodle doodle-star"
        width="56"
        height="56"
        viewBox="0 0 54 54"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M27 4l6.5 15.5L49 21l-12 10.5L40.5 48 27 39 13.5 48 17 31.5 5 21l15.5-1.5z" />
        <path d="M8 8c4-2 8-4 12-4" opacity=".5" />
      </svg>
      <svg
        className="doodle doodle-squiggle"
        width="120"
        height="40"
        viewBox="0 0 120 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <path d="M4 22c10-16 20-16 30 0s20 16 30 0 20-16 30 0 16 12 22 6" />
      </svg>

      {/* Intro modal */}
      {Ctx.isNew ? (
        <div className="w-screen h-screen flex justify-center items-center px-4 relative z-10">
          <div
            className="intro-modal p-7 flex flex-col gap-4 items-center text-center"
            style={{ maxWidth: "440px", width: "100%" }}
          >
            <div className="intro-icon">⌨️</div>
            <div>
              <p className="intro-title">This portfolio is a terminal</p>
              <p className="intro-text">
                Are you familiar with command-line interfaces?
                <br />
                <span className="intro-note">
                  (If not, you'll be redirected to my visual portfolio)
                </span>
              </p>
            </div>
            <div className="flex gap-3 flex-wrap justify-center">
              <button className="btn-yes" onClick={() => onNewSubmit("y")}>
                Yes, I know
              </button>
              <button className="btn-no" onClick={() => onNewSubmit("n")}>
                Show visual
              </button>
            </div>
            <button
              type="button"
              className="theme-toggle"
              onClick={Ctx.toggleTheme}
              title="Switch theme"
            >
              <span>{Ctx.theme === "ink" ? "✎" : "◐"}</span>
              <span>theme: {Ctx.theme} — switch</span>
            </button>
          </div>
        </div>
      ) : (
        <>
          {/* Minimized icon */}
          {Ctx.closed && (
            <div className="minimized-dock">
              <button
                type="button"
                className="minimized-btn"
                onClick={() => Ctx.handleClose(false)}
                aria-label="Open terminal"
              >
                ⌨️
              </button>
              <span className="minimized-hint">click to open</span>
            </div>
          )}

          {/* Terminal window */}
          <div
            className={`terminal-window fixed flex flex-col ${Ctx.maximized ? "maximized" : ""}`}
            style={{
              maxWidth: Ctx.maximized ? "100%" : "900px",
              maxHeight: Ctx.maximized ? "100%" : "580px",
              width: !Ctx.closed ? (Ctx.maximized ? "100%" : "92vw") : "52px",
              height: !Ctx.closed ? (Ctx.maximized ? "100%" : "92vh") : "52px",
              bottom: Ctx.closed ? "1.5rem" : "unset",
              top: Ctx.closed
                ? "unset"
                : Ctx.maximized
                  ? "50%"
                  : `calc(${position.y}px + 50%)`,
              transform: Ctx.closed ? "translateX(-50%)" : "translate(-50%,-50%)",
              left: Ctx.closed
                ? "50%"
                : Ctx.maximized
                  ? "50%"
                  : `calc(${position.x}px + 50%)`,
              zIndex: 50,
              cursor: isDragging ? "grabbing" : "default",
              borderRadius: Ctx.maximized ? "0" : undefined,
              overflow: "hidden",
              display: Ctx.closed ? "none" : "flex",
            }}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
          >
            {/* Title bar */}
            <Head
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
            />

            {/* Terminal body */}
            <Body inputRef={inputRef} />

            {/* Status bar */}
            <div className="status-bar shrink-0">
              <div className="flex items-center gap-2">
                <span className="status-dot" />
                <span>ready</span>
              </div>
              <span className="status-mid">zsh — avijit@portfolio</span>
              <span className="status-right">
                {Ctx.theme} mode · avijit-roy-portfolio
              </span>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Home;
