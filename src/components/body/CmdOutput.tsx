import { useContext } from "react";
import Context from "../../Context/Context";

const CmdOutput = () => {
  const Ctx = useContext(Context);

  return (
    <>
      {Ctx.outputs.map((output, index) => (
        <li key={index} className="w-full fade-in-up cmd-entry">
          {/* Command line */}
          <div className="cmd-line mt-2">
            <span className="prompt-user">avijit</span>
            <span className="prompt-at">@</span>
            <span className="prompt-host">portfolio</span>
            <span className="prompt-at" style={{ margin: "0 2px" }}>
              :
            </span>
            <span className="prompt-path">~</span>
            <span className="prompt-symbol ml-1">$</span>
            <span className="cmd-entered">{output.cmd}</span>
          </div>
          {/* Result */}
          <div className="cmd-output-text mt-1 ml-1">{output.result}</div>
        </li>
      ))}
    </>
  );
};

export default CmdOutput;
