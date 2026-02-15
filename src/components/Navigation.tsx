import { useState, useEffect } from "react";
import { Menu, X, Terminal, Zap } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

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
        isScrolled
          ? "border-b border-border/30"
          : "bg-transparent"
      }`}
      style={isScrolled ? { background: 'hsl(230 25% 5% / 0.7)', backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)' } : {}}
    >
      {/* Bottom glow line when scrolled */}
      {isScrolled && (
        <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, hsl(190 95% 55% / 0.2), hsl(270 80% 65% / 0.15), transparent)' }} />
      )}

      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <motion.a
          href="#"
          className="font-bold text-xl flex items-center gap-2"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <div className="p-1.5 rounded-lg" style={{ background: 'linear-gradient(135deg, hsl(190 95% 55% / 0.2), hsl(270 80% 65% / 0.15))' }}>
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
                <span className="absolute -bottom-1 left-0 w-0 h-px transition-all duration-300 group-hover:w-full" style={{ background: 'var(--gradient-primary)' }} />
              </a>
            </motion.li>
          ))}
        </ul>

        <motion.a
          href="mailto:mohammedsalahemam01@gmail.com"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="hidden md:inline-flex items-center gap-2 px-4 py-2 text-sm font-mono rounded-lg transition-all duration-300"
          style={{
            border: '1px solid hsl(190 95% 55% / 0.3)',
            background: 'hsl(190 95% 55% / 0.05)',
            color: 'hsl(190 95% 55%)',
          }}
        >
          <Zap className="w-3.5 h-3.5" />
          Hire Me
        </motion.a>

        <motion.button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden p-2 text-foreground"
          aria-label="Toggle menu"
          whileTap={{ scale: 0.9 }}
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </motion.button>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden border-b border-border/30 overflow-hidden"
            style={{ background: 'hsl(230 25% 5% / 0.95)', backdropFilter: 'blur(20px)' }}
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
