import { useContext, useEffect, useRef } from "react";
import CmdInput from "../body/CmdInput";
import CmdOutput from "../body/CmdOutput";
import CmdSuggestion from "../body/CmdSuggestion";
import Context from "../../Context/Context";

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

  return (
    <div
      className="terminal-body w-full flex-1 overflow-y-auto scroll-bar"
      style={{ minHeight: 0 }}
      onClick={() => inputRef.current?.focus()}
    >
      {/* Welcome banner */}
      <div className="welcome-banner mb-3">
        <div className="welcome-title">
          Avijit Roy — Full Stack Developer &amp; Cybersecurity Enthusiast
        </div>
        <div className="welcome-sub">
          {Ctx.theme === "retro" ? "Retro CRT edition. " : "Ink & lines edition. "}
          Type <span className="welcome-cmd">help</span> to see available
          commands, or tap a quick command below.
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
