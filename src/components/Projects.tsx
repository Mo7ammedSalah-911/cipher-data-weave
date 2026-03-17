import { ExternalLink, GitBranch, ArrowUpRight } from "lucide-react";
import { motion, type Easing } from "framer-motion";
import { RevealOnScroll } from "./ScrollEffects";

const Projects = () => {
  const projects = [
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
  ];

  const easeOut: Easing = [0.0, 0.0, 0.2, 1];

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
              className="group glass-card-hover p-5 flex flex-col relative overflow-hidden"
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
    </section>
  );
};

export default Projects;
