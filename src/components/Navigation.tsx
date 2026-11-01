import { useState, useEffect } from "react";
import { Menu, X, Moon, Sun, Download } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "./ThemeProvider";

const CV_PATH = "/Mohammed_Salah_Data_Engineer.pdf";

const navItems = [
  { label: "About", href: "#about", num: "01" },
  { label: "Experience", href: "#experience", num: "02" },
  { label: "Projects", href: "#projects", num: "03" },
  { label: "Skills", href: "#skills", num: "04" },
  { label: "Services", href: "#services", num: "05" },
  { label: "Certifications", href: "#certifications", num: "06" },
  { label: "Contact", href: "#contact", num: "07" },
];

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      onClick={toggleTheme}
      aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
      className="group flex items-center gap-2 h-8 px-2.5 border border-border hover:border-primary/60 transition-colors"
    >
      <span className="relative w-3.5 h-3.5">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={theme}
            initial={{ opacity: 0, rotate: -60 }}
            animate={{ opacity: 1, rotate: 0 }}
            exit={{ opacity: 0, rotate: 60 }}
            transition={{ duration: 0.22 }}
            className="absolute inset-0 flex items-center justify-center"
          >
            {isDark ? <Moon className="w-3.5 h-3.5 text-primary" /> : <Sun className="w-3.5 h-3.5 text-primary" />}
          </motion.span>
        </AnimatePresence>
      </span>
      <span className="label hidden xl:inline group-hover:text-foreground transition-colors">
        {isDark ? "Dark" : "Light"}
      </span>
    </button>
  );
};

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [active, setActive] = useState<string>("");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    navItems.forEach((i) => {
      const el = document.querySelector(i.href);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 inset-x-0 z-50"
    >
      <div
        className="transition-all duration-500"
        style={{
          background: isScrolled ? "hsl(var(--background) / 0.86)" : "transparent",
          backdropFilter: isScrolled ? "blur(14px) saturate(120%)" : "none",
          WebkitBackdropFilter: isScrolled ? "blur(14px) saturate(120%)" : "none",
          borderBottom: `1px solid ${isScrolled ? "var(--rule)" : "transparent"}`,
        }}
      >
        <nav className="shell flex items-center justify-between h-16">
          {/* Wordmark */}
          <a href="#" className="flex items-center gap-3 shrink-0 group">
            <img
              src="/ms-logo.png"
              alt="MS monogram"
              className="h-7 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            />
            <span className="font-serif text-xl leading-none">Mohammed Salah</span>
            <span className="label hidden 2xl:inline group-hover:text-primary transition-colors">— Data</span>
          </a>

          {/* Desktop nav */}
          <ul className="hidden lg:flex items-center gap-5 xl:gap-7 2xl:gap-9">
            {navItems.map((item) => {
              const isActive = active === item.href;
              return (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="group relative flex items-baseline gap-1.5 py-1"
                  >
                    <span
                      className="hidden xl:inline font-mono text-[9px] tracking-[0.18em] transition-colors"
                      style={{ color: isActive ? "hsl(var(--primary))" : "hsl(var(--muted-foreground) / 0.55)" }}
                    >
                      {item.num}
                    </span>
                    <span
                      className="text-[13px] tracking-wide transition-colors"
                      style={{ color: isActive ? "hsl(var(--foreground))" : "hsl(var(--muted-foreground))" }}
                    >
                      {item.label}
                    </span>
                    <span
                      className="absolute left-0 -bottom-0.5 h-px bg-primary transition-all duration-500 ease-out"
                      style={{ width: isActive ? "100%" : "0%" }}
                    />
                    <span className="absolute left-0 -bottom-0.5 h-px w-full origin-left scale-x-0 bg-foreground/40 transition-transform duration-400 ease-out group-hover:scale-x-100" />
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right cluster */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <ThemeToggle />
            <a
              href={CV_PATH}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Download CV"
              className="group h-8 w-8 flex items-center justify-center border border-border hover:border-primary/60 transition-colors"
            >
              <Download className="w-3.5 h-3.5 text-muted-foreground group-hover:text-primary transition-colors" />
            </a>
            <a
              href="mailto:mohammedsalahemam01@gmail.com"
              className="h-8 px-4 inline-flex items-center border border-foreground/80 hover:bg-foreground hover:text-background transition-colors label !text-foreground hover:!text-background"
            >
              Available
            </a>
          </div>

          {/* Mobile */}
          <div className="flex lg:hidden items-center gap-2">
            <ThemeToggle />
            <a
              href={CV_PATH}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Download CV"
              className="group h-8 w-8 flex items-center justify-center border border-border hover:border-primary/60 transition-colors"
            >
              <Download className="w-3.5 h-3.5 text-muted-foreground group-hover:text-primary transition-colors" />
            </a>
            <button
              onClick={() => setIsMobileMenuOpen((v) => !v)}
              aria-label="Toggle menu"
              className="h-8 w-8 flex items-center justify-center border border-border"
            >
              {isMobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </nav>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden overflow-hidden bg-background/97 backdrop-blur-xl border-b"
            style={{ borderColor: "var(--rule)" }}
          >
            <ul className="shell py-4">
              {navItems.map((item, i) => (
                <motion.li
                  key={item.label}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * i }}
                  className="rule-b last:border-b-0"
                >
                  <a
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-baseline gap-3 py-3.5"
                  >
                    <span className="index-num">{item.num}</span>
                    <span className="font-serif text-2xl">{item.label}</span>
                  </a>
                </motion.li>
              ))}
              <li className="pt-4">
                <a href="mailto:mohammedsalahemam01@gmail.com" className="btn-solid w-full justify-center">
                  Available for work
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Navigation;
