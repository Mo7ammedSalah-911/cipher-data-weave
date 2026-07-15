import { useTheme } from "@/components/ThemeProvider";
import { ThemeSwitcher } from "@/components/ThemeSwitcher";
import SwissLayout from "@/themes/SwissLayout";
import EditorialLayout from "@/themes/EditorialLayout";
import KineticLayout from "@/themes/KineticLayout";

const Index = () => {
  const { theme } = useTheme();
  return (
    <>
      {theme === "swiss" && <SwissLayout />}
      {theme === "editorial" && <EditorialLayout />}
      {theme === "kinetic" && <KineticLayout />}
      <ThemeSwitcher />
    </>
  );
};

export default Index;
