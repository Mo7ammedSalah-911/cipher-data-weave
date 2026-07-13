import { useState, useEffect } from "react";
import { Menu, X, Terminal, Zap, Atom, Orbit, Sun, Brain, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "./ThemeProvider";

const THEME_META: Record<string, { icon: typeof Atom; next: string }> = {
  reactor: { icon: Atom, next: "Space" },
  space: { icon: Orbit, next: "Aurora" },
  aurora: { icon: Sun, next: "Brain" },
  brain: { icon: Brain, next: "Premium" },
  premium: { icon: Sparkles, next: "Reactor" },
};

const ThemeToggle = () => {
  const { theme, cycleTheme } = useTheme();
  const meta = THEME_META[theme];
  const Icon = meta.icon;

  return (
    <motion.button
      onClick={cycleTheme}
      className="relative p-2 rounded-lg font-mono text-xs flex items-center gap-2 overflow-hidden border border-border bg-secondary"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      aria-label={`Switch to ${meta.next} theme`}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={theme}
          initial={{ y: -16, opacity: 0, rotate: -90 }}
          animate={{ y: 0, opacity: 1, rotate: 0 }}
          exit={{ y: 16, opacity: 0, rotate: 90 }}
          transition={{ duration: 0.25 }}
          className="flex items-center gap-1.5"
        >
          <Icon className="w-3.5 h-3.5 text-primary" />
          <span className="hidden sm:inline text-muted-foreground">{meta.next}</span>
        </motion.div>
      </AnimatePresence>
    </motion.button>
  );
};

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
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
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? "border-b border-border/30" : "bg-transparent"
      }`}
      style={
        isScrolled
          ? { background: "var(--nav-bg)", backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)" }
          : {}
      }
    >
      {isScrolled && (
        <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: "var(--nav-glow)" }} />
      )}

      <div className="max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-10 xl:px-12 py-3.5 flex items-center justify-between">
        <motion.a
          href="#"
          className="font-bold text-xl flex items-center gap-2 shrink-0 mr-6"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <div className="p-1.5 rounded-lg" style={{ background: "hsl(var(--cyan) / 0.15)" }}>
            <Terminal className="w-3.5 h-3.5 text-primary" />
          </div>
          <span className="font-mono text-sm">
            <span className="text-gradient">MS</span>
            <span className="text-muted-foreground">.dev</span>
          </span>
        </motion.a>

        <ul className="hidden lg:flex items-center justify-center flex-1 gap-1 xl:gap-2 2xl:gap-4 min-w-0">
          {navItems.map((item, index) => (
            <motion.li
              key={item.label}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
            >
              <a
                href={item.href}
                className="text-[11px] xl:text-xs 2xl:text-sm text-muted-foreground hover:text-foreground transition-colors font-mono relative group px-1.5 xl:px-2.5 2xl:px-3 py-1.5 rounded-md hover:bg-secondary/50 whitespace-nowrap"
              >
                <span className="text-primary/40 text-[9px] xl:text-[10px] 2xl:text-xs mr-0.5">0{index + 1}.</span>
                {item.label}
                <span
                  className="absolute -bottom-0.5 left-2 right-2 h-px transition-all duration-300 opacity-0 group-hover:opacity-100"
                  style={{ background: "var(--gradient-primary)" }}
                />
              </a>
            </motion.li>
          ))}
        </ul>

        <div className="hidden lg:flex items-center gap-3 shrink-0 ml-6">
          <ThemeToggle />
          <motion.a
            href="mailto:mohammedsalahemam01@gmail.com"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono rounded-lg transition-all duration-300 border border-primary/30 text-primary"
            style={{ background: "hsl(var(--cyan) / 0.05)" }}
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
            className="lg:hidden border-b border-border/30 overflow-hidden"
            style={{ background: "var(--mobile-menu-bg)", backdropFilter: "blur(20px)" }}
          >
            <ul className="flex flex-col items-center gap-6 py-8">
              {navItems.map((item, index) => (
                <motion.li
                  key={item.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.08 }}
                >
                  <a
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-lg text-muted-foreground hover:text-foreground transition-colors font-mono"
                  >
                    <span className="text-primary/40">0{index + 1}.</span> {item.label}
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
