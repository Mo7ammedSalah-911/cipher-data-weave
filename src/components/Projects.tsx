import { ExternalLink, GitBranch, ArrowUpRight } from "lucide-react";
import { motion, type Easing } from "framer-motion";
import { RevealOnScroll } from "./ScrollEffects";

const Projects = () => {
  const projects = [
    {
      title: "Customer Churn Analysis — Telecom Industry",
      description: "Built an end-to-end customer churn analysis pipeline using Python. Performed data cleaning, exploratory data analysis, feature engineering, and statistical validation.",
      tags: ["Python", "Pandas", "Statistical Analysis", "PCA", "EDA"],
      github: "https://github.com/MohammedAhmed-01/Customer-Churn-Analysis-Telecom-Industry",
      type: "ETL Pipeline",
      accent: "hsl(190 95% 55%)",
    },
    {
      title: "Hospital Healthcare Analytics Dashboard",
      description: "Designed a professional Power BI dashboard to analyze hospital operations and financial performance. Developed KPIs for patient flow and departmental performance.",
      tags: ["Power BI", "DAX", "Healthcare Analytics", "KPI Design"],
      github: "https://github.com/MohammedAhmed-01/Hospital-Healthcare-Analytics-Dashboard",
      type: "BI Dashboard",
      accent: "hsl(270 80% 65%)",
    },
    {
      title: "Used Car Price Prediction — ML Regression",
      description: "Built a machine learning regression pipeline in Python to predict used car prices. Trained and evaluated Linear Regression and Decision Tree models.",
      tags: ["Python", "Machine Learning", "Scikit-learn", "Regression"],
      github: "https://github.com/MohammedAhmed-01/Used-Car-Price-Prediction-Machine-Learning-Regression-Project",
      type: "ML Pipeline",
      accent: "hsl(220 90% 60%)",
    }
  ];

  const easeOut: Easing = [0.0, 0.0, 0.2, 1];

  return (
    <section id="projects" className="relative py-28 px-6 overflow-hidden">
      <div className="absolute inset-0 hex-pattern opacity-15" />
      <div className="absolute top-0 left-0 w-[500px] h-[500px] rounded-full blur-[180px]" style={{ background: 'hsl(270 80% 65% / 0.04)' }} />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full blur-[150px]" style={{ background: 'hsl(190 95% 55% / 0.03)' }} />

      <div className="relative max-w-6xl mx-auto">
        <RevealOnScroll>
          <div className="text-center mb-16">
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
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              variants={{ hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: easeOut } } }}
              whileHover={{ y: -10, boxShadow: `0 0 50px ${project.accent}10` }}
              className="group glass-card-hover p-6 flex flex-col relative overflow-hidden"
            >
              {/* Accent bar */}
              <div className="absolute top-0 left-0 right-0 h-px" style={{ background: `linear-gradient(90deg, ${project.accent}55, transparent)` }} />
              {/* Hover glow */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-xl" style={{ background: `radial-gradient(ellipse at 50% 0%, ${project.accent}08, transparent 50%)` }} />

              <div className="relative">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <motion.div
                      className="p-2 rounded-lg"
                      style={{ background: `${project.accent}12` }}
                      whileHover={{ rotate: 15 }}
                    >
                      <GitBranch className="w-5 h-5" style={{ color: project.accent }} />
                    </motion.div>
                    <span className="text-[10px] font-mono px-2.5 py-1 rounded-full uppercase tracking-widest border"
                      style={{ color: project.accent, borderColor: `${project.accent}33`, background: `${project.accent}08` }}>
                      {project.type}
                    </span>
                  </div>
                  <motion.a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg text-muted-foreground hover:text-foreground transition-all duration-300 glass-card"
                    whileHover={{ scale: 1.1, y: -2, boxShadow: `0 0 15px ${project.accent}20` }}
                    whileTap={{ scale: 0.9 }}
                    aria-label="View on GitHub"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </motion.a>
                </div>

                <h3 className="text-lg font-bold mb-3 group-hover:text-foreground transition-colors leading-tight">
                  {project.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-6 flex-grow">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tags.map((tag) => (
                    <motion.span
                      key={tag}
                      whileHover={{ scale: 1.08, borderColor: `${project.accent}44` }}
                      className="text-[11px] font-mono text-muted-foreground px-2.5 py-1 rounded-lg transition-all duration-300 cursor-default border border-border/40 hover:text-foreground"
                      style={{ background: 'hsl(230 25% 10% / 0.4)' }}
                    >
                      {tag}
                    </motion.span>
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
          className="text-center mt-12"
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
