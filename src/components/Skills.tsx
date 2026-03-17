import { motion, type Easing } from "framer-motion";
import { Code2, Database, Cloud, BarChart3, Container, Cpu } from "lucide-react";
import { RevealOnScroll } from "./ScrollEffects";

const Skills = () => {
  const skillCategories = [
    { title: "Programming", icon: Code2, skills: ["Python", "SQL", "DAX"], accent: "cyan" },
    { title: "Data Engineering", icon: Database, skills: ["ETL/ELT Pipelines", "Data Modeling", "Pipeline Orchestration", "Data Quality", "Data Integration"], accent: "purple" },
    { title: "Data Analysis", icon: BarChart3, skills: ["Pandas", "NumPy", "Exploratory Analysis", "Statistical Analysis", "Data Cleaning"], accent: "blue" },
    { title: "Business Intelligence", icon: BarChart3, skills: ["Power BI", "Tableau", "Excel", "KPI Dashboards", "Data Visualization"], accent: "cyan" },
    { title: "Databases", icon: Database, skills: ["Relational Databases", "Schema Design", "Performance Optimization", "NoSQL"], accent: "purple" },
    { title: "Big Data & Cloud", icon: Cloud, skills: ["Apache Spark", "Hadoop", "Kafka", "Airflow", "AWS", "Azure", "GCP"], accent: "blue" },
    { title: "Tools & DevOps", icon: Container, skills: ["Git", "Docker", "Kubernetes", "SSIS", "SSRS"], accent: "cyan" },
  ];

  const easeOut: Easing = [0.0, 0.0, 0.2, 1];

  return (
    <section id="skills" className="relative py-24 px-6 overflow-hidden">
      <div className="absolute inset-0 circuit-pattern opacity-10" />

      <div className="relative max-w-5xl mx-auto">
        <RevealOnScroll>
          <div className="text-center mb-12">
            <span className="section-label">04. Skills</span>
            <h2 className="text-3xl md:text-5xl font-bold mt-2 tracking-tight">
              System <span className="text-gradient">Architecture</span>
            </h2>
            <p className="text-muted-foreground text-sm font-mono mt-3">// stack.list_modules()</p>
          </div>
        </RevealOnScroll>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.06 } } }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {skillCategories.map((category) => (
            <motion.div
              key={category.title}
              variants={{ hidden: { opacity: 0, y: 24, scale: 0.97 }, visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: easeOut } } }}
              whileHover={{ y: -6, boxShadow: `0 0 30px hsl(var(--${category.accent}) / 0.08)` }}
              className="glass-card-hover p-5 group relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 right-0 h-px" style={{ background: `linear-gradient(90deg, hsl(var(--${category.accent}) / 0.4), transparent)` }} />
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-xl pointer-events-none" style={{ background: `radial-gradient(circle at 50% 0%, hsl(var(--${category.accent}) / 0.05), transparent 60%)` }} />

              <div className="relative">
                <div className="flex items-center gap-3 mb-4">
                  <motion.div
                    className="p-2 rounded-xl"
                    style={{ background: `hsl(var(--${category.accent}) / 0.1)`, color: `hsl(var(--${category.accent}))` }}
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <category.icon className="w-4 h-4" />
                  </motion.div>
                  <h3 className="text-sm font-bold font-mono uppercase tracking-wider" style={{ color: `hsl(var(--${category.accent}))` }}>{category.title}</h3>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-xs text-muted-foreground px-2.5 py-1 rounded-lg hover:text-foreground transition-colors duration-300 cursor-default font-mono border border-border/40"
                      style={{ background: "hsl(var(--muted) / 0.5)" }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
