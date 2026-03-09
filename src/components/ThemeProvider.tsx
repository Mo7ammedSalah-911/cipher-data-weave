import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

type Theme = "reactor" | "space";

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  cycleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType>({
  theme: "reactor",
  setTheme: () => {},
  cycleTheme: () => {},
});

export const useTheme = () => useContext(ThemeContext);

const THEMES: Theme[] = ["reactor", "space"];

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [theme, setThemeState] = useState<Theme>(() => {
    const saved = localStorage.getItem("portfolio-theme");
    return THEMES.includes(saved as Theme) ? (saved as Theme) : "reactor";
  });

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove("dark", "light", "space", "reactor");
    root.classList.add(theme);
    localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  const setTheme = (t: Theme) => setThemeState(t);
  const cycleTheme = () => {
    setThemeState((prev) => (prev === "reactor" ? "space" : "reactor"));
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme, cycleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
