import { Mail, Phone, Linkedin, Github, MapPin, Zap } from "lucide-react";
import { motion } from "framer-motion";
import { RevealOnScroll } from "./ScrollEffects";

const Contact = () => {
  return (
    <section id="contact" className="relative py-28 px-6 overflow-hidden">
      <div className="absolute inset-0 circuit-pattern opacity-10" />
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] rounded-full blur-[200px]" style={{ background: 'hsl(270 80% 65% / 0.04)' }} />
      <div className="absolute top-0 left-0 w-[500px] h-[500px] rounded-full blur-[180px]" style={{ background: 'hsl(190 95% 55% / 0.03)' }} />

      <div className="relative max-w-4xl mx-auto text-center">
        <RevealOnScroll>
          <span className="section-label">05. Contact</span>
          <h2 className="text-3xl md:text-5xl font-bold mt-2 mb-2 tracking-tight">
            Establish <span className="text-gradient">Connection</span>
          </h2>
          <p className="text-muted-foreground text-sm font-mono mb-4">// network.connect()</p>
          <p className="text-muted-foreground max-w-xl mx-auto mb-12">
            I'm currently looking for new opportunities. Whether you have a question or just want to say hi,
            my inbox is always open!
          </p>
        </RevealOnScroll>

        <RevealOnScroll delay={0.15}>
          <div className="grid sm:grid-cols-2 gap-4 mb-12">
            {[
              { href: "mailto:mohammedsalahemam01@gmail.com", icon: Mail, label: "// smtp", value: "mohammedsalahemam01@gmail.com", accent: "hsl(190 95% 55%)" },
              { href: "tel:+201154274602", icon: Phone, label: "// direct", value: "+20 115 427 4602", accent: "hsl(270 80% 65%)" },
            ].map((item, i) => (
              <motion.a
                key={i}
                href={item.href}
                whileHover={{ scale: 1.02, y: -5, boxShadow: `0 0 30px ${item.accent}12` }}
                whileTap={{ scale: 0.98 }}
                className="glass-card-hover p-6 group flex items-center gap-4 relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 right-0 h-px" style={{ background: `linear-gradient(90deg, ${item.accent}44, transparent)` }} />
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-xl" style={{ background: `radial-gradient(circle at 0% 50%, ${item.accent}08, transparent 60%)` }} />
                <motion.div
                  className="relative p-3 rounded-xl transition-all duration-500"
                  style={{ background: `${item.accent}12`, color: item.accent }}
                  whileHover={{ rotate: 15 }}
                >
                  <item.icon className="w-6 h-6" />
                </motion.div>
                <div className="relative text-left">
                  <p className="text-sm text-muted-foreground font-mono">{item.label}</p>
                  <p className="font-medium text-sm">{item.value}</p>
                </div>
              </motion.a>
            ))}
          </div>
        </RevealOnScroll>

        <RevealOnScroll delay={0.3}>
          <motion.a
            href="mailto:mohammedsalahemam01@gmail.com"
            whileHover={{ scale: 1.05, boxShadow: '0 0 50px hsl(190 95% 55% / 0.35), 0 0 100px hsl(270 80% 65% / 0.15)' }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-semibold transition-all duration-300 relative overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, hsl(190 95% 55%), hsl(270 80% 65%))',
              color: 'hsl(230 25% 5%)',
              boxShadow: '0 0 30px hsl(190 95% 55% / 0.2), 0 0 60px hsl(270 80% 65% / 0.08)',
            }}
          >
            <motion.div
              className="absolute inset-0"
              style={{ background: 'linear-gradient(90deg, transparent, hsl(0 0% 100% / 0.12), transparent)' }}
              animate={{ x: ['-100%', '200%'] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            />
            <Zap className="w-5 h-5 relative" />
            <span className="relative">Initialize Connection</span>
          </motion.a>
        </RevealOnScroll>

        <RevealOnScroll delay={0.4}>
          <div className="flex items-center justify-center gap-6 mt-12 pt-12 border-t border-border/20">
            {[
              { href: "https://www.linkedin.com/in/mohammed-01-salah", icon: Linkedin, label: "LinkedIn" },
              { href: "https://github.com/MohammedAhmed-01", icon: Github, label: "GitHub" },
            ].map((item) => (
              <motion.a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl glass-card-hover text-muted-foreground hover:text-foreground transition-colors"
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
