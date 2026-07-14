import { useState, useEffect } from "react";
import { Menu, X, Zap, LayoutGrid, BookOpen, Palette } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme, type Theme } from "./ThemeProvider";

const THEME_META: Record<Theme, { icon: typeof Palette; label: string; next: Theme; nextLabel: string }> = {
  editorial: { icon: BookOpen,   label: "Editorial", next: "swiss",     nextLabel: "Swiss" },
  swiss:     { icon: LayoutGrid, label: "Swiss",     next: "craft",     nextLabel: "Craft" },
  craft:     { icon: Palette,    label: "Craft",     next: "editorial", nextLabel: "Editorial" },
};

const ThemeToggle = () => {
  const { theme, cycleTheme } = useTheme();
  const meta = THEME_META[theme];
  const Icon = meta.icon;

  return (
    <motion.button
      onClick={cycleTheme}
      className="relative px-3 py-1.5 font-mono text-[11px] flex items-center gap-2 border border-border text-foreground hover:border-primary transition-colors"
      style={{ borderRadius: "var(--radius)" }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      aria-label={`Switch to ${meta.nextLabel} theme`}
    >
      <AnimatePresence mode="wait">
        <motion.span
          key={theme}
          initial={{ y: -12, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 12, opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="flex items-center gap-2"
        >
          <Icon className="w-3.5 h-3.5 text-primary" />
          <span className="uppercase tracking-[0.2em] text-muted-foreground hidden sm:inline">
            {meta.label}
          </span>
        </motion.span>
      </AnimatePresence>
    </motion.button>
  );
};

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "About", href: "#about" },
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "Skills", href: "#skills" },
    { label: "Services", href: "#services" },
    { label: "Certifications", href: "#certifications" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <motion.nav
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? "border-b border-border/60" : "bg-transparent"
      }`}
      style={isScrolled ? { background: "var(--nav-bg)", backdropFilter: "blur(18px)" } : {}}
    >
      <div className="max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12 py-4 flex items-center justify-between">
        <motion.a
          href="#"
          className="font-display shrink-0 mr-6 leading-none"
          whileHover={{ opacity: 0.75 }}
          transition={{ duration: 0.2 }}
        >
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-extrabold tracking-tight">Mohammed<span className="text-primary">.</span>Salah</span>
          </div>
          <span className="hidden sm:block text-[10px] font-mono uppercase tracking-[0.3em] text-muted-foreground mt-0.5">
            Data Engineer — Analytics
          </span>
        </motion.a>

        <ul className="hidden lg:flex items-center justify-center flex-1 gap-1 xl:gap-2 min-w-0">
          {navItems.map((item, index) => (
            <motion.li
              key={item.label}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 + 0.15 }}
            >
              <a
                href={item.href}
                className="group text-[12px] font-mono text-muted-foreground hover:text-foreground transition-colors px-3 py-1.5 relative uppercase tracking-[0.14em]"
              >
                <span className="text-primary/50 mr-1">{String(index + 1).padStart(2, "0")}</span>
                {item.label}
                <span className="absolute left-3 right-3 -bottom-0.5 h-px origin-center scale-x-0 group-hover:scale-x-100 transition-transform duration-300 bg-primary" />
              </a>
            </motion.li>
          ))}
        </ul>

        <div className="hidden lg:flex items-center gap-3 shrink-0 ml-6">
          <ThemeToggle />
          <motion.a
            href="mailto:mohammedsalahemam01@gmail.com"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-[11px] font-mono uppercase tracking-[0.2em] text-primary-foreground bg-primary hover:opacity-90 transition-opacity"
            style={{ borderRadius: "var(--radius)" }}
          >
            <Zap className="w-3 h-3" />
            Hire Me
          </motion.a>
        </div>

        <div className="flex lg:hidden items-center gap-2">
          <ThemeToggle />
          <motion.button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 text-foreground"
            aria-label="Toggle menu"
            whileTap={{ scale: 0.9 }}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </motion.button>
        </div>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden border-b border-border/60 overflow-hidden"
            style={{ background: "var(--mobile-menu-bg)", backdropFilter: "blur(18px)" }}
          >
            <ul className="flex flex-col items-start gap-5 py-8 px-8">
              {navItems.map((item, index) => (
                <motion.li
                  key={item.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <a
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-lg font-display text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <span className="text-primary/60 font-mono text-sm mr-2">{String(index + 1).padStart(2, "0")}</span>
                    {item.label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navigation;
