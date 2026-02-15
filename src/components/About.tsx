import { Database, Workflow, BarChart3, Server } from "lucide-react";
import { motion, type Easing } from "framer-motion";
import { RevealOnScroll } from "./ScrollEffects";

const About = () => {
  const highlights = [
    { icon: Database, title: "Data Pipelines", description: "ETL/ELT design & implementation", tag: "ingestion", color: "hsl(190 95% 55%)" },
    { icon: Workflow, title: "Orchestration", description: "Airflow, Spark & Kafka", tag: "processing", color: "hsl(270 80% 65%)" },
    { icon: BarChart3, title: "Analytics", description: "Power BI & Tableau dashboards", tag: "visualization", color: "hsl(220 90% 60%)" },
  ];

  const easeOut: Easing = [0.0, 0.0, 0.2, 1];

  return (
    <section id="about" className="relative py-28 px-6 overflow-hidden">
      <div className="absolute inset-0 circuit-pattern opacity-15" />
      <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full blur-[180px]" style={{ background: 'hsl(270 80% 65% / 0.04)' }} />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full blur-[150px]" style={{ background: 'hsl(190 95% 55% / 0.03)' }} />

      <div className="relative max-w-6xl mx-auto">
        <RevealOnScroll>
          <div className="text-center mb-16">
            <span className="section-label">01. About</span>
            <h2 className="text-3xl md:text-5xl font-bold mt-2 tracking-tight">
              System <span className="text-gradient">Overview</span>
            </h2>
            <p className="text-muted-foreground text-sm font-mono mt-3">// architect.profile.load()</p>
          </div>
        </RevealOnScroll>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <RevealOnScroll direction="left">
            <div className="space-y-6">
              <div className="glass-card p-6 relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'var(--gradient-primary)', opacity: 0.4 }} />
                <div className="flex items-center gap-3 mb-4 pb-3 border-b border-border/30">
                  <div className="terminal-dots" />
                  <div className="w-2.5 h-2.5 rounded-full" style={{ background: 'hsl(160 70% 45% / 0.6)' }} />
                  <span className="text-xs font-mono text-muted-foreground ml-2">profile.yaml</span>
                </div>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  I'm a <span className="text-foreground font-medium">Data Engineer</span> with hands-on experience
                  designing and implementing ETL/ELT pipelines, data models, and analytics workflows using
                  <span className="text-primary"> Python</span> and <span className="text-primary">SQL</span>.
                </p>
                <p className="text-muted-foreground leading-relaxed mt-4">
                  Trained through the <span className="text-foreground">Digital Egypt Pioneers Initiative (DEPI)</span>,
                  <span className="text-foreground"> Information Technology Institute (ITI)</span>, and the
                  <span className="text-foreground"> IBM Data Engineering Professional Certificate</span>.
                </p>
                <p className="text-muted-foreground leading-relaxed mt-4">
                  I focus on building scalable data architectures, ensuring data quality, and
                  delivering business-driven insights that make a real impact.
                </p>
              </div>

              <motion.div
                whileHover={{ scale: 1.02, boxShadow: '0 0 25px hsl(270 80% 65% / 0.1)' }}
                className="glass-card-hover p-4 flex items-start gap-3"
              >
                <div className="p-2 rounded-lg" style={{ background: 'hsl(270 80% 65% / 0.1)' }}>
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

          <div className="grid gap-4">
            {highlights.map((item, index) => (
              <RevealOnScroll key={item.title} direction="right" delay={index * 0.12}>
                <div className="relative">
                  {index < highlights.length - 1 && (
                    <div className="absolute left-7 top-full w-px h-4 data-flow-vertical" />
                  )}
                  <motion.div
                    whileHover={{ x: 8, boxShadow: `0 0 30px ${item.color}15` }}
                    className="glass-card-hover p-5 group cursor-pointer relative overflow-hidden"
                  >
                    <div className="absolute top-0 left-0 right-0 h-px" style={{ background: `linear-gradient(90deg, ${item.color}44, transparent)`, opacity: 0.6 }} />
                    {/* Hover glow */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-xl" style={{ background: `radial-gradient(circle at 0% 0%, ${item.color}08, transparent 60%)` }} />
                    <div className="relative flex items-start gap-4">
                      <motion.div
                        className="p-3 rounded-xl transition-all duration-500"
                        style={{ background: `${item.color}12`, color: item.color }}
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.6 }}
                      >
                        <item.icon className="w-6 h-6" />
                      </motion.div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <h3 className="font-semibold text-lg">{item.title}</h3>
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded-full border uppercase tracking-widest"
                            style={{ color: item.color, borderColor: `${item.color}22`, background: `${item.color}08` }}>
                            {item.tag}
                          </span>
                        </div>
                        <p className="text-muted-foreground">{item.description}</p>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
