import { Mail, Phone, Linkedin, Github, MapPin, Zap } from "lucide-react";
import { motion } from "framer-motion";
import { RevealOnScroll } from "./ScrollEffects";

const Contact = () => {
  return (
    <section id="contact" className="relative py-24 px-6 overflow-hidden">
      <div className="absolute inset-0 circuit-pattern opacity-10" />

      <div className="relative max-w-3xl mx-auto text-center">
        <RevealOnScroll>
          <span className="section-label">07. Contact</span>
          <h2 className="text-3xl md:text-5xl font-bold mt-2 mb-2 tracking-tight">
            Establish <span className="text-gradient">Connection</span>
          </h2>
          <p className="text-muted-foreground text-sm font-mono mb-4">// network.connect()</p>
          <p className="text-muted-foreground max-w-xl mx-auto mb-10 text-sm sm:text-base">
            Looking for a Data Engineer or Data Analyst to build pipelines, design dashboards, or deliver insights?
            Let's connect — I'm open to new opportunities and collaborations.
          </p>
        </RevealOnScroll>

        <RevealOnScroll delay={0.15}>
          <div className="grid sm:grid-cols-2 gap-4 mb-10">
            {[
              { href: "mailto:mohammedsalahemam01@gmail.com", icon: Mail, label: "// smtp", value: "mohammedsalahemam01@gmail.com", accent: "cyan" },
              { href: "tel:+201154274602", icon: Phone, label: "// direct", value: "+20 115 427 4602", accent: "purple" },
            ].map((item, i) => (
              <motion.a
                key={i}
                href={item.href}
                whileHover={{ y: -4, boxShadow: `0 0 30px hsl(var(--${item.accent}) / 0.1)` }}
                whileTap={{ scale: 0.98 }}
                className="glass-card-hover p-5 group flex items-center gap-4 relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 right-0 h-px" style={{ background: `linear-gradient(90deg, hsl(var(--${item.accent}) / 0.4), transparent)` }} />
                <motion.div
                  className="relative p-2.5 rounded-xl shrink-0"
                  style={{ background: `hsl(var(--${item.accent}) / 0.1)`, color: `hsl(var(--${item.accent}))` }}
                >
                  <item.icon className="w-5 h-5" />
                </motion.div>
                <div className="relative text-left min-w-0">
                  <p className="text-sm text-muted-foreground font-mono">{item.label}</p>
                  <p className="font-medium text-sm truncate">{item.value}</p>
                </div>
              </motion.a>
            ))}
          </div>
        </RevealOnScroll>

        <RevealOnScroll delay={0.3}>
          <motion.a
            href="mailto:mohammedsalahemam01@gmail.com"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all duration-300 relative overflow-hidden text-sm text-primary-foreground"
            style={{
              background: "var(--gradient-primary)",
              boxShadow: "0 0 30px hsl(var(--cyan) / 0.15), 0 0 60px hsl(var(--purple) / 0.06)",
            }}
          >
            <motion.div
              className="absolute inset-0"
              style={{ background: "linear-gradient(90deg, transparent, hsl(0 0% 100% / 0.12), transparent)" }}
              animate={{ x: ["-100%", "200%"] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            />
            <Zap className="w-4 h-4 relative" />
            <span className="relative">Initialize Connection</span>
          </motion.a>
        </RevealOnScroll>

        <RevealOnScroll delay={0.4}>
          <div className="flex items-center justify-center gap-4 sm:gap-6 mt-10 pt-10 border-t border-border/20">
            {[
              { href: "https://www.linkedin.com/in/mohammed-01-salah", icon: Linkedin, label: "LinkedIn" },
              { href: "https://github.com/MohammedAhmed-01", icon: Github, label: "GitHub" },
            ].map((item) => (
              <motion.a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl glass-card-hover text-muted-foreground hover:text-foreground transition-colors"
                aria-label={item.label}
                whileHover={{ scale: 1.15, y: -3 }}
                whileTap={{ scale: 0.9 }}
              >
                <item.icon className="w-5 h-5" />
              </motion.a>
            ))}
            <div className="flex items-center gap-2 text-sm text-muted-foreground font-mono">
              <MapPin className="w-4 h-4 text-accent" />
              <span>Giza, Egypt</span>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
};

export default Contact;
