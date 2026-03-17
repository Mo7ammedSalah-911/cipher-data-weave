import { Database, Workflow, BarChart3, Server } from "lucide-react";
import { motion } from "framer-motion";
import { RevealOnScroll } from "./ScrollEffects";

const About = () => {
  const highlights = [
    { icon: Database, title: "Data Pipelines", description: "ETL/ELT design & implementation", tag: "ingestion", accent: "cyan" },
    { icon: Workflow, title: "Orchestration", description: "Airflow, Spark & Kafka", tag: "processing", accent: "purple" },
    { icon: BarChart3, title: "Analytics", description: "Power BI & Tableau dashboards", tag: "visualization", accent: "blue" },
  ];

  return (
    <section id="about" className="relative py-24 px-6 overflow-hidden">
      <div className="absolute inset-0 circuit-pattern opacity-15" />

      <div className="relative max-w-5xl mx-auto">
        <RevealOnScroll>
          <div className="text-center mb-12">
            <span className="section-label">01. About</span>
            <h2 className="text-3xl md:text-5xl font-bold mt-2 tracking-tight">
              System <span className="text-gradient">Overview</span>
            </h2>
            <p className="text-muted-foreground text-sm font-mono mt-3">// architect.profile.load()</p>
          </div>
        </RevealOnScroll>

        <div className="grid lg:grid-cols-2 gap-8 items-start">
          <RevealOnScroll direction="left">
            <div className="space-y-4">
              <div className="glass-card p-5 sm:p-6 relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "var(--gradient-primary)", opacity: 0.4 }} />
                <div className="flex items-center gap-3 mb-4 pb-3 border-b border-border/30">
                  <div className="terminal-dots" />
                  <div className="w-2.5 h-2.5 rounded-full" style={{ background: "hsl(var(--green) / 0.6)" }} />
                  <span className="text-xs font-mono text-muted-foreground ml-2">​</span>
                </div>
                <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
                  I'm a <span className="text-foreground font-medium">Data Engineer & Data Analyst</span> specializing in
                  designing end-to-end data solutions — from building scalable ETL/ELT pipelines and data models to
                  delivering actionable analytics using <span className="text-primary">Python</span> and <span className="text-primary">SQL</span>.
                </p>
                <p className="text-muted-foreground leading-relaxed mt-4">
                  Trained through the <span className="text-foreground">Digital Egypt Pioneers Initiative (DEPI)</span>,
                  <span className="text-foreground"> Information Technology Institute (ITI)</span>, and the
                  <span className="text-foreground"> IBM Data Engineering Professional Certificate</span>.
                </p>
                <p className="text-muted-foreground leading-relaxed mt-4">
                  My workflow follows the full data lifecycle: <span className="text-foreground">Collect → Clean → Transform → Analyze → Visualize</span>.
                  I focus on building reliable data architectures, ensuring data quality, and turning complex datasets into
                  business-driven insights that drive real impact.
                </p>
              </div>

              <motion.div
                whileHover={{ boxShadow: "0 0 25px hsl(var(--purple) / 0.1)" }}
                className="glass-card-hover p-4 flex items-start gap-3"
              >
                <div className="p-2 rounded-lg shrink-0" style={{ background: "hsl(var(--purple) / 0.1)" }}>
                  <Server className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1 font-mono">Currently pursuing</p>
                  <p className="font-semibold">B.Sc. in Data Science</p>
                  <p className="text-sm text-muted-foreground">Helwan National University • Expected Jun 2027</p>
                </div>
              </motion.div>
            </div>
          </RevealOnScroll>

          <div className="space-y-4">
            {highlights.map((item, index) => (
              <RevealOnScroll key={item.title} direction="right" delay={index * 0.1}>
                <motion.div
                  whileHover={{ x: 6, boxShadow: `0 0 30px hsl(var(--${item.accent}) / 0.1)` }}
                  className="glass-card-hover p-5 group cursor-pointer relative overflow-hidden"
                >
                  <div className="absolute top-0 left-0 right-0 h-px" style={{ background: `linear-gradient(90deg, hsl(var(--${item.accent}) / 0.4), transparent)`, opacity: 0.6 }} />
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-xl pointer-events-none" style={{ background: `radial-gradient(circle at 0% 0%, hsl(var(--${item.accent}) / 0.05), transparent 60%)` }} />
                  <div className="relative flex items-start gap-4">
                    <motion.div
                      className="p-2.5 rounded-xl shrink-0"
                      style={{ background: `hsl(var(--${item.accent}) / 0.1)`, color: `hsl(var(--${item.accent}))` }}
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <item.icon className="w-5 h-5" />
                    </motion.div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1 gap-2">
                        <h3 className="font-semibold text-base sm:text-lg">{item.title}</h3>
                        <span
                          className="text-[10px] font-mono px-2 py-0.5 rounded-full border uppercase tracking-widest shrink-0"
                          style={{ color: `hsl(var(--${item.accent}))`, borderColor: `hsl(var(--${item.accent}) / 0.2)`, background: `hsl(var(--${item.accent}) / 0.06)` }}
                        >
                          {item.tag}
                        </span>
                      </div>
                      <p className="text-muted-foreground text-sm">{item.description}</p>
                    </div>
                  </div>
                </motion.div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
