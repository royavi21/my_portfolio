import React from "react";

export type ThemeName = "ink" | "retro";

export interface TerminalOutput {
  cmd: string;
  result: React.ReactNode;
}

export interface TerminalContextValue {
  isNew: boolean;
  setIsNew: (data: boolean) => void;
  maximized: boolean;
  handleMaximizeToggle: (data: boolean) => void;
  closed: boolean;
  handleClose: (data: boolean) => void;
  outputs: TerminalOutput[];
  setOutputs: React.Dispatch<React.SetStateAction<TerminalOutput[]>>;
  theme: ThemeName;
  setTheme: (theme: ThemeName) => void;
  toggleTheme: () => void;
}

const noop = () => {};

const Context = React.createContext<TerminalContextValue>({
  isNew: true,
  setIsNew: noop,
  maximized: false,
  handleMaximizeToggle: noop,
  closed: false,
  handleClose: noop,
  outputs: [],
  setOutputs: noop,
  theme: "ink",
  setTheme: noop,
  toggleTheme: noop,
});

export default Context;
