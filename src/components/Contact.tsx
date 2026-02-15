import { Mail, Phone, Linkedin, Github, MapPin, Zap } from "lucide-react";
import { motion } from "framer-motion";

const Contact = () => {
  return (
    <section id="contact" className="relative py-28 px-6 overflow-hidden">
      <div className="absolute inset-0 circuit-pattern opacity-15" />
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] rounded-full blur-[180px]" style={{ background: 'hsl(270 80% 65% / 0.05)' }} />

      <div className="relative max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-label">05. Contact</span>
          <h2 className="text-3xl md:text-5xl font-bold mt-2 mb-2 tracking-tight">
            Establish <span className="text-gradient">Connection</span>
          </h2>
          <p className="text-muted-foreground text-sm font-mono mb-4">// network.connect()</p>
          <p className="text-muted-foreground max-w-xl mx-auto mb-12">
            I'm currently looking for new opportunities. Whether you have a question or just want to say hi,
            my inbox is always open!
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="grid sm:grid-cols-2 gap-4 mb-12"
        >
          {[
            { href: "mailto:mohammedsalahemam01@gmail.com", icon: Mail, label: "// smtp", value: "mohammedsalahemam01@gmail.com", accent: "hsl(190 95% 55%)" },
            { href: "tel:+201154274602", icon: Phone, label: "// direct", value: "+20 115 427 4602", accent: "hsl(270 80% 65%)" },
          ].map((item, i) => (
            <motion.a
              key={i}
              href={item.href}
              whileHover={{ scale: 1.02, y: -5 }}
              whileTap={{ scale: 0.98 }}
              className="glass-card-hover p-6 group flex items-center gap-4 relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 right-0 h-px" style={{ background: `linear-gradient(90deg, ${item.accent}55, transparent)` }} />
              <motion.div
                className="p-3 rounded-xl transition-all duration-500"
                style={{ background: `${item.accent}15`, color: item.accent }}
                whileHover={{ rotate: 15 }}
              >
                <item.icon className="w-6 h-6" />
              </motion.div>
              <div className="text-left">
                <p className="text-sm text-muted-foreground font-mono">{item.label}</p>
                <p className="font-medium text-sm">{item.value}</p>
              </div>
            </motion.a>
          ))}
        </motion.div>

        <motion.a
          href="mailto:mohammedsalahemam01@gmail.com"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          whileHover={{ scale: 1.05, boxShadow: '0 0 40px hsl(190 95% 55% / 0.4), 0 0 80px hsl(270 80% 65% / 0.2)' }}
          whileTap={{ scale: 0.95 }}
          className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-semibold transition-all duration-300"
          style={{
            background: 'linear-gradient(135deg, hsl(190 95% 55%), hsl(270 80% 65%))',
            color: 'hsl(230 25% 5%)',
            boxShadow: '0 0 30px hsl(190 95% 55% / 0.25), 0 0 60px hsl(270 80% 65% / 0.1)',
          }}
        >
          <Zap className="w-5 h-5" />
          Initialize Connection
        </motion.a>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="flex items-center justify-center gap-6 mt-12 pt-12 border-t border-border/30"
        >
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
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
