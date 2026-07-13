import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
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
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,border-color] duration-500 ${
        isScrolled ? "border-b" : "border-b border-transparent"
      }`}
      style={{
        borderColor: isScrolled ? "hsl(var(--foreground) / 0.12)" : undefined,
        background: isScrolled ? "hsl(var(--background) / 0.9)" : "transparent",
        backdropFilter: isScrolled ? "blur(12px) saturate(1.05)" : undefined,
        WebkitBackdropFilter: isScrolled ? "blur(12px) saturate(1.05)" : undefined,
      }}
    >
      <div className="swiss-container">
        <div className="grid grid-cols-12 gap-x-4 md:gap-x-6 items-center py-5 md:py-6">
          {/* Logo — cols 1–3 */}
          <a
            href="#"
            className="col-span-6 md:col-span-3 flex items-center gap-2 font-mono text-[13px] tracking-[0.14em] uppercase text-foreground"
          >
            <span className="inline-block w-2 h-2 bg-primary" aria-hidden />
            <span>Mohammed Salah</span>
          </a>

          {/* Desktop nav — cols 4–10 */}
          <ul className="hidden lg:flex col-span-6 items-center justify-center gap-x-8 xl:gap-x-10">
            {navItems.map((item, index) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className="group relative inline-flex items-baseline gap-1.5 font-sans text-[13px] text-foreground/85 hover:text-foreground transition-colors duration-500"
                >
                  <span className="font-mono text-[10px] tracking-widest text-muted-foreground">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{item.label}</span>
                  <span
                    aria-hidden
                    className="absolute left-0 right-0 -bottom-1 h-px origin-left scale-x-0 bg-foreground transition-transform duration-[520ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
                  />
                </a>
              </li>
            ))}
          </ul>

          {/* Contact CTA — cols 11–12 */}
          <div className="hidden lg:flex col-span-3 items-center justify-end">
            <a
              href="mailto:mohammedsalahemam01@gmail.com"
              className="group inline-flex items-center gap-3 font-mono text-[11px] tracking-[0.22em] uppercase text-foreground"
            >
              <span className="relative">
                Available for work
                <span
                  aria-hidden
                  className="absolute left-0 right-0 -bottom-1 h-px origin-left scale-x-100 bg-foreground transition-transform duration-500"
                />
              </span>
              <span
                className="inline-block w-1.5 h-1.5 rounded-full bg-primary"
                aria-hidden
              />
            </a>
          </div>

          {/* Mobile toggle */}
          <div className="col-span-6 flex lg:hidden justify-end">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-foreground"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden border-t overflow-hidden"
            style={{ background: "hsl(var(--background))", borderColor: "hsl(var(--foreground) / 0.12)" }}
          >
            <div className="swiss-container py-8">
              <ul className="grid grid-cols-1 gap-6">
                {navItems.map((item, index) => (
                  <li key={item.label} className="flex items-baseline gap-4 border-b border-foreground/10 pb-4">
                    <span className="font-mono text-[11px] tracking-widest text-muted-foreground w-8">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <a
                      href={item.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="font-serif text-2xl text-foreground"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
                <li className="pt-2">
                  <a
                    href="mailto:mohammedsalahemam01@gmail.com"
                    className="font-mono text-[11px] tracking-[0.22em] uppercase text-primary"
                  >
                    Available for work →
                  </a>
                </li>
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navigation;
