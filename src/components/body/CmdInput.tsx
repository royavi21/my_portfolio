import { useContext, useState, useEffect, useMemo } from "react";
import Context from "../../Context/Context";
import { CheckCommand } from "../../helpers/commands";
import { runCommandLine } from "../../helpers/runCommand";
import { commands } from "../../assets/data/command";

interface CmdInputProps {
  inputRef: React.RefObject<HTMLInputElement>;
  scrollFn: () => void;
}

interface Suggestion {
  value: string;
  label: string;
  desc: string;
  icon: string;
}

const THEME_SUGGESTIONS: Suggestion[] = [
  {
    value: "theme ink",
    label: "theme ink",
    desc: "Hand-drawn Ink & Lines theme",
    icon: "✎",
  },
  {
    value: "theme retro",
    label: "theme retro",
    desc: "Original dark Retro CRT theme",
    icon: "◐",
  },
];

const getSuggestions = (raw: string): Suggestion[] => {
  const trimmed = raw.trimStart().toLowerCase();
  if (!trimmed) return [];

  if (trimmed.includes(" ")) {
    const [base, ...rest] = trimmed.split(/\s+/);
    if (base === "theme" && rest.length <= 1) {
      const argPrefix = rest[0] ?? "";
      return THEME_SUGGESTIONS.filter((s) => {
        const arg = s.value.split(" ")[1];
        return arg.startsWith(argPrefix) && s.value !== trimmed.trim();
      });
    }
    return [];
  }

  return commands
    .filter((c) => c.cmd.startsWith(trimmed) && c.cmd !== trimmed)
    .map((c) => ({
      value: c.cmd,
      label: c.cmd,
      desc: c.desc,
      icon: c.icon,
    }));
};

const CmdInput = ({ inputRef, scrollFn }: CmdInputProps) => {
  const Ctx = useContext(Context);
  const [value, setValue] = useState("");
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [activeSuggestion, setActiveSuggestion] = useState(0);

  const suggestions = useMemo(() => getSuggestions(value), [value]);
  const safeActive =
    suggestions.length > 0
      ? Math.min(activeSuggestion, suggestions.length - 1)
      : 0;

  useEffect(() => {
    setHistoryIndex(-1);
  }, [Ctx.outputs]);

  useEffect(() => {
    setActiveSuggestion(0);
  }, [value]);

  const applySuggestion = (suggestion: Suggestion) => {
    const next = suggestion.value === "theme" ? "theme " : suggestion.value;
    setValue(next);
    setHistoryIndex(-1);
    inputRef.current?.focus();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!value.trim()) return;

    runCommandLine(value, Ctx);
    setValue("");
    setHistoryIndex(-1);
    scrollFn();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    const browsingSuggestions =
      suggestions.length > 0 && historyIndex === -1 && value.trim() !== "";

    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (browsingSuggestions) {
        setActiveSuggestion((i) => (i + 1) % suggestions.length);
        return;
      }
      const outputs = Ctx.outputs;
      const newIndex = Math.max(historyIndex - 1, -1);
      setHistoryIndex(newIndex);
      setValue(
        newIndex === -1
          ? ""
          : outputs[outputs.length - 1 - newIndex]?.cmd || ""
      );
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (browsingSuggestions) {
        setActiveSuggestion(
          (i) => (i - 1 + suggestions.length) % suggestions.length
        );
        return;
      }
      const outputs = Ctx.outputs;
      const newIndex = Math.min(historyIndex + 1, outputs.length - 1);
      setHistoryIndex(newIndex);
      if (outputs.length > 0) {
        setValue(outputs[outputs.length - 1 - newIndex]?.cmd || "");
      }
    }
    if (e.key === "Tab") {
      e.preventDefault();
      if (suggestions.length > 0) {
        applySuggestion(suggestions[safeActive]);
        return;
      }
      const typed = value.trim().toLowerCase();
      if (typed.includes(" ")) {
        const [base, arg] = typed.split(/\s+/);
        if (base === "theme") {
          const match = ["ink", "retro"].find((t) => t.startsWith(arg || ""));
          if (match) setValue(`theme ${match}`);
        }
        return;
      }
      const match = commands
        .map((c) => c.cmd)
        .find((c) => c.startsWith(typed));
      if (match) setValue(match);
    }
    if (e.key === "Escape" && suggestions.length > 0) {
      setActiveSuggestion(0);
    }
  };

  const isValid = value.trim() === "" || CheckCommand(value.trim());

  return (
    <li className="cmd-input-line w-full mt-1 fade-in-up">
      <div className="cmd-input-row flex items-center w-full">
        <span className="cmd-prompt flex items-center gap-1 shrink-0 mr-2">
          <span className="prompt-user">avijit</span>
          <span className="prompt-at">@</span>
          <span className="prompt-host">portfolio</span>
          <span className="prompt-at" style={{ margin: "0 2px" }}>
            :
          </span>
          <span className="prompt-path">~</span>
          <span className="prompt-symbol ml-1">$</span>
        </span>
        <form onSubmit={handleSubmit} className="flex items-center flex-1">
          <input
            ref={inputRef}
            type="text"
            value={value}
            onChange={(e) => {
              setValue(e.target.value);
              setHistoryIndex(-1);
            }}
            onKeyDown={handleKeyDown}
            className="cmd-input"
            autoFocus
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            aria-label="Terminal command"
            aria-autocomplete="list"
            aria-expanded={suggestions.length > 0}
            style={{
              color: isValid ? "var(--ink)" : "var(--accent-pink)",
            }}
          />
          <span className="blinking-cursor" />
        </form>
      </div>

      {suggestions.length > 0 && (
        <div
          className="cmd-suggestions"
          role="listbox"
          aria-label="Command suggestions"
        >
          {suggestions.map((suggestion, index) => (
            <button
              key={suggestion.value}
              type="button"
              role="option"
              aria-selected={index === safeActive}
              className={`cmd-suggestion ${index === safeActive ? "active" : ""}`}
              onMouseDown={(e) => e.preventDefault()}
              onMouseEnter={() => setActiveSuggestion(index)}
              onClick={() => applySuggestion(suggestion)}
            >
              <span className="cs-icon">{suggestion.icon}</span>
              <span className="cs-cmd">{suggestion.label}</span>
              <span className="cs-desc">{suggestion.desc}</span>
            </button>
          ))}
          <div className="cs-hint">↑↓ select · Tab complete · Enter run</div>
        </div>
      )}
    </li>
  );
};

export default CmdInput;
