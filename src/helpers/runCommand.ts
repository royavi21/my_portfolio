import type React from "react";
import { CheckCommandAndExecute } from "./commands";
import type { TerminalOutput, ThemeName } from "../Context/Context";

export interface RunnerContext {
  theme: ThemeName;
  setTheme: (theme: ThemeName) => void;
  setOutputs: React.Dispatch<React.SetStateAction<TerminalOutput[]>>;
  handleClose: (closed: boolean) => void;
}

/**
 * Runs a raw command line: handles side-effecting commands and appends
 * the rendered output to the terminal history.
 */
export const runCommandLine = (raw: string, ctx: RunnerContext) => {
  const trimmed = raw.trim();
  if (!trimmed) return;

  const [name, ...args] = trimmed.toLowerCase().split(/\s+/);

  if (name === "clear" || name === "cls") {
    ctx.setOutputs([]);
    return;
  }
  if (name === "exit") {
    ctx.handleClose(true);
    return;
  }
  if (name === "theme") {
    const arg = args[0];
    if (!arg) ctx.setTheme(ctx.theme === "ink" ? "retro" : "ink");
    else if (arg === "ink" || arg === "retro") ctx.setTheme(arg);
  }

  const output = CheckCommandAndExecute(trimmed);
  ctx.setOutputs((prev) => [...prev, { cmd: trimmed, result: output }]);
};
