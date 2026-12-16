import { useContext } from "react";
import Context from "../../Context/Context";
import { runCommandLine } from "../../helpers/runCommand";
import { quickCommands } from "../../assets/data/command";

const CmdSuggestion = () => {
  const Ctx = useContext(Context);

  return (
    <li className="w-full mt-3 mb-1">
      <div className="quick-label">quick commands</div>
      <div className="flex flex-wrap gap-2">
        {quickCommands.map(({ cmd, icon }) => (
          <button
            key={cmd}
            type="button"
            className="suggestion-pill"
            onClick={() => runCommandLine(cmd, Ctx)}
          >
            <span className="pill-icon">{icon}</span>
            <span className="pill-text">{cmd}</span>
          </button>
        ))}
      </div>
    </li>
  );
};

export default CmdSuggestion;
