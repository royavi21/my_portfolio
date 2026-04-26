import React from "react";

const Context = React.createContext({
  isNew: true,
  setIsNew: (_data: boolean) => {},
  maximized: false,
  handleMaximizeToggle: (_data: boolean) => {},
  closed: false,
  handleClose: (_data: boolean) => {},
  outputs: [] as { cmd: string; result: React.ReactNode }[],
  setOutputs: (_fn: (prev: { cmd: string; result: React.ReactNode }[]) => { cmd: string; result: React.ReactNode }[]) => {},
});

export default Context;
