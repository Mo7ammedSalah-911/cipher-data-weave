import { Github, Linkedin, Mail, Phone, MapPin, ChevronDown, Download, Database, Cloud, BarChart3, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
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

// Animated background network
const NetworkBackground = () => {
  const nodes = Array.from({ length: 25 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 3 + 1.5,
    duration: Math.random() * 10 + 8,
    delay: Math.random() * 5,
  }));

  const lines = Array.from({ length: 12 }, (_, i) => ({
    x1: nodes[i % nodes.length].x,
    y1: nodes[i % nodes.length].y,
    x2: nodes[(i * 3 + 5) % nodes.length].x,
    y2: nodes[(i * 3 + 5) % nodes.length].y,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <svg className="absolute inset-0 w-full h-full">
        {lines.map((line, i) => (
          <motion.line
            key={i}
            x1={`${line.x1}%`} y1={`${line.y1}%`}
            x2={`${line.x2}%`} y2={`${line.y2}%`}
            stroke="url(#lineGrad)"
            strokeWidth="0.5"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: [0, 0.2, 0] }}
            transition={{ duration: 6 + i * 0.5, repeat: Infinity, delay: i * 0.8, ease: "easeInOut" }}
          />
        ))}
        <defs>
          <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="hsl(190 95% 55%)" stopOpacity="0.4" />
            <stop offset="100%" stopColor="hsl(270 80% 65%)" stopOpacity="0.2" />
          </linearGradient>
        </defs>
      </svg>
      {nodes.map((node) => (
        <motion.div
          key={node.id}
          className="absolute rounded-full"
          style={{
            left: `${node.x}%`,
            top: `${node.y}%`,
            width: node.size,
            height: node.size,
            background: node.id % 3 === 0 
              ? 'hsl(270 80% 65% / 0.6)' 
              : 'hsl(190 95% 55% / 0.5)',
            boxShadow: node.id % 3 === 0
              ? '0 0 8px hsl(270 80% 65% / 0.4)'
              : '0 0 8px hsl(190 95% 55% / 0.3)',
          }}
          animate={{
            y: [0, -20, 10, -15, 0],
            x: [0, 10, -8, 5, 0],
            opacity: [0.3, 0.7, 0.3],
          }}
          transition={{ duration: node.duration, repeat: Infinity, ease: "easeInOut", delay: node.delay }}
        />
      ))}
    </div>
  );
};

// Data pipeline flow visualization
const PipelineFlow = () => {
  const stages = [
    { icon: Database, label: "Sources", color: "hsl(190 95% 55%)" },
    { icon: ArrowRight, label: "", color: "" },
    { icon: Cloud, label: "Warehouse", color: "hsl(270 80% 65%)" },
    { icon: ArrowRight, label: "", color: "" },
    { icon: BarChart3, label: "Analytics", color: "hsl(220 90% 60%)" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 1.2 }}
      className="flex items-center justify-center gap-2 mt-10"
    >
      {stages.map((stage, i) => (
        stage.label ? (
          <motion.div
            key={i}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 1.4 + i * 0.2, type: "spring", stiffness: 200 }}
            className="flex flex-col items-center gap-2"
          >
            <motion.div
              className="p-3 rounded-xl glass-card border"
              style={{ borderColor: `${stage.color}33`, boxShadow: `0 0 20px ${stage.color}22` }}
              whileHover={{ scale: 1.1, boxShadow: `0 0 30px ${stage.color}44` }}
              transition={{ duration: 0.3 }}
            >
              <stage.icon className="w-5 h-5" style={{ color: stage.color }} />
            </motion.div>
            <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest">{stage.label}</span>
          </motion.div>
        ) : (
          <motion.div
            key={i}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 1.4 + i * 0.2, duration: 0.4 }}
            className="w-8 md:w-12 h-px relative"
          >
            <div className="absolute inset-0 data-flow-line h-px" />
          </motion.div>
        )
      ))}
    </motion.div>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Ambient gradient background */}
      <div className="absolute inset-0" style={{ background: 'var(--gradient-hero)' }} />
      <div className="absolute inset-0 grid-pattern opacity-40" />
      
      <NetworkBackground />

      {/* Large glowing orbs */}
      <motion.div
        className="absolute top-1/3 left-1/5 w-[500px] h-[500px] rounded-full blur-[120px]"
        style={{ background: 'hsl(270 80% 65% / 0.08)' }}
        animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-1/4 right-1/5 w-[400px] h-[400px] rounded-full blur-[100px]"
        style={{ background: 'hsl(190 95% 55% / 0.06)' }}
        animate={{ scale: [1.2, 1, 1.2], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative z-10 px-6 max-w-6xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text content */}
          <div className="text-center lg:text-left order-2 lg:order-1">
            {/* Status badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border-primary/20 mb-8"
            >
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span className="text-sm text-muted-foreground font-mono">Open to opportunities</span>
            </motion.div>

            {/* Name */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-5xl md:text-7xl font-bold mb-4 tracking-tight"
            >
              Mohammed{" "}
              <span className="text-gradient">Salah</span>
            </motion.h1>

            {/* Title */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-xl md:text-2xl text-muted-foreground mb-2 font-mono"
            >
              <span className="text-primary">&lt;</span>
              <TypeWriter text="Data Engineer" delay={0.8} />
              <span className="text-primary"> /&gt;</span>
            </motion.p>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-sm text-muted-foreground mb-6 font-mono"
            >
              Building scalable pipelines &amp; data architectures
            </motion.p>

            {/* Location */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex items-center justify-center lg:justify-start gap-2 text-muted-foreground mb-8"
            >
              <MapPin className="w-4 h-4 text-accent" />
              <span className="text-sm">Giza, Egypt</span>
            </motion.div>

            {/* Social links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex items-center justify-center lg:justify-start gap-3 mb-8"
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
                  className="p-3 rounded-xl glass-card-hover"
                  aria-label={item.label}
                  whileHover={{ scale: 1.1, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <item.icon className="w-5 h-5 text-foreground" />
                </motion.a>
              ))}
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-4"
            >
              <motion.a
                href="#about"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-semibold transition-all duration-300"
                style={{
                  background: 'linear-gradient(135deg, hsl(190 95% 55%), hsl(270 80% 65%))',
                  color: 'hsl(230 25% 5%)',
                  boxShadow: '0 0 30px hsl(190 95% 55% / 0.3), 0 0 60px hsl(270 80% 65% / 0.15)',
                }}
                whileHover={{ scale: 1.05, boxShadow: '0 0 40px hsl(190 95% 55% / 0.5), 0 0 80px hsl(270 80% 65% / 0.25)' }}
                whileTap={{ scale: 0.95 }}
              >
                Explore My Work
                <ChevronDown className="w-4 h-4 animate-bounce" />
              </motion.a>

              <motion.a
                href="/Mohammed_Salah_Data_Engineer.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border font-semibold transition-all duration-300 glass-card"
                style={{ borderColor: 'hsl(190 95% 55% / 0.3)' }}
                whileHover={{ scale: 1.05, borderColor: 'hsl(190 95% 55% / 0.6)' }}
                whileTap={{ scale: 0.95 }}
              >
                <Download className="w-4 h-4 text-primary" />
                <span className="text-primary">Download CV</span>
              </motion.a>
            </motion.div>

            {/* Pipeline flow visualization */}
            <PipelineFlow />
          </div>

          {/* Profile photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="order-1 lg:order-2 flex justify-center"
          >
            <div className="relative">
              {/* Rotating ring */}
              <motion.div
                className="absolute inset-[-20px] rounded-full border border-dashed"
                style={{ borderColor: 'hsl(270 80% 65% / 0.2)' }}
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              />
              <motion.div
                className="absolute inset-[-40px] rounded-full border border-dashed"
                style={{ borderColor: 'hsl(190 95% 55% / 0.1)' }}
                animate={{ rotate: -360 }}
                transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
              />

              {/* Glow */}
              <div
                className="absolute inset-[-10px] rounded-full blur-2xl"
                style={{ background: 'linear-gradient(135deg, hsl(190 95% 55% / 0.2), hsl(270 80% 65% / 0.15))' }}
              />

              {/* Photo */}
              <motion.div
                className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-2"
                style={{
                  borderColor: 'hsl(190 95% 55% / 0.3)',
                  boxShadow: '0 0 40px hsl(190 95% 55% / 0.15), 0 0 80px hsl(270 80% 65% / 0.1)',
                }}
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.3 }}
              >
                <img src={mohammedPhoto} alt="Mohammed Salah - Data Engineer" className="w-full h-full object-cover" />
              </motion.div>

              {/* Floating badge */}
              <motion.div
                className="absolute -bottom-3 -right-3 px-4 py-2 glass-card rounded-full"
                style={{ borderColor: 'hsl(270 80% 65% / 0.3)', boxShadow: '0 0 20px hsl(270 80% 65% / 0.15)' }}
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                <span className="text-sm font-mono text-gradient">Data Engineer</span>
              </motion.div>

              {/* Orbiting dots */}
              {[0, 120, 240].map((deg) => (
                <motion.div
                  key={deg}
                  className="absolute w-2 h-2 rounded-full"
                  style={{
                    top: '50%', left: '50%',
                    background: deg === 0 ? 'hsl(190 95% 55%)' : deg === 120 ? 'hsl(270 80% 65%)' : 'hsl(220 90% 60%)',
                    boxShadow: `0 0 10px ${deg === 0 ? 'hsl(190 95% 55% / 0.6)' : deg === 120 ? 'hsl(270 80% 65% / 0.6)' : 'hsl(220 90% 60% / 0.6)'}`,
                  }}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 12, repeat: Infinity, ease: "linear", delay: deg / 360 * 12 }}
                  initial={{ rotate: deg, x: -4, y: -4 }}
                >
                  <motion.div
                    style={{ position: 'absolute', top: -160 + (deg === 120 ? -10 : deg === 240 ? 10 : 0), left: -4 }}
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground font-mono">Scroll</span>
        <motion.div
          className="w-px h-10"
          style={{ background: 'linear-gradient(180deg, hsl(190 95% 55%), hsl(270 80% 65% / 0))' }}
          animate={{ scaleY: [1, 0.4, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </motion.div>
    </section>
  );
};

export default Hero;
