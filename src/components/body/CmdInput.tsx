import { useContext, useState, useEffect } from "react";
import Context from "../../Context/Context";
import { CheckCommand, CheckCommandAndExecute } from "../../helpers/commands";

interface CmdInputProps {
  inputRef: React.RefObject<HTMLInputElement>;
  scrollFn: () => void;
}

const CmdInput = ({ inputRef, scrollFn }: CmdInputProps) => {
  const Ctx = useContext(Context);
  const [value, setValue] = useState("");
  const [historyIndex, setHistoryIndex] = useState(-1);

  useEffect(() => {
    setHistoryIndex(-1);
  }, [Ctx.outputs]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!value.trim()) return;

    const trimmed = value.trim().toLowerCase();

    if (trimmed === "clear" || trimmed === "cls") {
      Ctx.setOutputs([]);
      setValue("");
      return;
    }
    if (trimmed === "exit") {
      Ctx.handleClose(true);
      setValue("");
      return;
    }

    const output = CheckCommandAndExecute(value.trim());
    Ctx.setOutputs((prev: { cmd: string; result: React.ReactNode }[]) => [
      ...prev,
      { cmd: value.trim(), result: output },
    ]);
    setValue("");
    scrollFn();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      const outputs = Ctx.outputs as { cmd: string }[];
      const newIndex = Math.min(historyIndex + 1, outputs.length - 1);
      setHistoryIndex(newIndex);
      if (outputs.length > 0) {
        setValue(outputs[outputs.length - 1 - newIndex]?.cmd || "");
      }
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      const newIndex = Math.max(historyIndex - 1, -1);
      setHistoryIndex(newIndex);
      setValue(newIndex === -1 ? "" : (Ctx.outputs as { cmd: string }[])[Ctx.outputs.length - 1 - newIndex]?.cmd || "");
    }
    if (e.key === "Tab") {
      e.preventDefault();
      const commands = ["help", "about", "contact", "projects", "skills", "education", "experience", "clear", "exit", "ls"];
      const match = commands.find(c => c.startsWith(value.toLowerCase()));
      if (match) setValue(match);
    }
  };

  const isValid = value.trim() === "" || CheckCommand(value.trim());

  return (
    <li className="flex items-center gap-0 w-full mt-1 fade-in-up">
      <span className="flex items-center gap-1 shrink-0 mr-2" style={{ fontSize: "0.82rem" }}>
        <span className="prompt-user">avijit</span>
        <span className="prompt-at">@</span>
        <span className="prompt-host">portfolio</span>
        <span className="prompt-at" style={{ margin: "0 2px" }}>:</span>
        <span className="prompt-path">~</span>
        <span className="prompt-symbol ml-1">$</span>
      </span>
      <form onSubmit={handleSubmit} className="flex items-center flex-1">
        <input
          ref={inputRef}
          type="text"
          value={value}
          onChange={e => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
          className="cmd-input"
          autoFocus
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          style={{
            fontSize: "0.82rem",
            color: isValid ? "#e2e8f0" : "var(--accent-pink)",
          }}
        />
        <span className="blinking-cursor" />
      </form>
    </li>
  );
};

export default CmdInput;
