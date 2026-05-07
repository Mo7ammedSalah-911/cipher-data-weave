import { useState } from "react";
import { ExternalLink, GitBranch, ArrowUpRight, Github, X, Database, Workflow, AlertTriangle, Sparkles, BarChart3, Lightbulb, Cpu } from "lucide-react";
import { motion, AnimatePresence, type Easing } from "framer-motion";
import { RevealOnScroll } from "./ScrollEffects";

type Project = {
  title: string;
  description: string;
  tags: string[];
  github: string;
  type: string;
  accent: string;
  hasDetails?: boolean;
};

const Projects = () => {
  const [openDetails, setOpenDetails] = useState(false);

  const projects: Project[] = [
    {
      title: "Customer Churn Analysis — Telecom Industry",
      description: "Built a complete data pipeline for telecom churn analysis — ingested raw customer data, cleaned and transformed it using Python & Pandas, engineered predictive features, and delivered statistical insights to identify key churn drivers.",
      tags: ["Python", "Pandas", "ETL", "Statistical Analysis", "EDA"],
      github: "https://github.com/MohammedAhmed-01/Customer-Churn-Analysis-Telecom-Industry",
      type: "ETL Pipeline",
      accent: "cyan",
    },
    {
      title: "Hospital Healthcare Analytics Dashboard",
      description: "Designed an interactive Power BI dashboard analyzing hospital operations and financials. Transformed raw healthcare data using Power Query, built DAX measures for KPIs, and delivered actionable insights on patient flow and departmental performance.",
      tags: ["Power BI", "DAX", "Power Query", "KPI Design", "Data Modeling"],
      github: "https://github.com/MohammedAhmed-01/Hospital-Healthcare-Analytics-Dashboard",
      type: "BI Dashboard",
      accent: "purple",
    },
    {
      title: "Used Car Price Prediction — ML Regression",
      description: "Built a data pipeline for used car price prediction — cleaned and transformed raw listings data, engineered features from structured datasets, and trained regression models to deliver pricing insights.",
      tags: ["Python", "Pandas", "Scikit-learn", "Data Cleaning", "SQL"],
      github: "https://github.com/MohammedAhmed-01/Used-Car-Price-Prediction-Machine-Learning-Regression-Project",
      type: "ML Pipeline",
      accent: "blue",
    },
    {
      title: "Global COVID-19 Pandemic Analysis — ViraLens",
      description: "Built an end-to-end COVID-19 analytics pipeline using real-world pandemic data from Our World in Data. Cleaned and transformed large-scale time-series datasets, handled complex missing values with context-aware strategies, engineered analytical features, and developed interactive Power BI & Streamlit dashboards for global trend analysis.",
      tags: ["Python", "Pandas", "Power BI", "Streamlit", "Data Cleaning", "Time Series", "Feature Engineering"],
      github: "https://github.com/MohammedAhmed-01/Global-COVID-19-Pandemic-Analysis",
      type: "Data Analytics",
      accent: "purple",
      hasDetails: true,
    },
  ];

  const easeOut: Easing = [0.0, 0.0, 0.2, 1];

  const pipeline = [
    "Raw Data",
    "Data Cleaning",
    "Missing Value Handling",
    "Feature Engineering",
    "EDA",
    "Visualization",
    "Dashboard Development",
    "Insight Generation",
  ];

  const insights = [
    "High testing increases reported cases",
    "Raw numbers are misleading without normalization",
    "Vaccination reduced severity more than spread",
    "Data inconsistency affects cross-country comparisons",
  ];

  return (
    <section id="projects" className="relative py-24 px-6 overflow-hidden">
      <div className="absolute inset-0 hex-pattern opacity-15" />

      <div className="relative max-w-5xl mx-auto">
        <RevealOnScroll>
          <div className="text-center mb-12">
            <span className="section-label">03. Projects</span>
            <h2 className="text-3xl md:text-5xl font-bold mt-2 tracking-tight">
              Data <span className="text-gradient">Workflows</span>
            </h2>
            <p className="text-muted-foreground text-sm font-mono mt-3">// repos.list_pipelines()</p>
          </div>
        </RevealOnScroll>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: easeOut } } }}
              whileHover={{ y: -8, boxShadow: `0 0 40px hsl(var(--${project.accent}) / 0.08)` }}
              onClick={project.hasDetails ? () => setOpenDetails(true) : undefined}
              className={`group glass-card-hover p-5 flex flex-col relative overflow-hidden ${project.hasDetails ? "cursor-pointer" : ""}`}
            >
              <div className="absolute top-0 left-0 right-0 h-px" style={{ background: `linear-gradient(90deg, hsl(var(--${project.accent}) / 0.5), transparent)` }} />
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-xl pointer-events-none" style={{ background: `radial-gradient(ellipse at 50% 0%, hsl(var(--${project.accent}) / 0.05), transparent 50%)` }} />

              <div className="relative flex flex-col flex-1">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 rounded-lg" style={{ background: `hsl(var(--${project.accent}) / 0.1)` }}>
                      <GitBranch className="w-4 h-4" style={{ color: `hsl(var(--${project.accent}))` }} />
                    </div>
                    <span
                      className="text-[10px] font-mono px-2 py-0.5 rounded-full uppercase tracking-widest border"
                      style={{ color: `hsl(var(--${project.accent}))`, borderColor: `hsl(var(--${project.accent}) / 0.25)`, background: `hsl(var(--${project.accent}) / 0.06)` }}
                    >
                      {project.type}
                    </span>
                  </div>
                  <motion.a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground transition-all duration-300 glass-card shrink-0"
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.9 }}
                    aria-label="View on GitHub"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </motion.a>
                </div>

                <h3 className="text-base sm:text-lg font-bold mb-2 group-hover:text-foreground transition-colors leading-tight">
                  {project.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mt-auto">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] font-mono text-muted-foreground px-2 py-1 rounded-lg cursor-default border border-border/40 hover:text-foreground transition-colors"
                      style={{ background: "hsl(var(--muted) / 0.5)" }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {project.hasDetails && (
                  <div className="mt-3 text-[11px] font-mono text-primary/80 group-hover:text-primary transition-colors">
                    → view case study
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-10"
        >
          <motion.a
            href="https://github.com/MohammedAhmed-01"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-mono text-gradient hover:opacity-80 transition-opacity"
            whileHover={{ x: 5 }}
          >
            View more on GitHub
            <ExternalLink className="w-4 h-4 text-primary" />
          </motion.a>
        </motion.div>
      </div>

      {/* ViraLens Case Study Modal */}
      <AnimatePresence>
        {openDetails && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-start sm:items-center justify-center p-4 sm:p-6 bg-background/80 backdrop-blur-md overflow-y-auto"
            onClick={() => setOpenDetails(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.98 }}
              transition={{ duration: 0.4, ease: easeOut }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl my-8 glass-card rounded-2xl overflow-hidden border border-border/60"
              style={{ boxShadow: "0 0 80px hsl(var(--purple) / 0.15)" }}
            >
              {/* Top accent line */}
              <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg, transparent, hsl(var(--purple) / 0.6), hsl(var(--cyan) / 0.6), transparent)" }} />

              {/* Close */}
              <button
                onClick={() => setOpenDetails(false)}
                className="absolute top-4 right-4 z-10 p-2 rounded-lg glass-card text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="p-6 sm:p-10 space-y-10">
                {/* Hero */}
                <div className="relative">
                  <div className="absolute inset-0 -z-10 rounded-xl opacity-60" style={{ background: "radial-gradient(ellipse at top left, hsl(var(--purple) / 0.12), transparent 60%), radial-gradient(ellipse at bottom right, hsl(var(--cyan) / 0.1), transparent 60%)" }} />
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full uppercase tracking-widest border inline-block"
                    style={{ color: "hsl(var(--purple))", borderColor: "hsl(var(--purple) / 0.3)", background: "hsl(var(--purple) / 0.08)" }}>
                    Data Analytics · Case Study
                  </span>
                  <h3 className="text-2xl sm:text-4xl font-bold mt-3 tracking-tight">
                    Global COVID-19 Pandemic Analysis — <span className="text-gradient">ViraLens</span>
                  </h3>
                  <p className="text-muted-foreground mt-3 leading-relaxed text-sm sm:text-base">
                    An end-to-end analytics pipeline turning messy global pandemic data into clear, comparable insight.
                    Built on real-world data from Our World in Data, ViraLens handles 395K+ time-series rows across
                    80+ indicators with context-aware cleaning, engineered features, and interactive dashboards in
                    Power BI and Streamlit.
                  </p>
                </div>

                {/* Overview / Dataset grid */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="glass-card p-5 rounded-xl">
                    <div className="flex items-center gap-2 mb-2">
                      <Database className="w-4 h-4" style={{ color: "hsl(var(--cyan))" }} />
                      <h4 className="text-sm font-mono uppercase tracking-widest text-muted-foreground">Dataset</h4>
                    </div>
                    <ul className="text-sm space-y-1.5">
                      <li><span className="text-muted-foreground">Source:</span> Our World in Data</li>
                      <li><span className="text-muted-foreground">Rows:</span> 395,312</li>
                      <li><span className="text-muted-foreground">Columns:</span> 80+</li>
                      <li><span className="text-muted-foreground">Type:</span> Time-series, multi-country</li>
                    </ul>
                  </div>
                  <div className="glass-card p-5 rounded-xl">
                    <div className="flex items-center gap-2 mb-2">
                      <Cpu className="w-4 h-4" style={{ color: "hsl(var(--purple))" }} />
                      <h4 className="text-sm font-mono uppercase tracking-widest text-muted-foreground">Tech Stack</h4>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {["Python", "Pandas", "NumPy", "Power BI", "Streamlit", "Matplotlib", "Plotly"].map((t) => (
                        <span key={t} className="text-[11px] font-mono text-muted-foreground px-2 py-1 rounded-lg border border-border/40" style={{ background: "hsl(var(--muted) / 0.5)" }}>
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Pipeline */}
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <Workflow className="w-4 h-4" style={{ color: "hsl(var(--cyan))" }} />
                    <h4 className="text-sm font-mono uppercase tracking-widest text-muted-foreground">Project Pipeline</h4>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    {pipeline.map((step, i) => (
                      <div key={step} className="flex items-center gap-2">
                        <span
                          className="text-[11px] sm:text-xs font-mono px-3 py-1.5 rounded-lg border"
                          style={{
                            color: i % 2 === 0 ? "hsl(var(--cyan))" : "hsl(var(--purple))",
                            borderColor: i % 2 === 0 ? "hsl(var(--cyan) / 0.3)" : "hsl(var(--purple) / 0.3)",
                            background: i % 2 === 0 ? "hsl(var(--cyan) / 0.06)" : "hsl(var(--purple) / 0.06)",
                          }}
                        >
                          {step}
                        </span>
                        {i < pipeline.length - 1 && <span className="text-muted-foreground/60">→</span>}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Missing Values — highlighted */}
                <div className="relative rounded-xl overflow-hidden p-6 sm:p-7 border" style={{ borderColor: "hsl(var(--purple) / 0.35)", background: "linear-gradient(135deg, hsl(var(--purple) / 0.08), hsl(var(--cyan) / 0.05))" }}>
                  <div className="absolute -top-px left-0 right-0 h-px" style={{ background: "linear-gradient(90deg, transparent, hsl(var(--purple)), transparent)" }} />
                  <div className="flex items-center gap-2 mb-3">
                    <AlertTriangle className="w-5 h-5" style={{ color: "hsl(var(--purple))" }} />
                    <h4 className="text-base sm:text-lg font-bold">The Missing Values Challenge</h4>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full uppercase tracking-widest border ml-auto"
                      style={{ color: "hsl(var(--purple))", borderColor: "hsl(var(--purple) / 0.4)" }}>
                      most critical
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                    Missing values in this dataset were <span className="text-foreground">not random</span>. Many countries
                    reported metrics inconsistently — different cadences, different indicators, different start dates —
                    so naive imputation would have silently distorted every comparison.
                  </p>
                  <ul className="text-sm space-y-2">
                    {[
                      "Built context-aware strategies per indicator and per country",
                      "Used Forward Fill selectively for cumulative metrics like total_cases & total_vaccinations",
                      "Applied Interpolation only where time-continuity was statistically valid",
                      "Intentionally preserved NaN where reporting was absent — to avoid fabricating signal",
                    ].map((item) => (
                      <li key={item} className="flex gap-2">
                        <span style={{ color: "hsl(var(--purple))" }}>▹</span>
                        <span className="text-muted-foreground">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Feature Engineering */}
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Sparkles className="w-4 h-4" style={{ color: "hsl(var(--cyan))" }} />
                    <h4 className="text-sm font-mono uppercase tracking-widest text-muted-foreground">Feature Engineering</h4>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {[
                      "Rolling 7-day averages for cases, deaths & vaccinations",
                      "Per-million normalization for fair country comparison",
                      "Case fatality & positivity ratios from raw counts",
                      "Wave/phase tagging based on growth-rate inflection",
                    ].map((f) => (
                      <div key={f} className="glass-card p-3 rounded-lg text-sm text-muted-foreground">
                        {f}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Dashboards */}
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <BarChart3 className="w-4 h-4" style={{ color: "hsl(var(--purple))" }} />
                    <h4 className="text-sm font-mono uppercase tracking-widest text-muted-foreground">Dashboard Showcase</h4>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="glass-card p-5 rounded-xl">
                      <div className="text-sm font-bold mb-2" style={{ color: "hsl(var(--purple))" }}>Power BI</div>
                      <ul className="text-sm text-muted-foreground space-y-1.5">
                        <li>▹ KPI indicators</li>
                        <li>▹ Country slicers</li>
                        <li>▹ Comparative visuals</li>
                        <li>▹ Trend analysis</li>
                      </ul>
                    </div>
                    <div className="glass-card p-5 rounded-xl">
                      <div className="text-sm font-bold mb-2" style={{ color: "hsl(var(--cyan))" }}>Streamlit</div>
                      <ul className="text-sm text-muted-foreground space-y-1.5">
                        <li>▹ Interactive filters</li>
                        <li>▹ Dynamic charts</li>
                        <li>▹ Real-time exploration</li>
                        <li>▹ Shareable web app</li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Insights */}
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Lightbulb className="w-4 h-4" style={{ color: "hsl(var(--cyan))" }} />
                    <h4 className="text-sm font-mono uppercase tracking-widest text-muted-foreground">Key Insights</h4>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {insights.map((ins) => (
                      <div key={ins} className="glass-card p-4 rounded-lg text-sm">
                        <span className="text-muted-foreground">{ins}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTA */}
                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <a
                    href="https://github.com/MohammedAhmed-01/Global-COVID-19-Pandemic-Analysis"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-sm font-mono border transition-all hover:scale-[1.02]"
                    style={{ borderColor: "hsl(var(--purple) / 0.4)", background: "hsl(var(--purple) / 0.08)", color: "hsl(var(--purple))" }}
                  >
                    <Github className="w-4 h-4" />
                    View on GitHub
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                  <button
                    onClick={() => setOpenDetails(false)}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-sm font-mono glass-card text-muted-foreground hover:text-foreground transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
