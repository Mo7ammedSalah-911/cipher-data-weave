import { Github, Linkedin, Mail, Phone, MapPin, ChevronDown, Download, Database, Cloud, BarChart3, ArrowRight, Radio, Server, Gauge } from "lucide-react";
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

// 3D-style data pipeline flow in hero
const HeroPipeline = () => {
  const stages = [
    { icon: Database, label: "Sources", sub: "APIs • DBs • IoT", color: "hsl(190 95% 55%)" },
    { icon: Server, label: "ETL Pipeline", sub: "Transform • Clean", color: "hsl(220 90% 60%)" },
    { icon: Cloud, label: "Warehouse", sub: "Cloud Storage", color: "hsl(270 80% 65%)" },
    { icon: BarChart3, label: "Analytics", sub: "Live Dashboards", color: "hsl(160 70% 50%)" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.2, duration: 0.8 }}
      className="mt-12"
    >
      {/* Pipeline label */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.0 }}
        className="flex items-center gap-2 mb-4"
      >
        <motion.div
          className="w-1.5 h-1.5 rounded-full"
          style={{ background: 'hsl(160 70% 50%)' }}
          animate={{ opacity: [1, 0.3, 1], scale: [1, 1.5, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
        <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-[0.2em]">Live Pipeline Status</span>
      </motion.div>

      <div className="flex flex-wrap items-center gap-1 md:gap-0">
        {stages.map((stage, i) => (
          <div key={i} className="flex items-center">
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 1.4 + i * 0.2, type: "spring", stiffness: 200 }}
              whileHover={{ 
                scale: 1.08, 
                boxShadow: `0 0 30px ${stage.color}44`,
              }}
              className="glass-card px-4 py-3 cursor-pointer group relative overflow-hidden"
              style={{ borderColor: `${stage.color}22` }}
            >
              {/* Top accent */}
              <div className="absolute top-0 left-0 right-0 h-px" style={{ background: `linear-gradient(90deg, transparent, ${stage.color}66, transparent)` }} />
              
              <div className="flex items-center gap-2.5">
                <div className="p-1.5 rounded-lg transition-colors duration-300" style={{ background: `${stage.color}15` }}>
                  <stage.icon className="w-3.5 h-3.5" style={{ color: stage.color }} />
                </div>
                <div>
                  <p className="text-xs font-medium leading-tight">{stage.label}</p>
                  <p className="text-[9px] font-mono text-muted-foreground">{stage.sub}</p>
                </div>
              </div>
            </motion.div>

            {/* Connecting arrow with data flow animation */}
            {i < stages.length - 1 && (
              <motion.div
                initial={{ scaleX: 0, opacity: 0 }}
                animate={{ scaleX: 1, opacity: 1 }}
                transition={{ delay: 1.5 + i * 0.2, duration: 0.4 }}
                className="hidden md:flex items-center w-8 lg:w-12 relative mx-1"
              >
                <div className="w-full h-px relative overflow-hidden">
                  <div className="absolute inset-0" style={{ background: `linear-gradient(90deg, ${stages[i].color}44, ${stages[i+1].color}44)` }} />
                  <motion.div
                    className="absolute top-0 h-full w-4 rounded-full"
                    style={{ background: `linear-gradient(90deg, transparent, ${stages[i].color}88, transparent)` }}
                    animate={{ x: ["-100%", "400%"] }}
                    transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.3, ease: "easeInOut" }}
                  />
                </div>
                <ArrowRight className="w-2.5 h-2.5 absolute -right-1 text-muted-foreground/30" />
              </motion.div>
            )}
          </div>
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
      {/* Layered gradient background with parallax */}
      <motion.div className="absolute inset-0" style={{ y: bgY }}>
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at 30% 20%, hsl(270 80% 65% / 0.12) 0%, transparent 50%)' }} />
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at 70% 80%, hsl(190 95% 55% / 0.08) 0%, transparent 50%)' }} />
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at 50% 50%, hsl(220 90% 60% / 0.05) 0%, transparent 60%)' }} />
      </motion.div>

      <div className="absolute inset-0 grid-pattern opacity-30" />

      {/* Animated orbs */}
      <motion.div
        className="absolute top-1/4 left-1/6 w-[400px] h-[400px] rounded-full blur-[100px]"
        style={{ background: 'hsl(270 80% 65% / 0.07)' }}
        animate={{ scale: [1, 1.4, 1], x: [0, 30, 0], y: [0, -20, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-1/3 right-1/6 w-[350px] h-[350px] rounded-full blur-[100px]"
        style={{ background: 'hsl(190 95% 55% / 0.06)' }}
        animate={{ scale: [1.2, 1, 1.2], x: [0, -20, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div style={{ opacity }} className="relative z-10 px-6 max-w-6xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text content */}
          <div className="text-center lg:text-left order-2 lg:order-1">
            {/* Status indicator */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-8"
              style={{ borderColor: 'hsl(160 70% 50% / 0.2)' }}
            >
              <motion.span
                className="w-2 h-2 rounded-full"
                style={{ background: 'hsl(160 70% 50%)' }}
                animate={{ opacity: [1, 0.3, 1], scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <span className="text-[11px] text-muted-foreground font-mono">System Online • Open to Opportunities</span>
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
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mb-2"
            >
              <p className="text-xl md:text-2xl text-muted-foreground font-mono">
                <span className="text-primary">&lt;</span>
                <TypeWriter text="Data Engineer" delay={0.8} />
                <span className="text-primary"> /&gt;</span>
              </p>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-sm text-muted-foreground/70 mb-6 font-mono"
            >
              Architecting scalable pipelines &amp; real-time data systems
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
                  whileHover={{ scale: 1.15, y: -3 }}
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
                className="group inline-flex items-center gap-2 px-8 py-4 rounded-xl font-semibold transition-all duration-300 relative overflow-hidden"
                style={{
                  background: 'linear-gradient(135deg, hsl(190 95% 55%), hsl(270 80% 65%))',
                  color: 'hsl(230 25% 5%)',
                  boxShadow: '0 0 30px hsl(190 95% 55% / 0.25), 0 0 60px hsl(270 80% 65% / 0.1)',
                }}
                whileHover={{ scale: 1.05, boxShadow: '0 0 50px hsl(190 95% 55% / 0.4), 0 0 100px hsl(270 80% 65% / 0.2)' }}
                whileTap={{ scale: 0.95 }}
              >
                {/* Shimmer effect */}
                <motion.div
                  className="absolute inset-0"
                  style={{ background: 'linear-gradient(90deg, transparent, hsl(0 0% 100% / 0.15), transparent)' }}
                  animate={{ x: ['-100%', '200%'] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                />
                <span className="relative">Explore My Work</span>
                <ChevronDown className="w-4 h-4 relative animate-bounce" />
              </motion.a>

              <motion.a
                href="/Mohammed_Salah_Data_Engineer.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-semibold glass-card transition-all duration-300"
                style={{ borderColor: 'hsl(190 95% 55% / 0.25)' }}
                whileHover={{ scale: 1.05, borderColor: 'hsl(190 95% 55% / 0.5)', boxShadow: '0 0 25px hsl(190 95% 55% / 0.15)' }}
                whileTap={{ scale: 0.95 }}
              >
                <Download className="w-4 h-4 text-primary" />
                <span className="text-primary">Download CV</span>
              </motion.a>
            </motion.div>

            {/* Pipeline flow */}
            <HeroPipeline />
          </div>

          {/* Profile photo with 3D-ish depth layers */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotateY: -15 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="order-1 lg:order-2 flex justify-center"
            style={{ perspective: 1000 }}
          >
            <div className="relative" style={{ transformStyle: 'preserve-3d' }}>
              {/* Depth layer - back ring */}
              <motion.div
                className="absolute inset-[-30px] rounded-full border border-dashed"
                style={{ borderColor: 'hsl(270 80% 65% / 0.15)', transform: 'translateZ(-30px)' }}
                animate={{ rotate: 360 }}
                transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
              />
              <motion.div
                className="absolute inset-[-50px] rounded-full border"
                style={{ borderColor: 'hsl(190 95% 55% / 0.08)', transform: 'translateZ(-50px)' }}
                animate={{ rotate: -360 }}
                transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
              />

              {/* Data orbit dots */}
              {[0, 72, 144, 216, 288].map((deg, i) => (
                <motion.div
                  key={deg}
                  className="absolute top-1/2 left-1/2 w-full h-full"
                  style={{ transform: 'translateZ(-10px)' }}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 15 + i * 3, repeat: Infinity, ease: "linear" }}
                >
                  <motion.div
                    className="absolute w-2 h-2 rounded-full"
                    style={{
                      top: `${50 + 55 * Math.sin(deg * Math.PI / 180)}%`,
                      left: `${50 + 55 * Math.cos(deg * Math.PI / 180)}%`,
                      background: i % 2 === 0 ? 'hsl(190 95% 55%)' : 'hsl(270 80% 65%)',
                      boxShadow: `0 0 12px ${i % 2 === 0 ? 'hsl(190 95% 55% / 0.6)' : 'hsl(270 80% 65% / 0.6)'}`,
                    }}
                    animate={{ scale: [1, 1.5, 1], opacity: [0.6, 1, 0.6] }}
                    transition={{ duration: 2 + i * 0.5, repeat: Infinity }}
                  />
                </motion.div>
              ))}

              {/* Glow */}
              <div
                className="absolute inset-[-15px] rounded-full blur-3xl"
                style={{ background: 'linear-gradient(135deg, hsl(190 95% 55% / 0.15), hsl(270 80% 65% / 0.12))' }}
              />

              {/* Photo */}
              <motion.div
                className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden"
                style={{
                  border: '2px solid hsl(190 95% 55% / 0.25)',
                  boxShadow: '0 0 40px hsl(190 95% 55% / 0.12), 0 0 80px hsl(270 80% 65% / 0.08), inset 0 0 40px hsl(230 25% 5% / 0.3)',
                }}
                whileHover={{ scale: 1.03, boxShadow: '0 0 60px hsl(190 95% 55% / 0.2), 0 0 120px hsl(270 80% 65% / 0.12)' }}
                transition={{ duration: 0.4 }}
              >
                <img src={mohammedPhoto} alt="Mohammed Salah - Data Engineer" className="w-full h-full object-cover" />
              </motion.div>

              {/* Floating badge */}
              <motion.div
                className="absolute -bottom-3 -right-3 px-4 py-2 glass-card rounded-full"
                style={{ borderColor: 'hsl(270 80% 65% / 0.3)', boxShadow: '0 0 20px hsl(270 80% 65% / 0.12)' }}
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                <span className="text-sm font-mono text-gradient">Data Engineer</span>
              </motion.div>

              {/* Status indicator */}
              <motion.div
                className="absolute -top-1 -left-1 px-3 py-1.5 glass-card rounded-full"
                style={{ borderColor: 'hsl(160 70% 50% / 0.3)' }}
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              >
                <div className="flex items-center gap-1.5">
                  <Gauge className="w-3 h-3" style={{ color: 'hsl(160 70% 50%)' }} />
                  <span className="text-[10px] font-mono" style={{ color: 'hsl(160 70% 50%)' }}>Active</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground/50 font-mono">Scroll</span>
        <motion.div
          className="w-px h-10"
          style={{ background: 'linear-gradient(180deg, hsl(190 95% 55% / 0.5), hsl(270 80% 65% / 0))' }}
          animate={{ scaleY: [1, 0.3, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </motion.div>
    </section>
  );
};

export default Hero;
