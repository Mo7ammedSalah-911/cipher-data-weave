import { Github, Linkedin, Mail, Phone, MapPin, ChevronDown, Download, Database, Cloud, BarChart3, Server, Gauge } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import mohammedPhoto from "@/assets/mohammed-photo.jpeg";

const TypeWriter = ({ text, delay = 0 }: { text: string; delay?: number }) => (
  <span className="inline-flex">
    {text.split("").map((char, i) => (
      <motion.span
        key={i}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.05, delay: delay + i * 0.08 }}
      >
        {char === " " ? "\u00A0" : char}
      </motion.span>
    ))}
    <motion.span
      className="inline-block w-[2px] h-[1em] bg-primary ml-1 align-middle"
      animate={{ opacity: [1, 0, 1] }}
      transition={{ duration: 0.8, repeat: Infinity, repeatType: "reverse" }}
    />
  </span>
);

const HeroPipeline = () => {
  const stages = [
    { icon: Database, label: "Sources", sub: "APIs • DBs • IoT", accent: "cyan" },
    { icon: Server, label: "ETL Pipeline", sub: "Transform • Clean", accent: "blue" },
    { icon: Cloud, label: "Warehouse", sub: "Cloud Storage", accent: "purple" },
    { icon: BarChart3, label: "Analytics", sub: "Live Dashboards", accent: "green" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.2, duration: 0.8 }}
      className="mt-8"
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.0 }}
        className="flex items-center gap-2 mb-3"
      >
        <motion.div
          className="w-1.5 h-1.5 rounded-full"
          style={{ background: "hsl(var(--green))" }}
          animate={{ opacity: [1, 0.3, 1], scale: [1, 1.5, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
        <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-[0.2em]">
          Live Pipeline Status
        </span>
      </motion.div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
        {stages.map((stage, i) => (
          <motion.div
            key={i}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 1.4 + i * 0.15, type: "spring", stiffness: 200 }}
            whileHover={{ scale: 1.05 }}
            className="glass-card px-3 py-2.5 cursor-pointer group relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 right-0 h-px" style={{ background: `linear-gradient(90deg, transparent, hsl(var(--${stage.accent}) / 0.5), transparent)` }} />
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg shrink-0" style={{ background: `hsl(var(--${stage.accent}) / 0.12)` }}>
                <stage.icon className="w-3 h-3" style={{ color: `hsl(var(--${stage.accent}))` }} />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-medium leading-tight truncate">{stage.label}</p>
                <p className="text-[9px] font-mono text-muted-foreground truncate">{stage.sub}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

const Hero = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <motion.div className="absolute inset-0" style={{ y: bgY }}>
        <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at 30% 20%, hsl(var(--purple) / 0.1) 0%, transparent 50%)" }} />
        <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at 70% 80%, hsl(var(--cyan) / 0.07) 0%, transparent 50%)" }} />
      </motion.div>

      <div className="absolute inset-0 grid-pattern opacity-30" />

      <motion.div
        className="absolute top-1/4 left-0 w-[300px] h-[300px] md:w-[400px] md:h-[400px] rounded-full blur-[100px] pointer-events-none"
        style={{ background: "hsl(var(--purple) / 0.06)" }}
        animate={{ scale: [1, 1.3, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-1/3 right-0 w-[250px] h-[250px] md:w-[350px] md:h-[350px] rounded-full blur-[100px] pointer-events-none"
        style={{ background: "hsl(var(--cyan) / 0.05)" }}
        animate={{ scale: [1.2, 1, 1.2] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div style={{ opacity }} className="relative z-10 px-6 pt-20 pb-16 max-w-6xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div className="text-center lg:text-left order-2 lg:order-1">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-7xl font-bold mb-3 tracking-tight"
            >
              Mohammed{" "}
              <span className="text-gradient">Salah</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mb-2"
            >
              <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground font-mono">
                <span className="text-primary">&lt;</span>
                <TypeWriter text="Data Engineer & Data Analyst" delay={0.8} />
                <span className="text-primary"> /&gt;</span>
              </p>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-sm text-muted-foreground/80 mb-6 max-w-md leading-relaxed"
            >
              I design pipelines and analytics that turn raw, messy data into decisions companies can actually act on.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex items-center justify-center lg:justify-start gap-2 text-muted-foreground mb-6"
            >
              <MapPin className="w-4 h-4 text-accent" />
              <span className="text-sm">Giza, Egypt</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex items-center justify-center lg:justify-start gap-3 mb-6"
            >
              {[
                { href: "mailto:mohammedsalahemam01@gmail.com", icon: Mail, label: "Email" },
                { href: "tel:+201154274602", icon: Phone, label: "Phone" },
                { href: "https://www.linkedin.com/in/mohammed-01-salah", icon: Linkedin, label: "LinkedIn" },
                { href: "https://github.com/MohammedAhmed-01", icon: Github, label: "GitHub" },
              ].map((item) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="p-2.5 rounded-xl glass-card-hover"
                  aria-label={item.label}
                  whileHover={{ scale: 1.15, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <item.icon className="w-4 h-4 text-foreground" />
                </motion.a>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3"
            >
              <motion.a
                href="#about"
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all duration-300 relative overflow-hidden text-sm text-primary-foreground"
                style={{
                  background: "var(--gradient-primary)",
                  boxShadow: "0 0 30px hsl(var(--cyan) / 0.2), 0 0 60px hsl(var(--purple) / 0.08)",
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <motion.div
                  className="absolute inset-0"
                  style={{ background: "linear-gradient(90deg, transparent, hsl(0 0% 100% / 0.15), transparent)" }}
                  animate={{ x: ["-100%", "200%"] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                />
                <span className="relative">Explore My Work</span>
                <ChevronDown className="w-4 h-4 relative" />
              </motion.a>

              <motion.a
                href="/Mohammed_Salah_Data_Engineer.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold glass-card transition-all duration-300 text-sm"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Download className="w-4 h-4 text-primary" />
                <span className="text-primary">Download CV</span>
              </motion.a>
            </motion.div>

            <HeroPipeline />
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="order-1 lg:order-2 flex justify-center"
          >
            <div className="relative">
              <motion.div
                className="absolute inset-[-24px] rounded-full border border-dashed"
                style={{ borderColor: "hsl(var(--purple) / 0.15)" }}
                animate={{ rotate: 360 }}
                transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
              />
              <motion.div
                className="absolute inset-[-40px] rounded-full border"
                style={{ borderColor: "hsl(var(--cyan) / 0.08)" }}
                animate={{ rotate: -360 }}
                transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
              />

              {[0, 72, 144, 216, 288].map((deg, i) => (
                <motion.div
                  key={deg}
                  className="absolute top-1/2 left-1/2 w-full h-full pointer-events-none"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 15 + i * 3, repeat: Infinity, ease: "linear" }}
                >
                  <motion.div
                    className="absolute w-1.5 h-1.5 rounded-full"
                    style={{
                      top: `${50 + 52 * Math.sin((deg * Math.PI) / 180)}%`,
                      left: `${50 + 52 * Math.cos((deg * Math.PI) / 180)}%`,
                      background: i % 2 === 0 ? "hsl(var(--cyan))" : "hsl(var(--purple))",
                      boxShadow: `0 0 10px ${i % 2 === 0 ? "hsl(var(--cyan) / 0.5)" : "hsl(var(--purple) / 0.5)"}`,
                    }}
                    animate={{ scale: [1, 1.4, 1], opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 2 + i * 0.5, repeat: Infinity }}
                  />
                </motion.div>
              ))}

              <div
                className="absolute inset-[-12px] rounded-full blur-3xl pointer-events-none"
                style={{ background: "linear-gradient(135deg, hsl(var(--cyan) / 0.1), hsl(var(--purple) / 0.08))" }}
              />

              <motion.div
                className="relative w-48 h-48 sm:w-56 sm:h-56 md:w-72 md:h-72 rounded-full overflow-hidden"
                style={{
                  border: "2px solid hsl(var(--cyan) / 0.25)",
                  boxShadow: "0 0 40px hsl(var(--cyan) / 0.1), 0 0 80px hsl(var(--purple) / 0.06)",
                }}
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.4 }}
              >
                <img src={mohammedPhoto} alt="Mohammed Salah - Data Engineer" className="w-full h-full object-cover" />
              </motion.div>

              <motion.div
                className="absolute -bottom-2 -right-2 px-3 py-1.5 glass-card rounded-full"
                style={{ borderColor: "hsl(var(--purple) / 0.3)", boxShadow: "0 0 20px hsl(var(--purple) / 0.1)" }}
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                <span className="text-xs font-mono text-gradient">Data Engineer & Analyst</span>
              </motion.div>

              <motion.div
                className="absolute -top-1 -left-1 px-2.5 py-1 glass-card rounded-full"
                style={{ borderColor: "hsl(var(--green) / 0.3)" }}
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              >
                <div className="flex items-center gap-1.5">
                  <Gauge className="w-3 h-3" style={{ color: "hsl(var(--green))" }} />
                  <span className="text-[10px] font-mono" style={{ color: "hsl(var(--green))" }}>Active</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground/50 font-mono">Scroll</span>
        <motion.div
          className="w-px h-8"
          style={{ background: "linear-gradient(180deg, hsl(var(--cyan) / 0.5), hsl(var(--purple) / 0))" }}
          animate={{ scaleY: [1, 0.3, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </motion.div>
    </section>
  );
};

export default Hero;
