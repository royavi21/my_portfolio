import { useContext, useEffect, useRef } from "react";
import CmdInput from "../body/CmdInput";
import CmdOutput from "../body/CmdOutput";
import CmdSuggestion from "../body/CmdSuggestion";
import Context from "../../Context/Context";
import { CheckCommandAndExecute } from "../../helpers/commands";

interface BodyProps {
  inputRef: React.RefObject<HTMLInputElement>;
}

const Body = ({ inputRef }: BodyProps) => {
  const Ctx = useContext(Context);
  const scrollRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  });

  const scrollFn = () => {
    if (window.innerWidth > 768)
      scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  // Handle suggestion pill clicks
  useEffect(() => {
    const handler = (e: Event) => {
      const cmd = (e as CustomEvent).detail.cmd;
      const output = CheckCommandAndExecute(cmd);
      Ctx.setOutputs((prev: { cmd: string; result: React.ReactNode }[]) => [
        ...prev,
        { cmd, result: output },
      ]);
      setTimeout(() => scrollRef.current?.scrollIntoView({ behavior: "smooth" }), 50);
    };
    window.addEventListener("terminal-cmd", handler);
    return () => window.removeEventListener("terminal-cmd", handler);
  }, []);

  return (
    <div
      className="w-full flex-1 px-5 pb-3 pt-3 text-white overflow-y-auto scroll-bar"
      style={{ minHeight: 0, fontSize: "0.82rem" }}
      onClick={() => inputRef.current?.focus()}
    >
      {/* Welcome banner */}
      <div className="welcome-banner mb-3">
        <div style={{ color: "var(--accent-cyan)", fontWeight: 700, fontSize: "0.9rem", marginBottom: "4px" }}>
          Avijit Roy — Full Stack Developer & Cybersecurity Enthusiast
        </div>
        <div style={{ color: "rgba(148,163,184,0.7)", fontSize: "0.75rem" }}>
          Type <span style={{ color: "var(--accent-green)" }}>help</span> to see available commands, or click a quick command below.
        </div>
      </div>

      <ul className="flex flex-col items-start w-full">
        <CmdOutput />
        <CmdInput inputRef={inputRef} scrollFn={scrollFn} />
        <CmdSuggestion />
        <span ref={scrollRef} />
      </ul>
    </div>
  );
};

export default Body;
