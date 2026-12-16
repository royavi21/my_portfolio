import { useContext } from "react";
import Context from "../../Context/Context";

interface HeadProps {
  onMouseDown: (e: { clientX: number; clientY: number }) => void;
  onMouseMove: (e: { clientX: number; clientY: number }) => void;
  onMouseUp: () => void;
}

const stopDrag = (e: React.MouseEvent) => e.stopPropagation();

const Head: React.FC<HeadProps> = ({ onMouseDown, onMouseMove, onMouseUp }) => {
  const Ctx = useContext(Context);

  return (
    <div
      className="terminal-header h-11 flex items-center px-4 rounded-t-2xl justify-between select-none shrink-0"
      onMouseDown={onMouseDown}
      onMouseMove={onMouseMove}
      onMouseUp={onMouseUp}
      style={{ cursor: "grab" }}
    >
      {/* Traffic lights */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          className="traffic-light traffic-red"
          title="Reset"
          aria-label="Reset"
          onMouseDown={stopDrag}
          onClick={() => Ctx.setIsNew(true)}
        />
        <button
          type="button"
          className="traffic-light traffic-yellow"
          title="Minimize"
          aria-label="Minimize"
          onMouseDown={stopDrag}
          onClick={() => Ctx.handleClose(true)}
        />
        <button
          type="button"
          className="traffic-light traffic-green"
          title="Maximize"
          aria-label="Maximize"
          onMouseDown={stopDrag}
          onClick={() => Ctx.handleMaximizeToggle(!Ctx.maximized)}
        />
      </div>

      {/* Title bar */}
      <div className="term-title absolute left-1/2 -translate-x-1/2">
        <span>avijit@portfolio</span>
        <span className="sep">—</span>
        <span>zsh</span>
      </div>

      {/* Right: theme switch + visual portfolio link */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          className="theme-toggle"
          title={`Switch to ${Ctx.theme === "ink" ? "Retro CRT" : "Ink & Lines"} theme`}
          onMouseDown={stopDrag}
          onClick={Ctx.toggleTheme}
        >
          <span>{Ctx.theme === "ink" ? "✎" : "◐"}</span>
          <span className="theme-toggle-label">{Ctx.theme}</span>
        </button>

        <a
          href="https://royavi21.github.io/Avijit_Portfolio/"
          target="_blank"
          rel="noopener noreferrer"
          className="head-link"
          onMouseDown={stopDrag}
        >
          <span>↗</span>
          <span className="head-link-label">visual</span>
        </a>
      </div>
    </div>
  );
};

export default Head;
