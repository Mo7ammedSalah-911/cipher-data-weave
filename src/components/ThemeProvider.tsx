// Stub retained for backward compatibility with any lingering imports.
// The Swiss/Editorial/Atelier system is single-theme; no runtime theming.
import type { ReactNode } from "react";

export const useTheme = () => ({
  theme: "editorial" as const,
  setTheme: (_: string) => {},
  cycleTheme: () => {},
});

export const ThemeProvider = ({ children }: { children: ReactNode }) => <>{children}</>;
