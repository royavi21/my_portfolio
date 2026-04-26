import { useState } from "react";
import Context from "./Context";
import React from "react";

const ContextProvider = (props: React.PropsWithChildren<unknown>) => {
  const [isNew, setIsNew] = useState(true);
  const [maximized, setMaximized] = useState(false);
  const [closed, setClosed] = useState(false);
  const [outputs, setOutputs] = useState<{ cmd: string; result: React.ReactNode }[]>([]);

  return (
    <Context.Provider
      value={{
        isNew,
        setIsNew: (data) => setIsNew(data),
        maximized,
        handleMaximizeToggle: (data) => setMaximized(data),
        closed,
        handleClose: (data) => setClosed(data),
        outputs,
        setOutputs,
      }}
    >
      {props.children}
    </Context.Provider>
  );
};

export { ContextProvider };
