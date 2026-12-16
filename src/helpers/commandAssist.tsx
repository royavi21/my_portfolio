import { commands } from "../assets/data/command";

const commandSuggestion = (cmd: string) => {
  return commands
    .map((command) => command.cmd)
    .filter((command) => command.startsWith(cmd));
};

export { commandSuggestion };
