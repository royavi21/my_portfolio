import { useEffect, useState } from "react";
import Context, { type ThemeName, type TerminalOutput } from "./Context";
import React from "react";

const THEME_KEY = "avijit-theme";

const getInitialTheme = (): ThemeName => {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === "ink" || saved === "retro") return saved;
  } catch {
    // ignore storage errors
  }
  return "ink";
};

const ContextProvider = (props: React.PropsWithChildren<unknown>) => {
  const [isNew, setIsNew] = useState(true);
  const [maximized, setMaximized] = useState(false);
  const [closed, setClosed] = useState(false);
  const [outputs, setOutputs] = useState<TerminalOutput[]>([]);
  const [theme, setThemeState] = useState<ThemeName>(getInitialTheme);

  const setTheme = (next: ThemeName) => {
    setThemeState(next);
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      // ignore storage errors
    }
  };

  const toggleTheme = () => setTheme(theme === "ink" ? "retro" : "ink");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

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
        theme,
        setTheme,
        toggleTheme,
      }}
    >
      {props.children}
    </Context.Provider>
  );
};

export { ContextProvider };
