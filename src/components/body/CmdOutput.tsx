import { useContext } from "react";
import Context from "../../Context/Context";

const CmdOutput = () => {
  const Ctx = useContext(Context);

  return (
    <>
      {(Ctx.outputs as { cmd: string; result: React.ReactNode }[]).map(
        (output, index) => (
          <li key={index} className="w-full fade-in-up" style={{ animationDelay: "0ms" }}>
            {/* Command line */}
            <div className="flex items-center gap-1 mt-2" style={{ fontSize: "0.82rem" }}>
              <span className="prompt-user">avijit</span>
              <span className="prompt-at">@</span>
              <span className="prompt-host">portfolio</span>
              <span className="prompt-at" style={{ margin: "0 2px" }}>:</span>
              <span className="prompt-path">~</span>
              <span className="prompt-symbol ml-1">$</span>
              <span style={{ color: "#e2e8f0", marginLeft: "6px" }}>{output.cmd}</span>
            </div>
            {/* Result */}
            <div className="cmd-output-text mt-1 ml-1" style={{ fontSize: "0.82rem" }}>
              {output.result}
            </div>
          </li>
        )
      )}
    </>
  );
};

export default CmdOutput;
