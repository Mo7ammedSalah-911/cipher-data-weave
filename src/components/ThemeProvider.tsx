import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

type Theme = "dark" | "light";

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  /** kept for backwards-compatibility with older call sites */
  cycleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType>({
  theme: "dark",
  setTheme: () => {},
  toggleTheme: () => {},
  cycleTheme: () => {},
});

export const useTheme = () => useContext(ThemeContext);

const THEMES: Theme[] = ["dark", "light"];
const LEGACY = ["reactor", "space", "aurora", "brain", "premium"];

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [theme, setThemeState] = useState<Theme>(() => {
    const saved = localStorage.getItem("portfolio-theme");
    return THEMES.includes(saved as Theme) ? (saved as Theme) : "dark";
  });

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove(...THEMES, ...LEGACY);
    root.classList.add(theme);
    localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  const setTheme = (t: Theme) => setThemeState(t);
  const toggleTheme = () => setThemeState((p) => (p === "dark" ? "light" : "dark"));

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme, cycleTheme: toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
