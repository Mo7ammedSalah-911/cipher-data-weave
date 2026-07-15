import { useTheme, type Theme } from "./ThemeProvider";

const NEXT_LABEL: Record<Theme, string> = {
  kinetic: "→ Swiss",
  swiss: "→ Editorial",
  editorial: "→ Kinetic",
};

const CURRENT_LABEL: Record<Theme, string> = {
  kinetic: "Kinetic OS",
  swiss: "Swiss Terminal",
  editorial: "Editorial",
};

/** Small floating theme switcher, styled per theme via CSS. */
export const ThemeSwitcher = () => {
  const { theme, cycleTheme } = useTheme();
  return (
    <button className="theme-fab" onClick={cycleTheme} aria-label="Switch theme">
      <span aria-hidden style={{ opacity: 0.7 }}>◐</span>
      <span>{CURRENT_LABEL[theme]}</span>
      <span aria-hidden style={{ opacity: 0.6 }}>{NEXT_LABEL[theme]}</span>
    </button>
  );
};

export default ThemeSwitcher;
