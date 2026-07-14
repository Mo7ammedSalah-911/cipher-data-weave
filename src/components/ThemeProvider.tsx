import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Theme = "swiss" | "editorial" | "craft";

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  cycleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType>({
  theme: "editorial",
  setTheme: () => {},
  cycleTheme: () => {},
});

export const useTheme = () => useContext(ThemeContext);

const THEMES: Theme[] = ["editorial", "swiss", "craft"];
const LEGACY = ["reactor", "space", "aurora", "brain", "premium"];

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [theme, setThemeState] = useState<Theme>(() => {
    const saved = localStorage.getItem("portfolio-theme");
    return THEMES.includes(saved as Theme) ? (saved as Theme) : "editorial";
  });

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove(...THEMES, ...LEGACY);
    root.classList.add(theme);
    localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  const setTheme = (t: Theme) => setThemeState(t);
  const cycleTheme = () => {
    setThemeState((prev) => {
      const idx = THEMES.indexOf(prev);
      return THEMES[(idx + 1) % THEMES.length];
    });
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme, cycleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
