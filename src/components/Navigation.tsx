import { useState, useEffect } from "react";
import { Menu, X, Terminal, Zap, Sun, Moon, Orbit, Atom } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "./ThemeProvider";

const themeConfig = {
  dark: { icon: Sun, label: "Holo", next: "light" as const },
  light: { icon: Orbit, label: "Space", next: "space" as const },
  space: { icon: Atom, label: "Reactor", next: "reactor" as const },
  reactor: { icon: Moon, label: "Dark", next: "dark" as const },
};

const ThemeToggle = () => {
  const { theme, cycleTheme } = useTheme();
  const config = themeConfig[theme];
  const Icon = config.icon;

  return (
    <motion.button
      onClick={cycleTheme}
      className="relative p-2 rounded-lg font-mono text-xs flex items-center gap-2 overflow-hidden"
      style={{
        border: `1px solid hsl(var(--border))`,
        background: "hsl(var(--secondary))",
      }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      aria-label={`Switch to ${config.label} theme`}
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
          <span className="hidden sm:inline text-muted-foreground">{config.label}</span>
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

      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <motion.a
          href="#"
          className="font-bold text-xl flex items-center gap-2"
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

        <ul className="hidden md:flex items-center gap-8">
          {navItems.map((item, index) => (
            <motion.li
              key={item.label}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
            >
              <a
                href={item.href}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors font-mono relative group"
              >
                <span className="text-primary/40 text-xs">0{index + 1}.</span>{" "}
                {item.label}
                <span
                  className="absolute -bottom-1 left-0 w-0 h-px transition-all duration-300 group-hover:w-full"
                  style={{ background: "var(--gradient-primary)" }}
                />
              </a>
            </motion.li>
          ))}
        </ul>

        <div className="hidden md:flex items-center gap-3">
          <ThemeToggle />
          <motion.a
            href="mailto:mohammedsalahemam01@gmail.com"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-mono rounded-lg transition-all duration-300 border border-primary/30 text-primary"
            style={{ background: "hsl(var(--cyan) / 0.05)" }}
          >
            <Zap className="w-3.5 h-3.5" />
            Hire Me
          </motion.a>
        </div>

        <div className="flex md:hidden items-center gap-2">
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
            className="md:hidden border-b border-border/30 overflow-hidden"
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
