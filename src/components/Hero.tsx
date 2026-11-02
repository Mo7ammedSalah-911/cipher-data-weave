import { useRef } from "react";
import { Github, Linkedin, Mail, Phone, ArrowDownRight, ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import mohammedPhoto from "@/assets/mohammed-photo.jpeg";
import { Magnetic } from "./Interactions";
import ToolMarquee from "./ToolMarquee";

const ease = [0.16, 1, 0.3, 1] as const;

const rise = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease },
});

const stages = [
  { id: "01", label: "Sources", sub: "APIs · DBs · IoT" },
  { id: "02", label: "ETL Pipeline", sub: "Transform · Clean" },
  { id: "03", label: "Warehouse", sub: "Cloud Storage" },
  { id: "04", label: "Analytics", sub: "Live Dashboards" },
];

const socials = [
  { href: "mailto:mohammedsalahemam01@gmail.com", icon: Mail, label: "Email" },
  { href: "tel:+201121074460", icon: Phone, label: "Phone" },
  { href: "https://www.linkedin.com/in/mohammed-01-salah", icon: Linkedin, label: "LinkedIn" },
  { href: "https://github.com/MohammedAhmed-01", icon: Github, label: "GitHub" },
];

const Hero = () => {
  const reduce = useReducedMotion();
  const stageRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start start", "end start"],
  });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 90]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.9], [1, reduce ? 1 : 0.3]);
  return (
    <section ref={stageRef} className="hero-stage relative pt-28 pb-0 lg:pt-36 overflow-hidden">
      <div className="hero-signal-field" aria-hidden="true">
        <span className="signal-coordinate signal-coordinate-a">DATA / 01</span>
        <span className="signal-coordinate signal-coordinate-b">29.9870 N / 31.2118 E</span>
        <span className="signal-coordinate signal-coordinate-c">PIPELINE STATUS — LIVE</span>
      </div>

      {/* faint column rules — information architecture texture */}
      <div className="pointer-events-none absolute inset-0 hidden lg:block">
        <div className="shell h-full">
          <div className="column-rules h-full w-full" />
        </div>
      </div>

      <motion.div className="shell relative" style={{ y: contentY, opacity: contentOpacity }}>
        {/* top meta strip */}
        <motion.div
          {...rise(0)}
          className="flex flex-wrap items-center justify-between gap-3 pb-6 rule-b"
        >
          <span className="label">Portfolio — 2026 / Giza, Egypt</span>
          <span className="label flex items-center gap-2">
            <span className="relative flex w-1.5 h-1.5">
              <span className="absolute inset-0 bg-primary animate-pulse-ring" />
              <span className="relative w-1.5 h-1.5 bg-primary" />
            </span>
            Open to opportunities
          </span>
        </motion.div>


        {/* headline block — asymmetric 8/4 */}
        <div className="grid lg:grid-cols-12 gap-y-10 lg:gap-x-10 pt-10 lg:pt-16">
          <div className="lg:col-span-8">
            <motion.p {...rise(0.05)} className="label mb-6">
              Data Engineer &amp; Data Analyst
            </motion.p>

            <h1 className="display-xl text-[clamp(3rem,11vw,8.5rem)]" aria-label="Mohammed Salah">
              {/* first name — letters rise in sequence, masked line */}
              <span className="block overflow-hidden pb-[0.08em] -mb-[0.08em]" aria-hidden="true">
                {"Mohammed".split("").map((ch, i) => (
                  <motion.span
                    key={i}
                    className="inline-block will-change-transform"
                    initial={{ y: "115%" }}
                    animate={{ y: "0%" }}
                    transition={{
                      duration: reduce ? 0 : 0.9,
                      delay: reduce ? 0 : 0.12 + i * 0.048,
                      ease,
                    }}
                  >
                    {ch}
                  </motion.span>
                ))}
              </span>
              {/* surname — gradient wipe reveal, then a one-time light pass */}
              <span className="block pl-[8%] lg:pl-[14%]" aria-hidden="true">
                <motion.span
                  className="name-shine italic-accent text-signal inline-block pr-[0.14em]"
                  initial={{ clipPath: "inset(-2% 102% -2% 0)" }}
                  animate={{ clipPath: "inset(-2% -4% -2% 0)" }}
                  transition={{ duration: reduce ? 0 : 1.15, delay: reduce ? 0 : 0.62, ease }}
                >
                  Salah
                </motion.span>
              </span>
            </h1>

            <motion.div {...rise(0.32)} className="mt-10 grid sm:grid-cols-12 gap-6 items-start">
              <p className="sm:col-span-7 text-base sm:text-lg leading-relaxed text-muted-foreground max-w-xl text-pretty">
                Building scalable data pipelines &amp; delivering data-driven insights — from ingestion
                and modelling to the dashboards decisions actually get made on.
              </p>
              <div className="sm:col-span-5 sm:pt-1">
                <div className="label mb-2">Based in</div>
                <div className="text-sm">Giza, Egypt</div>
                <div className="label mb-2 mt-5">Status</div>
                <div className="text-sm">Active · Available</div>
              </div>
            </motion.div>

            <motion.div {...rise(0.42)} className="mt-10 flex flex-wrap items-center gap-3">
              <Magnetic strength={0.15}>
                <a href="#about" className="btn-solid sheen">
                  Explore my work
                  <ArrowDownRight className="w-3.5 h-3.5" />
                </a>
              </Magnetic>
              <Magnetic strength={0.15}>
                <a
                  href="/Mohammed_Salah_Data_Engineer.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost"
                >
                  Download CV
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </Magnetic>
            </motion.div>

            <motion.ul {...rise(0.5)} className="mt-8 flex items-center gap-6">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target={s.href.startsWith("http") ? "_blank" : undefined}
                    rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    aria-label={s.label}
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    <s.icon className="w-[18px] h-[18px]" />
                  </a>
                </li>
              ))}
            </motion.ul>
          </div>

          {/* portrait — square, framed, editorial caption */}
          <motion.figure
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.25, ease }}
            whileHover={{ y: -6 }}
            className="portrait-system lg:col-span-4 lg:pt-4"
          >
            <div className="portrait-frame relative">
              <div className="portrait-orbit portrait-orbit-outer" aria-hidden="true" />
              <div className="portrait-orbit portrait-orbit-inner" aria-hidden="true" />
              <div className="absolute -top-3 -left-3 w-10 h-10 border-t border-l" style={{ borderColor: "var(--rule-strong)" }} />
              <div className="absolute -bottom-3 -right-3 w-10 h-10 border-b border-r" style={{ borderColor: "var(--rule-strong)" }} />
              <img
                src={mohammedPhoto}
                alt="Portrait of Mohammed Salah, Data Engineer and Data Analyst"
                className="portrait-image w-full aspect-[4/5] object-cover grayscale hover:grayscale-0 transition-[filter,transform] duration-700"
              />
              <div className="portrait-scan" aria-hidden="true" />
              <div className="absolute top-4 right-4 label label-accent portrait-readout">SCAN / MS-01</div>
            </div>
            <figcaption className="mt-3 flex items-baseline justify-between rule-t pt-3">
              <span className="label">Fig. 01 — Portrait</span>
              <span className="label label-accent">MS</span>
            </figcaption>
          </motion.figure>
        </div>

        {/* pipeline strip — tabular, not cards */}
        <motion.div {...rise(0.6)} className="mt-16 lg:mt-24">
          <div className="flex items-baseline justify-between pb-3 rule-b">
            <span className="label">Working pipeline</span>
            <span className="label">04 stages</span>
          </div>
          <div className="pipeline-track grid grid-cols-2 lg:grid-cols-4 matrix">
            <div className="pipeline-pulse" aria-hidden="true" />
            {stages.map((s, i) => (
              <motion.div
                key={s.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 + i * 0.08, duration: 0.6 }}
                className="pipeline-stage group relative p-5 lg:p-6 transition-colors hover:bg-surface"
              >
                <span className="pipeline-node" aria-hidden="true" />
                <div className="index-num">{s.id}</div>
                <div className="mt-6 font-serif text-2xl leading-none">{s.label}</div>
                <div className="label mt-2 group-hover:text-foreground transition-colors">{s.sub}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

      </motion.div>

      {/* toolchain marquee — continuous strip of the production stack */}
      <ToolMarquee />
    </section>
  );
};

export default Hero;
