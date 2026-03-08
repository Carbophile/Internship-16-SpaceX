import { createContext } from "react";

export type Theme = "light" | "dark";

export interface ThemeState {
  theme: Theme;
}

export type ThemeAction = { type: "TOGGLE_THEME" } | { type: "SET_THEME"; payload: Theme };

export const themeReducer = (state: ThemeState, action: ThemeAction): ThemeState => {
  switch (action.type) {
    case "TOGGLE_THEME":
      return { theme: state.theme === "light" ? "dark" : "light" };
    case "SET_THEME":
      return { theme: action.payload };
    default:
      return state;
  }
};

export interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
}

export const ThemeContext = createContext<ThemeContextType | undefined>(undefined);
