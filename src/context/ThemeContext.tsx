import React, { useReducer, useEffect } from "react";
import { themeReducer, ThemeContext } from "./ThemeContextCore";
import type { Theme } from "./ThemeContextCore";

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const initialTheme = (localStorage.getItem("theme") as Theme) || "dark";
  const [state, dispatch] = useReducer(themeReducer, { theme: initialTheme });

  useEffect(() => {
    localStorage.setItem("theme", state.theme);
    if (state.theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [state.theme]);

  const toggleTheme = () => dispatch({ type: "TOGGLE_THEME" });

  return (
    <ThemeContext.Provider value={{ theme: state.theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
